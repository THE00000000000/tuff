/* =====================================================================
   Rift accounts, for players. One function; the action is ?a=<action> on GET or {action} in a POST body.
     GET  ?a=health                       is the account server here and set up?
     POST {action:'register',name,password} create an account (a fresh save) and sign in
     POST {action:'login',name,password}  sign in
     GET  ?a=me            (signed in)    the account and its save
     POST {action:'save',save,rev}        store the game's progress; refused with 409 (and the stored save)
                                          if it changed since this game loaded it (the developer edited it,
                                          or the account is being played somewhere else)
     POST {action:'password',old,password} change the password (signs out every other session)
   Five wrong passwords in a row lock an account for five minutes.
   ===================================================================== */
import { takeOidc, HttpError, readDoc, updateDoc, createDoc, storageReady, acctPath, checkName, checkPassword, hashPassword, passwordOk,
  cleanSave, newSave, pub, sign, verify, bearer, json, body, fail, limit, sleep } from './_lib/core.js';

const DAY = 864e5, LOCK_AFTER = 5, LOCK_MS = 5 * 60e3;
const session = a => sign({ k: 'p', u: a.user, v: a.pwv, exp: Date.now() + 120 * DAY });
const banMsg = a => 'This account has been banned' + (a.reason ? ': ' + a.reason : '');

/* the signed-in player's account, checked against the token every time */
async function signedIn(req) {
  const p = verify(bearer(req));
  if (!p || p.k !== 'p') throw new HttpError(401, 'Please sign in again');
  const cur = await readDoc(acctPath(p.u));
  if (!cur) throw new HttpError(401, 'This account no longer exists');
  const a = cur.data;
  if (a.pwv !== p.v) throw new HttpError(401, 'Please sign in again');
  if (a.banned) throw new HttpError(403, banMsg(a), { banned: true });
  return { a, p };
}

export default {
  async fetch(req) {
    takeOidc(req);
    try {
      const url = new URL(req.url);
      const b = req.method === 'POST' ? await body(req) : {};
      const action = req.method === 'POST' ? b.action : url.searchParams.get('a');

      if (action === 'health') return json(200, { rift: 'accounts', ready: storageReady() && (process.env.SESSION_SECRET || '').length >= 32 });

      if (action === 'register') {
        limit(req, 'reg', 8, 10 * 60e3);
        const name = checkName(b.name); checkPassword(b.password);
        const now = Date.now(), a = { v: 1, name, user: name.toLowerCase(), ...(await hashPassword(b.password)), pwv: 1, created: now, lastSeen: now,
          banned: false, reason: '', fails: 0, lockUntil: 0, rev: 1, save: newSave() };
        if (!await createDoc(acctPath(name), a)) throw new HttpError(409, 'That name is taken');
        return json(200, { token: session(a), account: pub(a) });
      }

      if (action === 'login') {
        limit(req, 'login', 30, 10 * 60e3);
        if (typeof b.name !== 'string' || typeof b.password !== 'string') throw new HttpError(400, 'Enter your name and password');
        const p = acctPath(b.name.trim()), cur = await readDoc(p);
        if (!cur) { await sleep(300); throw new HttpError(401, 'No account has that name'); }
        if (cur.data.lockUntil > Date.now()) throw new HttpError(429, `Too many wrong passwords; try again in ${Math.ceil((cur.data.lockUntil - Date.now()) / 60e3)} min`);
        if (!await passwordOk(b.password, cur.data)) {
          await updateDoc(p, a => { a.fails = (a.fails || 0) + 1; if (a.fails >= LOCK_AFTER) { a.fails = 0; a.lockUntil = Date.now() + LOCK_MS; } return a; });
          throw new HttpError(401, 'Wrong password');
        }
        if (cur.data.banned) throw new HttpError(403, banMsg(cur.data), { banned: true });
        const a = await updateDoc(p, a => { a.fails = 0; a.lockUntil = 0; a.lastSeen = Date.now(); return a; });
        return json(200, { token: session(a), account: pub(a) });
      }

      if (action === 'me') {
        const { a } = await signedIn(req);
        /* note the visit (at most every few minutes, to keep writes down) */
        const fresh = Date.now() - (a.lastSeen || 0) > 3 * 60e3 ? await updateDoc(acctPath(a.user), x => { x.lastSeen = Date.now(); return x; }) : a;
        return json(200, { account: pub(fresh || a) });
      }

      if (action === 'save') {
        const { a } = await signedIn(req);
        let stale = null;
        const next = await updateDoc(acctPath(a.user), x => {
          if (x.banned) throw new HttpError(403, banMsg(x), { banned: true });
          if (b.rev !== x.rev) { stale = x; return undefined; }
          x.save = cleanSave(b.save); x.rev = (x.rev || 0) + 1; x.lastSeen = Date.now(); return x;
        });
        if (!next) throw new HttpError(401, 'This account no longer exists');
        if (stale) return json(409, { error: 'Your progress changed elsewhere', save: stale.save, rev: stale.rev });
        return json(200, { rev: next.rev });
      }

      if (action === 'password') {
        const { a } = await signedIn(req);
        checkPassword(b.password);
        if (!await passwordOk(b.old, a)) throw new HttpError(401, 'Your current password is wrong');
        const h = await hashPassword(b.password);
        const next = await updateDoc(acctPath(a.user), x => { Object.assign(x, h); x.pwv = (x.pwv || 1) + 1; return x; });
        return json(200, { token: session(next), account: pub(next) });
      }

      throw new HttpError(404, 'Unknown request');
    } catch (e) { return fail(e); }
  },
};
