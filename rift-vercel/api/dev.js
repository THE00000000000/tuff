/* =====================================================================
   Rift accounts, for the developer. Everything here needs a developer session, which only the developer
   code opens (the same code as the game's admin panel, checked here on the server, not just in the game).
     POST {action:'login',code}                 open a developer session (8 hours)
     POST {action:'list'}                       every account, with its progress
     POST {action:'ban',user,ban,reason}        ban or unban (a ban takes effect on the player's next request)
     POST {action:'reset',user}                 set a temporary password (shown once) and sign them out
     POST {action:'edit',user,shards,best,unlockAll}  change their progress, or unlock every weapon and spell
                                                (their game picks it up)
     POST {action:'delete',user}                delete the account
   ===================================================================== */
import { takeOidc, HttpError, readDoc, updateDoc, deleteDoc, listDocs, acctPath, hashPassword, tempPassword, cleanSave, WEAPON_IDS, SPELL_IDS,
  sign, verify, bearer, json, body, fail, limit, sleep, devCodeOk } from './_lib/core.js';

/* what the developer sees of an account: never its password hash */
const row = a => ({ name: a.name, user: a.user, created: a.created, lastSeen: a.lastSeen, banned: !!a.banned, reason: a.reason || '',
  locked: (a.lockUntil || 0) > Date.now(), save: a.save });

async function account(user, fn) {
  if (typeof user !== 'string' || !/^[a-z0-9_-]{3,16}$/.test(user)) throw new HttpError(400, 'Unknown account');
  const a = await updateDoc(acctPath(user), fn);
  if (!a) throw new HttpError(404, 'That account no longer exists');
  return a;
}

export default {
  async fetch(req) {
    takeOidc(req);
    try {
      const b = await body(req);
      if (b.action === 'login') {
        limit(req, 'dev', 8, 10 * 60e3);
        if (!devCodeOk(b.code)) { await sleep(700); throw new HttpError(401, 'Wrong developer code'); }
        return json(200, { token: sign({ k: 'd', exp: Date.now() + 8 * 3600e3 }) });
      }
      const p = verify(bearer(req));
      if (!p || p.k !== 'd') throw new HttpError(401, 'Enter the developer code again');

      if (b.action === 'list') {
        const paths = await listDocs('accounts/'), out = [];
        for (let i = 0; i < paths.length; i += 12) {
          const docs = await Promise.all(paths.slice(i, i + 12).map(x => readDoc(x).catch(() => null)));
          for (const d of docs) if (d) out.push(row(d.data));
        }
        out.sort((x, y) => (y.lastSeen || 0) - (x.lastSeen || 0));
        return json(200, { accounts: out });
      }
      if (b.action === 'ban') {
        const reason = typeof b.reason === 'string' ? b.reason.slice(0, 120) : '';
        const a = await account(b.user, a => { a.banned = !!b.ban; a.reason = b.ban ? reason : ''; return a; });
        return json(200, { account: row(a) });
      }
      if (b.action === 'reset') {
        const temp = tempPassword(), h = await hashPassword(temp);
        const a = await account(b.user, a => { Object.assign(a, h); a.pwv = (a.pwv || 1) + 1; a.fails = 0; a.lockUntil = 0; return a; });
        return json(200, { account: row(a), temp });
      }
      if (b.action === 'edit') {
        const a = await account(b.user, a => {
          const s = { ...a.save };
          if (b.shards != null) s.shards = +b.shards;
          if (b.best != null) s.best = +b.best;
          if (b.unlockAll) { s.owned = [...new Set([...(s.owned || []), ...WEAPON_IDS])]; s.spells = [...new Set([...(s.spells || []), ...SPELL_IDS])]; }
          a.save = cleanSave(s); a.rev = (a.rev || 0) + 1; return a;
        });
        return json(200, { account: row(a) });
      }
      if (b.action === 'delete') {
        if (typeof b.user !== 'string' || !/^[a-z0-9_-]{3,16}$/.test(b.user)) throw new HttpError(400, 'Unknown account');
        if (!await readDoc(acctPath(b.user))) throw new HttpError(404, 'That account no longer exists');
        await deleteDoc(acctPath(b.user));
        return json(200, { deleted: b.user });
      }
      throw new HttpError(404, 'Unknown request');
    } catch (e) { return fail(e); }
  },
};
