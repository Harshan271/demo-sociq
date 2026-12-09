"use strict";

// These accounts belong to this browser. The demo has no account server.
var sociqAccounts = {
  usersKey: "sociq.accounts.v1",
  sessionKey: "sociq.session.v1",
  demoEmail: "demo@sociq.example",
  demoPassword: "SociqDemo26",

  users: function () {
    return JSON.parse(localStorage.getItem(this.usersKey) || "[]");
  },

  find: function (users, field, value) {
    for (var i = 0; i < users.length; i++) {
      if (users[i][field] === value) return users[i];
    }
  },

  current: function () {
    return this.find(this.users(), "id", sessionStorage.getItem(this.sessionKey));
  },

  login: function (email, password) {
    var store = this;
    var account = this.find(this.users(), "email", email.trim().toLowerCase());
    return this.passwordCode(account ? account.id : "unknown", password).then(function (code) {
      if (!account || account.code !== code) throw new Error("The email address or password is incorrect.");
      sessionStorage.setItem(store.sessionKey, account.id);
    });
  },

  logout: function () {
    sessionStorage.removeItem(this.sessionKey);
  },

  demo: function () {
    var account = this.find(this.users(), "id", "demo");
    if (account) {
      sessionStorage.setItem(this.sessionKey, "demo");
      return Promise.resolve();
    }
    return this.register("Morgan Lee", this.demoEmail, this.demoPassword, "demo");
  },

  register: function (name, email, password, demoId) {
    var store = this;
    var id = demoId || window.crypto.randomUUID();
    email = email.trim().toLowerCase();
    return this.passwordCode(id, password).then(function (code) {
      var users = store.users();
      if ((email === store.demoEmail && !demoId) || store.find(users, "email", email)) {
        throw new Error("An account already uses this email address.");
      }
      users.push({
        id: id, name: name.trim(), email: email, bio: "", code: code,
        preferences: { platform: "", trendNotices: true, sampleNotices: true }
      });
      localStorage.setItem(store.usersKey, JSON.stringify(users));
      sessionStorage.setItem(store.sessionKey, id);
    });
  },

  updateProfile: function (name, email, bio) {
    var users = this.users();
    var account = this.find(users, "id", sessionStorage.getItem(this.sessionKey));
    email = email.trim().toLowerCase();
    var existing = this.find(users, "email", email);
    if (!name.trim()) throw new Error("Enter your name.");
    if ((email === this.demoEmail && account.id !== "demo") || (existing && existing.id !== account.id)) {
      throw new Error("An account already uses this email address.");
    }
    account.name = name.trim();
    account.email = email;
    account.bio = bio.trim();
    localStorage.setItem(this.usersKey, JSON.stringify(users));
    return account;
  },

  updatePreferences: function (preferences) {
    var users = this.users();
    var account = this.find(users, "id", sessionStorage.getItem(this.sessionKey));
    account.preferences = preferences;
    localStorage.setItem(this.usersKey, JSON.stringify(users));
    return account;
  },

  updatePassword: function (oldPassword, newPassword) {
    var store = this;
    var account = this.current();
    return this.passwordCode(account.id, oldPassword).then(function (oldCode) {
      if (oldCode !== account.code) throw new Error("The current password is incorrect.");
      return store.passwordCode(account.id, newPassword);
    }).then(function (newCode) {
      var users = store.users();
      var saved = store.find(users, "id", account.id);
      if (saved.code !== account.code) throw new Error("The password has changed. Try again.");
      saved.code = newCode;
      localStorage.setItem(store.usersKey, JSON.stringify(users));
    });
  },

  // Use a browser method so the sample password is not stored as readable text.
  passwordCode: function (id, password) {
    var text = new TextEncoder().encode(id + ":" + password);
    return window.crypto.subtle.digest("SHA-256", text).then(function (buffer) {
      var bytes = new Uint8Array(buffer);
      var code = "";
      for (var i = 0; i < bytes.length; i++) {
        code += ("0" + bytes[i].toString(16)).slice(-2);
      }
      return code;
    });
  }
};
