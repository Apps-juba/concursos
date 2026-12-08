// Execute setup() uma vez e implante como "App da Web"
const SS = () => SpreadsheetApp.getActive();
function setup() {
  ['Usuarios','Dados'].forEach(n => SS().getSheetByName(n) || SS().insertSheet(n));
  if (!findUser('admin')) addUser('admin', '1503');
}
function hash(s) {
  return Utilities.base64Encode(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, s));
}
function users() { return SS().getSheetByName('Usuarios'); }
function findUser(u) {
  const rows = users().getDataRange().getValues();
  const i = rows.findIndex(r => String(r[0]) === u);
  return i < 0 ? null : { row: i + 1, name: u, salt: rows[i][1], hash: rows[i][2], token: rows[i][3] };
}
function addUser(u, p) {
  if (!/^[a-z][a-z0-9_.]{2,29}$/.test(u) || String(p).length < 4) throw Error('Usuário (minúsculas, 3+) ou senha (4+) inválidos');
  if (findUser(u)) throw Error('Usuário já existe');
  const salt = Utilities.getUuid();
  users().appendRow([u, salt, hash(salt + p), '']);
}
function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    return out({ ok: true, data: handle(JSON.parse(e.postData.contents)) });
  } catch (err) {
    return out({ ok: false, error: err.message });
  } finally { lock.releaseLock(); }
}
function out(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function handle(q) {
  const u = findUser(String(q.user));
  if (q.action === 'login') {
    const cache = CacheService.getScriptCache(), key = 'f_' + q.user, n = Number(cache.get(key) || 0);
    if (n >= 5) throw Error('Muitas tentativas. Aguarde 10 minutos');
    if (!u || hash(u.salt + q.pass) !== u.hash) { cache.put(key, String(n + 1), 600); throw Error('Usuário ou senha incorretos'); }
    const token = u.token || Utilities.getUuid();
    users().getRange(u.row, 4).setValue(token);
    return { token };
  }
  if (!u || !q.token || q.token !== u.token) throw Error('Sessão expirada');
  const sh = SS().getSheetByName('Dados');
  const rows = sh.getLastRow() ? sh.getDataRange().getValues() : [];
  const mine = r => r[1] === u.name;
  switch (q.action) {
    case 'list': return rows.filter(mine).map(r => JSON.parse(r[2]));
    case 'save': {
      const add = [];
      q.items.forEach(o => {
        const json = JSON.stringify(o);
        if (json.length > 49000) throw Error('Texto grande demais');
        const i = rows.findIndex(r => r[0] === o.id && mine(r));
        if (i >= 0) sh.getRange(i + 1, 3).setValue(json);
        else add.push([String(o.id).replace(/[^\w-]/g, ''), u.name, json]);
      });
      if (add.length) sh.getRange(sh.getLastRow() + 1, 1, add.length, 3).setValues(add);
      return true;
    }
    case 'del': {
      const ids = new Set([q.id]), all = rows.filter(mine).map(r => JSON.parse(r[2]));
      for (let k = 0; k < 2; k++) all.forEach(o => { if (ids.has(o.parent)) ids.add(o.id); });
      for (let i = rows.length - 1; i >= 0; i--) if (mine(rows[i]) && ids.has(rows[i][0])) sh.deleteRow(i + 1);
      return true;
    }
    case 'upload': {
      if (!/^(image\/|application\/pdf$)/.test(q.mime)) throw Error('Envie foto ou PDF');
      const f = DriveApp.createFile(Utilities.newBlob(Utilities.base64Decode(q.data), q.mime, q.name));
      f.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
      return { url: f.getUrl() };
    }
    case 'newUser':
      if (u.name !== 'admin') throw Error('Somente o admin');
      addUser(q.name, q.pass); return true;
    case 'password': {
      if (String(q.pass).length < 4) throw Error('Mínimo de 4 caracteres');
      users().getRange(u.row, 3, 1, 2).setValues([[hash(u.salt + q.pass), '']]); return true;
    }
  }
  throw Error('Ação inválida');
}
