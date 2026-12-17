/* Ai Global Technology — site search (single file: index + behavior).
   To add a page: append one entry {t, k, u, d} to AGT_SEARCH_INDEX below.
   t = title shown, k = keywords (Burmese + English), u = URL, d = short line.
   Loaded with <script src="search-index.js" defer></script> on every page.
   No external service, no data leaves the browser. */
(function () {
  var AGT_SEARCH_INDEX = [
    // --- Homepage ---
    { t: "Book a Service", k: "order service အပ်ရန် မှာရန် book", u: "index.html#book", d: "Service အပ်ရန် — Telegram မှာ စာပို့ပါ" },
    { t: "Service Price List · ဈေးနှုန်း", k: "price စျေး ဈေးနှုန်း pricing cost", u: "index.html#pricing", d: "AI Video · Video Editing · Design ဈေးနှုန်းများ" },
    { t: "AI By One Class · သင်တန်း", k: "course class သင်တန်း AI by one တစ်ယောက်ချင်း AI video", u: "index.html#course", d: "AI By One Class — ၁ လ · ၁၂ lesson · 80,000 Ks" },
    { t: "Free AI Tools · အခမဲ့", k: "free tools အခမဲ့ Google Flow Leonardo Higgsfield YouTube Create", u: "index.html#freetools", d: "အခမဲ့ သုံးလို့ရတဲ့ AI tool များ" },
    { t: "AI Video Creation", k: "AI video creation ဗီဒီယို ဖန်တီး", u: "index.html#services", d: "Scroll-stopping AI videos — USD $10/sec (1080p)" },
    { t: "Video Editing", k: "video editing ဗီဒီယို တည်းဖြတ် CapCut", u: "index.html#services", d: "Retention-focused editing — from 40,000 Ks/min" },
    { t: "Reviews · သုံးသပ်ချက်များ", k: "review reviews rating သုံးသပ်ချက်", u: "index.html#reviews", d: "Facebook Page မှာ Review ရေးရန်" },
    // --- Help Center ---
    { t: "အကူအညီ · Help Center", k: "အကူအညီ help ပြဿနာ ဖြေရှင်း", u: "help.html", d: "အကောင့်၊ ဖုန်း၊ ဘက်ထရီ — အဆင့်ဆင့် လမ်းညွှန်များ" },
    { t: "Facebook အကောင့် ဟက်ခံရရင် ပြန်ယူနည်း", k: "facebook ဟက် hacked lock locked အကောင့် ပြန်ယူ recovery", u: "help.html#facebook-hacked", d: "ဟက်ခံရတဲ့ / Lock ဖြစ်သွားတဲ့ Facebook အကောင့် ပြန်ယူနည်း" },
    { t: "ဖုန်း Storage ပြည့်နေရင် ၁ မိနစ်တည်း ရှင်းနည်း", k: "storage ပြည့် storage full ဖုန်း ရှင်း clean", u: "help.html#phone-storage", d: "Storage ပြည့်နေတဲ့ ဖုန်းကို ၁ မိနစ်တည်း ရှင်းနည်း" },
    { t: "ဖုန်း ဘက်ထရီ ကုန်တာ မြန်နေရင်", k: "battery ဘက်ထရီ ကုန် အားကုန် health", u: "help.html#battery", d: "ဘက်ထရီ ကုန်တာ မြန်နေရင် စစ်နည်း + Battery Health" },
    { t: "Telegram အကောင့် ခိုးခံရရင်", k: "telegram အကောင့် ခိုး two-step verification session", u: "help.html#telegram", d: "Telegram အကောင့် ခိုးခံရရင် / မသိတဲ့ စက် ဝင်နေရင်" },
    { t: "Viber အကောင့် ခိုးခံရရင် / Backup", k: "viber အကောင့် ခိုး backup", u: "help.html#viber", d: "Viber အကောင့် ပြန်ယူနည်း + Chat Backup လုပ်နည်း" },
    { t: "Facebook Login Alert ရရင်", k: "facebook login alert သတိပေး login သံသယ", u: "help.html#login-alert", d: "Login Alert ရရင် ဘာလုပ်ရမလဲ" },
    // --- Blog ---
    { t: "ဆောင်းပါးများ · Blog", k: "blog ဆောင်းပါး စာများ learn", u: "blog.html", d: "မြန်မာလို နည်းပညာ ဆောင်းပါးများ" },
    { t: "ဖုန်း Storage ပြည့်နေရင် ၁ မိနစ်တည်း ရှင်းနည်း", k: "storage ပြည့် ဖုန်း ရှင်း blog", u: "blog-phone-storage-full.html", d: "ဓာတ်ပုံရိုက်ချင်တိုင်း Storage ပြည့်နေရင်" },
    { t: "ဖုန်း ဘက်ထရီ ကုန်တာ မြန်နေရင် စစ်ရမယ့် ၃ ချက်", k: "battery ဘက်ထရီ ကုန် blog", u: "blog-phone-battery-drain.html", d: "ဘက်ထရီ ကုန်တာ မြန်နေရင် စစ်ရမယ့် ၃ ချက်" },
    { t: "Facebook အကောင့် ဟက်ခံရရင် ပြန်ယူနည်း", k: "facebook ဟက် hacked recovery blog", u: "blog-facebook-hacked-recovery.html", d: "ဟက်ခံရတဲ့ Facebook အကောင့် ပြန်ယူနည်း" },
    { t: "AI ကို ဘာသာစကား ဆရာ အဖြစ် သုံးနည်း", k: "AI language teacher ဘာသာစကား သင်ယူ prompt", u: "blog-ai-language-teacher.html", d: "AI Teacher + Master Prompt" },
    { t: "Viber ဖုန်းနံပါတ် ပြောင်းနည်း", k: "viber နံပါတ် ပြောင်း change number", u: "blog-viber-change-number.html", d: "အကောင့် မပျောက်အောင် နံပါတ် ပြောင်းနည်း" },
    { t: "ဖုန်းတစ်လုံးတည်းနဲ့ Video တည်းဖြတ်ဖို့ App ၅ ခု", k: "CapCut YouTube Create VN Clips KineMaster editing app", u: "blog-mobile-editing-apps.html", d: "ဖုန်းနဲ့ Video တည်းဖြတ်ဖို့ App ၅ ခု" },
    { t: "ဖုန်းတစ်လုံးတည်းနဲ့ AI Video ထုတ်နည်း", k: "AI video ဖုန်း phone", u: "blog-ai-video-phone.html", d: "ဖုန်းတစ်လုံးတည်းနဲ့ AI Video ထုတ်နည်း" },
    { t: "AI Video ထုတ်ဖို့ App များ", k: "AI video apps tools", u: "blog-ai-video-apps.html", d: "AI Video ထုတ်ဖို့ App များ" },
    // --- Phones ---
    { t: "Phones · ဖုန်းများ", k: "phone ဖုန်း iPhone Samsung Xiaomi Redmi Pixel OPPO vivo OnePlus 5G foldable budget", u: "phones.html", d: "Phone of the Day — ဖုန်း ၃၆ လုံး + ဈေးနှုန်း + Budget Guide" },
    // --- Monetization ---
    { t: "YPP Eligibility Checker", k: "YPP eligibility checker စစ် subs watch hours shorts", u: "ypp-checker.html", d: "ကိုယ့် Channel YPP လျှောက်လို့ရပြီလား စစ်ကြည့်ပါ" },
    { t: "YouTube Monetization Service", k: "monetization YPP AdSense YouTube ဝင်ငွေ", u: "youtube-monetization.html", d: "YPP လျှောက်ပေးခြင်း — AdSense ချိတ်ဆက်ခြင်း" },
    // --- Other ---
    { t: "Typing Practice · စာရိုက်လေ့ကျင့်ရန်", k: "typing စာရိုက် practice မြန်မာ", u: "https://aiglobaltechnology.github.io/agt-typing/", d: "မြန်မာ + English စာရိုက် လေ့ကျင့်ရန်" },
    { t: "Brand Characters & Copyright", k: "brand robot မူပိုင် copyright", u: "brand.html", d: "AGT Brand Characters & Copyright" }
  ];

  var input = document.getElementById("siteSearch");
  var box = document.getElementById("searchResults");
  if (!input || !box) return;

  function norm(s) { return (s || "").toLowerCase(); }
  function esc(s) {
    return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function doSearch(q) {
    q = norm(q).replace(/^\s+|\s+$/g, "");
    if (q.length < 2) { box.hidden = true; box.innerHTML = ""; return; }
    var out = [];
    for (var i = 0; i < AGT_SEARCH_INDEX.length; i++) {
      var e = AGT_SEARCH_INDEX[i];
      if (norm(e.t + " " + e.k + " " + e.d).indexOf(q) !== -1) out.push(e);
      if (out.length >= 8) break;
    }
    if (!out.length) {
      box.innerHTML = '<a><b>မတွေ့ပါ</b><small>Telegram @AGTREMOTECRAFT202 မှာ မေးကြည့်ပါ</small></a>';
      box.hidden = false;
      return;
    }
    var html = "";
    for (var j = 0; j < out.length; j++) {
      html += '<a href="' + esc(out[j].u) + '"><b>' + esc(out[j].t) + '</b><small>' + esc(out[j].d) + '</small></a>';
    }
    box.innerHTML = html;
    box.hidden = false;
  }

  input.addEventListener("input", function () { doSearch(input.value); });
  input.addEventListener("keydown", function (ev) {
    if (ev.key === "Escape") { box.hidden = true; input.blur(); }
    if (ev.key === "Enter") {
      var a = box.querySelector("a[href]");
      if (a) { window.location.href = a.getAttribute("href"); }
    }
  });
  document.addEventListener("click", function (ev) {
    if (!ev.target.closest(".sitesearch")) box.hidden = true;
  });
})();
