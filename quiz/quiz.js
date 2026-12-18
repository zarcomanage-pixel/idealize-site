/* /quiz/: six everyday moments, four kinds of busy brain. Just for fun, no scores.
   /quiz/?r=<type> opens straight on a result. ?src=ig|tiktok|... is kept in the URL and in the counts. */
(function () {
  "use strict";

  var STORE = "https://apps.apple.com/app/apple-store/id6819672437?pt=129569890&ct=quiz&mt=8";
  var SITE = "https://idealizepalace.com/quiz/";
  var ASK = "What kind of overwhelmed is your brain?";

  var TYPES = {
    launchpad: {
      name: "The Launch Pad", pose: "hero",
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
      name: "The Tab Collector", pose: "eureka",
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
      name: "The Night Shift", pose: "curious",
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
      name: "The Vanishing Act", pose: "forget",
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

  // ---- context
  var params = new URLSearchParams(location.search);
  var src = (params.get("src") || "").toLowerCase();
  if (!/^[a-z0-9-]{1,24}$/.test(src)) src = "";
  // App Store campaign per source, so App Store Connect can tell Instagram bio, TikTok bio and Comment QUIZ DMs apart.
  var CT = src === "ig" ? "quiz-ig" : src === "tiktok" ? "quiz-tt" : src === "dm" ? "quiz-dm" : "quiz";
  STORE = STORE.replace("ct=quiz", "ct=" + CT);
  var tt = /musical_ly|BytedanceWebview|TikTok|Bytedance/i.test(navigator.userAgent || "");
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---- anonymous counts: same setup as the bio link pages (random id per visit, no person profile, no location lookup, no cookies)
  var K = "phc_vDJv6ztknBA2YRVR6KC6F3j2TRK58YtbgSRV9fyjnZep";
  var LIVE = /(^|\.)idealizepalace\.com$/i.test(location.hostname);
  var id = "web-" + Math.random().toString(36).slice(2) + Date.now().toString(36);
  function ev(name, extra) {
    var p = { $process_person_profile: false, $geoip_disable: true, page: "quiz", ct: CT, src: src || "none", in_tiktok: tt, $current_url: location.origin + location.pathname };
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
  var screens = { start: $("s-start"), q: $("s-q"), r: $("s-r") };
  var answersEl = $("answers"), qTitle = $("q-title"), countEl = $("count"), bar = $("bar");
  var answers = [], current = null, busy = false, runs = 0, inRun = false; // runs = quizzes finished this visit

  if (window.Bubbles) $("start-bub").innerHTML = window.Bubbles("welcome");
  $("get").href = STORE;

  function setURL(type) {
    var q = [];
    if (type) q.push("r=" + type);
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
  }

  // ---- quiz flow
  function start(how) {
    answers = [];
    current = null;
    document.title = ASK + " · Idealize";
    if (!inRun) ev("quiz_started", { retake: runs > 0, from: how }); // not again after Back to the start screen
    inRun = true;
    setURL(null);
    ask(0);
  }

  function ask(i) {
    var Q = QUESTIONS[i];
    busy = false;
    countEl.textContent = (i + 1) + " of " + QUESTIONS.length;
    bar.style.width = (i / QUESTIONS.length * 100) + "%";
    qTitle.textContent = Q.q;
    answersEl.innerHTML = "";
    Q.a.forEach(function (pair) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "ans";
      b.textContent = pair[1];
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
    bar.style.width = ((i + 1) / QUESTIONS.length * 100) + "%";
    setTimeout(function () {
      if (i + 1 < QUESTIONS.length) ask(i + 1);
      else {
        var t = resultOf(answers);
        ev("quiz_result", { type: t });
        runs++;
        inRun = false;
        showResult(t, "quiz");
      }
    }, reduce ? 120 : 260);
  }

  // Most picked type wins. A tie goes to the type picked most recently.
  function resultOf(list) {
    var count = {}, last = {}, best = null;
    list.forEach(function (t, i) { count[t] = (count[t] || 0) + 1; last[t] = i; });
    ORDER.forEach(function (t) {
      if (!count[t]) return;
      if (!best || count[t] > count[best] || (count[t] === count[best] && last[t] > last[best])) best = t;
    });
    return best || ORDER[0];
  }

  function showResult(type, via) {
    var T = TYPES[type];
    current = type;
    ORDER.forEach(function (t) { root.classList.remove("t-" + t); });
    root.classList.add("t-" + type);
    $("r-bub").innerHTML = window.Bubbles ? window.Bubbles(T.pose) : "";
    var shared = src === "share" && runs === 0; // came from someone's shared link and hasn't taken the quiz yet
    var mine = via === "quiz" || (via === "link" && !shared); // a link without src=share is their own result (reload, or TikTok's Open in browser)
    $("r-eyebrow").textContent = mine ? "Your brain is" : via === "link" ? "Shared result" : "One of the four kinds";
    $("r-title").textContent = T.name;
    $("r-tag").textContent = T.tag;
    $("r-seen").textContent = T.seen;
    $("r-app").textContent = T.app;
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
  }

  // ---- share: native sheet where there is one, otherwise copy the link
  function shareLink(t) { return SITE + "?r=" + t + "&src=share"; }
  function copied(ok) {
    $("status").textContent = ok ? "Link copied. Paste it anywhere." : "Couldn't copy. The link is idealizepalace.com/quiz";
  }
  function legacyCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.top = "0"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select(); ta.setSelectionRange(0, text.length);
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (e) {}
    document.body.removeChild(ta);
    copied(ok);
  }
  function copyLink(text) {
    if (navigator.clipboard && navigator.clipboard.writeText && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(function () { copied(true); }, function () { legacyCopy(text); });
    } else legacyCopy(text);
  }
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

  $("get").addEventListener("click", function () { ev("quiz_store_tap", { type: current }); });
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
    ev("quiz_view", { landed: "result", type: r });
    showResult(r, "link");
  } else {
    if (r) setURL(null);
    ev("quiz_view", { landed: "start" });
  }
})();
