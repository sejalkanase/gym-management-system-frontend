/* =====================================================================
 * js/api.js
 * Placeholder REST API layer for the Gym Management System.
 *
 * Each table exposes GET / POST / PUT / DELETE style helpers.
 * Data is persisted in localStorage so the frontend works immediately
 * without a backend. To move to a real server, replace the body of each
 * method with a fetch() call to the matching REST endpoint shown in the
 * comments, e.g.:
 *
 *   GET    /api/<table>          -> list()
 *   GET    /api/<table>/:id      -> get(id)
 *   POST   /api/<table>          -> create(data)
 *   PUT    /api/<table>/:id      -> update(id, data)
 *   DELETE /api/<table>/:id      -> remove(id)
 * ===================================================================== */

(function (global) {
  "use strict";

  var STORAGE_PREFIX = "gym_";

  // ---- table metadata: primary key + seed rows -------------------------
  var SCHEMA = {
    members: {
      pk: "member_id",
      seed: [
        { member_id: 1, full_name: "Aarav Sharma", phone_no: "9000000001", email_id: "aarav@example.com", join_date: "2026-01-10", member_status: "active", gender: "male" },
        { member_id: 2, full_name: "Diya Patel", phone_no: "9000000002", email_id: "diya@example.com", join_date: "2026-02-14", member_status: "active", gender: "female" }
      ]
    },
    trainers: {
      pk: "trainer_id",
      seed: [
        { trainer_id: 1, trainer_name: "Rohit Verma", phone_no: "9111111111", email_id: "rohit@example.com", specialization: "Strength & Conditioning", trainer_status: "active", hire_date: "2025-06-01" },
        { trainer_id: 2, trainer_name: "Sana Khan", phone_no: "9222222222", email_id: "sana@example.com", specialization: "Yoga & Mobility", trainer_status: "active", hire_date: "2025-09-15" }
      ]
    },
    membership_plan: {
      pk: "plan_id",
      seed: [
        { plan_id: 1, plan_name: "Monthly", months: 1, price: 1500.00, details: "Basic access", discount: 0.00, plan_status: "Active" },
        { plan_id: 2, plan_name: "Quarterly", months: 3, price: 4000.00, details: "Save 10%", discount: 10.00, plan_status: "Active" },
        { plan_id: 3, plan_name: "Annual", months: 12, price: 14000.00, details: "Best value", discount: 20.00, plan_status: "Active" }
      ]
    },
    equipment: {
      pk: "equip_id",
      seed: [
        { equip_id: 1, equip_name: "Treadmill X1", type: "Cardio", buy_date: "2025-03-01", service_date: "2026-03-01", condition_note: "Belt slightly worn", status: "working" },
        { equip_id: 2, equip_name: "Bench Press Pro", type: "Strength", buy_date: "2025-05-20", service_date: "", condition_note: "", status: "working" }
      ]
    },
    member_membership: {
      pk: "mem_sub_id",
      seed: [
        { mem_sub_id: 1, member_id: 1, plan_id: 1, start_date: "2026-01-10", end_date: "2026-02-10", paid_flag: true, mem_sub_status: "active" },
        { mem_sub_id: 2, member_id: 2, plan_id: 2, start_date: "2026-02-14", end_date: "2026-05-14", paid_flag: false, mem_sub_status: "pending" }
      ]
    },
    workout_plans: {
      pk: "wplan_id",
      seed: [
        { wplan_id: 1, trainer_id: 1, title: "Full Body Starter", goal: "Build Strength", Level: "Beginner", exercises: "Squat, Bench, Row", status: "active" },
        { wplan_id: 2, trainer_id: 2, title: "Mobility Flow", goal: "Flexibility", Level: "All", exercises: "Sun salutation, Hip openers", status: "active" }
      ]
    },
    dietplans: {
      pk: "dplan_id",
      seed: [
        { dplan_id: 1, trainer_id: 2, plan_name: "Balanced Cut", calories: 1800, protein: 140, meal_guide: "High protein, moderate carbs", status: "active" }
      ]
    },
    members_diets: {
      pk: "mem_diet_id",
      seed: [
        { mem_diet_id: 1, member_id: 1, dplan_id: 1, trainer_id: 2, start_date: "2026-01-12", end_date: "2026-02-12", status: "active" }
      ]
    },
    trainer_schedule: {
      pk: "schedule_id",
      seed: [
        { schedule_id: 1, trainer_id: 1, work_day: "Monday", shift_start: "07:00", shift_end: "12:00", floor_area: "Weight Floor", status: "active" },
        { schedule_id: 2, trainer_id: 2, work_day: "Wednesday", shift_start: "16:00", shift_end: "20:00", floor_area: "Studio A", status: "active" }
      ]
    },
    events: {
      pk: "event_id",
      seed: [
        { event_id: 1, trainer_id: 1, title: "HIIT Bootcamp", event_date: "2026-03-05", max_people: 25, fee: 300.00, status: "upcoming" }
      ]
    },
    Payment: {
      pk: "payment_id",
      seed: [
        { payment_id: 1, member_id: 1, mem_sub_id: 1, amount: 1500.00, pay_mode: "UPI", pay_date: "2026-01-10 09:30:00", status: "paid" },
        { payment_id: 2, member_id: 2, mem_sub_id: 2, amount: 4000.00, pay_mode: "Card", pay_date: "2026-02-14 18:00:00", status: "paid" }
      ]
    },
    Attendance: {
      pk: "att_id",
      seed: [
        { att_id: 1, member_id: 1, mem_sub_id: 1, visit_date: "2026-02-20", in_time: "07:15", out_time: "08:30", status: "checked_in" }
      ]
    },
    member_workouts: {
      pk: "mem_work_id",
      seed: [
        { mem_work_id: 1, member_id: 1, wplan_id: 1, trainer_id: 1, start_date: "2026-01-11", end_date: "2026-02-11", status: "active" }
      ]
    },
    activities: {
      pk: "activity_id",
      seed: [
        { activity_id: 1, member_id: 1, trainer_id: 1, activity_type: "checkin", activity_date: "2026-02-20", remarks: "Good session", status: "completed" }
      ]
    }
  };

  // ---- low level storage helpers --------------------------------------
  function key(table) {
    return STORAGE_PREFIX + table;
  }

  function read(table) {
    var raw = localStorage.getItem(key(table));
    if (raw === null) {
      var seeded = JSON.parse(JSON.stringify(SCHEMA[table].seed));
      localStorage.setItem(key(table), JSON.stringify(seeded));
      return seeded;
    }
    return JSON.parse(raw);
  }

  function write(table, rows) {
    localStorage.setItem(key(table), JSON.stringify(rows));
    return rows;
  }

  function nextId(rows, pk) {
    var max = 0;
    for (var i = 0; i < rows.length; i++) {
      if (typeof rows[i][pk] === "number" && rows[i][pk] > max) max = rows[i][pk];
    }
    return max + 1;
  }

  function makeApi(table) {
    var pk = SCHEMA[table].pk;

    return {
      // GET /api/<table>
      list: function () {
        return Promise.resolve(read(table));
      },
      // GET /api/<table>/:id
      get: function (id) {
        var row = read(table).filter(function (r) { return String(r[pk]) === String(id); })[0];
        return Promise.resolve(row || null);
      },
      // POST /api/<table>
      create: function (data) {
        var rows = read(table);
        var record = Object.assign({}, data);
        if (record[pk] === undefined || record[pk] === null || record[pk] === "") {
          record[pk] = nextId(rows, pk);
        }
        rows.push(record);
        write(table, rows);
        return Promise.resolve(record);
      },
      // PUT /api/<table>/:id
      update: function (id, data) {
        var rows = read(table);
        var updated = null;
        rows = rows.map(function (r) {
          if (String(r[pk]) === String(id)) {
            updated = Object.assign({}, r, data, { [pk]: r[pk] });
            return updated;
          }
          return r;
        });
        write(table, rows);
        return Promise.resolve(updated);
      },
      // DELETE /api/<table>/:id
      remove: function (id) {
        var rows = read(table).filter(function (r) { return String(r[pk]) !== String(id); });
        write(table, rows);
        return Promise.resolve(true);
      },
      pk: pk
    };
  }

  var api = {};
  Object.keys(SCHEMA).forEach(function (t) { api[t] = makeApi(t); });

  api.resetAll = function () {
    Object.keys(SCHEMA).forEach(function (t) {
      localStorage.removeItem(key(t));
    });
    return Promise.resolve(true);
  };

  api.tables = Object.keys(SCHEMA);
  api.schema = SCHEMA;

  global.api = api;
})(window);