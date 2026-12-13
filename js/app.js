/* Same Name Archive — one shared layout; content comes from /data */
(function () {
  "use strict";
  var app = document.getElementById("app");
  var S = window.SNA;

  /* ---------- helpers ---------- */
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; });
  }
  // Korean runs inside a person label get Noto Serif KR Bold (upright); the rest stays Times Bold Italic
  function personLabel(text) {
    return esc(text).replace(/([ᄀ-ᇿ㄰-㆏가-힣][ᄀ-ᇿ㄰-㆏가-힣\s]*)/g,
      '<span class="person-name-ko">$1</span>');
  }
  function shortLabel(code) {               // "from K¹" -> "K¹"
    var p = S.people[code];
    return p ? p.label.replace(/^from\s+/, "") : code;
  }
  function chapter(num) {
    for (var i = 0; i < S.chapters.length; i++) if (S.chapters[i].num === num) return S.chapters[i];
    return S.chapters[0];
  }

  function nav() {
    return '<nav class="nav" aria-label="Main">' +
      '<a class="nav-home" href="#about">Same Name Archive:</a>' +
      '<a class="nav-workshop" href="#workshop">Workshop</a>' +
      '<a class="nav-index" href="#index">Index</a>' +
      "</nav>";
  }
  function footer() {
    return '<footer class="footer"><span class="foot-left">' + esc(S.site.footerLeft) +
      '</span><span class="foot-right">' + esc(S.site.footerRight) + "</span></footer>";
  }
  function frame(cls, inner) {
    app.className = "frame " + cls;
    app.innerHTML = nav() + inner + footer();
  }

  /* ---------- pages ---------- */
  function pageAbout() {
    // positions from Figma frame "Same Name Archive" (x from the right edge, y below the nav)
    var items = [
      ["img", "portrait-1.jpg", 207, 150, 75, 94], ["img", "portrait-2.jpg", 207, 272, 75, 94],
      ["img", "portrait-3.jpg", 207, 394, 75, 95], ["img", "portrait-4.jpg", 303, 150, 75, 95],
      ["img", "portrait-6.jpg", 303, 396, 75, 95], ["img", "portrait-5.jpg", 303, 273, 75, 95],
      ["veil", null, 185, 119, 193, 381],
      ["img", "overlay-1-1.png", 304, 272, 74, 97], ["img", "overlay-1-4.png", 210, 272, 69, 94],
      ["img", "overlay-1-2.png", 303, 171, 75, 66], ["img", "overlay-1-5.png", 210, 150, 70, 95],
      ["img", "overlay-1-3.png", 207, 419, 75, 70], ["img", "overlay-1.png", 303, 397, 70, 92]
    ];
    var photos = items.map(function (it) {
      var st = 'style="left:calc(100% - ' + (393 - it[2]) + 'px);top:' + (it[3] - 22) + 'px;width:' + it[4] + 'px;height:' + it[5] + 'px"';
      return it[0] === "veil" ? '<div class="veil" ' + st + "></div>" :
        '<img src="images/' + it[1] + '" alt="" ' + st + ">";
    }).join("");
    var a = S.site.about;
    frame("about",
      '<main class="page-scroll">' +
      '<div class="photos" aria-hidden="true">' + photos + "</div>" +
      '<div class="text">' +
      '<p class="ko"><span class="title">' + esc(a.title) + "</span>" + esc(a.ko) + "</p>" +
      '<p class="en"><span class="title">' + esc(a.title) + "</span>" + esc(a.en) + "</p>" +
      "</div></main>");
  }

  function pageIndex() {
    var t = function (x, y, html, cls) {
      return '<div class="t ' + (cls || "") + '" style="left:' + x + "px;top:" + (y - 22) + 'px">' + html + "</div>";
    };
    var rule = function (y) { return '<div class="rule" style="top:' + (y - 22) + 'px"></div>'; };
    var ys = [386, 409, 432, 456, 480, 504];
    var people = S.order.map(function (code, i) {
      return t(83, ys[i], '<a class="person-label" href="#' + code.toLowerCase() + '">' + personLabel(S.people[code].label) + "</a>", "person-link");
    }).join("");
    frame("index",
      '<main class="page-scroll"><div class="index-page">' +
      rule(122) + rule(185) + rule(319) +
      t(13, 145, '<span class="num">[1]</span>') +
      t(83, 145, '<a class="head-link" href="#about">About Same Name Archive:</a>') +
      t(13, 208, '<span class="num">[2]</span>') +
      t(83, 208, '<span class="head-link">Workshop Recap</span>') +
      t(83, 257, '<a href="#workshop">Process Archive</a>') +
      t(83, 279, '<a href="#dialogue">Workshop Dialogue</a>') +
      t(13, 342, '<span class="num">[3]</span>') +
      t(83, 342, '<span class="head-link">from Yujin / Eugene</span>') +
      people +
      "</div></main>");
  }

  function pageProcess() {
    var img = function (f, x, y, w, h) {
      return '<img src="images/' + f + '" alt="" style="left:calc(' + x + ' * var(--u));top:calc(' + y + ' * var(--u));width:calc(' + w + ' * var(--u));height:calc(' + h + ' * var(--u))">';
    };
    var thanks = esc(S.site.workshopThanks).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
    frame("process",
      '<div class="intro-label">Workshop Intro</div>' +
      '<p class="intro">' + esc(S.site.workshopIntro) + "</p>" +
      '<main class="gallery"><div class="canvas">' +
      img("workshop-01.jpg", 23, 0, 393, 314) +
      img("workshop-02.jpg", 0, 334, 133, 201) +
      img("workshop-04.jpg", 137, 355, 256, 205) +
      img("workshop-13.jpg", 0, 580, 393, 270) +
      img("workshop-07.jpg", 2, 824, 391, 313) +
      img("workshop-08.jpg", 0, 1157, 393, 314) +
      '<a class="go" href="#dialogue" style="top:calc(303 * var(--u))">Go to Dialogue</a>' +
      '<p class="thanks" style="top:calc(1455 * var(--u))">' + thanks + "</p>" +
      "</div></main>");
    // keep the gallery below the intro even if the intro wraps to more lines on a narrow screen
    var intro = app.querySelector(".intro"), gal = app.querySelector(".gallery");
    var fit = function () { gal.style.top = Math.max(86, intro.offsetTop + intro.offsetHeight + 8) + "px"; };
    fit(); if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
  }

  function pageDialogue() {
    var show = (S.site.config && S.site.config.showNoteKinds) || [];
    var html = S.workshop.sections.map(function (sec) {
      var turns = sec.items.filter(function (it) { return !it.note || show.indexOf(it.note) !== -1; }).map(function (it) {
        var who;
        if (it.note) who = "";
        else if (it.speaker) who = personLabel(shortLabel(it.speaker) + (it.tag ? " [" + it.tag + "]" : ""));
        else who = personLabel("[화자 미상]");
        var text = it.note ? "[" + it.note + "] " + it.text : it.text;
        return '<div class="turn"><div class="who person-label">' + who + '</div><p class="said">' + esc(text) + "</p></div>";
      }).join("");
      return '<section class="section"><h2 class="section-title">' + esc(sec.num) + ' / <span class="ko">' + esc(sec.title) + "</span></h2>" + turns + "</section>";
    }).join("");
    frame("dialogue",
      '<img class="photo" src="images/dialogue.jpg" alt="">' +
      '<main class="talk" id="talk">' + html + "</main>");
  }

  function pageInterview(code, num) {
    var p = S.people[code];
    if (!p) { return pageIndex(); }
    var ch = chapter(num || "01");
    var menu = S.chapters.map(function (c) {
      var cur = c.num === ch.num;
      return '<li><a href="#' + code.toLowerCase() + "-" + c.num + '"' + (cur ? ' aria-current="true"' : "") +
        ' aria-label="' + esc(c.num + " " + c.en + " / " + c.ko) + '">' + c.num + "</a></li>";
    }).join("");
    var qa = (p.chapters && p.chapters[ch.num]) || [];
    var body = qa.map(function (item, i) {
      var answers = (item.a || []).map(function (para) { return '<p class="a">' + esc(para) + "</p>"; }).join("");
      return '<article class="qa"><p class="q"><span class="q-num">Q' + (i + 1) + '.</span> <span class="q-text">' +
        esc(item.q) + "</span></p>" + answers + "</article>";
    }).join("");
    if (!qa.length && p.notice) {
      body = '<p class="notice">' + esc(p.notice).replace("Workshop Dialogue", '<a href="#dialogue">Workshop Dialogue</a>') + "</p>";
    }
    frame("interview",
      '<header class="head"><h1 class="person-label" style="margin:0;font-size:10px">' + personLabel(p.label) + "</h1>" +
      '<h2 class="chapter-title" style="margin:0">[' + esc(ch.en) + "]</h2></header>" +
      '<ol class="chapter-menu" aria-label="Chapters">' + menu + "</ol>" +
      '<main class="text-frame" id="text-frame" tabindex="-1"><div class="qa-list">' + body + "</div></main>");
    var tf = document.getElementById("text-frame");
    if (tf) tf.scrollTop = 0;                 // always start a chapter from the top
    document.title = p.label + " — " + ch.en + " | Same Name Archive";
  }

  /* ---------- router ---------- */
  function route() {
    // plain hash names: #about #index #workshop #dialogue #k #k-03 (k a o j1 j2 c)
    var h = (location.hash || "").replace(/^#\/?/, "").toLowerCase();
    document.title = "Same Name Archive";
    var m = h.match(/^(k|a|o|j1|j2|c)(?:-(0[1-6]))?$/);
    if (m) return pageInterview(m[1].toUpperCase(), m[2]);
    if (h === "index") return pageIndex();
    if (h === "workshop") return pageProcess();
    if (h === "dialogue") return pageDialogue();
    if (h === "about") return pageAbout();
    return (S.site.config && S.site.config.home === "index") ? pageIndex() : pageAbout();
  }
  window.addEventListener("hashchange", route);
  route();
})();
