/* /quiz/: six everyday moments, four kinds of busy brain, then "what's in your head right now?"
   sorted the way the app's Today screen does it (Now, After this, Moved to tomorrow, Start with me).
   Just for fun, no scores, nothing leaves the page except anonymous counts.
   URL: ?r=<type> opens a result. &m=<counts> keeps the brain mix, &d=<things> keeps the sorted list
   (so TikTok's "Open in browser" lands on the same page). ?src=ig|tiktok|mia|yt|dm|share is kept everywhere. */
(function () {
  "use strict";

  var STORE = "https://apps.apple.com/app/apple-store/id6819672437?pt=129569890&ct=quiz&mt=8";
  var SITE = "https://idealizepalace.com/quiz/";
  var ASK = "What kind of overwhelmed is your brain?";

  var TYPES = {
    launchpad: {
      name: "The Launch Pad", pose: "hero", color: "#E8925E",
      tag: "All fuel. Just waiting for the countdown.",
      seen: "You know what to do. You even want to do it. Starting is the part that weighs a ton, so the first step sits there looking huge while the day slips by. Then something clicks, you get going, and you're hard to stop.",
      tricks: [
        "Shrink the first step until it's almost silly. Not “do my taxes”. Just “open the folder”.",
        "Set a 2-minute timer and tell yourself you can stop when it rings. Most days you won't."
      ],
      app: "Hold the bubble and say the thing you keep putting off. Idealize hands you one tiny first step, small enough to actually start.",
      share: "I'm The Launch Pad: all fuel, just waiting for the countdown."
    },
    tabs: {
      name: "The Tab Collector", pose: "eureka", color: "#5FA3E6",
      tag: "Every idea gets a tab. None of them get closed.",
      seen: "Your brain opens a new tab every time something looks interesting, which is all day long. That's where your best ideas come from. It's also why 40 half-done things are running at once, and why it gets so loud in there.",
      tricks: [
        "Write every open loop down, one line each. Paper is fine. Then circle three for today.",
        "When a new idea pops up mid-task, park it on a “later” note instead of opening it now."
      ],
      app: "Hold the bubble and empty every tab in your head at once. Idealize sorts it into one list, most urgent first, so you can close a few.",
      share: "I'm The Tab Collector: every idea gets a tab, none of them get closed."
    },
    nightshift: {
      name: "The Night Shift", pose: "curious", color: "#29507A",
      tag: "Your brain clocks in when the lights go off.",
      seen: "All day you hold it together. Then the lights go off and your brain starts its shift: what you said, what you forgot, what could go wrong tomorrow. You care a lot, and your brain picks 2 am to show it.",
      tricks: [
        "Keep paper by the bed. When a thought loops, write it down with one next step. That's tonight's job done.",
        "Give worries a time slot, like 10 minutes at 6 pm. At 2 am, tell them they're booked for tomorrow."
      ],
      app: "At 2 am, hold the bubble and say it all, or type it. Idealize sorts it and keeps it for the morning, so your head can stop holding it.",
      share: "I'm The Night Shift: my brain clocks in when the lights go off."
    },
    vanishing: {
      name: "The Vanishing Act", pose: "forget", color: "#5FAF82",
      tag: "Now you see it. Now you don't.",
      seen: "Ideas show up brilliant and leave just as fast. So do your keys, your lunch and the reason you walked into this room. Your head moves fast and doesn't stop to save things. That's why you're full of ideas, and why the keys were in your hand.",
      tricks: [
        "Give your things one home. Keys, wallet and headphones live in one bowl by the door, nowhere else.",
        "Put things where you'll trip over them. The parcel to post goes on top of your shoes."
      ],
      app: "The second a thought shows up, hold the bubble and say it. Idealize keeps it safe and reminds you when it's time.",
      share: "I'm The Vanishing Act: now you see it, now you don't."
    }
  };
  var ORDER = ["launchpad", "tabs", "nightshift", "vanishing"];

  var QUESTIONS = [
    { q: "An email needs a three-word reply. It's been three days. What's going on?", a: [
      ["launchpad", "I've opened it nine times. Typing is a whole other thing."],
      ["vanishing", "Wait. What email?"],
      ["tabs", "It's open, next to 30 other things I'm also about to do."],
      ["nightshift", "I wrote the perfect reply in my head. At 2 am. Twice."] ] },
    { q: "Look at your browser right now. Be honest.", a: [
      ["tabs", "47 tabs. Every single one is for later."],
      ["nightshift", "I closed them all. My brain kept them open anyway."],
      ["launchpad", "One tab: the thing I should be doing. I've been looking at it for 20 minutes."],
      ["vanishing", "A few. No idea why half of them are open."] ] },
    { q: "It's 2 am and you're in bed. What's your brain doing?", a: [
      ["nightshift", "Replaying one thing I said at lunch. On loop. In HD."],
      ["vanishing", "Having a brilliant idea it will lose by breakfast."],
      ["launchpad", "Making a perfect plan for tomorrow. Tomorrow-me will just stare at it."],
      ["tabs", "Planning a trip, a new hobby and maybe a business."] ] },
    { q: "It's 4 pm. When did you last eat?", a: [
      ["launchpad", "I'm starving, but food has so many steps."],
      ["tabs", "I started making toast, then sorted a drawer, then answered a text."],
      ["vanishing", "I made lunch. It's still on the counter."],
      ["nightshift", "No idea. I was busy replaying a conversation."] ] },
    { q: "Your to-do list is right there. What happens next?", a: [
      ["tabs", "I add five new things to it. Feels productive."],
      ["launchpad", "I stare at it. It stares back. Nobody moves."],
      ["nightshift", "I worry about all of it at once and do none of it."],
      ["vanishing", "Which list? I have four, in three apps and on a receipt."] ] },
    { q: "You need your keys to leave. Where are they?", a: [
      ["vanishing", "In my hand. The whole time."],
      ["nightshift", "Found them. Now I'm thinking about what they meant by “ok”."],
      ["tabs", "Somewhere along the trail of six things I started this morning."],
      ["launchpad", "I know where. Getting up to go get them is the hard part."] ] }
  ];
  var STEPS = QUESTIONS.length + 1; // the six moments + "what's in your head"

  // Things people tap on the last step. s = the tiny first step, m = minutes for Start with me, u = how soon it bites (sorts Now first).
  var THINGS = [
    { id: "bill", t: "Pay a bill", s: "Open the bank app", m: 2, u: 9 },
    { id: "email", t: "Reply to that email", s: "Write one ugly first line", m: 2, u: 8 },
    { id: "work", t: "That work project", s: "Open the file and add one line", m: 5, u: 7 },
    { id: "paper", t: "Paperwork", s: "Open the folder. Just open it.", m: 2, u: 7 },
    { id: "dentist", t: "Book the dentist", s: "Look up the number. Only that.", m: 2, u: 6 },
    { id: "call", t: "Call someone back", s: "Text them: can I call you at 7?", m: 2, u: 6 },
    { id: "sub", t: "Cancel a subscription", s: "Open Settings, then Subscriptions", m: 2, u: 6 },
    { id: "gift", t: "A birthday present", s: "Write 3 ideas in your notes", m: 2, u: 6 },
    { id: "texts", t: "Unanswered texts", s: "Answer just the oldest one", m: 2, u: 5 },
    { id: "laundry", t: "Laundry", s: "Put one load in the machine", m: 5, u: 5 },
    { id: "parcel", t: "Return a parcel", s: "Put it on top of your shoes", m: 2, u: 5 },
    { id: "food", t: "Groceries", s: "Write 3 things on a list", m: 2, u: 5 },
    { id: "kitchen", t: "Clean the kitchen", s: "Clear just the sink", m: 5, u: 4 },
    { id: "room", t: "Tidy my room", s: "Put 10 things away. Only 10.", m: 5, u: 3 },
    { id: "gym", t: "Go to the gym", s: "Put your gym shoes by the door", m: 2, u: 3 },
    { id: "side", t: "My side project", s: "Write what done looks like, in one line", m: 5, u: 2 }
  ];
  var BY_ID = {};
  THINGS.forEach(function (x) { BY_ID[x.id] = x; });
  // Something they typed themselves: guess a tiny first step from the words, else a safe one.
  var GUESS = [
    [/e-?mail|mail|reply|respond|message|dm\b/i, "Write one ugly first line"],
    [/\bpay|bill|rent|bank|invoice|money|debt/i, "Open the bank app"],
    [/\bcall|ring|phone/i, "Find the number and press call"],
    [/\bbook|appointment|dentist|doctor|haircut|vet\b/i, "Find the number or the booking page"],
    [/tax|form|paperwork|document|admin|visa|passport|insurance/i, "Open the folder. Just open it."],
    [/clean|tidy|wash|dishes|laundry|vacuum|hoover|declutter/i, "Set a 5-minute timer and do one spot"],
    [/\bbuy|shop|order|grocer|present|gift/i, "Put it in a basket or on a list"],
    [/study|exam|essay|homework|assignment|thesis|revise|read/i, "Open it and read the first page"],
    [/work|project|report|presentation|deck|deadline|client/i, "Open the file and add one line"],
    [/gym|run\b|walk|exercise|workout|yoga/i, "Put your shoes by the door"],
    [/text|whatsapp|answer/i, "Answer just the oldest one"]
  ];
  function own(text) {
    var t = text.replace(/\s+/g, " ").trim().slice(0, 40);
    if (!t) return null;
    t = t.charAt(0).toUpperCase() + t.slice(1);
    var s = "Do just the first 2 minutes of it";
    for (var i = 0; i < GUESS.length; i++) if (GUESS[i][0].test(t)) { s = GUESS[i][1]; break; }
    return { id: "_" + t, t: t, s: s, m: 2, u: 5, own: true };
  }

  // ---- context
  var params = new URLSearchParams(location.search);
  var src = (params.get("src") || "").toLowerCase();
  if (!/^[a-z0-9-]{1,24}$/.test(src)) src = "";
  // App Store campaign per source, so App Store Connect can tell Instagram bio, TikTok bio, Mia's link page and Comment QUIZ DMs apart.
  var CT = src === "ig" ? "quiz-ig" : src === "tiktok" ? "quiz-tt" : src === "dm" ? "quiz-dm" : src === "mia" ? "quiz-mia" : src === "yt" ? "quiz-yt" : "quiz";
  STORE = STORE.replace("ct=quiz", "ct=" + CT);
  var root0 = document.documentElement.classList;
  var tt = root0.contains("intt"), droid = root0.contains("android"); // both set in the page head
  var os = droid ? "android" : /iPhone|iPad|iPod/i.test(navigator.userAgent || "") || (/Mac/i.test(navigator.platform || "") && navigator.maxTouchPoints > 1) ? "ios" : "other";
  var LIST = "/list/?src=quiz-android" + (src ? "-" + src : "");
  // TikTok's "Open in browser" can reopen the bio link itself, which lands on the start screen. So outside TikTok, the start screen
  // of a TikTok bio link offers the app straight away. Not on Android: there is no app there yet.
  var fromBio = !tt && (src === "mia" || src === "tiktok") && !droid;
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---- anonymous counts: same setup as the bio link pages (random id per visit, no person profile, no location lookup, no cookies)
  var K = "phc_vDJv6ztknBA2YRVR6KC6F3j2TRK58YtbgSRV9fyjnZep";
  var LIVE = /(^|\.)idealizepalace\.com$/i.test(location.hostname);
  var id = "web-" + Math.random().toString(36).slice(2) + Date.now().toString(36);
  function ev(name, extra) {
    var p = { $process_person_profile: false, $geoip_disable: true, page: "quiz", ct: CT, src: src || "none", in_tiktok: tt, os: os, $current_url: location.origin + location.pathname };
    for (var k in extra) if (Object.prototype.hasOwnProperty.call(extra, k)) p[k] = extra[k];
    if (!LIVE) { (window.__quizEvents = window.__quizEvents || []).push({ event: name, properties: p }); return; } // local previews never send
    try {
      fetch("https://eu.i.posthog.com/capture/", { method: "POST", mode: "no-cors", keepalive: true, headers: { "Content-Type": "text/plain" },
        body: JSON.stringify({ api_key: K, event: name, distinct_id: id, properties: p }) });
    } catch (e) {}
  }

  // ---- elements
  function $(i) { return document.getElementById(i); }
  var root = document.documentElement;
  var screens = { start: $("s-start"), q: $("s-q"), dump: $("s-dump"), sort: $("s-sort"), r: $("s-r") };
  var answersEl = $("answers"), qTitle = $("q-title"), countEl = $("count"), bar = $("bar");
  var answers = [], current = null, busy = false, runs = 0, inRun = false; // runs = quizzes finished this visit
  var picked = [];      // things tapped on the last step, in tap order
  var custom = [];      // things they typed, offered as chips
  var mixCounts = null; // [launchpad, tabs, nightshift, vanishing] from this run or the URL
  var list = [];        // the sorted things shown in the demo

  if (window.Bubbles) {
    $("start-bub").innerHTML = window.Bubbles("welcome");
    $("won-bub").innerHTML = window.Bubbles("eureka");
  }
  $("get").href = STORE;
  $("sticky").href = droid ? LIST : STORE;
  $("open").href = STORE;
  $("notify").href = LIST;
  $("notify-top").href = LIST;
  if (droid) { // no Android app yet: offer the email list instead of a button they can't use
    $("facts").textContent = "Idealize is on iPhone for now. Leave your email and you'll be the first to know.";
    $("getbox-h").textContent = "There's an app that sorts it for you";
  }

  function setURL(type) {
    var q = [];
    if (type) q.push("r=" + type);
    if (type && mixCounts) q.push("m=" + mixCounts.join(""));
    if (type && list.length) q.push("d=" + encodeURIComponent(list.map(function (x) { return x.id; }).join("|")));
    if (src) q.push("src=" + src);
    try { history.replaceState(null, "", location.pathname + (q.length ? "?" + q.join("&") : "")); } catch (e) {}
  }
  function focusTop(el) {
    window.scrollTo(0, 0);
    try { el.focus({ preventScroll: true }); } catch (e) { el.focus(); }
  }
  function show(name) {
    for (var k in screens) {
      var s = screens[k];
      if (k === name) {
        s.hidden = false;
        // replay the entrance animation
        s.style.animation = "none"; void s.offsetWidth; s.style.animation = "";
      } else s.hidden = true;
    }
    root.classList.toggle("on-result", name === "r");
    updateSticky();
  }

  // ---- quiz flow
  function start(how) {
    answers = [];
    picked = [];
    list = [];
    mixCounts = null;
    current = null;
    stopTimer();
    document.title = ASK + " · Idealize";
    if (!inRun) ev("quiz_started", { retake: runs > 0, from: how }); // not again after Back to the start screen
    inRun = true;
    setURL(null);
    ask(0);
  }

  function ask(i) {
    var Q = QUESTIONS[i];
    busy = false;
    countEl.textContent = (i + 1) + " of " + STEPS;
    bar.style.width = (i / STEPS * 100) + "%";
    qTitle.textContent = Q.q;
    answersEl.innerHTML = "";
    Q.a.forEach(function (pair) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "ans";
      b.textContent = pair[1];
      if (answers[i] === pair[0]) b.classList.add("was");
      b.addEventListener("click", function () { pick(i, pair[0], b); });
      answersEl.appendChild(b);
    });
    show("q");
    focusTop(qTitle);
  }

  function pick(i, type, btn) {
    if (busy) return;
    busy = true;
    btn.classList.add("picked");
    answers[i] = type;
    answers.length = i + 1;
    ev("quiz_answered", { q: i + 1 });
    bar.style.width = ((i + 1) / STEPS * 100) + "%";
    setTimeout(function () {
      if (i + 1 < QUESTIONS.length) ask(i + 1);
      else askDump();
    }, reduce ? 120 : 260);
  }

  // ---- step 7: what's in your head
  var chipsEl = $("chips"), sortBtn = $("sort");
  function chip(thing) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "chip" + (thing.own ? " mine" : "");
    b.textContent = thing.t;
    b.setAttribute("aria-pressed", picked.indexOf(thing.id) > -1 ? "true" : "false");
    b.addEventListener("click", function () {
      var at = picked.indexOf(thing.id);
      if (at > -1) picked.splice(at, 1); else picked.push(thing.id);
      b.setAttribute("aria-pressed", at > -1 ? "false" : "true");
      updateSort();
    });
    return b;
  }
  function drawChips() {
    chipsEl.innerHTML = "";
    custom.forEach(function (x) { chipsEl.appendChild(chip(x)); });
    THINGS.forEach(function (x) { chipsEl.appendChild(chip(x)); });
    updateSort();
  }
  function updateSort() {
    var n = picked.length;
    sortBtn.disabled = n === 0;
    sortBtn.textContent = n === 0 ? "Tap at least one" : n === 1 ? "Sort my head (1 thing)" : "Sort my head (" + n + " things)";
  }
  function askDump() {
    busy = false;
    $("d-bar").style.width = (QUESTIONS.length / STEPS * 100) + "%";
    drawChips();
    show("dump");
    focusTop($("d-title"));
  }
  $("own").addEventListener("submit", function (e) {
    e.preventDefault();
    var input = $("own-in"), x = own(input.value);
    if (!x) return;
    input.value = "";
    if (!thing(x.id)) custom.unshift(x);
    if (picked.indexOf(x.id) < 0) picked.push(x.id);
    drawChips();
    input.blur();
  });
  function thing(key) {
    if (BY_ID[key]) return BY_ID[key];
    for (var i = 0; i < custom.length; i++) if (custom[i].id === key) return custom[i];
    return null;
  }
  // Most urgent first; a tie keeps the order they tapped.
  function sortThings(keys) {
    var out = [];
    keys.forEach(function (k, i) { var x = thing(k); if (x) out.push({ x: x, i: i }); });
    out.sort(function (a, b) { return b.x.u - a.x.u || a.i - b.i; });
    return out.map(function (o) { return o.x; });
  }

  sortBtn.addEventListener("click", function () {
    if (!picked.length) return;
    ev("quiz_answered", { q: STEPS });
    ev("quiz_dump", { n: picked.length, own: picked.filter(function (k) { return k.charAt(0) === "_"; }).length });
    list = sortThings(picked);
    sorting(function () { finish(); });
  });
  $("skip").addEventListener("click", function () {
    ev("quiz_dump_skip", {});
    list = [];
    finish();
  });
  $("d-back").addEventListener("click", function () { ask(QUESTIONS.length - 1); });

  // The little "sorting" moment: the tapped things fly into the bubble.
  function sorting(done) {
    var wrap = $("orb-wrap"), line = $("sort-line");
    [].slice.call(wrap.querySelectorAll(".fly")).forEach(function (n) { n.remove(); });
    show("sort");
    window.scrollTo(0, 0);
    if (reduce) { line.textContent = "Sorted."; setTimeout(done, 500); return; }
    var lines = ["Splitting it up…", "Putting first things first…", "Finding tiny first steps…"];
    line.textContent = "Sorting your head…";
    list.slice(0, 8).forEach(function (x, i) {
      var f = document.createElement("span");
      f.className = "fly";
      f.textContent = x.t;
      var a = (i / Math.min(list.length, 8)) * Math.PI * 2 - Math.PI / 2;
      f.style.setProperty("--x", Math.round(Math.cos(a) * 70) + "px"); // chips are wide: keep them on screen
      f.style.setProperty("--y", Math.round(Math.sin(a) * 150) + "px");
      f.style.animationDelay = (i * 110) + "ms";
      wrap.appendChild(f);
    });
    lines.forEach(function (t, i) { setTimeout(function () { line.textContent = t; }, 650 + i * 650); });
    setTimeout(done, 2700);
  }

  function finish() {
    var t = resultOf(answers);
    mixCounts = ORDER.map(function (k) { return answers.filter(function (a) { return a === k; }).length; });
    ev("quiz_result", { type: t, things: list.length });
    runs++;
    inRun = false;
    showResult(t, "quiz");
  }

  // Most picked type wins. A tie goes to the type picked most recently.
  function resultOf(arr) {
    var count = {}, last = {}, best = null;
    arr.forEach(function (t, i) { count[t] = (count[t] || 0) + 1; last[t] = i; });
    ORDER.forEach(function (t) {
      if (!count[t]) return;
      if (!best || count[t] > count[best] || (count[t] === count[best] && last[t] > last[best])) best = t;
    });
    return best || ORDER[0];
  }

  // ---- brain mix bars
  function mixRows(counts) {
    var total = counts.reduce(function (a, b) { return a + b; }, 0);
    if (!total) return [];
    var rows = ORDER.map(function (k, i) { return { k: k, n: counts[i], p: Math.round(counts[i] / total * 100) }; })
      .filter(function (r) { return r.n > 0; })
      .sort(function (a, b) { return b.n - a.n; });
    var sum = rows.reduce(function (a, r) { return a + r.p; }, 0);
    if (rows.length) rows[0].p += 100 - sum; // so it adds up to 100
    return rows.slice(0, 3);
  }
  function drawMix(counts) {
    var el = $("mix"), rows = counts ? mixRows(counts) : [];
    el.innerHTML = "";
    el.hidden = rows.length < 2; // one type only: nothing to compare
    if (el.hidden) return;
    var h = document.createElement("p");
    h.className = "mix-h";
    h.textContent = "Your brain mix";
    el.appendChild(h);
    rows.forEach(function (r) {
      var row = document.createElement("div");
      row.className = "mix-row";
      row.innerHTML = '<span class="mix-n"></span><span class="mix-bar"><i></i></span><span class="mix-p"></span>';
      row.querySelector(".mix-n").textContent = TYPES[r.k].name.replace(/^The /, "");
      row.querySelector(".mix-p").textContent = r.p + "%";
      var i = row.querySelector("i");
      i.style.background = TYPES[r.k].color;
      i.style.width = "0%";
      el.appendChild(row);
      setTimeout(function () { i.style.width = r.p + "%"; }, reduce ? 0 : 250);
    });
  }

  // ---- the Today preview, like the app
  function drawDemo(type) {
    var demo = $("demo");
    stopTimer();
    if (!list.length) { demo.hidden = true; return; }
    demo.hidden = false;
    var day = "";
    try { day = new Date().toLocaleDateString("en-GB", { weekday: "long" }); } catch (e) {}
    $("ph-day").textContent = (day ? day + " · " : "") + "Today";
    $("ph-count").textContent = list.length === 1 ? "1 thing" : list.length + " things";
    $("now-view").hidden = false;
    $("focus").hidden = true;
    $("won").hidden = true;
    fillDemo();
  }
  function fillDemo() {
    var now = list[0], next = list[1], rest = list.slice(2);
    $("now-t").textContent = now.t;
    $("now-s").textContent = "First step: " + now.s;
    $("swap").hidden = list.length < 2;
    $("after").hidden = !next;
    if (next) { $("after-t").textContent = next.t; $("after-s").textContent = "First step: " + next.s; }
    $("moved").hidden = !rest.length;
    $("moved-l").textContent = rest.map(function (x) { return x.t; }).join(" · ");
  }
  $("swap").addEventListener("click", function () {
    if (list.length < 2) return;
    list.push(list.shift()); // Now goes to the back, the next one steps up
    ev("quiz_demo_swap", {});
    var card = $("nowcard");
    card.classList.remove("bump"); void card.offsetWidth; card.classList.add("bump");
    fillDemo();
    setURL(current);
  });

  // Start with me: a short timer sized to the step, like the app.
  var timer = null, left = 0, full = 0;
  function stopTimer() { if (timer) clearInterval(timer); timer = null; }
  function fmt(s) { return Math.floor(s / 60) + ":" + ("0" + (s % 60)).slice(-2); }
  function tick() {
    $("ring-n").textContent = fmt(left);
    var c = 2 * Math.PI * 52;
    $("ring-fill").style.strokeDasharray = c;
    $("ring-fill").style.strokeDashoffset = c * (1 - left / full);
  }
  $("go").addEventListener("click", function () {
    var now = list[0];
    full = left = now.m * 60;
    $("focus-t").textContent = now.s;
    $("focus-s").textContent = now.t;
    $("now-view").hidden = true;
    $("focus").hidden = false;
    $("focus-live").textContent = now.m + " minute timer started. " + now.s + ".";
    tick();
    ev("quiz_demo_start", { m: now.m });
    stopTimer();
    timer = setInterval(function () {
      left--;
      tick();
      if (left <= 0) win("time");
    }, 1000);
  });
  $("done").addEventListener("click", function () { win("done"); });
  $("stop").addEventListener("click", function () {
    stopTimer();
    $("focus").hidden = true;
    $("now-view").hidden = false;
  });
  function win(how) {
    stopTimer();
    ev("quiz_demo_done", { how: how });
    $("focus").hidden = true;
    $("won").hidden = false;
    $("won-t").textContent = how === "time" ? "Time's up. You started, that counts." : "Done. One thing out of your head.";
    $("won-s").textContent = list.length > 1 ? "Next up: " + list[1].t + "." : "";
    var badge = $("get");
    badge.classList.remove("glow"); void badge.offsetWidth; badge.classList.add("glow");
  }

  function showResult(type, via) {
    var T = TYPES[type];
    current = type;
    ORDER.forEach(function (t) { root.classList.remove("t-" + t); });
    root.classList.add("t-" + type);
    $("r-bub").innerHTML = window.Bubbles ? window.Bubbles(T.pose) : "";
    var shared = src === "share" && runs === 0; // came from someone's shared link and hasn't taken the quiz yet
    var mine = via === "quiz" || (via === "link" && !shared); // a link without src=share is their own result (reload, or TikTok's Open in browser)
    if (via === "browse") { list = []; mixCounts = null; }
    $("r-eyebrow").textContent = mine ? "Your brain is" : via === "link" ? "Shared result" : "One of the four kinds";
    $("r-title").textContent = T.name;
    $("r-tag").textContent = T.tag;
    $("r-seen").textContent = T.seen;
    $("getbox").hidden = shared; // a friend's result: the quiz comes first
    drawMix(mine ? mixCounts : null);
    drawDemo(type);

    // One app block: their own list drawn like the app when they tapped some, otherwise the app's home screen.
    var hasList = !$("demo").hidden;
    $("get").classList.remove("glow");
    $("sayit").hidden = hasList;
    if (hasList) {
      var back = via === "link" && mine; // reopened their own result later
      $("appsec-h").textContent = back ? "Your list is still here" : "Here's your list in Idealize";
      $("appsec-sub").textContent = back ? "Still in your head? Start with one thing. The rest can wait." : "One thing first, with a tiny first step. The rest can wait.";
      $("pitch").textContent = "In the app you don't tap anything. Hold the bubble, say what's on your mind, and Idealize sorts it like this.";
    } else {
      $("appsec-h").textContent = "Where Idealize comes in";
      $("appsec-sub").textContent = T.app;
      $("pitch").textContent = "";
    }

    var ol = $("r-tricks");
    ol.innerHTML = "";
    T.tricks.forEach(function (x) { var li = document.createElement("li"); li.textContent = x; ol.appendChild(li); });
    $("status").textContent = "";
    $("friend").hidden = !shared;
    $("again").textContent = runs > 0 || mine ? "Take the quiz again" : "Take the quiz yourself";
    var others = $("others");
    others.innerHTML = "";
    ORDER.forEach(function (t) {
      if (t === type) return;
      var a = document.createElement("a");
      a.href = "/quiz/?r=" + t + (src ? "&src=" + src : "");
      a.textContent = TYPES[t].name;
      a.addEventListener("click", function (e) { e.preventDefault(); showResult(t, "browse"); });
      others.appendChild(a);
    });
    document.title = T.name + " · " + ASK;
    setURL(type);
    show("r");
    focusTop($("r-title"));
    storyFile = null;
    makeStory(type, mine ? mixCounts : null); // ready before they tap, so the share sheet opens straight away
  }

  // ---- sticky App Store bar: shows on the result once the main button is out of view
  var seenTop = true, seenBox = false, seenBadge = false;
  function sticky(on) {
    var s = $("sticky");
    s.classList.toggle("on", !!on);
    s.setAttribute("aria-hidden", on ? "false" : "true");
    s.tabIndex = on ? 0 : -1;
  }
  function updateSticky() {
    var onStart = fromBio && !screens.start.hidden;
    $("sticky-b").textContent = onStart ? "Done the quiz?" : "Idealize";
    $("sticky-s").textContent = droid ? "Coming to Android" : onStart ? "Search Idealize on the App Store" : "Or search it on the App Store";
    root.classList.toggle("bar-start", onStart);
    $("sticky-e").textContent = droid ? "Tell me" : "Get";
    sticky(onStart || (!screens.r.hidden && (!tt || droid) && !seenTop && !seenBox && !seenBadge));
  }
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (es) { seenTop = es[0].isIntersecting; updateSticky(); }).observe($("rcard"));
    new IntersectionObserver(function (es) { seenBox = es[0].isIntersecting; updateSticky(); }).observe($("getbox"));
    new IntersectionObserver(function (es) { seenBadge = es[0].isIntersecting; updateSticky(); }).observe($(droid ? "notify" : "get"));
  }

  // ---- share a link: native sheet where there is one, otherwise copy it
  function shareLink(t) { return SITE + "?r=" + t + "&src=share"; }
  function copied(ok) {
    $("status").textContent = ok ? "Link copied. Paste it anywhere." : "Couldn't copy. The link is idealizepalace.com/quiz";
  }
  function legacyCopy(text, cb) {
    var ta = document.createElement("textarea");
    ta.value = text; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.top = "0"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select(); ta.setSelectionRange(0, text.length);
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (e) {}
    document.body.removeChild(ta);
    cb(ok);
  }
  function copyText(text, cb) {
    if (navigator.clipboard && navigator.clipboard.writeText && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(function () { cb(true); }, function () { legacyCopy(text, cb); });
    } else legacyCopy(text, cb);
  }
  function copyLink(text) { copyText(text, copied); }
  $("share").addEventListener("click", function () {
    var t = current, T = TYPES[t], url = shareLink(t);
    var data = { title: T.name, text: T.share + " " + ASK, url: url };
    if (navigator.share && (!navigator.canShare || navigator.canShare(data))) {
      ev("quiz_share", { type: t, method: "sheet" });
      navigator.share(data).catch(function (e) { if (!e || e.name !== "AbortError") copyLink(url); });
    } else {
      ev("quiz_share", { type: t, method: "copy" });
      copyLink(url);
    }
  });

  // ---- story picture (1080 x 1920), drawn on a canvas
  var storyFile = null, storyURL = "", storyFor = "";
  function loadImg(srcURL) {
    return new Promise(function (ok, no) { var i = new Image(); i.onload = function () { ok(i); }; i.onerror = no; i.src = srcURL; });
  }
  function wrapLines(ctx, text, max) {
    var words = text.split(" "), lines = [], line = "";
    words.forEach(function (w) {
      var test = line ? line + " " + w : w;
      if (ctx.measureText(test).width > max && line) { lines.push(line); line = w; } else line = test;
    });
    if (line) lines.push(line);
    return lines;
  }
  function makeStory(type, counts) {
    var key = type + (counts ? counts.join("") : "");
    storyFor = key;
    var T = TYPES[type], W = 1080, H = 1920;
    var c = document.createElement("canvas");
    c.width = W; c.height = H;
    var x = c.getContext("2d");
    var dark = type === "nightshift";
    var fonts = document.fonts && document.fonts.load ? Promise.all([document.fonts.load("800 100px Nunito"), document.fonts.load("700 40px Nunito")]).catch(function () {}) : Promise.resolve();
    var svg = window.Bubbles ? "data:image/svg+xml;charset=utf-8," + encodeURIComponent(window.Bubbles(T.pose)) : "";
    return fonts.then(function () {
      return Promise.all([svg ? loadImg(svg).catch(function () { return null; }) : null, loadImg("/assets/img/icon-192.png").catch(function () { return null; })]);
    }).then(function (imgs) {
      if (storyFor !== key) return; // they moved on to another result
      var g = x.createLinearGradient(0, 0, 0, H);
      var bg = { launchpad: ["#FEF0E5", "#F6CFB4"], tabs: ["#E8F2FC", "#BFD8F0"], nightshift: ["#24476E", "#0E2034"], vanishing: ["#EEF6F0", "#C9E1D0"] }[type];
      g.addColorStop(0, bg[0]); g.addColorStop(1, bg[1]);
      x.fillStyle = g; x.fillRect(0, 0, W, H);
      if (dark) { x.fillStyle = "rgba(255,255,255,.8)"; for (var s = 0; s < 60; s++) { x.beginPath(); x.arc((s * 397) % W, (s * 613) % 1100, s % 3 ? 2 : 3.2, 0, 7); x.fill(); } }
      var ink = dark ? "#FFFFFF" : "#1F3A52", soft = dark ? "#D6E5F3" : "#4E6377";
      x.textAlign = "center";
      // brand
      if (imgs[1]) { x.save(); x.beginPath(); x.roundRect ? x.roundRect(400, 120, 64, 64, 16) : x.rect(400, 120, 64, 64); x.clip(); x.drawImage(imgs[1], 400, 120, 64, 64); x.restore(); }
      x.fillStyle = ink; x.font = "800 44px Nunito, sans-serif"; x.textAlign = "left"; x.fillText("Idealize", 484, 167); x.textAlign = "center";
      // eyebrow + name
      x.fillStyle = dark ? "#A9D2F7" : "#2F6FAE"; x.font = "800 40px Nunito, sans-serif";
      x.fillText("MY BRAIN IS", W / 2, 330);
      x.fillStyle = ink; x.font = "800 120px Nunito, sans-serif";
      var nl = wrapLines(x, T.name, 940);
      nl.forEach(function (l, i) { x.fillText(l, W / 2, 470 + i * 128); });
      var y = 470 + (nl.length - 1) * 128;
      // Bubbles
      var bw = 500, bh = bw * 560 / 440;
      if (imgs[0]) x.drawImage(imgs[0], W / 2 - bw / 2, y + 40, bw, bh);
      y += 40 + bh + 70; // first tagline baseline sits clear of the feet
      // tagline
      x.fillStyle = soft; x.font = "700 50px Nunito, sans-serif";
      var tl = wrapLines(x, T.tag, 880);
      tl.forEach(function (l, i) { x.fillText(l, W / 2, y + i * 64); });
      var y2b = y + (tl.length - 1) * 64 + 100;
      // mix
      var rows = counts ? mixRows(counts) : [];
      if (rows.length > 1) {
        rows.forEach(function (r, i) {
          var ry = y2b + i * 76;
          x.textAlign = "left"; x.fillStyle = ink; x.font = "800 38px Nunito, sans-serif";
          x.fillText(TYPES[r.k].name.replace(/^The /, ""), 140, ry + 14);
          x.fillStyle = dark ? "rgba(255,255,255,.18)" : "rgba(31,58,82,.12)";
          x.beginPath(); x.roundRect ? x.roundRect(480, ry - 14, 380, 30, 15) : x.rect(480, ry - 14, 380, 30); x.fill();
          x.fillStyle = dark && r.k === "nightshift" ? "#A9D2F7" : TYPES[r.k].color;
          x.beginPath(); x.roundRect ? x.roundRect(480, ry - 14, Math.max(30, 380 * r.p / 100), 30, 15) : x.rect(480, ry - 14, 380 * r.p / 100, 30); x.fill();
          x.textAlign = "right"; x.fillStyle = ink; x.fillText(r.p + "%", 950, ry + 14);
        });
        x.textAlign = "center";
      }
      // footer pill
      x.fillStyle = dark ? "#FFFFFF" : "#1F3A52";
      x.beginPath(); x.roundRect ? x.roundRect(170, 1660, 740, 130, 65) : x.rect(170, 1660, 740, 130); x.fill();
      x.fillStyle = dark ? "#1F3A52" : "#FFFFFF"; x.font = "800 40px Nunito, sans-serif";
      x.fillText("Which one are you?", W / 2, 1715);
      x.font = "700 34px Nunito, sans-serif"; x.fillText("idealizepalace.com/quiz", W / 2, 1765);
      return new Promise(function (ok) { c.toBlob(ok, "image/png"); });
    }).then(function (blob) {
      if (!blob || storyFor !== key) return;
      try { storyFile = new File([blob], "my-brain-" + type + ".png", { type: "image/png" }); } catch (e) { storyFile = null; }
      if (storyURL) URL.revokeObjectURL(storyURL);
      storyURL = URL.createObjectURL(blob);
    }).catch(function () {});
  }
  function openSheet() {
    if (!storyURL) return;
    $("sheet-img").src = storyURL;
    $("sheet").hidden = false;
    $("sheet-close").focus();
  }
  $("story").addEventListener("click", function () {
    var t = current;
    if (storyFile && navigator.canShare && navigator.share && navigator.canShare({ files: [storyFile] })) {
      ev("quiz_story", { type: t, method: "sheet" });
      navigator.share({ files: [storyFile] }).catch(function (e) { if (!e || e.name !== "AbortError") openSheet(); });
    } else if (storyURL) {
      ev("quiz_story", { type: t, method: "image" });
      openSheet();
    } else {
      $("status").textContent = "One second, making your picture…";
      makeStory(t, mixCounts).then(function () { $("status").textContent = ""; openSheet(); });
    }
  });
  $("sheet-close").addEventListener("click", function () { $("sheet").hidden = true; $("story").focus(); });
  $("sheet").addEventListener("click", function (e) { if (e.target === $("sheet")) { $("sheet").hidden = true; } });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !$("sheet").hidden) { $("sheet").hidden = true; $("story").focus(); } });

  $("get").addEventListener("click", function () { ev("quiz_store_tap", { type: current, place: "card", things: list.length }); });
  $("open").addEventListener("click", function () { ev("quiz_store_tap", { type: current, place: "top", things: list.length }); });
  $("sticky").addEventListener("click", function () { ev(droid ? "quiz_list_tap" : "quiz_store_tap", { type: current, place: current ? "sticky" : "start", things: list.length }); });
  $("notify").addEventListener("click", function () { ev("quiz_list_tap", { type: current, place: "card", things: list.length }); });
  $("notify-top").addEventListener("click", function () { ev("quiz_list_tap", { type: current, place: "top", things: list.length }); });
  // Copy the app's name, ready to paste into the App Store search
  var copyT = null;
  $("copy").addEventListener("click", function () {
    ev("quiz_copy_tap", { type: current });
    copyText("Idealize", function (ok) {
      $("copy").textContent = ok ? "Copied" : "Copy";
      $("copy-live").textContent = ok ? "Copied. Paste it in the App Store search." : "Couldn't copy. Search Idealize on the App Store.";
      clearTimeout(copyT);
      copyT = setTimeout(function () { $("copy").textContent = "Copy"; }, 2500);
    });
  });
  $("start").addEventListener("click", function () { start("start"); });
  $("again").addEventListener("click", function () { start(runs > 0 ? "retake" : "result"); });
  $("friend-start").addEventListener("click", function () { start("shared"); });
  $("back").addEventListener("click", function () {
    if (busy) return;
    var i = Math.max(0, answers.length - 1);
    if (answers.length === 0) { show("start"); focusTop($("start-title")); return; }
    answers.length = i;
    ask(i);
  });

  // ---- landing
  var r = params.get("r");
  if (r && TYPES[r]) {
    var m = params.get("m");
    if (m && /^[0-6]{4}$/.test(m)) mixCounts = m.split("").map(Number);
    var d = params.get("d");
    if (d && src !== "share") {
      d.split("|").slice(0, 20).forEach(function (k) {
        if (BY_ID[k]) { list.push(BY_ID[k]); return; }
        if (k.charAt(0) === "_") { var x = own(k.slice(1)); if (x) { custom.push(x); list.push(x); } }
      });
    }
    ev("quiz_view", { landed: "result", type: r, things: list.length });
    showResult(r, "link");
  } else {
    if (r) setURL(null);
    ev("quiz_view", { landed: "start" });
    updateSticky();
  }
})();
