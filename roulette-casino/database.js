// Client-side account database for the roulette game.
// Persists accounts (username + balance) in localStorage.

(function () {
  const DB_KEY = 'roulette_db_v1';
  const CURRENT_USER_KEY = 'roulette_current_user';
  const STARTING_BALANCE = 1000;

  function loadDb() {
    const raw = localStorage.getItem(DB_KEY);
    return raw ? JSON.parse(raw) : { users: {} };
  }

  function saveDb(db) {
    localStorage.setItem(DB_KEY, JSON.stringify(db));
  }

  function userExists(username) {
    const db = loadDb();
    return Object.prototype.hasOwnProperty.call(db.users, username);
  }

  function createUser(username) {
    const name = username.trim();
    if (!name) throw new Error('Bitte einen Benutzernamen eingeben.');
    const db = loadDb();
    if (db.users[name]) throw new Error('Benutzer existiert bereits.');
    db.users[name] = { balance: STARTING_BALANCE };
    saveDb(db);
    return db.users[name];
  }

  function getUser(username) {
    const db = loadDb();
    return db.users[username] || null;
  }

  function setBalance(username, balance) {
    const db = loadDb();
    if (!db.users[username]) return;
    db.users[username].balance = balance;
    saveDb(db);
  }

  function getAllUsernames() {
    return Object.keys(loadDb().users);
  }

  function setCurrentUser(username) {
    localStorage.setItem(CURRENT_USER_KEY, username);
  }

  function getCurrentUser() {
    return localStorage.getItem(CURRENT_USER_KEY);
  }

  function logout() {
    localStorage.removeItem(CURRENT_USER_KEY);
  }

  window.RouletteDB = {
    STARTING_BALANCE,
    userExists,
    createUser,
    getUser,
    setBalance,
    getAllUsernames,
    setCurrentUser,
    getCurrentUser,
    logout
  };
})();
