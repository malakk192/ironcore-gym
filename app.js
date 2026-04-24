(function () {
  "use strict";

  var STORAGE_KEY = "ironcore_gym_v1";
  var SESSION_KEY = "ironcore_session_v1";

  var ADMIN_USER = "admin";
  var ADMIN_PASS = "gym123";

  var TRAINER_SEED = [
    { id: "T1", name: "Omar El-Shenawy", age: 34, schedule: "Sun–Thu: 09:00–15:00", employmentType: "Full-time", rating: 5 },
    { id: "T2", name: "Karim Adel", age: 29, schedule: "Mon–Fri: 16:00–22:00", employmentType: "Part-time", rating: 4 },
    { id: "T3", name: "Noura Fathi", age: 31, schedule: "Sat–Wed: 10:00–18:00", employmentType: "Full-time", rating: 5 },
    { id: "T4", name: "Mahmoud Galal", age: 40, schedule: "Daily: 06:00–12:00", employmentType: "Full-time", rating: 4 },
    { id: "T5", name: "Hana Rizk", age: 27, schedule: "Tue–Sat: 14:00–21:00", employmentType: "Part-time", rating: 4 },
    { id: "T6", name: "Tarek Oraby", age: 36, schedule: "Sun–Thu: 17:00–23:00", employmentType: "Full-time", rating: 3 },
    { id: "T7", name: "Salma Wahba", age: 28, schedule: "Mon, Wed, Fri: 08:00–14:00", employmentType: "Part-time", rating: 5 },
    { id: "T8", name: "Bassem Zaki", age: 33, schedule: "Sat–Thu: 18:00–23:00", employmentType: "Full-time", rating: 4 }
  ];

  var SUB_TYPES = ["Basic", "Premium", "Platinum", "Student"];

  var FIRST_M = [
    "Ahmed", "Mohamed", "Mahmoud", "Ali", "Hassan", "Hussein", "Omar", "Youssef", "Ibrahim", "Khaled",
    "Tarek", "Amr", "Karim", "Mostafa", "Hany", "Waleed", "Sherif", "Ehab", "Mina", "Bishoy",
    "Peter", "Samuel", "Fady", "Nader", "Ashraf", "Sayed", "Gamal", "Nabil", "Ramadan", "Adel",
    "Farid", "Salah", "Hamdy", "Essam", "Ziad", "Bassem", "Hossam", "Islam", "Shady", "Walid",
    "Sameh", "Emad", "Medhat", "Ramy", "Yasser", "Ayman", "Moataz", "Seif", "Tamer", "Anas"
  ];
  var FIRST_F = [
    "Nour", "Yasmin", "Mariam", "Fatma", "Hana", "Salma", "Layla", "Dina", "Heba", "Ghada",
    "Rania", "Nada", "Yara", "Sara", "Aya", "Reem", "Dalia", "Mona", "Shimaa", "Eman",
    "Nesrine", "Hager", "Farida", "Lamia", "Ola", "Doaa", "Engy", "Nehal", "Karima", "Amira",
    "Hend", "Wafaa", "Noha", "Rasha", "Sally", "Mai", "Zeinab", "Habiba", "Rowan", "Malak",
    "Jana", "Lina", "Tasneem", "Hadeer", "Salwa", "Ingy", "Mirna", "Nourhan", "Basma", "Shereen"
  ];
  var LAST = [
    "Hassan", "Ibrahim", "Mahmoud", "Ali", "Farouk", "Abdallah", "El-Sayed", "Soliman", "Mansour", "Fouad",
    "Gaber", "Mohsen", "Osman", "Shokry", "Khalil", "Nagy", "Zaki", "Selim", "Rizk", "Amin",
    "Ramadan", "Awad", "Morad", "Ezzeldine", "El-Sherif", "Abdelrahman", "Hamza", "El-Masry", "Hamed", "Galal",
    "Salem", "Yassin", "Tawfik", "Anwar", "Badawi", "El-Gendy", "Fahim", "Lotfy", "Mamdouh", "Nosseir",
    "Oraby", "Sedky", "Wahba", "Zahran", "El-Din", "Bahr", "El-Akkad", "Ashour", "Bastawros", "Gerges",
    "Fahmy", "Hegazy", "Ismail", "Kamel", "Labib", "Mousa", "Nashat", "Okasha", "Qassem", "Roushdy"
  ];

  function padId(n) {
    return "M" + String(n).padStart(4, "0");
  }

  function buildMembers() {
    var list = [];
    var trainerNames = TRAINER_SEED.map(function (t) { return t.name; });
    var today = new Date();
    var i, gender, fn, ln, name, start, end, daysLen, sub, trainer, age, visits;
    for (i = 0; i < 90; i += 1) {
      gender = i % 2 === 0 ? "Male" : "Female";
      fn = gender === "Male" ? FIRST_M[i % FIRST_M.length] : FIRST_F[i % FIRST_F.length];
      ln = LAST[(i * 17 + 7) % LAST.length];
      name = fn + " " + ln;
      sub = SUB_TYPES[i % SUB_TYPES.length];
      trainer = trainerNames[i % trainerNames.length];
      age = 18 + (i * 3) % 38;
      visits = (i * 13) % 220;
      daysLen = 30 + (i % 4) * 30;
      start = new Date(today);
      start.setDate(start.getDate() - (i % 5) * 20 - (i % 7));
      end = new Date(start);
      end.setDate(end.getDate() + daysLen);
      if (i % 11 === 0) {
        end = new Date(today);
        end.setDate(end.getDate() - 5 - (i % 3));
      }
      if (i % 17 === 0) {
        start = new Date(today);
        start.setDate(start.getDate() + 3);
        end = new Date(start);
        end.setDate(end.getDate() + 30);
      }
      list.push({
        id: padId(i + 1),
        name: name,
        age: age,
        gender: gender,
        subscriptionType: sub,
        trainerName: trainer,
        visitCount: visits,
        startDate: formatDateISO(start),
        endDate: formatDateISO(end),
        inbodyNote: i % 5 === 0
          ? "Next scan scheduled: " + formatDisplayDate(addDays(today, 7))
          : "Last scan: " + formatDisplayDate(addDays(today, -(i % 20))) + " — within healthy range."
      });
    }
    return list;
  }

  function formatDateISO(d) {
    var y = d.getFullYear();
    var m = String(d.getMonth() + 1).padStart(2, "0");
    var day = String(d.getDate()).padStart(2, "0");
    return y + "-" + m + "-" + day;
  }

  function formatDisplayDate(d) {
    return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
  }

  function addDays(d, n) {
    var x = new Date(d);
    x.setDate(x.getDate() + n);
    return x;
  }

  function parseISO(s) {
    var p = s.split("-");
    return new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2]));
  }

  function todayISO() {
    return formatDateISO(new Date());
  }

  function subscriptionStatus(m) {
    var t = todayISO();
    if (m.startDate > t) return "Pending";
    if (m.endDate < t) return "Expired";
    return "Active";
  }

  function daysRemaining(m) {
    var t = parseISO(todayISO());
    var e = parseISO(m.endDate);
    var diff = Math.ceil((e - t) / 86400000);
    return diff < 0 ? 0 : diff;
  }

  function totalDaysSub(m) {
    var s = parseISO(m.startDate);
    var e = parseISO(m.endDate);
    return Math.max(1, Math.ceil((e - s) / 86400000));
  }

  function loadState() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      return JSON.parse(raw);
    } catch (e) {
      return null;
    }
  }

  function saveState(state) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function defaultState() {
    var members = buildMembers();
    var payments = [];
    var attendances = [];
    var trainers = TRAINER_SEED.map(function (t) {
      return {
        id: t.id,
        name: t.name,
        age: t.age,
        schedule: t.schedule,
        employmentType: t.employmentType,
        rating: t.rating
      };
    });
    var now = new Date();
    var i, m, amt, d, pi, ai, monthOff;
    for (i = 0; i < 18; i += 1) {
      m = members[(i * 5) % members.length];
      amt = 400 + (i % 5) * 250;
      d = new Date(now);
      d.setDate(d.getDate() - i * 2 - 1);
      payments.push({
        id: "P" + String(i + 1).padStart(4, "0"),
        memberName: m.name,
        subscriptionType: m.subscriptionType,
        amount: amt,
        method: i % 3 === 0 ? "Visa" : "Cash",
        date: formatDateISO(d),
        cardNumber: i % 3 === 0 ? "123456" : ""
      });
    }
    for (i = 0; i < 25; i += 1) {
      m = members[(i * 3 + 2) % members.length];
      d = new Date(now);
      d.setDate(d.getDate() - (i % 14));
      attendances.push({
        id: "A" + String(i + 1).padStart(4, "0"),
        memberId: m.id,
        memberName: m.name,
        date: formatDateISO(d),
        time: String(6 + (i % 12)).padStart(2, "0") + ":" + String((i * 7) % 60).padStart(2, "0")
      });
    }
    for (monthOff = 0; monthOff < 4; monthOff += 1) {
      for (i = 0; i < 3; i += 1) {
        pi = payments.length;
        m = members[(pi + monthOff) % members.length];
        d = new Date(now.getFullYear(), now.getMonth() - monthOff, 5 + i * 5);
        payments.push({
          id: "P" + String(pi + 1).padStart(4, "0"),
          memberName: m.name,
          subscriptionType: m.subscriptionType,
          amount: 600 + i * 100,
          method: "Cash",
          date: formatDateISO(d),
          cardNumber: ""
        });
      }
      for (i = 0; i < 4; i += 1) {
        ai = attendances.length;
        m = members[(ai + monthOff * 2) % members.length];
        d = new Date(now.getFullYear(), now.getMonth() - monthOff, 8 + i * 4);
        attendances.push({
          id: "A" + String(ai + 1).padStart(4, "0"),
          memberId: m.id,
          memberName: m.name,
          date: formatDateISO(d),
          time: "10:30"
        });
      }
    }
    return { members: members, payments: payments, attendances: attendances, trainers: trainers };
  }

  function getState() {
    var s = loadState();
    if (!s || !s.members) {
      s = defaultState();
      saveState(s);
    }
    return s;
  }

  function getSession() {
    try {
      var r = localStorage.getItem(SESSION_KEY);
      return r ? JSON.parse(r) : null;
    } catch (e) {
      return null;
    }
  }

  function setSession(obj) {
    if (obj) localStorage.setItem(SESSION_KEY, JSON.stringify(obj));
    else localStorage.removeItem(SESSION_KEY);
  }

  function egp(n) {
    return "EGP " + Number(n).toLocaleString("en-EG");
  }

  function monthKeyFromISO(iso) {
    return iso.slice(0, 7);
  }

  function monthLabel(key) {
    var p = key.split("-");
    var d = new Date(Number(p[0]), Number(p[1]) - 1, 1);
    return d.toLocaleDateString("en-GB", { month: "long", year: "numeric" });
  }

  function countTodayAttendance(att) {
    var t = todayISO();
    return att.filter(function (a) { return a.date === t; }).length;
  }

  function todayIncome(payments) {
    var t = todayISO();
    return payments.filter(function (p) { return p.date === t; }).reduce(function (s, p) { return s + Number(p.amount); }, 0);
  }

  function monthlyIncome(payments) {
    var map = {};
    payments.forEach(function (p) {
      var k = monthKeyFromISO(p.date);
      map[k] = (map[k] || 0) + Number(p.amount);
    });
    return Object.keys(map).sort().reverse().map(function (k) {
      return { month: k, label: monthLabel(k), total: map[k] };
    });
  }

  function monthlyVisitors(att) {
    var map = {};
    att.forEach(function (a) {
      var k = monthKeyFromISO(a.date);
      map[k] = (map[k] || 0) + 1;
    });
    return Object.keys(map).sort().reverse().map(function (k) {
      return { month: k, label: monthLabel(k), count: map[k] };
    });
  }

  function recentActivity(state, limit) {
    var items = [];
    state.payments.forEach(function (p) {
      items.push({
        sort: p.date + "T" + (p.time || "23:59"),
        text: "Payment: " + egp(p.amount) + " from " + p.memberName + " (" + p.method + ")"
      });
    });
    state.attendances.forEach(function (a) {
      items.push({
        sort: a.date + "T" + (a.time || "00:00"),
        text: "Attendance: " + a.memberName + " checked in"
      });
    });
    items.sort(function (a, b) { return b.sort.localeCompare(a.sort); });
    return items.slice(0, limit || 5);
  }

  function starsHtml(n) {
    var s = "";
    var i;
    for (i = 1; i <= 5; i += 1) {
      s += i <= n ? "★" : "☆";
    }
    return '<span class="stars">' + s + "</span>";
  }

  function trainerMemberCount(state, trainerName) {
    return state.members.filter(function (m) { return m.trainerName === trainerName; }).length;
  }

  function membersAssigned(state, trainerName) {
    return state.members.filter(function (m) { return m.trainerName === trainerName; }).map(function (m) {
      return m.name + " (" + m.id + ")";
    });
  }

  var loginScreen = document.getElementById("login-screen");
  var adminApp = document.getElementById("admin-app");
  var memberApp = document.getElementById("member-app");
  var loginError = document.getElementById("login-error");
  var formAdmin = document.getElementById("form-admin-login");
  var formMember = document.getElementById("form-member-login");
  var btnRoleAdmin = document.getElementById("btn-role-admin");
  var btnRoleMember = document.getElementById("btn-role-member");
  var modalOverlay = document.getElementById("modal-overlay");

  function showLoginError(msg) {
    loginError.textContent = msg;
    loginError.classList.remove("hidden");
  }

  function clearLoginError() {
    loginError.classList.add("hidden");
    loginError.textContent = "";
  }

  function setRole(role) {
    clearLoginError();
    if (role === "admin") {
      btnRoleAdmin.classList.add("active");
      btnRoleMember.classList.remove("active");
      formAdmin.classList.remove("hidden");
      formMember.classList.add("hidden");
    } else {
      btnRoleMember.classList.add("active");
      btnRoleAdmin.classList.remove("active");
      formMember.classList.remove("hidden");
      formAdmin.classList.add("hidden");
    }
  }

  function fadeToAdmin() {
    loginScreen.style.transition = "opacity 0.4s ease";
    loginScreen.style.opacity = "0";
    setTimeout(function () {
      loginScreen.classList.add("hidden");
      adminApp.classList.remove("hidden");
      loginScreen.style.opacity = "";
      renderAdminAll();
    }, 400);
  }

  function fadeToMember() {
    loginScreen.style.transition = "opacity 0.4s ease";
    loginScreen.style.opacity = "0";
    setTimeout(function () {
      loginScreen.classList.add("hidden");
      memberApp.classList.remove("hidden");
      loginScreen.style.opacity = "";
      renderMemberPortal();
    }, 400);
  }

  function showLogin() {
    adminApp.classList.add("hidden");
    memberApp.classList.add("hidden");
    loginScreen.classList.remove("hidden");
    loginScreen.style.opacity = "1";
    setSession(null);
  }

  function switchAdminView(viewId) {
    var nav = document.querySelectorAll(".nav-item[data-view]");
    var sections = document.querySelectorAll(".main-content .view");
    nav.forEach(function (b) {
      b.classList.toggle("active", b.getAttribute("data-view") === viewId);
    });
    sections.forEach(function (sec) {
      sec.classList.toggle("hidden", sec.id !== "view-" + viewId);
    });
    if (viewId === "dashboard") renderDashboard();
    if (viewId === "members") renderMembersTable();
    if (viewId === "subscriptions") renderSubscriptions();
    if (viewId === "payments") renderPayments();
    if (viewId === "attendance") renderAttendance();
    if (viewId === "reports") renderReports();
    if (viewId === "trainers") renderTrainers();
  }

  function renderDashboard() {
    var state = getState();
    var t = todayISO();
    var active = 0;
    var expired = 0;
    state.members.forEach(function (m) {
      var st = subscriptionStatus(m);
      if (st === "Active") active += 1;
      if (st === "Expired") expired += 1;
    });
    document.getElementById("dash-total-members").textContent = String(state.members.length);
    document.getElementById("dash-active-subs").textContent = String(active);
    document.getElementById("dash-expired-subs").textContent = String(expired);
    document.getElementById("dash-today-att").textContent = String(countTodayAttendance(state.attendances));
    document.getElementById("dash-today-income").textContent = egp(todayIncome(state.payments));
    var ul = document.getElementById("recent-activity");
    ul.innerHTML = "";
    recentActivity(state, 5).forEach(function (it) {
      var li = document.createElement("li");
      li.textContent = it.text;
      ul.appendChild(li);
    });
  }

  function badgeHtml(status) {
    if (status === "Active") return '<span class="badge badge-active">Active</span>';
    if (status === "Expired") return '<span class="badge badge-expired">Expired</span>';
    return '<span class="badge badge-pending">Pending</span>';
  }

  function renderMembersTable() {
    var q = (document.getElementById("member-search").value || "").toLowerCase().trim();
    var state = getState();
    var tb = document.getElementById("members-tbody");
    tb.innerHTML = "";
    state.members.forEach(function (m) {
      if (q && m.name.toLowerCase().indexOf(q) === -1 && m.id.toLowerCase().indexOf(q) === -1) return;
      var tr = document.createElement("tr");
      var st = subscriptionStatus(m);
      tr.innerHTML =
        "<td>" + m.id + "</td>" +
        "<td>" + m.name + "</td>" +
        "<td>" + m.subscriptionType + "</td>" +
        "<td>" + badgeHtml(st) + "</td>" +
        '<td><button type="button" class="btn btn-ghost btn-small" data-member-view="' + m.id + '">View Details</button></td>';
      tb.appendChild(tr);
    });
  }

  function renderSubscriptions() {
    var state = getState();
    var tb = document.getElementById("subs-tbody");
    tb.innerHTML = "";
    state.members.forEach(function (m) {
      var tr = document.createElement("tr");
      var st = subscriptionStatus(m);
      tr.innerHTML =
        "<td>" + m.name + "</td>" +
        "<td>" + m.subscriptionType + "</td>" +
        "<td>" + m.startDate + "</td>" +
        "<td>" + m.endDate + "</td>" +
        "<td>" + badgeHtml(st) + "</td>";
      tb.appendChild(tr);
    });
  }

  function renderPayments() {
    var state = getState();
    var tb = document.getElementById("payments-tbody");
    tb.innerHTML = "";
    var sorted = state.payments.slice().sort(function (a, b) {
      return (b.date + (b.time || "")).localeCompare(a.date + (a.time || ""));
    });
    sorted.forEach(function (p) {
      var tr = document.createElement("tr");
      tr.innerHTML =
        "<td>" + p.memberName + "</td>" +
        "<td>" + p.subscriptionType + "</td>" +
        "<td>" + egp(p.amount) + "</td>" +
        "<td>" + p.method + "</td>" +
        "<td>" + p.date + "</td>";
      tb.appendChild(tr);
    });
  }

  function renderAttendance() {
    var state = getState();
    document.getElementById("att-today-count").textContent = String(countTodayAttendance(state.attendances));
    var tb = document.getElementById("attendance-tbody");
    tb.innerHTML = "";
    var sorted = state.attendances.slice().sort(function (a, b) {
      return (b.date + b.time).localeCompare(a.date + a.time);
    });
    sorted.forEach(function (a) {
      var tr = document.createElement("tr");
      tr.innerHTML =
        "<td>" + a.memberName + "</td>" +
        "<td>" + a.time + "</td>" +
        "<td>" + a.date + "</td>";
      tb.appendChild(tr);
    });
  }

  function renderReports() {
    var state = getState();
    var t = todayISO();
    document.getElementById("rep-today-income").textContent = egp(todayIncome(state.payments));
    document.getElementById("rep-today-visitors").textContent = String(
      state.attendances.filter(function (a) { return a.date === t; }).length
    );
    var incBody = document.getElementById("rep-income-tbody");
    incBody.innerHTML = "";
    monthlyIncome(state.payments).forEach(function (row) {
      var tr = document.createElement("tr");
      tr.innerHTML = "<td>" + row.label + "</td><td>" + egp(row.total) + "</td>";
      incBody.appendChild(tr);
    });
    var visBody = document.getElementById("rep-visitors-tbody");
    visBody.innerHTML = "";
    monthlyVisitors(state.attendances).forEach(function (row) {
      var tr = document.createElement("tr");
      tr.innerHTML = "<td>" + row.label + "</td><td>" + row.count + "</td>";
      visBody.appendChild(tr);
    });
  }

  function renderTrainers() {
    var state = getState();
    var tb = document.getElementById("trainers-tbody");
    tb.innerHTML = "";
    state.trainers.forEach(function (trn) {
      var cnt = trainerMemberCount(state, trn.name);
      var tr = document.createElement("tr");
      tr.innerHTML =
        "<td>" + trn.name + "</td>" +
        "<td>" + cnt + "</td>" +
        "<td>" + starsHtml(trn.rating) + "</td>" +
        "<td>" + trn.employmentType + "</td>" +
        '<td><button type="button" class="btn btn-ghost btn-small" data-trainer-view="' + trn.id + '">View Details</button></td>';
      tb.appendChild(tr);
    });
  }

  function renderAdminAll() {
    switchAdminView("dashboard");
  }

  function openModal(name) {
    modalOverlay.classList.remove("hidden");
    document.getElementById("modal-" + name).classList.remove("hidden");
  }

  function closeModal(name) {
    document.getElementById("modal-" + name).classList.add("hidden");
    if (document.querySelectorAll(".modal:not(.hidden)").length <= 0) {
      modalOverlay.classList.add("hidden");
    }
  }

  function closeAllModals() {
    document.querySelectorAll(".modal").forEach(function (m) { m.classList.add("hidden"); });
    modalOverlay.classList.add("hidden");
  }

  function fillTrainerSelect(sel) {
    sel.innerHTML = "";
    getState().trainers.forEach(function (t) {
      var o = document.createElement("option");
      o.value = t.name;
      o.textContent = t.name;
      sel.appendChild(o);
    });
  }

  function fillMemberSelects() {
    var state = getState();
    var paySel = document.getElementById("pay-member-select");
    var attSel = document.getElementById("att-member-select");
    paySel.innerHTML = "";
    attSel.innerHTML = "";
    state.members.forEach(function (m) {
      var o1 = document.createElement("option");
      o1.value = m.name;
      o1.textContent = m.name + " (" + m.id + ")";
      paySel.appendChild(o1);
      var o2 = document.createElement("option");
      o2.value = m.id;
      o2.textContent = m.name + " (" + m.id + ")";
      attSel.appendChild(o2);
    });
  }

  function showMemberDetail(id) {
    var state = getState();
    var m = state.members.find(function (x) { return x.id === id; });
    if (!m) return;
    var st = subscriptionStatus(m);
    document.getElementById("md-member-title").textContent = m.name;
    document.getElementById("md-member-body").innerHTML =
      '<div class="detail-grid">' +
      rowDetail("Name", m.name) +
      rowDetail("Age", String(m.age)) +
      rowDetail("Gender", m.gender) +
      rowDetail("Subscription", m.subscriptionType) +
      rowDetail("Status", badgeHtml(st)) +
      rowDetail("Trainer", m.trainerName) +
      rowDetail("Visit count", String(m.visitCount)) +
      rowDetail("Start date", m.startDate) +
      rowDetail("End date", m.endDate) +
      "</div>";
    openModal("member-detail");
  }

  function rowDetail(k, v) {
    return '<div class="detail-row"><span>' + k + '</span><span>' + v + "</span></div>";
  }

  function showTrainerDetail(id) {
    var state = getState();
    var t = state.trainers.find(function (x) { return x.id === id; });
    if (!t) return;
    var assigned = membersAssigned(state, t.name);
    document.getElementById("md-trainer-title").textContent = t.name;
    var listHtml = assigned.length
      ? "<ul>" + assigned.map(function (n) { return "<li>" + n + "</li>"; }).join("") + "</ul>"
      : "<p class=\"muted\">No assigned members.</p>";
    document.getElementById("md-trainer-body").innerHTML =
      '<div class="detail-grid">' +
      rowDetail("Age", String(t.age)) +
      rowDetail("Schedule", t.schedule) +
      rowDetail("Employment", t.employmentType) +
      rowDetail("Rating", starsHtml(t.rating)) +
      "</div><h4 class=\"card-title\" style=\"margin-top:16px\">Assigned Members</h4>" + listHtml;
    openModal("trainer-detail");
  }

  function renderMemberPortal() {
    var sess = getSession();
    var state = getState();
    var m = state.members.find(function (x) { return x.id === sess.memberId; });
    if (!m) return;
    document.getElementById("member-welcome-title").textContent = "Welcome, " + m.name.split(" ")[0];
    document.getElementById("member-welcome-sub").textContent = "Member ID: " + m.id;
    document.getElementById("mem-sub-type").textContent = m.subscriptionType;
    var dr = daysRemaining(m);
    var tot = totalDaysSub(m);
    var stSub = subscriptionStatus(m);
    var fillPct = 0;
    if (stSub === "Pending") fillPct = 12;
    else if (stSub === "Expired") fillPct = 0;
    else fillPct = tot > 0 ? Math.min(100, Math.round((dr / tot) * 100)) : 0;
    document.getElementById("mem-days-text").textContent =
      "Days remaining: " + dr + (stSub === "Pending" ? " (subscription not started)" : stSub === "Expired" ? " (renew at desk)" : "");
    document.getElementById("mem-progress-bar").style.width = String(Math.max(fillPct, stSub === "Expired" ? 0 : 4)) + "%";
    document.getElementById("mem-inbody").textContent = m.inbodyNote || "No InBody data.";
    var classes = document.getElementById("mem-classes");
    classes.innerHTML = "";
    var slots = [
      "HIIT Blast — 07:00 (Coach Karim)",
      "Strength Lab — 09:30 (Coach Omar)",
      "Spin & Core — 17:00 (Coach Noura)",
      "Mobility Flow — 19:30 (Coach Hana)"
    ];
    slots.forEach(function (s) {
      var li = document.createElement("li");
      li.textContent = s;
      classes.appendChild(li);
    });
  }

  function tickClock() {
    var el = document.getElementById("live-clock");
    var eld = document.getElementById("live-date");
    if (!el || adminApp.classList.contains("hidden")) return;
    var now = new Date();
    el.textContent = now.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false });
    eld.textContent = now.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  }

  function bindEvents() {
    btnRoleAdmin.addEventListener("click", function () { setRole("admin"); });
    btnRoleMember.addEventListener("click", function () { setRole("member"); });

    formAdmin.addEventListener("submit", function (e) {
      e.preventDefault();
      var u = document.getElementById("admin-user").value.trim();
      var p = document.getElementById("admin-pass").value;
      if (u === ADMIN_USER && p === ADMIN_PASS) {
        clearLoginError();
        setSession({ role: "admin" });
        fadeToAdmin();
      } else {
        showLoginError("Wrong username or password.");
      }
    });

    formMember.addEventListener("submit", function (e) {
      e.preventDefault();
      var id = document.getElementById("member-id").value.trim().toUpperCase();
      var name = document.getElementById("member-name").value.trim();
      var state = getState();
      var m = state.members.find(function (x) { return x.id === id && x.name.toLowerCase() === name.toLowerCase(); });
      if (m) {
        clearLoginError();
        setSession({ role: "member", memberId: m.id });
        fadeToMember();
      } else {
        showLoginError("Member ID and name do not match our records.");
      }
    });

    document.querySelector(".sidebar-nav").addEventListener("click", function (e) {
      var btn = e.target.closest(".nav-item[data-view]");
      if (!btn) return;
      switchAdminView(btn.getAttribute("data-view"));
    });

    document.getElementById("btn-admin-logout").addEventListener("click", function () {
      showLogin();
    });

    document.getElementById("btn-member-logout").addEventListener("click", function () {
      showLogin();
    });

    document.getElementById("member-search").addEventListener("input", renderMembersTable);

    document.getElementById("members-tbody").addEventListener("click", function (e) {
      var b = e.target.closest("[data-member-view]");
      if (b) showMemberDetail(b.getAttribute("data-member-view"));
    });

    document.getElementById("trainers-tbody").addEventListener("click", function (e) {
      var b = e.target.closest("[data-trainer-view]");
      if (b) showTrainerDetail(b.getAttribute("data-trainer-view"));
    });

    document.getElementById("btn-add-member").addEventListener("click", function () {
      fillTrainerSelect(document.getElementById("add-member-trainer"));
      var f = document.getElementById("form-add-member");
      f.reset();
      var today = todayISO();
      f.startDate.value = today;
      var end = addDays(new Date(), 30);
      f.endDate.value = formatDateISO(end);
      openModal("add-member");
    });

    document.getElementById("form-add-member").addEventListener("submit", function (e) {
      e.preventDefault();
      var f = e.target;
      var state = getState();
      var maxNum = state.members.reduce(function (acc, m) {
        var raw = m.id.replace(/^M/i, "");
        var n = parseInt(raw, 10) || 0;
        return Math.max(acc, n);
      }, 0);
      var nm = f.name.value.trim();
      var newM = {
        id: padId(maxNum + 1),
        name: nm,
        age: Number(f.age.value),
        gender: f.gender.value,
        subscriptionType: f.subscriptionType.value,
        trainerName: f.trainerName.value,
        visitCount: 0,
        startDate: f.startDate.value,
        endDate: f.endDate.value,
        inbodyNote: "InBody onboarding scheduled after first week."
      };
      state.members.push(newM);
      saveState(state);
      closeModal("add-member");
      renderMembersTable();
    });

    document.getElementById("btn-add-payment").addEventListener("click", function () {
      fillMemberSelects();
      document.getElementById("form-add-payment").reset();
      document.getElementById("pay-method-value").value = "Cash";
      document.getElementById("pay-method-cash").classList.add("active");
      document.getElementById("pay-method-visa").classList.remove("active");
      document.getElementById("visa-fields").classList.add("hidden");
      document.getElementById("pay-card-error").classList.add("hidden");
      openModal("add-payment");
    });

    document.getElementById("pay-method-cash").addEventListener("click", function () {
      document.getElementById("pay-method-value").value = "Cash";
      document.getElementById("pay-method-cash").classList.add("active");
      document.getElementById("pay-method-visa").classList.remove("active");
      document.getElementById("visa-fields").classList.add("hidden");
      document.getElementById("pay-card-error").classList.add("hidden");
    });

    document.getElementById("pay-method-visa").addEventListener("click", function () {
      document.getElementById("pay-method-value").value = "Visa";
      document.getElementById("pay-method-visa").classList.add("active");
      document.getElementById("pay-method-cash").classList.remove("active");
      document.getElementById("visa-fields").classList.remove("hidden");
    });

    document.getElementById("form-add-payment").addEventListener("submit", function (e) {
      e.preventDefault();
      var f = e.target;
      var method = document.getElementById("pay-method-value").value;
      var cardEl = document.getElementById("pay-card");
      var err = document.getElementById("pay-card-error");
      if (method === "Visa") {
        var digits = (cardEl.value || "").replace(/\D/g, "");
        if (digits.length !== 6) {
          err.classList.remove("hidden");
          return;
        }
        err.classList.add("hidden");
      }
      var state = getState();
      var pid = "P" + String(state.payments.length + 1).padStart(4, "0");
      var now = new Date();
      state.payments.push({
        id: pid,
        memberName: f.memberName.value,
        subscriptionType: f.subscriptionType.value,
        amount: Number(f.amount.value),
        method: method,
        date: formatDateISO(now),
        cardNumber: method === "Visa" ? cardEl.value.replace(/\D/g, "") : ""
      });
      saveState(state);
      closeModal("add-payment");
      renderPayments();
      var cur = document.querySelector(".nav-item.active");
      if (cur && cur.getAttribute("data-view") === "dashboard") renderDashboard();
      if (cur && cur.getAttribute("data-view") === "reports") renderReports();
    });

    document.getElementById("btn-add-attendance").addEventListener("click", function () {
      fillMemberSelects();
      document.getElementById("form-add-attendance").reset();
      openModal("add-attendance");
    });

    document.getElementById("form-add-attendance").addEventListener("submit", function (e) {
      e.preventDefault();
      var f = e.target;
      var state = getState();
      var mid = f.memberId.value;
      var m = state.members.find(function (x) { return x.id === mid; });
      if (!m) return;
      var tday = todayISO();
      var dup = state.attendances.some(function (a) { return a.memberId === mid && a.date === tday; });
      if (dup) {
        alert("This member is already checked in today.");
        return;
      }
      var now = new Date();
      var tid = "A" + String(state.attendances.length + 1).padStart(4, "0");
      state.attendances.push({
        id: tid,
        memberId: m.id,
        memberName: m.name,
        date: tday,
        time: now.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", hour12: false })
      });
      m.visitCount += 1;
      saveState(state);
      closeModal("add-attendance");
      renderAttendance();
      var cur = document.querySelector(".nav-item.active");
      if (cur && cur.getAttribute("data-view") === "dashboard") renderDashboard();
    });

    modalOverlay.addEventListener("click", closeAllModals);

    document.querySelectorAll(".modal-close").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var key = btn.getAttribute("data-close");
        if (key === "member-detail") closeModal("member-detail");
        if (key === "trainer-detail") closeModal("trainer-detail");
        if (key === "add-member") closeModal("add-member");
        if (key === "add-payment") closeModal("add-payment");
        if (key === "add-attendance") closeModal("add-attendance");
      });
    });
  }

  function boot() {
    getState();
    bindEvents();
    var sess = getSession();
    if (sess && sess.role === "admin") {
      loginScreen.classList.add("hidden");
      adminApp.classList.remove("hidden");
      renderAdminAll();
    } else if (sess && sess.role === "member") {
      loginScreen.classList.add("hidden");
      memberApp.classList.remove("hidden");
      renderMemberPortal();
    }
    setInterval(tickClock, 1000);
    tickClock();
  }

  boot();
})();
