/**
 * data.js — shared data layer (localStorage)
 * All pages import this to read/write gifts, guests, and config.
 */

const DB_KEY = 'luisa_festa_db';

const DEFAULT_DATA = {
  config: {
    partyDate:   '20 de Julho de 2025',
    partyTime:   '14h00',
    partyPlace:  'A definir',
    pixKey:      '',
    pixOwner:    '',
    pixKeyType:  'celular',
    heroTitle:   'Luísa',
    heroSubtitle:'Venha celebrar com a gente o primeiro ano de vida da nossa pequena princesa! 🌸',
    adminUser:   'admin',
    adminPass:   'luisa2025',
  },
  gifts: [
    { id: 1,  icon: '🧸', name: 'Ursinho de Pelúcia Grande',         desc: 'Macio e fofo, perfeito para abraços!',           price: 120, image: '', chosen: false, chosenBy: '' },
    { id: 2,  icon: '🎠', name: 'Cavalinho de Balanço',              desc: 'Para as primeiras aventuras da Luísa.',          price: 250, image: '', chosen: false, chosenBy: '' },
    { id: 3,  icon: '📚', name: 'Coleção de Livrinhos',              desc: '5 livros de histórias para bebê.',               price: 90,  image: '', chosen: false, chosenBy: '' },
    { id: 4,  icon: '🎵', name: 'Chocalho Musical',                  desc: 'Sons suaves que acalmam e encantam.',            price: 60,  image: '', chosen: false, chosenBy: '' },
    { id: 5,  icon: '🛁', name: 'Kit Banho Divertido',               desc: 'Patinhos, bolinhas e espumas coloridas.',        price: 80,  image: '', chosen: false, chosenBy: '' },
    { id: 6,  icon: '🎀', name: 'Caixa de Roupinhas',                desc: 'Conjuntos fofos tamanho 12–18 meses.',           price: 180, image: '', chosen: false, chosenBy: '' },
    { id: 7,  icon: '🧩', name: 'Tapete de Atividades',              desc: 'Estimulação sensorial com muito colorido.',      price: 150, image: '', chosen: false, chosenBy: '' },
    { id: 8,  icon: '🎈', name: 'Mesa de Atividades',                desc: 'Para explorar, descobrir e aprender.',           price: 320, image: '', chosen: false, chosenBy: '' },
    { id: 9,  icon: '🌟', name: 'Mobile Musical',                    desc: 'Estrelas e músicas para o bercinho.',            price: 100, image: '', chosen: false, chosenBy: '' },
    { id: 10, icon: '🏖️', name: 'Kit Praia Bebê',                    desc: 'Barraquinha, tapete e brinquedos de areia.',     price: 140, image: '', chosen: false, chosenBy: '' },
    { id: 11, icon: '🦆', name: 'Banheira Inflável',                 desc: 'Segura e divertida para o banho.',               price: 110, image: '', chosen: false, chosenBy: '' },
    { id: 12, icon: '💜', name: 'Surpresa da Mamãe (qualquer valor)',desc: 'Contribua com o valor que quiser!',              price: 50,  image: '', chosen: false, chosenBy: '' },
  ],
  guests: [],
};

// ── CRUD helpers ─────────────────────────────────────────────────

function dbLoad() {
  try {
    const raw = localStorage.getItem(DB_KEY);
    if (!raw) return JSON.parse(JSON.stringify(DEFAULT_DATA));
    const stored = JSON.parse(raw);
    // merge config defaults in case new keys added later
    stored.config = Object.assign({}, DEFAULT_DATA.config, stored.config);
    return stored;
  } catch (e) {
    return JSON.parse(JSON.stringify(DEFAULT_DATA));
  }
}

function dbSave(data) {
  localStorage.setItem(DB_KEY, JSON.stringify(data));
}

// Gifts
function getGifts()           { return dbLoad().gifts; }
function getGift(id)          { return dbLoad().gifts.find(g => g.id === id); }

function saveGift(gift) {
  const db = dbLoad();
  const idx = db.gifts.findIndex(g => g.id === gift.id);
  if (idx > -1) db.gifts[idx] = gift;
  else {
    gift.id = Date.now();
    db.gifts.push(gift);
  }
  dbSave(db);
}

function deleteGift(id) {
  const db = dbLoad();
  db.gifts = db.gifts.filter(g => g.id !== id);
  dbSave(db);
}

function markGiftChosen(id, chosenBy) {
  const db = dbLoad();
  const g = db.gifts.find(g => g.id === id);
  if (g) { g.chosen = true; g.chosenBy = chosenBy; }
  dbSave(db);
}

// Guests
function getGuests()     { return dbLoad().guests; }

function addGuest(guest) {
  const db = dbLoad();
  guest.id = Date.now();
  guest.ts = new Date().toISOString();
  db.guests.push(guest);
  dbSave(db);
}

function deleteGuest(id) {
  const db = dbLoad();
  db.guests = db.guests.filter(g => g.id !== id);
  dbSave(db);
}

// Config
function getConfig()          { return dbLoad().config; }
function saveConfig(config)   { const db = dbLoad(); db.config = config; dbSave(db); }

// Auth (simple, client-side only — for a real app use a backend)
function checkLogin(user, pass) {
  const c = getConfig();
  return user === c.adminUser && pass === c.adminPass;
}

function isAdminLoggedIn() {
  return sessionStorage.getItem('luisa_admin') === 'true';
}
function setAdminLoggedIn(v) {
  if (v) sessionStorage.setItem('luisa_admin', 'true');
  else sessionStorage.removeItem('luisa_admin');
}

// Toast helper (shared)
function showToast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  setTimeout(() => el.classList.remove('show'), 2800);
}

// Format currency
function brl(n) {
  return 'R$ ' + Number(n).toFixed(2).replace('.', ',');
}
