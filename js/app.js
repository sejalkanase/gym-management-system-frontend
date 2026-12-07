/* =====================================================================
 * js/app.js
 * Hash router + views + modal forms for the Gym Management System.
 * Depends on window.api (see js/api.js).
 * ===================================================================== */

(function () {
  "use strict";

  // ---- navigation config: groups -> tables ----------------------------
  var NAV = [
    { group: "People", items: ["members", "trainers"] },
    { group: "Plans", items: ["membership_plan", "workout_plans", "dietplans"] },
    { group: "Assignments", items: ["member_membership", "members_diets", "member_workouts", "trainer_schedule"] },
    { group: "Operations", items: ["equipment", "events", "Attendance", "activities"] },
    { group: "Finance", items: ["Payment"] }
  ];

  // ---- field metadata used to build forms & tables --------------------
  var FIELDS = {
    members: [
      { key: "member_id", label: "Member ID", type: "number", readonly: true },
      { key: "full_name", label: "Full Name", type: "text", required: true },
      { key: "phone_no", label: "Phone", type: "text", required: true },
      { key: "email_id", label: "Email", type: "email" },
      { key: "join_date", label: "Join Date", type: "date", required: true },
      { key: "member_status", label: "Status", type: "select", options: ["active", "inactive", "expired"] },
      { key: "gender", label: "Gender", type: "select", options: ["male", "female", "other"], required: true }
    ],
    trainers: [
      { key: "trainer_id", label: "Trainer ID", type: "number", readonly: true },
      { key: "trainer_name", label: "Name", type: "text", required: true },
      { key: "phone_no", label: "Phone", type: "text", required: true },
      { key: "email_id", label: "Email", type: "email" },
      { key: "specialization", label: "Specialization", type: "text", required: true },
      { key: "trainer_status", label: "Status", type: "select", options: ["active", "inactive"] },
      { key: "hire_date", label: "Hire Date", type: "date", required: true }
    ],
    membership_plan: [
      { key: "plan_id", label: "Plan ID", type: "number", readonly: true },
      { key: "plan_name", label: "Plan Name", type: "text", required: true },
      { key: "months", label: "Months", type: "number", required: true },
      { key: "price", label: "Price", type: "number", step: "0.01", required: true },
      { key: "details", label: "Details", type: "textarea" },
      { key: "discount", label: "Discount %", type: "number", step: "0.01" },
      { key: "plan_status", label: "Status", type: "select", options: ["Active", "Inactive"] }
    ],
    equipment: [
      { key: "equip_id", label: "Equip ID", type: "number", readonly: true },
      { key: "equip_name", label: "Name", type: "text", required: true },
      { key: "type", label: "Type", type: "text", required: true },
      { key: "buy_date", label: "Buy Date", type: "date", required: true },
      { key: "service_date", label: "Service Date", type: "date" },
      { key: "condition_note", label: "Condition", type: "text" },
      { key: "status", label: "Status", type: "select", options: ["working", "maintenance", "retired"] }
    ],
    member_membership: [
      { key: "mem_sub_id", label: "Sub ID", type: "number", readonly: true },
      { key: "member_id", label: "Member ID", type: "number", required: true },
      { key: "plan_id", label: "Plan ID", type: "number", required: true },
      { key: "start_date", label: "Start Date", type: "date", required: true },
      { key: "end_date", label: "End Date", type: "date", required: true },
      { key: "paid_flag", label: "Paid", type: "checkbox" },
      { key: "mem_sub_status", label: "Status", type: "select", options: ["pending", "active", "expired", "cancelled"] }
    ],
    workout_plans: [
      { key: "wplan_id", label: "Plan ID", type: "number", readonly: true },
      { key: "trainer_id", label: "Trainer ID", type: "number", required: true },
      { key: "title", label: "Title", type: "text", required: true },
      { key: "goal", label: "Goal", type: "text", required: true },
      { key: "Level", label: "Level", type: "select", options: ["Beginner", "Intermediate", "Advanced", "All"] },
      { key: "exercises", label: "Exercises", type: "textarea", required: true },
      { key: "status", label: "Status", type: "select", options: ["active", "inactive"] }
    ],
    dietplans: [
      { key: "dplan_id", label: "Plan ID", type: "number", readonly: true },
      { key: "trainer_id", label: "Trainer ID", type: "number", required: true },
      { key: "plan_name", label: "Plan Name", type: "text", required: true },
      { key: "calories", label: "Calories", type: "number", required: true },
      { key: "protein", label: "Protein (g)", type: "number", required: true },
      { key: "meal_guide", label: "Meal Guide", type: "textarea", required: true },
      { key: "status", label: "Status", type: "select", options: ["active", "inactive"] }
    ],
    members_diets: [
      { key: "mem_diet_id", label: "ID", type: "number", readonly: true },
      { key: "member_id", label: "Member ID", type: "number", required: true },
      { key: "dplan_id", label: "Diet Plan ID", type: "number", required: true },
      { key: "trainer_id", label: "Trainer ID", type: "number", required: true },
      { key: "start_date", label: "Start Date", type: "date", required: true },
      { key: "end_date", label: "End Date", type: "date", required: true },
      { key: "status", label: "Status", type: "select", options: ["active", "inactive"] }
    ],
    trainer_schedule: [
      { key: "schedule_id", label: "ID", type: "number", readonly: true },
      { key: "trainer_id", label: "Trainer ID", type: "number", required: true },
      { key: "work_day", label: "Work Day", type: "select", options: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], required: true },
      { key: "shift_start", label: "Shift Start", type: "time", required: true },
      { key: "shift_end", label: "Shift End", type: "time", required: true },
      { key: "floor_area", label: "Floor/Area", type: "text", required: true },
      { key: "status", label: "Status", type: "select", options: ["active", "inactive"] }
    ],
    events: [
      { key: "event_id", label: "ID", type: "number", readonly: true },
      { key: "trainer_id", label: "Trainer ID", type: "number", required: true },
      { key: "title", label: "Title", type: "text", required: true },
      { key: "event_date", label: "Event Date", type: "date", required: true },
      { key: "max_people", label: "Max People", type: "number", required: true },
      { key: "fee", label: "Fee", type: "number", step: "0.01" },
      { key: "status", label: "Status", type: "select", options: ["upcoming", "ongoing", "completed", "cancelled"] }
    ],
    Payment: [
      { key: "payment_id", label: "Payment ID", type: "number", readonly: true },
      { key: "member_id", label: "Member ID", type: "number", required: true },
      { key: "mem_sub_id", label: "Sub ID", type: "number" },
      { key: "amount", label: "Amount", type: "number", step: "0.01", required: true },
      { key: "pay_mode", label: "Pay Mode", type: "select", options: ["Cash", "Card", "UPI", "Netbanking"], required: true },
      { key: "pay_date", label: "Pay Date", type: "text", placeholder: "YYYY-MM-DD HH:MM:SS" },
      { key: "status", label: "Status", type: "select", options: ["paid", "pending", "failed", "refunded"] }
    ],
    Attendance: [
      { key: "att_id", label: "ID", type: "number", readonly: true },
      { key: "member_id", label: "Member ID", type: "number", required: true },
      { key: "mem_sub_id", label: "Sub ID", type: "number", required: true },
      { key: "visit_date", label: "Visit Date", type: "date", required: true },
      { key: "in_time", label: "In Time", type: "time", required: true },
      { key: "out_time", label: "Out Time", type: "time" },
      { key: "status", label: "Status", type: "select", options: ["checked_in", "checked_out"] }
    ],
    member_workouts: [
      { key: "mem_work_id", label: "ID", type: "number", readonly: true },
      { key: "member_id", label: "Member ID", type: "number", required: true },
      { key: "wplan_id", label: "Workout Plan ID", type: "number", required: true },
      { key: "trainer_id", label: "Trainer ID", type: "number", required: true },
      { key: "start_date", label: "Start Date", type: "date", required: true },
      { key: "end_date", label: "End Date", type: "date", required: true },
      { key: "status", label: "Status", type: "select", options: ["active", "inactive", "completed"] }
    ],
    activities: [
      { key: "activity_id", label: "ID", type: "number", readonly: true },
      { key: "member_id", label: "Member ID", type: "number", required: true },
      { key: "trainer_id", label: "Trainer ID", type: "number", required: true },
      { key: "activity_type", label: "Activity Type", type: "text", required: true },
      { key: "activity_date", label: "Activity Date", type: "date", required: true },
      { key: "remarks", label: "Remarks", type: "textarea" },
      { key: "status", label: "Status", type: "select", options: ["completed", "pending"] }
    ]
  };

  var TITLES = {
    members: "Members", trainers: "Trainers", membership_plan: "Membership Plans",
    equipment: "Equipment", member_membership: "Member Subscriptions",
    workout_plans: "Workout Plans", dietplans: "Diet Plans", members_diets: "Member Diets",
    trainer_schedule: "Trainer Schedule", events: "Events", Payment: "Payments",
    Attendance: "Attendance", member_workouts: "Member Workouts", activities: "Activities"
  };

  // ---- tiny helpers ---------------------------------------------------
  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      if (k === "class") node.className = attrs[k];
      else if (k === "html") node.innerHTML = attrs[k];
      else if (k.indexOf("on") === 0) node.addEventListener(k.slice(2), attrs[k]);
      else if (attrs[k] !== null && attrs[k] !== undefined) node.setAttribute(k, attrs[k]);
    });
    (children || []).forEach(function (c) { node.appendChild(c); });
    return node;
  }
  function titleCase(s) {
    return s.replace(/([A-Z])/g, " $1").replace(/^./, function (m) { return m.toUpperCase(); }).trim();
  }
  var currentTable = null;
  var editingId = null;

  // ---- toast ----------------------------------------------------------
  function toast(msg) {
    var wrap = $("#toast-wrap");
    var t = el("div", { class: "toast", html: msg });
    wrap.appendChild(t);
    setTimeout(function () { t.classList.add("show"); }, 10);
    setTimeout(function () { t.classList.remove("show"); setTimeout(function () { t.remove(); }, 300); }, 2600);
  }

  // ---- sidebar --------------------------------------------------------
  function buildNav() {
    var nav = $("#nav");
    nav.innerHTML = "";
    NAV.forEach(function (g) {
      nav.appendChild(el("div", { class: "nav-group-label", html: g.group }));
      g.items.forEach(function (t) {
        var link = el("a", {
          class: "nav-link",
          href: "#" + t,
          html: TITLES[t] || titleCase(t),
          "data-table": t
        });
        nav.appendChild(link);
      });
    });
  }

  function highlightNav() {
    document.querySelectorAll(".nav-link").forEach(function (a) {
      a.classList.toggle("active", a.getAttribute("data-table") === currentTable);
    });
  }

  // ---- table view -----------------------------------------------------
  function renderTable(table) {
    currentTable = table;
    editingId = null;
    highlightNav();
    var fields = FIELDS[table];
    var view = $("#view");
    view.innerHTML = "";

    var header = el("div", { class: "view-header" }, [
      el("h1", { html: TITLES[table] || titleCase(table) }),
      el("button", { class: "btn btn-primary", html: "+ Add New", onclick: function () { openForm(table, null); } })
    ]);
    view.appendChild(header);

    var loading = el("div", { class: "empty", html: "Loading..." });
    view.appendChild(loading);

    api[table].list().then(function (rows) {
      loading.remove();
      if (!rows.length) {
        view.appendChild(el("div", { class: "empty", html: "No records yet. Click \"Add New\" to create one." }));
        return;
      }
      var wrap = el("div", { class: "table-wrap" });
      var thead = el("thead", {}, [
        el("tr", {}, fields.map(function (f) { return el("th", { html: f.label }); })
          .concat([el("th", { html: "Actions" })]))
      ]);
      var tbody = el("tbody", {}, rows.map(function (row) {
        var cells = fields.map(function (f) {
          var v = row[f.key];
          if (f.type === "checkbox") v = v ? "Yes" : "No";
          return el("td", { html: v === undefined || v === null || v === "" ? "—" : String(v) });
        });
        cells.push(el("td", { class: "actions" }, [
          el("button", { class: "btn btn-sm", html: "Edit", onclick: function () { openForm(table, row); } }),
          el("button", { class: "btn btn-sm btn-danger", html: "Delete", onclick: function () { removeRow(table, row[api[table].pk]); } })
        ]));
        return el("tr", {}, cells);
      }));
      wrap.appendChild(thead);
      wrap.appendChild(tbody);
      view.appendChild(wrap);
    });
  }

  function removeRow(table, id) {
    if (!confirm("Delete this record?")) return;
    api[table].remove(id).then(function () {
      toast("Record deleted");
      renderTable(table);
    });
  }

  // ---- modal form -----------------------------------------------------
  function openForm(table, row) {
    var fields = FIELDS[table];
    editingId = row ? row[api[table].pk] : null;
    var modal = $("#modal");
    var form = el("form", { class: "modal-form", onsubmit: function (e) { e.preventDefault(); submitForm(table); } });

    fields.forEach(function (f) {
      var value = row ? row[f.key] : undefined;
      var input;
      if (f.type === "select") {
        input = el("select", { name: f.key, required: f.required || null });
        input.appendChild(el("option", { value: "", html: "— select —" }));
        f.options.forEach(function (o) {
          var opt = el("option", { value: o, html: o });
          if (String(value) === String(o)) opt.selected = true;
          input.appendChild(opt);
        });
      } else if (f.type === "textarea") {
        input = el("textarea", { name: f.key, rows: "3", placeholder: f.placeholder || null });
        input.value = value != null ? value : "";
      } else if (f.type === "checkbox") {
        input = el("input", { type: "checkbox", name: f.key });
        input.checked = !!value;
      } else {
        input = el("input", {
          type: f.type, name: f.key, step: f.step || null,
          placeholder: f.placeholder || null, required: f.required || null,
          readonly: f.readonly || null
        });
        input.value = value != null ? value : "";
      }
      var group = el("label", { class: "form-group" }, [
        el("span", { class: "form-label", html: f.label + (f.required ? " *" : "") }),
        input
      ]);
      form.appendChild(group);
    });

    var actions = el("div", { class: "modal-actions" }, [
      el("button", { type: "button", class: "btn", html: "Cancel", onclick: closeModal }),
      el("button", { type: "submit", class: "btn btn-primary", html: editingId ? "Save Changes" : "Create" })
    ]);
    form.appendChild(actions);

    modal.innerHTML = "";
    modal.appendChild(el("div", { class: "modal-box" }, [
      el("div", { class: "modal-header" }, [
        el("h2", { html: (editingId ? "Edit " : "New ") + (TITLES[table] || titleCase(table)) }),
        el("button", { class: "modal-close", html: "×", onclick: closeModal })
      ]),
      form
    ]));
    modal.classList.add("open");
  }

  function closeModal() {
    var modal = $("#modal");
    modal.classList.remove("open");
    modal.innerHTML = "";
    editingId = null;
  }

  function submitForm(table) {
    var form = $(".modal-form");
    var data = {};
    FIELDS[table].forEach(function (f) {
      if (f.readonly) return;
      var input = form.elements[f.key];
      if (!input) return;
      if (f.type === "checkbox") data[f.key] = input.checked;
      else if (f.type === "number") data[f.key] = input.value === "" ? null : Number(input.value);
      else data[f.key] = input.value;
    });
    var op = editingId
      ? api[table].update(editingId, data)
      : api[table].create(data);
    op.then(function () {
      toast(editingId ? "Record updated" : "Record created");
      closeModal();
      renderTable(table);
    });
  }

  // ---- router ---------------------------------------------------------
  function router() {
    var table = (location.hash || "#members").slice(1);
    if (!FIELDS[table]) table = "members";
    renderTable(table);
  }

  // ---- init -----------------------------------------------------------
  document.addEventListener("DOMContentLoaded", function () {
    buildNav();
    $("#modal").addEventListener("click", function (e) { if (e.target.id === "modal") closeModal(); });
    $("#reset-btn").addEventListener("click", function () {
      if (confirm("Reset all mock data to defaults?")) {
        api.resetAll().then(function () { toast("Data reset"); router(); });
      }
    });
    $("#menu-btn").addEventListener("click", function () {
      document.body.classList.toggle("nav-open");
    });
    window.addEventListener("hashchange", router);
    if (!location.hash) location.hash = "#members";
    router();
  });
})();