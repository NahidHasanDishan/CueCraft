// DATABASE: Persistent JSON Store (100% compatible with Render.com & local Node.js)
const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');

const DATA_DIR = path.join(__dirname, '..', 'data');
const DB_FILE = path.join(DATA_DIR, 'cuecraft_db.json');

let memoryCache = null;

async function load() {
  if (memoryCache) {
    return JSON.parse(JSON.stringify(memoryCache));
  }
  if (fs.existsSync(DB_FILE)) {
    const raw = fs.readFileSync(DB_FILE, 'utf8');
    memoryCache = JSON.parse(raw);
    return JSON.parse(JSON.stringify(memoryCache));
  }
  return null;
}

async function save(db) {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  // Hash any plaintext passwords with bcryptjs just like PostgreSQL mode
  if (Array.isArray(db.users)) {
    db.users.forEach(u => {
      if (u.password && !u.password.startsWith('$2')) {
        u.password = bcrypt.hashSync(u.password, 10);
      }
    });
  }
  memoryCache = JSON.parse(JSON.stringify(db));
  fs.writeFileSync(DB_FILE, JSON.stringify(memoryCache, null, 2), 'utf8');
}

async function init(seed) {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(DB_FILE)) {
    await save(seed());
  } else {
    await load();
  }
}

async function close() {
  return Promise.resolve();
}

module.exports = { load, save, init, close };