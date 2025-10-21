// Minimal client-side auth using localStorage. Not secure for production.
(function () {
  function readUsers() {
    try {
      return JSON.parse(localStorage.getItem('users') || '[]');
    } catch (e) {
      return [];
    }
  }

  function writeUsers(users) {
    localStorage.setItem('users', JSON.stringify(users));
  }

  function hash(pw) {
    // trivial hash — just to avoid storing plain text; not secure
    let h = 0;
    for (let i = 0; i < pw.length; i++) h = ((h << 5) - h) + pw.charCodeAt(i);
    return String(h >>> 0);
  }

  window.signup = function ({ name, email, password }) {
    if (!email || !password || !name) return { success: false, message: 'All fields required' };
    const users = readUsers();
    if (users.find(u => u.email === email)) return { success: false, message: 'Email already registered' };
    users.push({ name, email, passwordHash: hash(password), createdAt: Date.now() });
    writeUsers(users);
    return { success: true };
  };

  window.login = function ({ email, password }) {
    if (!email || !password) return { success: false, message: 'Email and password required' };
    const users = readUsers();
    const user = users.find(u => u.email === email);
    if (!user) return { success: false, message: 'No account for this email' };
    if (user.passwordHash !== hash(password)) return { success: false, message: 'Incorrect password' };
    // Save current session
    localStorage.setItem('session', JSON.stringify({ email: user.email, name: user.name, loggedAt: Date.now() }));
    return { success: true };
  };

  window.logout = function () {
    localStorage.removeItem('session');
  };

  window.getCurrentUser = function () {
    try { return JSON.parse(localStorage.getItem('session')); } catch (e) { return null; }
  };

})();
