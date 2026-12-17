
/* Ai Global Technology — EN ⇄ Burmese toggle (2026-12-01).
   Default render is unchanged: this file only rewrites text when a language
   choice is saved in localStorage ('agt-lang'). Chat answers/chips and the
   search-result dropdown are generated content and are NOT translated.
   Each text node remembers its dictionary key (WeakMap) so toggling back
   never depends on the translated text — two keys may share one translation
   (e.g. 'PRICE LIST' and 'Price List' both become 'ဈေးနှုန်းစာရင်း'). */
(function () {
  'use strict';
  var LS_KEY = 'agt-lang';
  var I18N = {
 "📱 Phones": {
  "en": "📱 Phones",
  "mm": "📱 ဖုန်းတွေ"
 },
 "⌨️ Typing": {
  "en": "⌨️ Typing",
  "mm": "⌨️ စာရိုက်"
 },
 "📈 Monetize": {
  "en": "📈 Monetize",
  "mm": "📈 ငွေရှာနည်း"
 },
 "🆘 အကူအညီ": {
  "en": "🆘 Help",
  "mm": "🆘 အကူအညီ"
 },
 "Book a Service": {
  "en": "Book a Service",
  "mm": "ဝန်ဆောင်မှု အပ်ရန်"
 },
 "AVAILABLE FOR PROJECTS": {
  "en": "AVAILABLE FOR PROJECTS",
  "mm": "ပရောဂျက်တွေ လက်ခံနေပါတယ်"
 },
 "AI Content Creator · Video Editor · Mobile Software Technician": {
  "en": "AI Content Creator · Video Editor · Mobile Software Technician",
  "mm": "AI အကြောင်းအရာ ဖန်တီးသူ · Video Editor · မိုဘိုင်း Software နည်းပညာရှင်"
 },
 "\"Create with technology. Explain with clarity. Edit with purpose.\"": {
  "en": "\"Create with technology. Explain with clarity. Edit with purpose.\"",
  "mm": "\"နည်းပညာနဲ့ ဖန်တီးတယ်။ ရှင်းရှင်းလင်းလင်း ရှင်းပြတယ်။ ရည်ရွယ်ချက်ရှိရှိ တည်းဖြတ်တယ်။\""
 },
 "TIKTOK FOLLOWERS": {
  "en": "TIKTOK FOLLOWERS",
  "mm": "TikTok Follower တွေ"
 },
 "YOUTUBE SUBS": {
  "en": "YOUTUBE SUBS",
  "mm": "YouTube Subscriber တွေ"
 },
 "VIDEOS CREATED": {
  "en": "VIDEOS CREATED",
  "mm": "ဖန်တီးထားတဲ့ Video တွေ"
 },
 "TELEGRAM SUBS": {
  "en": "TELEGRAM SUBS",
  "mm": "Telegram Subscriber တွေ"
 },
 "Watch My Work": {
  "en": "Watch My Work",
  "mm": "ကျွန်တော့် လက်ရာတွေ ကြည့်ကြည့်ပါ"
 },
 "Website Visitors": {
  "en": "Website Visitors",
  "mm": "Website လာလည်သူတွေ"
 },
 "အခမဲ့ ရယူရန်": {
  "en": "Get it for free",
  "mm": "အခမဲ့ ရယူရန်"
 },
 "Telegram မှာ အခမဲ့ ပေးနေတာတွေ အကုန် ဒီမှာတင် စုထားတယ် — တစ်ခုခု နှိပ်ပြီး စလိုက်ပါ။": {
  "en": "Everything I give away for free on Telegram is collected right here — just tap something and get started.",
  "mm": "Telegram မှာ အခမဲ့ ပေးနေတာတွေ အကုန် ဒီမှာတင် စုထားတယ် — တစ်ခုခု နှိပ်ပြီး စလိုက်ပါ။"
 },
 "AI ပုံ အခမဲ့ ထုတ်ရန်": {
  "en": "Make Free AI Images",
  "mm": "AI ပုံ အခမဲ့ ထုတ်ရန်"
 },
 "Free AI images — Community မှာ တောင်းလို့ ရတယ်": {
  "en": "Free AI images — you can request them in the Community",
  "mm": "အခမဲ့ AI ပုံတွေ — Community မှာ တောင်းလို့ ရတယ်"
 },
 "Video အတွက် အခမဲ့ ကူညီပေးတယ်": {
  "en": "Free help with your videos",
  "mm": "Video အတွက် အခမဲ့ ကူညီပေးတယ်"
 },
 "နေ့စဉ် Knowledge": {
  "en": "Daily Knowledge",
  "mm": "နေ့စဉ် Knowledge"
 },
 "Channel မှာ နေ့တိုင်း အသစ်တင်တယ်": {
  "en": "New posts on the channel every day",
  "mm": "Channel မှာ နေ့တိုင်း အသစ်တင်တယ်"
 },
 "AI Video သင်တန်း": {
  "en": "AI Video Course",
  "mm": "AI Video သင်တန်း"
 },
 "ဖုန်းတစ်လုံးတည်းနဲ့ သင်ယူရန်": {
  "en": "Learn with just one phone",
  "mm": "ဖုန်းတစ်လုံးတည်းနဲ့ သင်ယူရန်"
 },
 "Join Telegram Channel": {
  "en": "Join Telegram Channel",
  "mm": "Telegram Channel ကို Join ပါ"
 },
 "အခမဲ့ သုံးလို့ရတဲ့ AI tool တွေ — တစ်ခုခု နှိပ်ပြီး တန်း သုံးနိုင်တယ်။": {
  "en": "Free AI tools you can use — tap one and start using it right away.",
  "mm": "အခမဲ့ သုံးလို့ရတဲ့ AI tool တွေ — တစ်ခုခု နှိပ်ပြီး တန်း သုံးနိုင်တယ်။"
 },
 "Ai Free Tool": {
  "en": "Ai Free Tool",
  "mm": "အခမဲ့ AI Tool"
 },
 "AI Video ထုတ်ရန် — Veo model · နေ့စဉ် Free credits ရ": {
  "en": "Make AI videos — Veo model · free credits every day",
  "mm": "AI Video ထုတ်ရန် — Veo model · နေ့စဉ် Free credits ရ"
 },
 "AI ပုံ ထုတ်ရန် — Free plan ရှိ": {
  "en": "Make AI images — free plan available",
  "mm": "AI ပုံ ထုတ်ရန် — Free plan ရှိ"
 },
 "AI Video + Character ထုတ်ရန် — Free plan ရှိ": {
  "en": "Make AI videos + characters — free plan available",
  "mm": "AI Video + Character ထုတ်ရန် — Free plan ရှိ"
 },
 "Google ရဲ့ အခမဲ့ Video Editor App — 16:9 Landscape + Auto Caption အသစ်": {
  "en": "Google's free video editor app — 16:9 landscape + new auto captions",
  "mm": "Google ရဲ့ အခမဲ့ Video Editor App — 16:9 Landscape + Auto Caption အသစ်"
 },
 "📱 iPhone App": {
  "en": "📱 iPhone App",
  "mm": "📱 iPhone အက်ပ်"
 },
 "🤖 Android App": {
  "en": "🤖 Android App",
  "mm": "🤖 Android အက်ပ်"
 },
 "Monetize": {
  "en": "Monetize",
  "mm": "ငွေရှာနည်း"
 },
 "YouTube Partner (YPP) လျှောက်ပေးတယ် — 1,000 Subs + 4,000 Watch Hours ပြည့်ရင်": {
  "en": "We apply for YouTube Partner (YPP) for you — once you reach 1,000 subs + 4,000 watch hours",
  "mm": "YouTube Partner (YPP) လျှောက်ပေးတယ် — 1,000 Subs + 4,000 Watch Hours ပြည့်ရင်"
 },
 "YPP Eligibility Checker": {
  "en": "YPP Eligibility Checker",
  "mm": "YPP လျှောက်လို့ရလား စစ်ဆေးရန်"
 },
 "ကိုယ့် Channel YPP လျှောက်လို့ရပြီလား — Subs + Watch Hours စစ်ကြည့်ပါ": {
  "en": "Can your channel apply for YPP yet? Check your subs + watch hours",
  "mm": "ကိုယ့် Channel YPP လျှောက်လို့ရပြီလား — Subs + Watch Hours စစ်ကြည့်ပါ"
 },
 "အကူအညီ": {
  "en": "Help",
  "mm": "အကူအညီ"
 },
 "Facebook အကောင့် ပြန်ယူနည်း၊ ဖုန်း Storage ရှင်းနည်း၊ ဘက်ထရီ စစ်နည်း — အဆင့်ဆင့် လမ်းညွှန်": {
  "en": "How to recover your Facebook account, clear phone storage, and check your battery — step-by-step guides",
  "mm": "Facebook အကောင့် ပြန်ယူနည်း၊ ဖုန်း Storage ရှင်းနည်း၊ ဘက်ထရီ စစ်နည်း — အဆင့်ဆင့် လမ်းညွှန်"
 },
 "WHAT I DO": {
  "en": "WHAT I DO",
  "mm": "ကျွန်တော် ဘာတွေ လုပ်ပေးလဲ"
 },
 "My two core services — professional results, made with a mobile-first workflow.": {
  "en": "My two core services — professional results, made with a mobile-first workflow.",
  "mm": "ကျွန်တော့်ရဲ့ အဓိက ဝန်ဆောင်မှု ၂ ခု — ဖုန်းနဲ့ပဲ အဓိကလုပ်ပြီး ပရော်ဖက်ရှင်နယ် ရလဒ်တွေ ပေးပါတယ်။"
 },
 "MAIN SERVICE": {
  "en": "MAIN SERVICE",
  "mm": "အဓိက ဝန်ဆောင်မှု"
 },
 "AI Video Creation": {
  "en": "AI Video Creation",
  "mm": "AI Video ဖန်တီးခြင်း"
 },
 "USD $10 / second (1080p)": {
  "en": "USD $10 / second (1080p)",
  "mm": "တစ်စက္ကန့် USD $10 (1080p)"
 },
 "Scroll-stopping AI videos for your brand or product — actor-style presenters, product promos and story ads, produced end-to-end.": {
  "en": "Scroll-stopping AI videos for your brand or product — actor-style presenters, product promos and story ads, produced end-to-end.",
  "mm": "ပွတ်ကြည့်ရင်း ရပ်ကြည့်မိစေမယ့် AI Video တွေ — Brand ဒါမှမဟုတ် Product အတွက်၊ သရုပ်ဆောင်ပုံစံ တင်ဆက်သူ၊ Product ကြော်ငြာနဲ့ ဇာတ်လမ်းပုံစံ ကြော်ငြာတွေ၊ အစကနေ အဆုံးထိ အပြီးအစီး လုပ်ပေးပါတယ်။"
 },
 "AI presenter & product promo videos": {
  "en": "AI presenter & product promo videos",
  "mm": "AI တင်ဆက်သူနဲ့ Product ကြော်ငြာ Video တွေ"
 },
 "Script + natural Burmese voiceover included options": {
  "en": "Script + natural Burmese voiceover included options",
  "mm": "Script + သဘာဝကျတဲ့ မြန်မာ Voiceover ပါတဲ့ ရွေးချယ်စရာတွေ"
 },
 "Story-style ads that people actually watch": {
  "en": "Story-style ads that people actually watch",
  "mm": "လူတွေ တကယ်ကြည့်တဲ့ ဇာတ်လမ်းပုံစံ ကြော်ငြာတွေ"
 },
 "Order on Telegram": {
  "en": "Order on Telegram",
  "mm": "Telegram မှာ မှာယူပါ"
 },
 "Video Editing": {
  "en": "Video Editing",
  "mm": "Video တည်းဖြတ်ခြင်း"
 },
 "From 40,000 Ks / minute": {
  "en": "From 40,000 Ks / minute",
  "mm": "တစ်မိနစ် 40,000 Ks ကနေ စပါတယ်"
 },
 "Clean, retention-focused editing for long-form videos, Reels and TikTok — hooks, pacing, subtitles and sound that keep viewers watching.": {
  "en": "Clean, retention-focused editing for long-form videos, Reels and TikTok — hooks, pacing, subtitles and sound that keep viewers watching.",
  "mm": "Long-form Video၊ Reel နဲ့ TikTok အတွက် သန့်သန့်ရှင်းရှင်း၊ ကြည့်ရှုသူ ဆက်ကြည့်ချင်အောင် တည်းဖြတ်ပေးပါတယ် — Hook၊ အရှိန်၊ စာတန်းထိုးနဲ့ အသံတွေနဲ့ ကြည့်ရှုသူကို ဆွဲထားပေးတယ်။"
 },
 "Long-form, Reels & TikTok editing": {
  "en": "Long-form, Reels & TikTok editing",
  "mm": "Long-form၊ Reel နဲ့ TikTok တည်းဖြတ်ခြင်း"
 },
 "Hook & retention editing, text animation, SFX": {
  "en": "Hook & retention editing, text animation, SFX",
  "mm": "Hook နဲ့ Retention တည်းဖြတ်ခြင်း၊ စာသား Animation၊ SFX"
 },
 "Myanmar / English subtitle check & correction": {
  "en": "Myanmar / English subtitle check & correction",
  "mm": "မြန်မာ / အင်္ဂလိပ် စာတန်းထိုး စစ်ဆေးပြီး ပြင်ပေးခြင်း"
 },
 "Facebook Account Recovery": {
  "en": "Facebook Account Recovery",
  "mm": "Facebook အကောင့် ပြန်ယူပေးခြင်း"
 },
 "Hacked or locked Facebook account? Step-by-step recovery help to get your account back — safely and correctly.": {
  "en": "Hacked or locked Facebook account? Step-by-step recovery help to get your account back — safely and correctly.",
  "mm": "Facebook အကောင့် Hack ခံရလား၊ Lock ကျသွားလား။ အကောင့်ပြန်ရအောင် အဆင့်ဆင့် ကူညီပေးပါတယ် — ဘေးကင်းပြီး မှန်မှန်ကန်ကန် လုပ်ပေးတယ်။"
 },
 "Social Media Account Service": {
  "en": "Social Media Account Service",
  "mm": "Social Media အကောင့် ဝန်ဆောင်မှု"
 },
 "New account creation & proper setup — Facebook, TikTok, YouTube, Instagram and Telegram, done right from the start.": {
  "en": "New account creation & proper setup — Facebook, TikTok, YouTube, Instagram and Telegram, done right from the start.",
  "mm": "အကောင့်အသစ် ဖွင့်ပေးပြီး စနစ်တကျ ပြင်ဆင်ပေးပါတယ် — Facebook၊ TikTok၊ YouTube၊ Instagram နဲ့ Telegram၊ အစကတည်းက မှန်မှန်ကန်ကန် လုပ်ပေးတယ်။"
 },
 "Monetization Service": {
  "en": "Monetization Service",
  "mm": "Monetization ဝန်ဆောင်မှု"
 },
 "Facebook & YouTube monetization setup — eligibility check, payout setup guidance and policy-safe advice.": {
  "en": "Facebook & YouTube monetization setup — eligibility check, payout setup guidance and policy-safe advice.",
  "mm": "Facebook နဲ့ YouTube Monetization ပြင်ဆင်ပေးပါတယ် — လျှောက်လို့ရလား စစ်ပေးတယ်၊ ငွေထုတ်ဖို့ ပြင်ဆင်နည်းလမ်းညွှန်ပေးတယ်၊ စည်းမျဉ်းနဲ့ ကိုက်ညီတဲ့ အကြံပေးတယ်။"
 },
 "Learn More >": {
  "en": "Learn More >",
  "mm": "အသေးစိတ် ကြည့်ရန် >"
 },
 "Graphic Design": {
  "en": "Graphic Design",
  "mm": "ဂရပ်ဖစ် ဒီဇိုင်း"
 },
 "Posters, thumbnails, channel art and logos in the Ai Global Technology style.": {
  "en": "Posters, thumbnails, channel art and logos in the Ai Global Technology style.",
  "mm": "Ai Global Technology စတိုင်နဲ့ ပိုစတာ၊ Thumbnail၊ Channel Art နဲ့ လိုဂိုတွေ လုပ်ပေးပါတယ်။"
 },
 "AI Prompt Services": {
  "en": "AI Prompt Services",
  "mm": "AI Prompt ဝန်ဆောင်မှု"
 },
 "Image & video prompts, scripts and content ideas for creators.": {
  "en": "Image & video prompts, scripts and content ideas for creators.",
  "mm": "Creator တွေအတွက် ပုံနဲ့ ဗီဒီယို Prompt တွေ၊ Script တွေနဲ့ Content Idea တွေ။"
 },
 "Monthly Content Packages": {
  "en": "Monthly Content Packages",
  "mm": "လစဉ် Content Package များ"
 },
 "Regular content for your page or brand, every month.": {
  "en": "Regular content for your page or brand, every month.",
  "mm": "သင့် Page ဒါမှမဟုတ် Brand အတွက် လတိုင်း ပုံမှန် Content တွေ။"
 },
 "Starter 300,000 Ks · Creator 600,000 Ks · Business 1,000,000 Ks / month": {
  "en": "Starter 300,000 Ks · Creator 600,000 Ks · Business 1,000,000 Ks / month",
  "mm": "Starter 300,000 Ks · Creator 600,000 Ks · Business 1,000,000 Ks / လ"
 },
 "PRICE LIST": {
  "en": "PRICE LIST",
  "mm": "ဈေးနှုန်းစာရင်း"
 },
 "Clear, simple pricing — no surprises. Final quotes depend on your project; ask anytime.": {
  "en": "Clear, simple pricing — no surprises. Final quotes depend on your project; ask anytime.",
  "mm": "ဈေးနှုန်း ရှင်းရှင်းလင်းလင်း — အံ့အားသင့်စရာ မရှိဘူး။ နောက်ဆုံး ဈေးကတော့ သင့် Project ပေါ် မူတည်ပါတယ်။ အချိန်မရွေး မေးလို့ ရပါတယ်။"
 },
 "🎬 AI Video Creation": {
  "en": "🎬 AI Video Creation",
  "mm": "🎬 AI Video ဖန်တီးခြင်း"
 },
 "Per second of finished video · minimum 4 seconds": {
  "en": "Per second of finished video · minimum 4 seconds",
  "mm": "ပြီးစီးတဲ့ ဗီဒီယို တစ်စက္ကန့်အတွက် · အနည်းဆုံး 4 စက္ကန့်"
 },
 "Full HD 1080p (1920 × 1080)": {
  "en": "Full HD 1080p (1920 × 1080)",
  "mm": "Full HD 1080p (1920 × 1080)"
 },
 "4K UHD (3840 × 2160)": {
  "en": "4K UHD (3840 × 2160)",
  "mm": "4K UHD (3840 × 2160)"
 },
 "4 seconds (minimum)": {
  "en": "4 seconds (minimum)",
  "mm": "4 စက္ကန့် (အနည်းဆုံး)"
 },
 "10 seconds": {
  "en": "10 seconds",
  "mm": "10 စက္ကန့်"
 },
 "30 seconds": {
  "en": "30 seconds",
  "mm": "30 စက္ကန့်"
 },
 "60 seconds": {
  "en": "60 seconds",
  "mm": "60 စက္ကန့်"
 },
 "✂️ Video Editing": {
  "en": "✂️ Video Editing",
  "mm": "✂️ Video တည်းဖြတ်ခြင်း"
 },
 "Normal editing — you bring the footage, I do the edit": {
  "en": "Normal editing — you bring the footage, I do the edit",
  "mm": "ပုံမှန် တည်းဖြတ်မှု — Footage ကို သင် ယူလာပါ၊ တည်းဖြတ်တာကို ကျွန်တော် လုပ်ပေးမယ်။"
 },
 "1 minute": {
  "en": "1 minute",
  "mm": "၁ မိနစ်"
 },
 "from 40,000 Ks": {
  "en": "from 40,000 Ks",
  "mm": "40,000 Ks က စပါတယ်"
 },
 "📌 ပြင်ဆင်ခွင့်": {
  "en": "📌 Revisions",
  "mm": "📌 ပြင်ဆင်ခွင့်"
 },
 "၃ ကြိမ် အခမဲ့": {
  "en": "3 free revisions",
  "mm": "၃ ကြိမ် အခမဲ့"
 },
 "ပါဝင်ပါတယ်။ ၃ ကြိမ်ထက် ကျော်ရင် ၁ ကြိမ် ပြင်တိုင်း": {
  "en": "included. If it goes over 3 times, each revision",
  "mm": "ပါဝင်ပါတယ်။ ၃ ကြိမ်ထက် ကျော်ရင် ၁ ကြိမ် ပြင်တိုင်း"
 },
 "ထပ်မံ ကျသင့်ပါမယ်။": {
  "en": "will cost extra.",
  "mm": "ထပ်မံ ကျသင့်ပါမယ်။"
 },
 "3 free revisions included — extra revisions are 3,000 Ks each.": {
  "en": "3 free revisions included — extra revisions are 3,000 Ks each.",
  "mm": "ပြင်ဆင်ခွင့် ၃ ကြိမ် အခမဲ့ ပါဝင်ပါတယ် — အပိုပြင်ဆင်ရင် တစ်ကြိမ်ကို 3,000 Ks ကျသင့်ပါတယ်။"
 },
 "🎨 Graphic Design": {
  "en": "🎨 Graphic Design",
  "mm": "🎨 ဂရပ်ဖစ် ဒီဇိုင်း"
 },
 "Thumbnails & posters — flat 25,000 Ks per design; logos & branding below": {
  "en": "Thumbnails & posters — flat 25,000 Ks per design; logos & branding below",
  "mm": "Thumbnail နဲ့ ပိုစတာတွေ — တစ်ခု 25,000 Ks အတိအကျ; လိုဂိုနဲ့ Branding ကတော့ အောက်မှာ ကြည့်ပါ။"
 },
 "YouTube Thumbnail": {
  "en": "YouTube Thumbnail",
  "mm": "YouTube Thumbnail"
 },
 "Facebook Post / Poster": {
  "en": "Facebook Post / Poster",
  "mm": "Facebook Post / Poster"
 },
 "Product Advertising Poster": {
  "en": "Product Advertising Poster",
  "mm": "ထုတ်ကုန် ကြော်ငြာ ပိုစတာ"
 },
 "Logo Design": {
  "en": "Logo Design",
  "mm": "လိုဂို ဒီဇိုင်း"
 },
 "Branding Package": {
  "en": "Branding Package",
  "mm": "Branding Package"
 },
 "from 150,000 Ks": {
  "en": "from 150,000 Ks",
  "mm": "150,000 Ks က စပါတယ်"
 },
 "✨ AI Prompt Services": {
  "en": "✨ AI Prompt Services",
  "mm": "✨ AI Prompt ဝန်ဆောင်မှု"
 },
 "Ready-to-use prompts for images & videos": {
  "en": "Ready-to-use prompts for images & videos",
  "mm": "ပုံနဲ့ ဗီဒီယိုတွေအတွက် အသင့်သုံး Prompt တွေ"
 },
 "Image / Video Prompt (single)": {
  "en": "Image / Video Prompt (single)",
  "mm": "ပုံ / ဗီဒီယို Prompt (တစ်ခုချင်း)"
 },
 "from 5,000 Ks": {
  "en": "from 5,000 Ks",
  "mm": "5,000 Ks က စပါတယ်"
 },
 "Prompt Packs": {
  "en": "Prompt Packs",
  "mm": "Prompt Pack များ"
 },
 "📦 Monthly Content Packages": {
  "en": "📦 Monthly Content Packages",
  "mm": "📦 လစဉ် Content Package များ"
 },
 "For businesses & creators": {
  "en": "For businesses & creators",
  "mm": "လုပ်ငန်းတွေနဲ့ Creator တွေအတွက်"
 },
 "Monthly Package": {
  "en": "Monthly Package",
  "mm": "လစဉ် Package"
 },
 "Starter 300,000 · Creator 600,000 · Business 1,000,000 Ks": {
  "en": "Starter 300,000 · Creator 600,000 · Business 1,000,000 Ks",
  "mm": "Starter 300,000 · Creator 600,000 · Business 1,000,000 Ks"
 },
 "from 300,000 Ks / month": {
  "en": "from 300,000 Ks / month",
  "mm": "တစ်လကို 300,000 Ks က စပါတယ်"
 },
 "Note: Thumbnail, Poster & AI Prompt services are NOT included in monthly packages — ordered separately.": {
  "en": "Note: Thumbnail, Poster & AI Prompt services are NOT included in monthly packages — ordered separately.",
  "mm": "မှတ်ချက် — Thumbnail၊ Poster နဲ့ AI Prompt ဝန်ဆောင်မှုတွေက လစဉ် Package တွေမှာ မပါဝင်ပါဘူး — သီးသန့် မှာယူရပါမယ်။"
 },
 "Facebook Account Recovery & Social Media Account Service are also available — pricing depends on your case, please": {
  "en": "Facebook Account Recovery & Social Media Account Service are also available — pricing depends on your case, please",
  "mm": "Facebook Account Recovery နဲ့ Social Media Account Service တွေလည်း ရပါတယ် — ဈေးနှုန်းကတော့ သင့် အခြေအနေပေါ် မူတည်ပါတယ်၊ ကျေးဇူးပြုပြီး"
 },
 "ask directly": {
  "en": "ask directly",
  "mm": "တိုက်ရိုက် မေးပေးပါ"
 },
 "YouTube Monetization Service — please": {
  "en": "YouTube Monetization Service — please",
  "mm": "YouTube Monetization Service ကတော့ — ကျေးဇူးပြုပြီး"
 },
 "ask on Facebook Page CB": {
  "en": "ask on Facebook Page CB",
  "mm": "Facebook Page CB မှာ မေးပေးပါ"
 },
 "PORTFOLIO": {
  "en": "PORTFOLIO",
  "mm": "လက်ရာများ"
 },
 "Watch what I create — new videos and posts every week.": {
  "en": "Watch what I create — new videos and posts every week.",
  "mm": "ကျွန်တော် ဖန်တီးထားတာတွေ ကြည့်ပါ — အပတ်တိုင်း ဗီဒီယိုအသစ်နဲ့ Post အသစ်တွေ တင်ပေးပါတယ်။"
 },
 "YOUTUBE": {
  "en": "YOUTUBE",
  "mm": "YOUTUBE"
 },
 "Tutorials & Tech Videos": {
  "en": "Tutorials & Tech Videos",
  "mm": "Tutorial နဲ့ Tech ဗီဒီယိုတွေ"
 },
 "Step-by-step guides in Burmese": {
  "en": "Step-by-step guides in Burmese",
  "mm": "မြန်မာလို အဆင့်ဆင့် လမ်းညွှန်ချက်တွေ"
 },
 "TIKTOK": {
  "en": "TIKTOK",
  "mm": "TIKTOK"
 },
 "Short-form Videos": {
  "en": "Short-form Videos",
  "mm": "ဗီဒီယိုအတိုတွေ"
 },
 "42.6K followers · 655 videos": {
  "en": "42.6K followers · 655 videos",
  "mm": "Follower တွေ 42.6K · ဗီဒီယို 655 ခု"
 },
 "TELEGRAM": {
  "en": "TELEGRAM",
  "mm": "TELEGRAM"
 },
 "Daily Knowledge Posts": {
  "en": "Daily Knowledge Posts",
  "mm": "နေ့စဉ် Knowledge Post တွေ"
 },
 "Posters, quizzes & tech news": {
  "en": "Posters, quizzes & tech news",
  "mm": "ပိုစတာ၊ Quiz နဲ့ Tech သတင်းတွေ"
 },
 "⌨️ FREE TOOL": {
  "en": "⌨️ FREE TOOL",
  "mm": "⌨️ အခမဲ့ Tool"
 },
 "AGT Typing — Learn to Type": {
  "en": "AGT Typing — Learn to Type",
  "mm": "AGT Typing — စာရိုက်သင်ယူပါ"
 },
 "English · မြန်မာ · ไทย lessons, games & speed races": {
  "en": "English · Burmese · Thai lessons, games & speed races",
  "mm": "English · မြန်မာ · ไทย သင်ခန်းစာတွေ၊ ဂိမ်းတွေနဲ့ အမြန်ရိုက်ပြိုင်ပွဲတွေ"
 },
 "📈 MONETIZATION": {
  "en": "📈 MONETIZATION",
  "mm": "📈 MONETIZATION"
 },
 "YouTube Monetization": {
  "en": "YouTube Monetization",
  "mm": "YouTube Monetization"
 },
 "YouTube Partner (YPP) setup — 1,000 subs + 4,000 watch hours": {
  "en": "YouTube Partner (YPP) setup — 1,000 subs + 4,000 watch hours",
  "mm": "YouTube Partner (YPP) လျှောက်ဖို့ — Sub 1,000 + Watch Hour 4,000"
 },
 "ABOUT": {
  "en": "ABOUT",
  "mm": "ကျွန်တော့်အကြောင်း"
 },
 "Freelance creator based in Bangkok — everything filmed and edited from my phone.": {
  "en": "Freelance creator based in Bangkok — everything filmed and edited from my phone.",
  "mm": "ဘန်ကောက်မှာ အခြေစိုက်တဲ့ Freelance Creator ပါ — အရာအားလုံးကို ကျွန်တော့် ဖုန်းနဲ့ပဲ ရိုက်ကူး တည်းဖြတ်ပါတယ်။"
 },
 "I started as a mobile software & hardware technician at Anycall Mobile, Yangon (Jun 2022 – May 2025), built my skills through computer courses and daily practice, and now create content full-time for Ai Global Technology — 100+ videos across TikTok, YouTube, Facebook and Telegram.": {
  "en": "I started as a mobile software & hardware technician at Anycall Mobile, Yangon (Jun 2022 – May 2025), built my skills through computer courses and daily practice, and now create content full-time for Ai Global Technology — 100+ videos across TikTok, YouTube, Facebook and Telegram.",
  "mm": "ကျွန်တော် Anycall Mobile၊ ရန်ကုန်မှာ မိုဘိုင်း Software & Hardware နည်းပညာရှင် အဖြစ် စခဲ့ပါတယ် (Jun 2022 – May 2025)။ ကွန်ပျူတာ သင်တန်းတွေနဲ့ နေ့စဉ် လေ့ကျင့်မှုတွေကနေ ကျွမ်းကျင်မှု ရခဲ့ပြီး၊ အခု Ai Global Technology အတွက် Content တွေကို အချိန်ပြည့် ဖန်တီးနေပါတယ် — TikTok၊ YouTube၊ Facebook နဲ့ Telegram မှာ ဗီဒီယို 100+ တင်ထားပါတယ်။"
 },
 "The AGT Robot": {
  "en": "The AGT Robot",
  "mm": "AGT စက်ရုပ်"
 },
 "My official brand mascot — it appears across my channel posters, videos and community, helping me explain tech in a friendly way.": {
  "en": "My official brand mascot — it appears across my channel posters, videos and community, helping me explain tech in a friendly way.",
  "mm": "ကျွန်တော့်ရဲ့ တရားဝင် brand mascot လေးပါ — Channel poster တွေ၊ Video တွေ၊ Community တွေမှာ အမြဲပါဝင်ပြီး နည်းပညာအကြောင်းတွေကို ခင်မင်ရင်းနှီးတဲ့ ပုံစံနဲ့ ရှင်းပြပေးပါတယ်။"
 },
 "EXPERTISE": {
  "en": "EXPERTISE",
  "mm": "ကျွမ်းကျင်မှု"
 },
 "Tools and crafts behind every video.": {
  "en": "Tools and crafts behind every video.",
  "mm": "Video တိုင်းရဲ့ နောက်ကွယ်က လက်ရာနဲ့ Tools တွေ။"
 },
 "Hook & Retention Editing": {
  "en": "Hook & Retention Editing",
  "mm": "Hook နဲ့ Retention Editing"
 },
 "Subtitles (Myanmar / English)": {
  "en": "Subtitles (Myanmar / English)",
  "mm": "စာတန်းထိုး (မြန်မာ / အင်္ဂလိပ်)"
 },
 "Text Animation": {
  "en": "Text Animation",
  "mm": "စာသား Animation"
 },
 "Sound Design": {
  "en": "Sound Design",
  "mm": "အသံ ဒီဇိုင်း"
 },
 "Thumbnails & Posters": {
  "en": "Thumbnails & Posters",
  "mm": "Thumbnail နဲ့ Poster တွေ"
 },
 "AI Image / Video Prompts": {
  "en": "AI Image / Video Prompts",
  "mm": "AI ပုံ / Video Prompt တွေ"
 },
 "Script Writing": {
  "en": "Script Writing",
  "mm": "Script ရေးသားခြင်း"
 },
 "Mobile Software Service": {
  "en": "Mobile Software Service",
  "mm": "Mobile Software ဝန်ဆောင်မှု"
 },
 "MY TOOLKIT": {
  "en": "MY TOOLKIT",
  "mm": "ကျွန်တော် သုံးတဲ့ Tools တွေ"
 },
 "The apps behind my mobile-first workflow.": {
  "en": "The apps behind my mobile-first workflow.",
  "mm": "ဖုန်းနဲ့ပဲ အလုပ်လုပ်တဲ့ ကျွန်တော့်ရဲ့ workflow နောက်ကွယ်က App တွေ။"
 },
 "My main editor — cutting, hooks, subtitles, text animation and sound design for every video.": {
  "en": "My main editor — cutting, hooks, subtitles, text animation and sound design for every video.",
  "mm": "ကျွန်တော့်ရဲ့ အဓိက editor — Video တိုင်းအတွက် ဖြတ်တောက်တာ၊ Hook တွေ၊ စာတန်းထိုး၊ စာသား Animation နဲ့ အသံဒီဇိုင်းအထိ အကုန်လုပ်ပါတယ်။"
 },
 "AI Video Tools": {
  "en": "AI Video Tools",
  "mm": "AI Video Tools တွေ"
 },
 "AI generation tools for presenter videos, product promos and story scenes in my AI Video Creation service.": {
  "en": "AI generation tools for presenter videos, product promos and story scenes in my AI Video Creation service.",
  "mm": "ကျွန်တော့်ရဲ့ AI Video Creation ဝန်ဆောင်မှုမှာ Presenter Video တွေ၊ Product Promo တွေ၊ Story Scene တွေအတွက် သုံးတဲ့ AI ဖန်တီးရေး Tools တွေ။"
 },
 "Analytics and revenue tracking — how I learn what my audience loves and grow the channel.": {
  "en": "Analytics and revenue tracking — how I learn what my audience loves and grow the channel.",
  "mm": "Analytics နဲ့ ဝင်ငွေ စောင့်ကြည့်တာ — ပရိသတ်တွေ ဘာကြိုက်လဲဆိုတာ လေ့လာပြီး Channel ကို ကြီးထွားအောင် လုပ်တဲ့နည်း။"
 },
 "My community home — daily knowledge posts, client delivery and course lessons.": {
  "en": "My community home — daily knowledge posts, client delivery and course lessons.",
  "mm": "ကျွန်တော့်ရဲ့ Community အိမ် — နေ့စဉ် ဗဟုသုတ Post တွေ၊ Client တွေဆီ အလုပ်အပ်ပေးတာ၊ သင်တန်းသင်ခန်းစာတွေ အကုန်လုံး ဒီမှာပဲ။"
 },
 "FOLLOW ME": {
  "en": "FOLLOW ME",
  "mm": "Follow လုပ်ပါ"
 },
 "Follow Ai Global Technology everywhere.": {
  "en": "Follow Ai Global Technology everywhere.",
  "mm": "Ai Global Technology ကို နေရာတိုင်းမှာ Follow လုပ်ပါ။"
 },
 "Telegram Channel": {
  "en": "Telegram Channel",
  "mm": "Telegram Channel"
 },
 "Ai Global Technology — daily knowledge posts": {
  "en": "Ai Global Technology — daily knowledge posts",
  "mm": "Ai Global Technology — နေ့စဉ် ဗဟုသုတ Post တွေ"
 },
 "14.5K subscribers — tutorials & tech videos": {
  "en": "14.5K subscribers — tutorials & tech videos",
  "mm": "Subscriber တွေ 14.5K — Tutorial နဲ့ Tech Video တွေ"
 },
 "42.6K followers — @aiglobaltechnology": {
  "en": "42.6K followers — @aiglobaltechnology",
  "mm": "Follower တွေ 42.6K — @aiglobaltechnology"
 },
 "Ai Global Technology": {
  "en": "Ai Global Technology",
  "mm": "Ai Global Technology"
 },
 "JOURNEY": {
  "en": "JOURNEY",
  "mm": "ခရီးစဉ်"
 },
 "Experience": {
  "en": "Experience",
  "mm": "အတွေ့အကြုံ"
 },
 "From phone repair bench to full-time creator.": {
  "en": "From phone repair bench to full-time creator.",
  "mm": "ဖုန်းပြင်တဲ့ ခုံတန်းလေးကနေ Full-time Creator ဖြစ်လာတဲ့အထိ။"
 },
 "Jun 2022 – May 2025": {
  "en": "Jun 2022 – May 2025",
  "mm": "ဇွန် 2022 – မေ 2025"
 },
 "Software & Hardware Technician — Anycall Mobile, Yangon": {
  "en": "Software & Hardware Technician — Anycall Mobile, Yangon",
  "mm": "Software & Hardware နည်းပညာရှင် — Anycall Mobile, ရန်ကုန်"
 },
 "Mobile software and hardware service; the foundation of my tech knowledge.": {
  "en": "Mobile software and hardware service; the foundation of my tech knowledge.",
  "mm": "Mobile Software နဲ့ Hardware ဝန်ဆောင်မှု — ကျွန်တော့်ရဲ့ နည်းပညာ အသိပညာရဲ့ အခြေခံအုတ်မြစ်။"
 },
 "2023 — PRESENT": {
  "en": "2023 — PRESENT",
  "mm": "2023 — လက်ရှိ"
 },
 "Freelance AI Content Creator & Video Editor": {
  "en": "Freelance AI Content Creator & Video Editor",
  "mm": "Freelance AI Content Creator နဲ့ Video Editor"
 },
 "Ai Global Technology — 100+ posts and videos across Facebook, TikTok, YouTube and Telegram; client video services and brand collaborations.": {
  "en": "Ai Global Technology — 100+ posts and videos across Facebook, TikTok, YouTube and Telegram; client video services and brand collaborations.",
  "mm": "Ai Global Technology — Facebook၊ TikTok၊ YouTube နဲ့ Telegram တို့မှာ Post နဲ့ Video ပေါင်း 100+၊ Client Video ဝန်ဆောင်မှုတွေနဲ့ Brand တွေနဲ့ ပူးပေါင်းလုပ်ဆောင်မှုတွေ။"
 },
 "Bangkok, Thailand": {
  "en": "Bangkok, Thailand",
  "mm": "ဘန်ကောက်၊ ထိုင်း"
 },
 "Creating content full-time from my mobile phone for a growing Myanmar audience.": {
  "en": "Creating content full-time from my mobile phone for a growing Myanmar audience.",
  "mm": "ကြီးထွားလာနေတဲ့ မြန်မာ ပရိသတ်တွေအတွက် ဖုန်းတစ်လုံးတည်းနဲ့ Full-time Content တွေ ဖန်တီးနေပါတယ်။"
 },
 "LEARN WITH ME": {
  "en": "LEARN WITH ME",
  "mm": "ကျွန်တော်နဲ့အတူ သင်ယူပါ"
 },
 "Create AI videos with just your phone — the exact workflow I use every day.": {
  "en": "Create AI videos with just your phone — the exact workflow I use every day.",
  "mm": "ဖုန်းတစ်လုံးတည်းနဲ့ AI Video တွေ ဖန်တီးပါ — ကျွန်တော် နေ့တိုင်း သုံးနေတဲ့ Workflow အတိုင်းပါပဲ။"
 },
 "ဖုန်းတစ်လုံးတည်းနဲ့ AI Video ဖန်တီးနည်း": {
  "en": "How to Create AI Videos with Just One Phone",
  "mm": "ဖုန်းတစ်လုံးတည်းနဲ့ AI Video ဖန်တီးနည်း"
 },
 "📱 Phone only — no PC needed": {
  "en": "📱 Phone only — no PC needed",
  "mm": "📱 ဖုန်းတစ်လုံးတည်းနဲ့ — PC မလိုဘူး"
 },
 "🎬 33 lessons": {
  "en": "🎬 33 lessons",
  "mm": "🎬 သင်ခန်းစာ ၃၃ ခု"
 },
 "🗓 4 weeks": {
  "en": "🗓 4 weeks",
  "mm": "🗓 ၄ ပတ်"
 },
 "💬 Lessons + Q&A on Telegram": {
  "en": "💬 Lessons + Q&A on Telegram",
  "mm": "💬 Telegram မှာ သင်ခန်းစာတွေ + Q&A"
 },
 "Beginner-friendly — starts from zero (Module 0 included)": {
  "en": "Beginner-friendly — starts from zero (Module 0 included)",
  "mm": "အစပြုသူတွေနဲ့ အဆင်ပြေတယ် — သုညမှ စတင်ပါတယ် (Module 0 ပါဝင်တယ်)"
 },
 "Recorded lessons — learn anytime, videos stay available after the course": {
  "en": "Recorded lessons — learn anytime, videos stay available after the course",
  "mm": "Record လုပ်ထားတဲ့ သင်ခန်းစာတွေ — ကြိုက်တဲ့အချိန် လေ့လာလို့ရတယ်၊ သင်တန်းပြီးသွားလည်း Video တွေ ဆက်ရှိနေမယ်"
 },
 "Daily Q&A with me during the 4 weeks": {
  "en": "Daily Q&A with me during the 4 weeks",
  "mm": "၄ ပတ်အတွင်း ကျွန်တော်နဲ့ နေ့စဉ် Q&A"
 },
 "Who this course is for": {
  "en": "Who this course is for",
  "mm": "ဒီသင်တန်း ဘယ်သူတွေအတွက် လဲ"
 },
 "Complete beginners — you only need a phone and a Google account": {
  "en": "Complete beginners — you only need a phone and a Google account",
  "mm": "အစကနေ စမယ့်သူတွေ — ဖုန်းတစ်လုံးနဲ့ Google အကောင့်တစ်ခုပဲ လိုတယ်"
 },
 "Creators who want to post AI videos on TikTok, YouTube and Facebook": {
  "en": "Creators who want to post AI videos on TikTok, YouTube and Facebook",
  "mm": "TikTok၊ YouTube နဲ့ Facebook မှာ AI Video တွေ တင်ချင်တဲ့ Creator တွေ"
 },
 "Shop owners who want product videos without filming": {
  "en": "Shop owners who want product videos without filming",
  "mm": "ရိုက်ကူးစရာမလိုဘဲ Product Video တွေ လိုချင်တဲ့ ဆိုင်ရှင်တွေ"
 },
 "Anyone who wants a practical side-income skill for client work": {
  "en": "Anyone who wants a practical side-income skill for client work",
  "mm": "Client အလုပ်တွေအတွက် လက်တွေ့ကျကျ ဝင်ငွေရှာနိုင်တဲ့ Skill တစ်ခု လိုချင်တဲ့သူတိုင်း"
 },
 "What you will learn — full curriculum": {
  "en": "What you will learn — full curriculum",
  "mm": "ဘာတွေ သင်ရမလဲ — သင်ရိုးညွှန်းတမ်း အပြည့်အစုံ"
 },
 "Module 0 — Before You Start": {
  "en": "Module 0 — Before You Start",
  "mm": "Module 0 — မစခင်မှာ"
 },
 "START HERE": {
  "en": "START HERE",
  "mm": "ဒီကနေ စပါ"
 },
 "What AI video really is, exactly what you need (and checking you already have it), and how to use the course group. Zero experience assumed.": {
  "en": "What AI video really is, exactly what you need (and checking you already have it), and how to use the course group. Zero experience assumed.",
  "mm": "AI Video ဆိုတာ တကယ်ဘာလဲ၊ ဘာတွေ လိုအပ်လဲ (ပြီးတော့ သင့်မှာ ရှိပြီးသားလား စစ်ဆေးတာ)၊ သင်တန်း Group ကို ဘယ်လိုသုံးရမလဲဆိုတာ။ အတွေ့အကြုံ လုံးဝမရှိလည်း ရပါတယ်။"
 },
 "Module 1 — Setting Up Your Apps": {
  "en": "Module 1 — Setting Up Your Apps",
  "mm": "Module 1 — သင့် App တွေ ပြင်ဆင်ခြင်း"
 },
 "WEEK 1": {
  "en": "WEEK 1",
  "mm": "အပတ် ၁"
 },
 "Create your Google account, install CapCut, get into Google Flow, and organize your phone storage and folders like a creator.": {
  "en": "Create your Google account, install CapCut, get into Google Flow, and organize your phone storage and folders like a creator.",
  "mm": "Google အကောင့် ဖွင့်တာ၊ CapCut သွင်းတာ၊ Google Flow ထဲ ဝင်တာ၊ ပြီးတော့ ဖုန်းရဲ့ Storage နဲ့ Folder တွေကို Creator တစ်ယောက်လို စနစ်တကျ စီစဉ်တာ။"
 },
 "Module 2 — Creating AI Images": {
  "en": "Module 2 — Creating AI Images",
  "mm": "Module 2 — AI ပုံတွေ ဖန်တီးခြင်း"
 },
 "WEEK 2": {
  "en": "WEEK 2",
  "mm": "အပတ် ၂"
 },
 "Your first AI image, the 3-part prompt formula, building your own character — and the key skill: generating the SAME character again and again.": {
  "en": "Your first AI image, the 3-part prompt formula, building your own character — and the key skill: generating the SAME character again and again.",
  "mm": "သင့်ရဲ့ ပထမဆုံး AI ပုံ၊ အပိုင်း ၃ ပိုင်းပါတဲ့ Prompt Formula၊ ကိုယ်ပိုင် Character တစ်ခု တည်ဆောက်တာ — ပြီးတော့ အရေးကြီးဆုံး Skill ဖြစ်တဲ့ တူညီတဲ့ Character ကို ထပ်ခါထပ်ခါ ပြန်ထုတ်နိုင်တဲ့ နည်းပညာ။"
 },
 "Module 3 — Turning Images into AI Video": {
  "en": "Module 3 — Turning Images into AI Video",
  "mm": "Module 3 — ပုံကနေ AI Video ပြောင်းလုပ်နည်း"
 },
 "Animate a still image, the scene-prompt formula, the only 4 camera words you need first, and adding spoken dialogue.": {
  "en": "Animate a still image, the scene-prompt formula, the only 4 camera words you need first, and adding spoken dialogue.",
  "mm": "ငြိမ်နေတဲ့ပုံကို လှုပ်ရှားအောင် လုပ်နည်း၊ scene prompt ရေးတဲ့ ပုံသေနည်း၊ အရင်ဆုံး သိထားရမယ့် camera စကားလုံး ၄ လုံးတည်းနဲ့ စကားပြောထည့်နည်း။"
 },
 "Module 4 — Fixing Common Problems": {
  "en": "Module 4 — Fixing Common Problems",
  "mm": "Module 4 — အဖြစ်များတဲ့ ပြဿနာတွေ ဖြေရှင်းနည်း"
 },
 "WEEK 3": {
  "en": "WEEK 3",
  "mm": "အပတ် ၃"
 },
 "When a result is not right: retry the smart way, avoid and fix broken text, remove watermarks — plus a save-it troubleshooting table for every common problem.": {
  "en": "When a result is not right: retry the smart way, avoid and fix broken text, remove watermarks — plus a save-it troubleshooting table for every common problem.",
  "mm": "ထွက်လာတဲ့ ရလဒ် မကောင်းရင် ထက်မြက်တဲ့နည်းနဲ့ ပြန်ကြိုးစားနည်း၊ ပျက်နေတဲ့ စာသားတွေ မဖြစ်အောင် ကာကွယ်ပြီး ပြင်နည်း၊ watermark ဖျက်နည်း — ပြဿနာ အဖြစ်များတာတိုင်းအတွက် သိမ်းထားလို့ရတဲ့ ပြဿနာရှာဖွေ ဖြေရှင်းဇယားလည်း ပါပါတယ်။"
 },
 "Module 5 — Editing in CapCut": {
  "en": "Module 5 — Editing in CapCut",
  "mm": "Module 5 — CapCut နဲ့ တည်းဖြတ်နည်း"
 },
 "Start a project, cut and join scenes, add captions and music, and export a clean finished video from your phone.": {
  "en": "Start a project, cut and join scenes, add captions and music, and export a clean finished video from your phone.",
  "mm": "Project အသစ် စဖွင့်နည်း၊ scene တွေ ဖြတ်ညှပ်ဆက်နည်း၊ စာတန်းနဲ့ သီချင်းထည့်နည်း၊ ပြီးတော့ ဖုန်းကနေပဲ သန့်ရှင်းတဲ့ ဗီဒီယိုအချောကို export လုပ်နည်း။"
 },
 "Module 6 — Writing Stories That Hook": {
  "en": "Module 6 — Writing Stories That Hook",
  "mm": "Module 6 — ဆွဲဆောင်မှုရှိတဲ့ ဇာတ်လမ်း ရေးနည်း"
 },
 "WEEK 4": {
  "en": "WEEK 4",
  "mm": "အပတ် ၄"
 },
 "Story structure (beginning, middle, end), the first 3 seconds, splitting a story into scenes, and writing dialogue people actually listen to.": {
  "en": "Story structure (beginning, middle, end), the first 3 seconds, splitting a story into scenes, and writing dialogue people actually listen to.",
  "mm": "ဇာတ်လမ်း ဖွဲ့စည်းပုံ (အစ၊ အလယ်၊ အဆုံး)၊ ပထမ ၃ စက္ကန့်၊ ဇာတ်လမ်းကို scene တွေ ခွဲရေးနည်း၊ ပြီးတော့ လူတွေ တကယ် နားထောင်ချင်တဲ့ စကားပြောတွေ ရေးနည်း။"
 },
 "Module 7 — Publishing Your Videos": {
  "en": "Module 7 — Publishing Your Videos",
  "mm": "Module 7 — ကိုယ့်ဗီဒီယိုတွေ တင်နည်း"
 },
 "Posting on TikTok the right way, captions and hashtags that help discovery, and the 3 copyright rules you must never break.": {
  "en": "Posting on TikTok the right way, captions and hashtags that help discovery, and the 3 copyright rules you must never break.",
  "mm": "TikTok မှာ မှန်မှန်ကန်ကန် တင်နည်း၊ ရှာဖွေတွေ့ဖို့ ကူညီပေးတဲ့ စာတန်းနဲ့ hashtag တွေ၊ ပြီးတော့ ဘယ်တော့မှ မချိုးရမယ့် မူပိုင်ခွင့် စည်းမျဉ်း ၃ ခု။"
 },
 "Module 8 — Your First Income": {
  "en": "Module 8 — Your First Income",
  "mm": "Module 8 — ကိုယ့်ရဲ့ ပထမဆုံး ဝင်ငွေ"
 },
 "3 realistic ways to earn with this skill, how to find your first client, and building your portfolio. Ends with a Final Project that ties everything together.": {
  "en": "3 realistic ways to earn with this skill, how to find your first client, and building your portfolio. Ends with a Final Project that ties everything together.",
  "mm": "ဒီပညာနဲ့ တကယ် ငွေရှာလို့ရတဲ့ နည်းလမ်း ၃ ခု၊ ပထမဆုံး client ရှာနည်း၊ ပြီးတော့ ကိုယ့် portfolio တည်ဆောက်နည်း။ နောက်ဆုံးမှာ သင်ထားသမျှ အကုန်လုံးကို စုစည်းထားတဲ့ Final Project နဲ့ အဆုံးသတ်မှာပါ။"
 },
 "See full curriculum ▾": {
  "en": "See full curriculum ▾",
  "mm": "သင်ရိုးအပြည့်အစုံ ကြည့်ရန် ▾"
 },
 "Show less ▴": {
  "en": "Show less ▴",
  "mm": "လျှော့ပြရန် ▴"
 },
 "Batch 1 — 45,000 Ks · Limited to 20 students": {
  "en": "Batch 1 — 45,000 Ks · Limited to 20 students",
  "mm": "Batch 1 — 45,000 Ks · ကျောင်းသား 20 ယောက်သာ လက်ခံပါတယ်"
 },
 "Join Batch 1 — Message Me": {
  "en": "Join Batch 1 — Message Me",
  "mm": "Batch 1 တက်ရန် — ကျွန်တော့်ကို စာပို့ပါ"
 },
 "FROM THE BLOG": {
  "en": "FROM THE BLOG",
  "mm": "ဘလော့ဂ်မှ ဆောင်းပါးများ"
 },
 "Practical guides in Burmese — the same things I teach my students and share with my community.": {
  "en": "Practical guides in Burmese — the same things I teach my students and share with my community.",
  "mm": "မြန်မာလို လက်တွေ့ လမ်းညွှန်တွေ — ကျွန်တော် ကျောင်းသားတွေကို သင်ပေးပြီး community နဲ့ မျှဝေနေတဲ့ အရာတွေပါပဲ။"
 },
 "BLOG · AI VIDEO": {
  "en": "BLOG · AI VIDEO",
  "mm": "ဘလော့ဂ် · AI ဗီဒီယို"
 },
 "ဖုန်းတစ်လုံးတည်းနဲ့ AI Video စလုပ်နည်း": {
  "en": "How to Start Making AI Videos with Just One Phone",
  "mm": "ဖုန်းတစ်လုံးတည်းနဲ့ AI Video စလုပ်နည်း"
 },
 "ကွန်ပျူတာ မလိုဘူး၊ camera လည်း မလိုဘူး။ ဖုန်းတစ်လုံးနဲ့ AI Video စလုပ်ဖို့ လိုအပ်တာတွေနဲ့ အဆင့် ၅ ဆင့် workflow အပြည့်အစုံ — ကျွန်တော် နေ့တိုင်း သုံးနေတဲ့ နည်းလမ်းအတိုင်း။": {
  "en": "No computer needed, no camera needed either. Everything you need to start making AI videos with just one phone, plus the complete 5-step workflow — exactly the method I use every day.",
  "mm": "ကွန်ပျူတာ မလိုဘူး၊ camera လည်း မလိုဘူး။ ဖုန်းတစ်လုံးနဲ့ AI Video စလုပ်ဖို့ လိုအပ်တာတွေနဲ့ အဆင့် ၅ ဆင့် workflow အပြည့်အစုံ — ကျွန်တော် နေ့တိုင်း သုံးနေတဲ့ နည်းလမ်းအတိုင်း။"
 },
 "ဆောင်းပါး ဖတ်ရန် →": {
  "en": "Read the article →",
  "mm": "ဆောင်းပါး ဖတ်ရန် →"
 },
 "AI Video လုပ်ဖို့ အကောင်းဆုံး အခမဲ့ App ၅ ခု": {
  "en": "The 5 Best Free Apps for Making AI Videos",
  "mm": "AI Video လုပ်ဖို့ အကောင်းဆုံး အခမဲ့ App ၅ ခု"
 },
 "ပိုက်ဆံ မကုန်ဘဲ စလုပ်လို့ရတဲ့ AI Video app ၅ ခု — ဘယ် app က ဘာအတွက် ကောင်းလဲ၊ ဘယ်လို တွဲသုံးရမလဲ အပြည့်အစုံ။": {
  "en": "5 AI video apps you can start using without spending a penny — which app is best for what, and how to use them together, all covered in full.",
  "mm": "ပိုက်ဆံ မကုန်ဘဲ စလုပ်လို့ရတဲ့ AI Video app ၅ ခု — ဘယ် app က ဘာအတွက် ကောင်းလဲ၊ ဘယ်လို တွဲသုံးရမလဲ အပြည့်အစုံ။"
 },
 "ဆောင်းပါးများ အားလုံး ကြည့်ရန် →": {
  "en": "View all articles →",
  "mm": "ဆောင်းပါးများ အားလုံး ကြည့်ရန် →"
 },
 "GOOD TO KNOW": {
  "en": "GOOD TO KNOW",
  "mm": "သိထားသင့်တာများ"
 },
 "Quick answers before you order.": {
  "en": "Quick answers before you order.",
  "mm": "Order မတင်ခင် သိထားချင်တဲ့ အဖြေအမြန်တွေ။"
 },
 "How do I order a service?": {
  "en": "How do I order a service?",
  "mm": "ဝန်ဆောင်မှု ဘယ်လို မှာရမလဲ?"
 },
 "How long does it take?": {
  "en": "How long does it take?",
  "mm": "ဘယ်လောက် ကြာမလဲ?"
 },
 "How do I pay?": {
  "en": "How do I pay?",
  "mm": "ဘယ်လို ငွေပေးချေရမလဲ?"
 },
 "KBZPay or WavePay. For safety, the payment number is shared only after your order is confirmed — then just send the screenshot in our chat.": {
  "en": "KBZPay or WavePay. For safety, the payment number is shared only after your order is confirmed — then just send the screenshot in our chat.",
  "mm": "KBZPay ဒါမှမဟုတ် WavePay နဲ့ ပေးလို့ရပါတယ်။ လုံခြုံရေးအတွက် ငွေပေးရမယ့် ဖုန်းနံပါတ်ကို order အတည်ပြုပြီးမှပဲ ပေးပါတယ် — ပြီးရင် ငွေလွှဲပြီးတဲ့ screenshot ကို ကျွန်တော်တို့ chat ထဲမှာ ပို့ပေးလိုက်ရုံပါပဲ။"
 },
 "Can AI videos have a Burmese voiceover?": {
  "en": "Can AI videos have a Burmese voiceover?",
  "mm": "AI ဗီဒီယိုတွေမှာ မြန်မာ အသံထည့်ပေးလို့ရလား?"
 },
 "Yes — natural Burmese voiceover options are available for AI Video Creation, with or without a script written for you.": {
  "en": "Yes — natural Burmese voiceover options are available for AI Video Creation, with or without a script written for you.",
  "mm": "ရပါတယ် — AI Video Creation အတွက် သဘာဝကျတဲ့ မြန်မာ အသံထည့်ပေးတဲ့ ရွေးချယ်စရာတွေ ရှိပါတယ်၊ script ရေးပေးတာနဲ့ဖြစ်ဖြစ်၊ မရေးပေးတာနဲ့ဖြစ်ဖြစ် ရပါတယ်။"
 },
 "What should I prepare before ordering?": {
  "en": "What should I prepare before ordering?",
  "mm": "မှာယူမတိုင်ခင် ဘာတွေ ပြင်ထားရမလဲ?"
 },
 "Your product photos or footage, any logo/text you want shown, and an example of a style you like. The clearer the brief, the faster and better the result.": {
  "en": "Your product photos or footage, any logo/text you want shown, and an example of a style you like. The clearer the brief, the faster and better the result.",
  "mm": "ကိုယ့်ထုတ်ကုန်ရဲ့ ဓာတ်ပုံ ဒါမှမဟုတ် ဗီဒီယို၊ ပြစေချင်တဲ့ logo / စာသား၊ ပြီးတော့ ကြိုက်တဲ့ပုံစံရဲ့ နမူနာတစ်ခု။ brief က ရှင်းလေလေ၊ ရလဒ်က မြန်လေလေ၊ ကောင်းလေလေပါပဲ။"
 },
 "Do you accept ads on your Telegram channel?": {
  "en": "Do you accept ads on your Telegram channel?",
  "mm": "Telegram channel မှာ ကြော်ငြာ လက်ခံလား?"
 },
 "Not at the moment — the channel is knowledge-sharing only. What I do offer is making the ad video for your own business or page.": {
  "en": "Not at the moment — the channel is knowledge-sharing only. What I do offer is making the ad video for your own business or page.",
  "mm": "အခုတော့ မလက်ခံသေးပါဘူး — channel က အသိပညာ မျှဝေဖို့အတွက်ပဲ ဖြစ်ပါတယ်။ ကျွန်တော် လုပ်ပေးတာကတော့ ကိုယ့်လုပ်ငန်း ဒါမှမဟုတ် ကိုယ့် page အတွက် ကြော်ငြာ ဗီဒီယို ရိုက်ကူးပေးတာပါ။"
 },
 "Do I need a computer for the AI Video Course?": {
  "en": "Do I need a computer for the AI Video Course?",
  "mm": "AI Video Course တက်ဖို့ ကွန်ပျူတာ လိုလား?"
 },
 "No — the whole course is phone-only. Every lesson is done on a smartphone, from creating the AI images to the final CapCut export. If you have a phone and a Google account, you are ready.": {
  "en": "No — the whole course is phone-only. Every lesson is done on a smartphone, from creating the AI images to the final CapCut export. If you have a phone and a Google account, you are ready.",
  "mm": "မလိုပါဘူး — သင်တန်းတစ်ခုလုံး ဖုန်းတစ်လုံးတည်းနဲ့ပဲ လုပ်တာပါ။ AI ပုံတွေ ဖန်တီးတာကနေ နောက်ဆုံး CapCut နဲ့ export လုပ်တဲ့အထိ သင်ခန်းစာတိုင်းကို smartphone နဲ့ပဲ လုပ်ပါတယ်။ ဖုန်းနဲ့ Google account ရှိရင် အဆင်သင့်ဖြစ်ပြီပေါ့။"
 },
 "How does the course work, and what if I fall behind?": {
  "en": "How does the course work, and what if I fall behind?",
  "mm": "သင်တန်း ဘယ်လို သင်ပေးလဲ၊ နောက်ကျကျန်ခဲ့ရင် ဘယ်လိုလုပ်ရမလဲ?"
 },
 "Lessons are recorded videos posted in a private Telegram group, one week of modules at a time over 4 weeks. Learn at your own pace — the videos stay in the group after the course ends, and I answer questions daily during the 4 weeks.": {
  "en": "Lessons are recorded videos posted in a private Telegram group, one week of modules at a time over 4 weeks. Learn at your own pace — the videos stay in the group after the course ends, and I answer questions daily during the 4 weeks.",
  "mm": "သင်ခန်းစာတွေက အသံသွင်း ဗီဒီယိုတွေဖြစ်ပြီး private Telegram group ထဲမှာ ၄ ပတ်အတွင်း တစ်ပတ်စာ module တွေ တစ်ပတ်ချင်း တင်ပေးသွားမှာပါ။ ကိုယ့်အချိန်နဲ့ကိုယ် စိတ်ကြိုက် လေ့လာလို့ရပါတယ် — သင်တန်းပြီးသွားရင်တောင် ဗီဒီယိုတွေ group ထဲမှာ ကျန်နေမှာပါ၊ ပြီးတော့ ၄ ပတ်အတွင်း မေးခွန်းတွေကို နေ့တိုင်း ကျွန်တော် ဖြေပေးပါတယ်။"
 },
 "How do I join Batch 1 of the course?": {
  "en": "How do I join Batch 1 of the course?",
  "mm": "သင်တန်းရဲ့ Batch 1 ကို ဘယ်လို ဝင်ရမလဲ?"
 },
 "Message me on Telegram (@AGTREMOTECRAFT202). Batch 1 is 45,000 Ks, limited to 20 students. After I confirm your seat, you pay by KBZPay or WavePay, send the screenshot, and I add you to the private course group.": {
  "en": "Message me on Telegram (@AGTREMOTECRAFT202). Batch 1 is 45,000 Ks, limited to 20 students. After I confirm your seat, you pay by KBZPay or WavePay, send the screenshot, and I add you to the private course group.",
  "mm": "Telegram (@AGTREMOTECRAFT202) မှာ ကျွန်တော့်ကို စာပို့ပါ။ Batch 1 က 45,000 Ks ဖြစ်ပြီး ကျောင်းသား 20 ယောက်သာ လက်ခံပါတယ်။ ကိုယ့်နေရာ အတည်ပြုပြီးရင် KBZPay ဒါမှမဟုတ် WavePay နဲ့ ငွေပေးချေပြီး screenshot ပို့ပေးပါ၊ ပြီးရင် private သင်တန်း group ထဲကို ကျွန်တော် ထည့်ပေးပါမယ်။"
 },
 "TESTIMONIALS": {
  "en": "TESTIMONIALS",
  "mm": "သုံးစွဲသူတွေရဲ့ စကား"
 },
 "Used one of my services? Leave a review on the Facebook Page — it helps me a lot.": {
  "en": "Used one of my services? Leave a review on the Facebook Page — it helps me a lot.",
  "mm": "ကျွန်တော့်ဝန်ဆောင်မှု တစ်ခုခု သုံးဖူးလား? Facebook Page မှာ review လေး ရေးပေးခဲ့ပါ — အများကြီး အကူအညီဖြစ်ပါတယ်။"
 },
 "Review on Facebook Page": {
  "en": "Review on Facebook Page",
  "mm": "Facebook Page မှာ Review ရေးရန်"
 },
 "💬 Or review in our Telegram Community": {
  "en": "💬 Or review in our Telegram Community",
  "mm": "💬 ဒါမှမဟုတ် ကျွန်တော်တို့ Telegram Community မှာ review ရေးပေးပါ"
 },
 "GET STARTED": {
  "en": "GET STARTED",
  "mm": "စတင်လိုက်ပါ"
 },
 "Scan the QR or message me on Telegram — I reply personally.": {
  "en": "Scan the QR or message me on Telegram — I reply personally.",
  "mm": "QR ကို scan လုပ်ပါ၊ ဒါမှမဟုတ် Telegram မှာ ကျွန်တော့်ကို စာပို့ပါ — ကျွန်တော် ကိုယ်တိုင် ပြန်ဖြေပေးပါတယ်။"
 },
 "Message on Telegram": {
  "en": "Message on Telegram",
  "mm": "Telegram မှာ စာပို့ရန်"
 },
 "Phones": {
  "en": "Phones",
  "mm": "ဖုန်းများ"
 },
 "Typing": {
  "en": "Typing",
  "mm": "စာရိုက်"
 },
 "Brand Characters & Copyright": {
  "en": "Brand Characters & Copyright",
  "mm": "Brand Character များနှင့် မူပိုင်ခွင့်"
 },
 "Order a Service": {
  "en": "Order a Service",
  "mm": "ဝန်ဆောင်မှု မှာယူရန်"
 },
 "ဈေးနှုန်း မေးရန်": {
  "en": "Ask for Prices",
  "mm": "ဈေးနှုန်း မေးရန်"
 },
 "🤖 Ai Global Technology": {
  "en": "🤖 Ai Global Technology",
  "mm": "🤖 Ai Global Technology"
 },
 "ဈေးနှုန်း / ဝန်ဆောင်မှု မေးခွန်းများ — ချက်ချင်း အလိုအလျောက် ဖြေပေးပါတယ်": {
  "en": "Questions about prices / services — answered instantly and automatically",
  "mm": "ဈေးနှုန်း / ဝန်ဆောင်မှု မေးခွန်းများ — ချက်ချင်း အလိုအလျောက် ဖြေပေးပါတယ်"
 },
 "Send": {
  "en": "Send",
  "mm": "ပို့ရန်"
 },
 "Message me on Telegram (@AGTREMOTECRAFT202) with the service you want and the details — video length, style, deadline. I'll confirm the exact price first, then share the payment number. Send the payment screenshot and work starts right away.": {
  "en": "Message me on Telegram (@AGTREMOTECRAFT202) with the service you want and the details — video length, style, deadline. I'll confirm the exact price first, then share the payment number. Send the payment screenshot and work starts right away.",
  "mm": "လိုချင်တဲ့ ဝန်ဆောင်မှုနဲ့ အသေးစိတ်အချက်တွေ — ဗီဒီယိုအရှည်၊ ပုံစံ၊ deadline — ကို Telegram (@AGTREMOTECRAFT202) မှာ ကျွန်တော့်ကို စာပို့ပါ။ တိကျတဲ့ ဈေးနှုန်းကို အရင်ဆုံး အတည်ပြုပေးပါမယ်၊ ပြီးမှ ငွေပေးရမယ့် ဖုန်းနံပါတ်ကို ပေးပါမယ်။ ငွေလွှဲပြီးတဲ့ screenshot ပို့လိုက်တာနဲ့ အလုပ် ချက်ချင်း စပါပြီ။"
 },
 "Short videos (under 1 minute) usually take 1–2 days. Longer videos and bigger projects are agreed case by case — tell me your deadline and I'll do my best to match it.": {
  "en": "Short videos (under 1 minute) usually take 1–2 days. Longer videos and bigger projects are agreed case by case — tell me your deadline and I'll do my best to match it.",
  "mm": "ဗီဒီယိုအတိုတွေ (၁ မိနစ်အောက်) ဆိုရင် ပုံမှန် ၁–၂ ရက် ကြာပါတယ်။ ဗီဒီယိုအရှည်တွေနဲ့ project အကြီးတွေကျတော့ တစ်ခုချင်းစီ ညှိနှိုင်းပြီး သဘောတူညီချက်နဲ့ လုပ်ပါတယ် — ကိုယ့် deadline ကို ပြောပြပါ၊ အဲဒီအတိုင်း အမှီလုပ်ပေးဖို့ အကောင်းဆုံး ကြိုးစားပေးပါမယ်။"
 },
 "Start Here —": {
  "en": "Start Here —",
  "mm": "ဒီက စပါ —"
 },
 "Free AI": {
  "en": "Free AI",
  "mm": "အခမဲ့ AI"
 },
 "Tools": {
  "en": "Tools",
  "mm": "ကိရိယာများ"
 },
 "Main": {
  "en": "Main",
  "mm": "အဓိက"
 },
 "Services": {
  "en": "Services",
  "mm": "ဝန်ဆောင်မှုများ"
 },
 "Service": {
  "en": "Service",
  "mm": ""
 },
 "Price List": {
  "en": "Price List",
  "mm": "ဈေးနှုန်းစာရင်း"
 },
 "My": {
  "en": "My",
  "mm": "ကျွန်တော့်"
 },
 "Work": {
  "en": "Work",
  "mm": "အလုပ်"
 },
 "Skills": {
  "en": "Skills",
  "mm": "ကျွမ်းကျင်မှုများ"
 },
 "Channels": {
  "en": "Channels",
  "mm": "ချန်နယ်များ"
 },
 "About": {
  "en": "About",
  "mm": "ကျွန်တော့် အကြောင်း"
 },
 "Me": {
  "en": "Me",
  "mm": ""
 },
 "Tools I": {
  "en": "Tools I",
  "mm": "ကျွန်တော် သုံးတဲ့"
 },
 "Use": {
  "en": "Use",
  "mm": "ကိရိယာများ"
 },
 "Course": {
  "en": "Course",
  "mm": "သင်တန်း"
 },
 "Learn &": {
  "en": "Learn &",
  "mm": "လေ့လာပြီး"
 },
 "Grow": {
  "en": "Grow",
  "mm": "တိုးတက်ပါ"
 },
 "Frequently Asked": {
  "en": "Frequently Asked",
  "mm": "အမေးများတဲ့"
 },
 "Questions": {
  "en": "Questions",
  "mm": "မေးခွန်းများ"
 },
 "Ratings &": {
  "en": "Ratings &",
  "mm": "အဆင့်သတ်မှတ်ချက်နဲ့"
 },
 "Reviews": {
  "en": "Reviews",
  "mm": "သုံးသပ်ချက်များ"
 },
 "Book a": {
  "en": "Book a",
  "mm": "ဝန်ဆောင်မှု အပ်ရန်"
 },
 "FREE · အခမဲ့": {
  "en": "FREE",
  "mm": "အခမဲ့"
 },
 "FREE AI TOOLS · အခမဲ့": {
  "en": "FREE AI TOOLS · Free",
  "mm": "အခမဲ့ AI ကိရိယာများ"
 },
 "Switch language": {
  "en": "Switch language",
  "mm": "ဘာသာစကား ပြောင်းရန်"
 },
 "AI Prompt": {
  "en": "AI Prompt",
  "mm": "AI Prompt"
 },
 "AI Video Course": {
  "en": "AI Video Course",
  "mm": "AI Video သင်တန်း"
 },
 "Mr Kyaw Thet Paing at his creator desk": {
  "en": "Mr Kyaw Thet Paing at his creator desk",
  "mm": "ဖန်တီးသူ စားပွဲမှာ ထိုင်နေသော မစ္စတာ ကျော်သက်ပိုင်"
 },
 "Visitor counter": {
  "en": "Visitor counter",
  "mm": "လာလည်သူ အရေအတွက်"
 },
 "AI Video Creator presenting a glowing holographic video player": {
  "en": "AI Video Creator presenting a glowing holographic video player",
  "mm": "တောက်ပနေတဲ့ ဟိုလိုဂရမ် ဗီဒီယို ပလေယာ ကို ပြသနေတဲ့ AI ဗီဒီယို ဖန်တီးသူ"
 },
 "Video editor in a burgundy polo with a glowing holographic editing timeline": {
  "en": "Video editor in a burgundy polo with a glowing holographic editing timeline",
  "mm": "တောက်ပနေတဲ့ ဟိုလိုဂရမ် တည်းဖြတ်မှု timeline နဲ့ ခရမ်းရောင် ပိုလိုရှပ်ဝတ်ထားတဲ့ ဗီဒီယို တည်းဖြတ်သူ"
 },
 "Holding a YouTube play button — watch on YouTube": {
  "en": "Holding a YouTube play button — watch on YouTube",
  "mm": "YouTube play ခလုတ်ကို ကိုင်ထားသည် — YouTube မှာ ကြည့်ရန်"
 },
 "Holding a TikTok logo — watch on TikTok": {
  "en": "Holding a TikTok logo — watch on TikTok",
  "mm": "TikTok လိုဂိုကို ကိုင်ထားသည် — TikTok မှာ ကြည့်ရန်"
 },
 "Holding a Telegram logo — join the Telegram channel": {
  "en": "Holding a Telegram logo — join the Telegram channel",
  "mm": "Telegram လိုဂိုကို ကိုင်ထားသည် — Telegram ချန်နယ်ကို ဝင်ရောက်ရန်"
 },
 "Typing on a keyboard at the creator desk — try AGT Typing": {
  "en": "Typing on a keyboard at the creator desk — try AGT Typing",
  "mm": "ဖန်တီးသူ စားပွဲမှာ ကီးဘုတ်နဲ့ စာရိုက်နေသည် — AGT Typing စမ်းကြည့်ပါ"
 },
 "Holding a golden YouTube play button with the AGT robot — YouTube Monetization service": {
  "en": "Holding a golden YouTube play button with the AGT robot — YouTube Monetization service",
  "mm": "AGT စက်ရုပ်နဲ့အတူ ရွှေရောင် YouTube play ခလုတ်ကို ကိုင်ထားသည် — YouTube Monetization ဝန်ဆောင်မှု"
 },
 "Kyaw Thet Paing — professional portrait in a suit, arms crossed": {
  "en": "Kyaw Thet Paing — professional portrait in a suit, arms crossed",
  "mm": "ကျော်သက်ပိုင် — စတိုင်ကျကျ Suit ဝတ်ထားပြီး လက်ပိုက်ထားသော ပရော်ဖက်ရှင်နယ် ပုံတူ"
 },
 "AGT Robot — official brand mascot": {
  "en": "AGT Robot — official brand mascot",
  "mm": "AGT စက်ရုပ် — တရားဝင် Brand Mascot"
 },
 "Telegram QR — @AGTREMOTECRAFT202": {
  "en": "Telegram QR — @AGTREMOTECRAFT202",
  "mm": "Telegram QR ကုဒ် — @AGTREMOTECRAFT202"
 },
 "ရှာရန်… ဥပမာ Facebook အကောင့်၊ ဘက်ထရီ၊ YPP": {
  "en": "Search… e.g. Facebook account, battery, YPP",
  "mm": "ရှာရန်… ဥပမာ Facebook အကောင့်၊ ဘက်ထရီ၊ YPP"
 },
 "Search the site": {
  "en": "Search the site",
  "mm": "ဆိုက်ထဲမှာ ရှာရန်"
 },
 "မေးခွန်း ရိုက်ထည့်ပါ...": {
  "en": "Type your question...",
  "mm": "မေးခွန်း ရိုက်ထည့်ပါ..."
 },
 "Chat": {
  "en": "Chat",
  "mm": "စကားပြောရန်"
 },
 "Previous": {
  "en": "Previous",
  "mm": "ရှေ့"
 },
 "Next": {
  "en": "Next",
  "mm": "နောက်"
 },
 "← ပြန်သွားရန်": {
  "en": "← Go back",
  "mm": "← ပြန်သွားရန်"
 },
 "← ပြန်ရန်": {
  "en": "← Back",
  "mm": "← ပြန်ရန်"
 },
 "← ဆောင်းပါးများ": {
  "en": "← Articles",
  "mm": "← ဆောင်းပါးများ"
 },
 "Home": {
  "en": "Home",
  "mm": "ပင်မ"
 },
 "Blog": {
  "en": "Blog",
  "mm": "ဘလော့ဂ်"
 },
 "Brand & Copyright": {
  "en": "Brand & Copyright",
  "mm": "တံဆိပ် နဲ့ မူပိုင်ခွင့်"
 },
 "Blog — Ai Global Technology": {
  "en": "Blog — Ai Global Technology",
  "mm": "ဘလော့ဂ် — Ai Global Technology"
 },
 "Brand Characters & Copyright — Ai Global Technology": {
  "en": "Brand Characters & Copyright — Ai Global Technology",
  "mm": "Brand Characters နဲ့ မူပိုင်ခွင့် — Ai Global Technology"
 },
 "Phones — Ai Global Technology Official": {
  "en": "Phones — Ai Global Technology Official",
  "mm": "ဖုန်းများ — Ai Global Technology Official"
 }
};

  // First-time lookup: current text (key, en or mm) -> dictionary key.
  // First wins on collisions; the WeakMap below makes collisions moot after
  // the first apply, because each node then remembers its own key.
  var BY_TEXT = {};
  Object.keys(I18N).forEach(function (k) {
    var e = I18N[k];
    if (!(k in BY_TEXT)) BY_TEXT[k] = k;
    if (e.en && !(e.en in BY_TEXT)) BY_TEXT[e.en] = k;
    if (e.mm && !(e.mm in BY_TEXT)) BY_TEXT[e.mm] = k;
  });
  var nodeKeys = new WeakMap();   // Text node -> dictionary key
  var attrKeys = new WeakMap();   // Element -> {attr: original value}
  var titleKey = null;            // dictionary key of document.title

  function applyLang(lang) {
    var walker = document.createTreeWalker(
      document.body, NodeFilter.SHOW_TEXT,
      { acceptNode: function (n) {
          var p = n.parentNode;
          if (!p) return NodeFilter.FILTER_REJECT;
          var tag = p.nodeName;
          if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'NOSCRIPT') return NodeFilter.FILTER_REJECT;
          if (p.closest && p.closest('#langToggle')) return NodeFilter.FILTER_REJECT;
          if (p.closest && p.closest('.search-results')) return NodeFilter.FILTER_REJECT;
          return NodeFilter.FILTER_ACCEPT;
        } }
    );
    var nodes = [], n;
    while ((n = walker.nextNode())) nodes.push(n);
    nodes.forEach(function (node) {
      var raw = node.nodeValue, t = raw.trim();
      var key = nodeKeys.get(node);
      if (key === undefined) {
        if (!t) return;
        key = BY_TEXT[t];
        if (key === undefined) return;
        nodeKeys.set(node, key);
      }
      var next = I18N[key][lang];
      if (next === t) return;
      node.nodeValue = raw.replace(t, next);
    });
    translateAttr('input[placeholder]', 'placeholder', lang);
    translateAttr('img[alt]', 'alt', lang);
    translateAttr('[aria-label]', 'aria-label', lang);
    if (titleKey === null) titleKey = BY_TEXT[document.title];
    if (titleKey !== undefined && I18N[titleKey]) {
      var nt = I18N[titleKey][lang];
      if (nt !== document.title) document.title = nt;
    }
    document.documentElement.lang = (lang === 'mm') ? 'my' : 'en';
    var btn = document.getElementById('langToggle');
    if (btn) btn.setAttribute('data-lang', lang);
  }

  function translateAttr(sel, attr, lang) {
    document.querySelectorAll(sel).forEach(function (el) {
      var cur = el.getAttribute(attr);
      if (cur === null) return;
      var saved = attrKeys.get(el);
      var orig;
      if (saved && saved[attr] !== undefined) {
        orig = saved[attr];
      } else {
        orig = cur;
        if (!saved) { saved = {}; attrKeys.set(el, saved); }
        saved[attr] = orig;
      }
      var key = BY_TEXT[orig];
      if (key === undefined) return;
      var next = I18N[key][lang];
      if (next !== cur) el.setAttribute(attr, next);
    });
  }

  function savedLang() {
    try {
      var v = localStorage.getItem(LS_KEY);
      return (v === 'en' || v === 'mm') ? v : null;
    } catch (e) { return null; }
  }

  var lang = savedLang();
  if (lang) applyLang(lang);
  var btn = document.getElementById('langToggle');
  if (btn) {
    btn.addEventListener('click', function () {
      var cur = savedLang() || 'en';
      var next = (cur === 'mm') ? 'en' : 'mm';
      try { localStorage.setItem(LS_KEY, next); } catch (e) {}
      applyLang(next);
    });
  }
})();
