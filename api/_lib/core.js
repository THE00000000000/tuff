/* =====================================================================
   Rift accounts: code shared by the two account functions (api/account.js for players, api/dev.js for the
   developer). Files under api/ whose names start with "_" are not routes, so this is never served.

   Storage: a private Vercel Blob store, one JSON document per account at accounts/<name in lower case>.json.
   - reads bypass the CDN cache (useCache:false), so they always see the latest write;
   - updates are conditional on the document's ETag and retried, so two writes at once never lose one another;
   - a new account is written only if its name is free, so two players can never take the same name.
   For local testing, RIFT_LOCAL_STORE=<folder> sends the same calls to files in that folder instead.

   Passwords are kept only as salted scrypt hashes. Sessions are signed tokens (HMAC-SHA256 with the
   SESSION_SECRET environment variable); a player's token names the account and its password version, so a
   password change or reset signs that account out everywhere, and a ban takes effect on the next request.
   ===================================================================== */
import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';

const LOCAL = process.env.RIFT_LOCAL_STORE || '';
let blobMod = null;
const B = async () => (blobMod ||= await import('@vercel/blob'));

export class HttpError extends Error { constructor(status, msg, extra) { super(msg); this.status = status; this.extra = extra; } }
class Taken extends Error {}
class Conflict extends Error {}
const sha = s => crypto.createHash('sha256').update(s).digest('hex');

/* ---------------- storage ---------------- */
export async function readDoc(p) {
  if (LOCAL) {
    try { const txt = await fs.readFile(path.join(LOCAL, p), 'utf8'); return { data: JSON.parse(txt), etag: sha(txt) }; }
    catch (e) { if (e.code === 'ENOENT') return null; throw e; }
  }
  const { get } = await B();
  const r = await get(p, { access: 'private', useCache: false });
  if (!r || r.statusCode !== 200) return null;
  const txt = await new Response(r.stream).text();
  return { data: JSON.parse(txt), etag: r.blob.etag };
}
/* create: only if nothing is there yet (throws Taken); ifMatch: only if it is unchanged (throws Conflict) */
export async function writeDoc(p, data, { create = false, ifMatch } = {}) {
  const body = JSON.stringify(data);
  if (LOCAL) {
    const f = path.join(LOCAL, p); await fs.mkdir(path.dirname(f), { recursive: true });
    let cur = null; try { cur = await fs.readFile(f, 'utf8'); } catch (e) { /* none yet */ }
    if (create && cur != null) throw new Taken();
    if (ifMatch && (cur == null || sha(cur) !== ifMatch)) throw new Conflict();
    await fs.writeFile(f, body); return sha(body);
  }
  const blob = await B();
  const opts = { access: 'private', contentType: 'application/json', addRandomSuffix: false, cacheControlMaxAge: 60 };
  if (create) opts.allowOverwrite = false; else if (ifMatch) opts.ifMatch = ifMatch; else opts.allowOverwrite = true;
  try { const r = await blob.put(p, body, opts); return r.etag; }
  catch (e) {
    if (e instanceof blob.BlobPreconditionFailedError) throw new Conflict();
    if (create && await readDoc(p).catch(() => null)) throw new Taken();
    throw e;
  }
}
export async function deleteDoc(p) {
  if (LOCAL) { try { await fs.unlink(path.join(LOCAL, p)); } catch (e) { if (e.code !== 'ENOENT') throw e; } return; }
  const { del } = await B(); await del(p);
}
export async function listDocs(prefix) {
  if (LOCAL) {
    try { return (await fs.readdir(path.join(LOCAL, prefix))).filter(f => f.endsWith('.json')).map(f => prefix + f); }
    catch (e) { if (e.code === 'ENOENT') return []; throw e; }
  }
  const { list } = await B(); const out = []; let cursor;
  do { const r = await list({ prefix, cursor, limit: 1000 }); for (const b of r.blobs) out.push(b.pathname); cursor = r.hasMore ? r.cursor : undefined; } while (cursor);
  return out;
}
/* read, change, write back only if nobody changed it in between; retried. fn returns the new document, or
   undefined to leave it as it is; it may throw an HttpError to refuse */
export async function updateDoc(p, fn) {
  for (let i = 0; i < 6; i++) {
    const cur = await readDoc(p); if (!cur) return null;
    const next = await fn(structuredClone(cur.data)); if (next === undefined) return cur.data;
    try { await writeDoc(p, next, { ifMatch: cur.etag }); return next; }
    catch (e) { if (!(e instanceof Conflict)) throw e; await new Promise(r => setTimeout(r, 40 + Math.random() * 120)); }
  }
  throw new HttpError(503, 'The account server is busy; try again');
}
export async function createDoc(p, data) {
  try { await writeDoc(p, data, { create: true }); return true; } catch (e) { if (e instanceof Taken) return false; throw e; }
}
/* Vercel's newer Blob connection (OIDC) gives no fixed token: the function gets a short-lived one with each request,
   in the x-vercel-oidc-token header. Pass it on to the Blob client for that request. */
export function takeOidc(req) { try { const t = req && req.headers && req.headers.get('x-vercel-oidc-token'); if (t) process.env.VERCEL_OIDC_TOKEN = t; } catch {} }
export function storageReady() { return !!(LOCAL || process.env.BLOB_READ_WRITE_TOKEN || process.env.BLOB_STORE_ID); }

/* ---------------- accounts ---------------- */
export const NAME_RE = /^[A-Za-z0-9_-]{3,16}$/;
export const acctPath = name => `accounts/${String(name).toLowerCase()}.json`;
export function checkName(name) {
  if (typeof name !== 'string' || !NAME_RE.test(name)) throw new HttpError(400, 'Names are 3 to 16 letters, numbers, - or _');
  return name;
}
export function checkPassword(pw) {
  if (typeof pw !== 'string' || pw.length < 6 || pw.length > 72) throw new HttpError(400, 'Passwords are 6 to 72 characters');
  return pw;
}
const scrypt = (pw, salt) => new Promise((res, rej) => crypto.scrypt(pw, salt, 32, { N: 16384, r: 8, p: 1 }, (e, k) => e ? rej(e) : res(k)));
export async function hashPassword(pw) { const salt = crypto.randomBytes(16); return { salt: salt.toString('hex'), hash: (await scrypt(pw, salt)).toString('hex') }; }
export async function passwordOk(pw, a) {
  if (typeof pw !== 'string' || !a.salt || !a.hash) return false;
  const k = await scrypt(pw, Buffer.from(a.salt, 'hex')), h = Buffer.from(a.hash, 'hex');
  return k.length === h.length && crypto.timingSafeEqual(k, h);
}
/* a temporary password for a reset: no look-alike letters, easy to read out */
export function tempPassword() { const A = 'abcdefghjkmnpqrstuvwxyz23456789'; let s = ''; for (const b of crypto.randomBytes(10)) s += A[b % A.length]; return s.slice(0, 5) + '-' + s.slice(5); }

/* the game's save, kept to what the game uses: its weapons and spells, and sane numbers */
export const WEAPON_IDS = ['longsword', 'katana', 'dagger', 'dao', 'sickle', 'battleaxe', 'warhammer', 'greatsword', 'reaper', 'pike', 'spear', 'guandao'];
export const SPELL_IDS = ['step', 'wave', 'mend', 'aegis', 'shards', 'upheaval', 'storm', 'sanctum', 'blades', 'stillness', 'singularity', 'starfall', 'judgement'];
const WEAPON_DEFAULT = ['longsword'], SPELL_DEFAULT = ['step', 'wave'];
/* the upgrades a story run carries (see the game's UPGRADES) */
const UPGRADE_IDS = ['vital', 'edge', 'leech', 'hide', 'fleet', 'greed', 'focus', 'arcana', 'mend'];
export function cleanSave(s) {
  s = s && typeof s === 'object' ? s : {};
  const ids = (a, d) => { const v = Array.isArray(a) ? [...new Set(a.filter(x => typeof x === 'string' && (d === SPELL_DEFAULT ? SPELL_IDS : WEAPON_IDS).includes(x)))] : []; return v.length ? v : d; };
  const num = (x, max) => Number.isFinite(+x) ? Math.max(0, Math.min(max, Math.floor(+x))) : 0;
  const owned = ids(s.owned, WEAPON_DEFAULT);
  const run = r => { if (!r || typeof r !== 'object') return null; const m = r.mods && typeof r.mods === 'object' ? r.mods : {}; const mods = {}; for (const k of UPGRADE_IDS) mods[k] = num(m[k], 1000); return { mods, coins: num(r.coins, 1e9) }; };
  return { owned, spells: ids(s.spells, SPELL_DEFAULT), shards: num(s.shards, 1e9), loadout: typeof s.loadout === 'string' && owned.includes(s.loadout) ? s.loadout : owned[0],
    best: num(s.best, 1e6), runs: num(s.runs, 1e9), kills: num(s.kills, 1e12), story: num(s.story, 60),
    storyRun: run(s.storyRun), storyActs: [0, 1, 2, 3, 4, 5].map(i => run(Array.isArray(s.storyActs) ? s.storyActs[i] : null)) };
}
export const newSave = () => cleanSave({});
/* what a player is shown of their own account */
export const pub = a => ({ name: a.name, created: a.created, lastSeen: a.lastSeen, save: a.save, rev: a.rev });

/* ---------------- tokens ---------------- */
function secret() {
  const s = process.env.SESSION_SECRET || '';
  if (s.length < 32) throw new HttpError(503, 'Accounts are not set up on this server yet');
  return s;
}
const b64 = b => Buffer.from(b).toString('base64url');
export function sign(payload) { const body = b64(JSON.stringify(payload)); return body + '.' + b64(crypto.createHmac('sha256', secret()).update(body).digest()); }
export function verify(token) {
  if (typeof token !== 'string' || token.length > 2000) return null;
  const [body, mac] = token.split('.'); if (!body || !mac) return null;
  const want = crypto.createHmac('sha256', secret()).update(body).digest(), got = Buffer.from(mac, 'base64url');
  if (got.length !== want.length || !crypto.timingSafeEqual(got, want)) return null;
  try { const p = JSON.parse(Buffer.from(body, 'base64url').toString()); return p.exp && p.exp < Date.now() ? null : p; } catch (e) { return null; }
}
export const bearer = req => (req.headers.get('authorization') || '').replace(/^Bearer\s+/i, '') || null;

/* ---------------- the developer code: the same code, and the same hash of it, as the game's admin panel ---------------- */
const ADMIN_HASH = 5517020235614333, ADMIN_SEED = 7319;
function adminHash(s, seed) {
  let h1 = 0xdeadbeef ^ seed, h2 = 0x41c6ce57 ^ seed;
  for (let i = 0, ch; i < s.length; i++) { ch = s.charCodeAt(i); h1 = Math.imul(h1 ^ ch, 2654435761); h2 = Math.imul(h2 ^ ch, 1597334677); }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507); h1 ^= Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507); h2 ^= Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return 4294967296 * (2097151 & h2) + (h1 >>> 0);
}
export const devCodeOk = code => typeof code === 'string' && code.length <= 200 && adminHash(code.trim().toLowerCase(), ADMIN_SEED) === ADMIN_HASH;

/* ---------------- http ---------------- */
export const json = (status, obj) => new Response(JSON.stringify(obj), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store', 'x-content-type-options': 'nosniff' } });
export async function body(req) {
  if (req.method !== 'POST') throw new HttpError(405, 'Use POST');
  const t = await req.text(); if (t.length > 65536) throw new HttpError(413, 'Too much data');
  try { const o = JSON.parse(t || '{}'); if (o && typeof o === 'object') return o; } catch (e) { /* fall through */ }
  throw new HttpError(400, 'Bad request');
}
export function fail(e) {
  if (e instanceof HttpError) return json(e.status, { error: e.message, ...(e.extra || {}) });
  console.error(e);
  return json(500, { error: 'Something went wrong on the account server' });
}
/* a small limiter per caller address and per function instance: it slows guessing and floods; the per-account
   lockout on wrong passwords is the firm limit */
const hits = new Map();
export function limit(req, key, max, windowMs) {
  const ip = (req.headers.get('x-forwarded-for') || '').split(',')[0].trim() || req.headers.get('x-real-ip') || 'local';
  const k = key + ':' + ip, now = Date.now(), h = hits.get(k);
  if (!h || h.reset < now) { hits.set(k, { n: 1, reset: now + windowMs }); if (hits.size > 5000) for (const [kk, v] of hits) if (v.reset < now) hits.delete(kk); return; }
  if (++h.n > max) throw new HttpError(429, `Too many tries; wait ${Math.ceil((h.reset - now) / 60000)} min`);
}
export const sleep = ms => new Promise(r => setTimeout(r, ms));
