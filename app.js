"use strict";

var page = document.body.getAttribute("data-page");
var user;
var topicsPage = page === "topic" || page === "insights";
var workspace = page === "dashboard" || topicsPage || page === "settings";
var params = new URLSearchParams(window.location.search);
var reportOrigin = params.get("from") || "";
var brand = '<a class="brand" href="index.html" aria-label="Sociq home">Sociq</a>';

function byId(id) {
  return document.getElementById(id);
}

function formatNumber(number) {
  return number.toLocaleString("en-US");
}

function formatCompact(number) {
  if (number < 1000) return formatNumber(number);
  return (number / 1000).toFixed(1) + "K";
}

function formatDay(date) {
  return new Date(date + "T00:00:00Z").toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" });
}

function formatRange(start, end) {
  return formatDay(start) + "–" + formatDay(end) + ", " + end.slice(0, 4);
}

function safe(value) {
  var element = document.createElement("span");
  element.textContent = value;
  return element.innerHTML.replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

function message(id, text, good) {
  var element = byId(id);
  element.textContent = text;
  element.className = good ? "form-feedback good" : "form-feedback";
  element.hidden = !text;
}

function initials(name) {
  var words = name.split(" ");
  var last = words.length > 1 ? words[words.length - 1].charAt(0) : "";
  return (words[0].charAt(0) + last).toUpperCase();
}

function watchPasswords() {
  var buttons = document.querySelectorAll("[data-password]");
  for (var index = 0; index < buttons.length; index++) {
    buttons[index].onclick = function () {
      var input = byId(this.getAttribute("data-password"));
      var show = input.type === "password";
      input.type = show ? "text" : "password";
      this.textContent = show ? "Hide" : "Show";
      this.setAttribute("aria-pressed", show);
      this.setAttribute("aria-label", show ? "Hide password" : "Show password");
    };
  }
}

function showAuth() {
  var form = byId("auth-form");
  var demo = byId("demo-login");
  watchPasswords();
  form.onsubmit = function (event) {
    event.preventDefault();
    var email = byId("email").value;
    var password = byId("password").value;
    var button = this.querySelector("button[type=submit]");
    var signingIn;
    message("auth-feedback", "");
    if (page === "register") {
      if (!byId("name").value.trim()) {
        message("auth-feedback", "Enter your name.");
        return;
      }
      if (password !== byId("confirm").value) {
        message("auth-feedback", "The passwords must match.");
        return;
      }
      signingIn = sociqAccounts.register(byId("name").value, email, password);
    } else {
      signingIn = sociqAccounts.login(email, password);
    }
    button.disabled = true;
    if (demo) demo.disabled = true;
    signingIn.then(goToDashboard).catch(function (error) {
      message("auth-feedback", error.message);
      button.disabled = false;
      if (demo) demo.disabled = false;
    });
  };
  if (demo) {
    demo.onclick = function () {
      demo.disabled = true;
      form.querySelector("button[type=submit]").disabled = true;
      sociqAccounts.demo().then(goToDashboard).catch(function (error) {
        message("auth-feedback", error.message);
        demo.disabled = false;
        form.querySelector("button[type=submit]").disabled = false;
      });
    };
  }
}

function goToDashboard() {
  window.location.href = "dashboard.html";
}

function logout() {
  sociqAccounts.logout();
  window.location.replace("index.html");
}

function dashboardLink(state) {
  var source = new URLSearchParams(state);
  var filters = new URLSearchParams();
  var names = ["q", "from", "to", "platform"];
  for (var index = 0; index < names.length; index++) {
    var value = source.get(names[index]);
    if (value) filters.set(names[index], value);
  }
  var query = filters.toString() ? "?" + filters.toString() : "";
  var section = source.get("section") === "trending" ? "#trending" : "";
  return "dashboard.html" + query + section;
}

function topicLink(destination, topic, state) {
  var query = new URLSearchParams();
  query.set("id", topic.id);
  if (state) query.set("from", state);
  return destination + ".html?" + query.toString();
}

function currentDashboardState(section) {
  var state = new URLSearchParams(window.location.search);
  if (section) state.set("section", section);
  return state.toString();
}

function sideLink(label, icon, href, active, id) {
  return '<a id="' + id + '" class="side-link' + (active ? ' active" aria-current="page' : '') + '" href="' + safe(href) +
    '"><span class="side-icon" aria-hidden="true">' + icon + '</span>' + label + '</a>';
}

function mountWorkspace() {
  var onTrending = page === "dashboard" && window.location.hash === "#trending";
  var heading = { dashboard: "Dashboard", topic: "Topic Analysis", insights: "Digital Insights", settings: "Settings" };
  var dashboard = dashboardLink(topicsPage ? reportOrigin : "");
  var displayName = safe(user.name);
  var avatar = safe(initials(user.name));
  var notices = "";
  if (user.preferences.trendNotices) {
    notices += '<p><a href="dashboard.html#trending">View trending topics</a> for the latest sample date.</p>';
  }
  if (user.preferences.sampleNotices) notices += "<p>Sample data through " + formatDay(sociqData.lastDate) + ", 2026.</p>";
  if (!notices) notices = "<p>Workspace notifications are off.</p>";
  byId("workspace-nav").innerHTML =
    '<aside class="sidebar" id="sidebar">' + brand + '<p class="sidebar-label">Workspace</p><nav class="side-links" aria-label="Workspace">' +
    sideLink("Dashboard", "▦", dashboard, (page === "dashboard" && !onTrending) || topicsPage, "nav-dashboard") +
    sideLink("Trending topics", "↗", dashboardLink(page === "dashboard" ? currentDashboardState("trending") : "section=trending"), onTrending, "nav-trending") +
    sideLink("Settings", "⚙", "settings.html", page === "settings", "nav-settings") +
    '</nav><div class="side-footer"><p class="sample-label"><span class="signal"></span> Sample data</p>' +
    '<a class="side-account" href="settings.html"><span class="avatar" aria-hidden="true">' + avatar +
    '</span><span class="account-name"><strong>' + displayName + '</strong><small>Profile settings</small></span></a></div></aside>' +
    '<header class="app-bar"><div class="app-bar-inner"><button class="btn btn-outline mobile-menu" id="menu" type="button" aria-expanded="false" aria-controls="sidebar">Menu</button>' +
    brand.replace('class="brand"', 'class="brand mobile-brand"') +
    '<div class="breadcrumb"><span>Workspace</span><span aria-hidden="true">/</span><strong>' + heading[page] + '</strong></div>' +
    '<div class="app-actions"><details><summary class="notice-button" aria-label="Notifications">Alerts</summary>' +
    '<div class="notice-box"><strong>Notifications</strong>' + notices + '</div></details>' +
    '<a class="avatar" href="settings.html" aria-label="Profile settings for ' + displayName + '">' + avatar + '</a></div></div></header>';
  byId("menu").onclick = function () {
    var open = byId("sidebar").classList.toggle("open");
    this.setAttribute("aria-expanded", open);
  };
}

function addPlatforms(select) {
  for (var id in sociqData.platforms) {
    var option = document.createElement("option");
    option.value = id;
    option.textContent = sociqData.platforms[id];
    select.appendChild(option);
  }
}

function showDashboard() {
  var form = byId("search-form");
  byId("welcome").textContent = "Welcome, " + user.name.split(" ")[0] + ". Explore the latest sample discussions.";
  byId("dataset-range").textContent = formatRange(sociqData.firstDate, sociqData.lastDate);
  byId("trending-date").textContent = formatDay(sociqData.lastDate);
  addPlatforms(byId("platform-filter"));

  function readFilters() {
    return {
      q: form.elements.q.value.trim(),
      from: form.elements.from.value,
      to: form.elements.to.value,
      platform: form.elements.platform.value
    };
  }

  function updateSearch() {
    var filters = readFilters();
    message("search-feedback", "");
    if (filters.from && filters.to && filters.from > filters.to) {
      message("search-feedback", "The end date must be on or after the start date.");
      return;
    }
    var query = new URLSearchParams();
    for (var key in filters) {
      if (filters[key]) query.set(key, filters[key]);
    }
    var state = query.toString();
    window.history.replaceState(null, "", dashboardLink(state));
    renderResults(filters, state);
    renderTrending();
    mountWorkspace();
  }

  function renderTrending() {
    var topics = sociqData.trending();
    var cards = "";
    for (var index = 0; index < topics.length; index++) {
      var item = topics[index];
      var sign = item.change >= 0 ? "+" : "−";
      var trendClass = item.change >= 0 ? "trend-up" : "trend-down";
      var href = topicLink("topic", item, currentDashboardState("trending"));
      cards += '<a class="panel topic-card" href="' + safe(href) + '"><div class="card-top">' +
        '<span class="tag tag-' + (item.color || "slate") + '">' + safe(item.category) + '</span>' +
        '<span class="' + trendClass + '" title="Discussion change since previous day">' + sign + Math.abs(item.change) + '%</span></div>' +
        '<h3>' + safe(item.name) + '</h3><p>' + safe(item.description) + '</p>' +
        '<div class="card-facts"><strong>' + formatNumber(item.recent.volume) + '</strong> discussions · <strong>' +
        formatNumber(item.recent.engagement) + '</strong> interactions</div>' +
        '<div class="card-foot"><time datetime="' + sociqData.lastDate + '">' + formatDay(sociqData.lastDate) +
        '</time><span>Topic analysis</span></div></a>';
    }
    byId("topics").innerHTML = cards;
  }

  function renderResults(filters, state) {
    var results = sociqData.search(filters);
    var cards = "";
    var total = 0;
    for (var index = 0; index < results.length; index++) {
      var item = results[index];
      var match = item.matches[0];
      var href = topicLink("topic", item.topic, state);
      total += item.matches.length;
      cards += '<a class="panel result-card" href="' + safe(href) + '"><div><h3>' + safe(item.topic.name) +
        '</h3><p>' + safe(match.text) + '</p><p>' + safe(sociqData.platforms[match.platform]) + ' · ' + formatDay(match.date) +
        '</p></div><span class="quiet-tag">' + item.matches.length + (item.matches.length === 1 ? " match" : " matches") + '</span></a>';
    }
    byId("search-results").hidden = false;
    byId("results-count").textContent = total + (total === 1 ? " matching sample discussion" : " matching sample discussions") +
      " across " + results.length + (results.length === 1 ? " topic" : " topics");
    byId("results-list").innerHTML = cards || '<div class="panel empty"><h3>No matching discussions</h3><p>Try a different keyword, date range, or platform.</p></div>';
  }

  var hasFilters = params.has("q") || params.has("from") || params.has("to") || params.has("platform");
  form.elements.q.value = params.get("q") || "";
  form.elements.from.value = params.get("from") || "";
  form.elements.to.value = params.get("to") || "";
  form.elements.platform.value = hasFilters ? params.get("platform") || "" : user.preferences.platform;
  if (hasFilters) renderResults(readFilters(), window.location.search.slice(1));
  renderTrending();
  form.onsubmit = function (event) {
    event.preventDefault();
    updateSearch();
  };
  byId("clear-search").onclick = function () {
    form.reset();
    form.elements.platform.value = "";
    window.history.replaceState(null, "", "dashboard.html");
    byId("search-results").hidden = true;
    message("search-feedback", "");
    renderTrending();
    mountWorkspace();
    form.elements.q.focus();
  };
  window.onhashchange = mountWorkspace;
}

function showReport() {
  var root = byId(page + "-content");
  var topic = sociqData.topic(params.get("id"));
  if (!topic) {
    root.innerHTML = '<section class="panel empty"><h1>Topic unavailable</h1><p>Choose a sample topic from the dashboard.</p>' +
      '<a class="btn btn-primary" href="' + safe(dashboardLink(reportOrigin)) + '">Back to Dashboard</a></section>';
    return;
  }
  document.title = topic.name + " · " + (page === "topic" ? "Topic Analysis" : "Digital Insights") + " · Sociq";
  if (page === "topic") showTopic(topic, reportOrigin, root);
  else showInsights(topic, reportOrigin, root);
}

function showSettings() {
  var profile = byId("profile-form");
  var password = byId("password-form");
  var preferences = byId("preferences-form");
  addPlatforms(byId("settings-platform"));

  function showProfile() {
    byId("settings-avatar").textContent = initials(user.name);
    byId("settings-identity").textContent = user.name + " · " + user.email;
    profile.elements.name.value = user.name;
    profile.elements.email.value = user.email;
    profile.elements.bio.value = user.bio;
  }

  showProfile();
  watchPasswords();
  preferences.elements.platform.value = user.preferences.platform;
  preferences.elements["trend-notices"].checked = user.preferences.trendNotices;
  preferences.elements["sample-notices"].checked = user.preferences.sampleNotices;
  profile.onsubmit = function (event) {
    event.preventDefault();
    try {
      user = sociqAccounts.updateProfile(profile.elements.name.value, profile.elements.email.value, profile.elements.bio.value);
      showProfile();
      mountWorkspace();
      message("profile-feedback", "Profile saved.", true);
    } catch (error) {
      message("profile-feedback", error.message);
    }
  };
  password.onsubmit = function (event) {
    event.preventDefault();
    var button = password.querySelector("button[type=submit]");
    var next = byId("new").value;
    if (next !== byId("confirm").value) {
      message("password-feedback", "The new passwords must match.");
      return;
    }
    button.disabled = true;
    sociqAccounts.updatePassword(byId("current").value, next).then(function () {
      password.reset();
      message("password-feedback", "Password updated.", true);
      button.disabled = false;
    }).catch(function (error) {
      message("password-feedback", error.message);
      button.disabled = false;
    });
  };
  preferences.onsubmit = function (event) {
    event.preventDefault();
    try {
      user = sociqAccounts.updatePreferences({
        platform: preferences.elements.platform.value,
        trendNotices: preferences.elements["trend-notices"].checked,
        sampleNotices: preferences.elements["sample-notices"].checked
      });
      mountWorkspace();
      message("preferences-feedback", "Preferences saved.", true);
    } catch (error) {
      message("preferences-feedback", error.message);
    }
  };
  document.querySelector("[data-logout]").onclick = logout;
}

if (workspace) {
  user = sociqAccounts.current();
  if (!user) {
    window.location.replace("login.html");
  } else {
    document.body.hidden = false;
    mountWorkspace();
    if (page === "dashboard") showDashboard();
    if (topicsPage) showReport();
    if (page === "settings") showSettings();
  }
  window.onpageshow = function (event) {
    if (event.persisted && !sociqAccounts.current()) window.location.replace("login.html");
  };

} else {
  showAuth();
}
