/* ==========================================================================
   Omah Djamu — Shared Bilingual Content, 5 Jamu Data, Sprite Bounds & Helpers
   Languages: Indonesian ("id") & Traditional Chinese ("zh")
   Source: GUIDELINE OMAHDJAMU (2.0).pdf (pages 4, 33, 47-52)
   ========================================================================== */

(function (window) {
  /* Measured content bounding boxes (center cx/cy & width span sx) for 4096x3072 PNGs */
  var BUAH_SPRITES = {
    beras:     { src: "background%20img/BUAH%20beras.PNG",          cx: 29,   cy: 30.5, sx: 0.48 },
    asam:      { src: "background%20img/BUAH%20asam%20jawa%20.PNG", cx: 22,   cy: 72.5, sx: 0.34 },
    kunyit:    { src: "background%20img/BUAH%20kunyit.PNG",         cx: 60.5, cy: 73.5, sx: 0.39 },
    temulawak: { src: "background%20img/BUAH%20temulawak.PNG",      cx: 78.5, cy: 76.5, sx: 0.25 },
    sereh:     { src: "background%20img/BUAH%20sereh.PNG",          cx: 65,   cy: 44.5, sx: 0.44 },
    cabe:      { src: "background%20img/BUAH%20cabe%20puyang.PNG",  cx: 73.5, cy: 73,   sx: 0.31 },
    kapulaga:  { src: "background%20img/BUAH%20kapulaga.PNG",       cx: 82,   cy: 28.5, sx: 0.30 }
  };

  var JAMU_LIST = [
    {
      id: "beras-kencur",
      name: "Beras Kencur",
      zhName: "米香暖語",
      img: "img/beras-kencur.webp",
      nenek:   { src: "design%20product%20img/Beras%20Kencur%20NENEK.PNG",  cx: 45,   cy: 37,   sx: 0.52, targetW: 242 },
      taglineImg: "design%20product%20img/beras%20kencur%20tagline.PNG",
      buahKeys: ["beras", "asam", "beras"],
      size: "350 ml",
      accent: "#EDA22E",
      concerns: ["energy"],
      flavors: ["sweet", "mild", "spicy"],
      temp: ["warm", "cold"],
      vibe: "busy",
      avoid: [],
      flag: [],
      idData: {
        category: "Jamu Manis & Menyegarkan",
        tagline: "Lembutnya Beras, Hangatnya Rempah",
        persona: "Penambah Stamina Harian",
        shortDesc: "Perpaduan beras sangrai dan rimpang kencur pilihan dengan rasa manis gurih serta hangat yang menyegarkan.",
        description: "Beras Kencur merupakan jamu tradisional yang memadukan beras dan kencur, menghasilkan minuman dengan rasa lembut serta aroma rempah yang khas.",
        origin: "Tradisi masyarakat Jawa, terutama Jawa Tengah dan Yogyakarta, berakar dari tradisi jamu gendong sejak era Mataram.",
        characteristic: "Berwarna krem kecokelatan dengan tekstur lembut dan sedikit bertepung dari saripati beras serta aroma kencur segar.",
        ingredients: "Beras putih, kencur, jahe, asam jawa, gula aren, gula pasir, dan daun pandan.",
        taste: "Manis, gurih, dengan sentuhan pedas hangat dari kencur dan jahe.",
        benefits: "Dipercaya dapat membantu meningkatkan stamina, memulihkan tenaga setelah beraktivitas, serta melegakan tenggorokan.",
        serving: "Nikmat disajikan hangat di pagi hari maupun dingin saat cuaca panas."
      },
      zhData: {
        category: "酸甜清爽系列",
        tagline: "米香柔和，辛香溫暖",
        persona: "穩穩元氣型",
        shortDesc: "結合白米與山奈的傳統草本飲品，米香柔和、入口甘甜溫潤，有助恢復日常體力。",
        description: "Beras Kencur 是結合白米與山奈的傳統草本飲品，帶有柔和的米香與獨特的香料氣息。",
        origin: "源自爪哇地區的傳統飲用文化，尤其盛行於中爪哇與日惹。",
        characteristic: "呈現米白帶棕的色澤，口感柔順，帶有淡淡的米漿質地。",
        ingredients: "白米、山奈、生薑、羅望子、椰糖、砂糖、香蘭葉。",
        taste: "米香甘甜、微微鹹香，帶有山奈與生薑的溫和辛香。",
        benefits: "印尼民間相信，Beras Kencur 有助於恢復體力、提升精神，並舒緩喉嚨不適。",
        serving: "溫熱飲用溫暖舒心，冰涼飲用亦十分清爽。"
      }
    },
    {
      id: "kunyit-asam",
      name: "Kunyit Asam",
      zhName: "金黃酸甜",
      img: "img/kunyit-asam.webp",
      nenek:   { src: "design%20product%20img/Kunyit%20Asam%20NENEK.PNG",   cx: 69,   cy: 65,   sx: 0.50, targetW: 215 },
      taglineImg: "design%20product%20img/kunyit%20asam%20tagline.PNG",
      buahKeys: ["kunyit", "asam", "kunyit"],
      size: "150 ml",
      accent: "#EDA22E",
      concerns: ["period"],
      flavors: ["sour", "sweet"],
      temp: ["cold", "warm"],
      vibe: "hot",
      avoid: ["preg"],
      flag: ["stomach"],
      idData: {
        category: "Jamu Manis & Menyegarkan",
        tagline: "Segarnya Asam, Hangatnya Kunyit",
        persona: "Penyegar Alami & Nyaman Saat Haid",
        shortDesc: "Perpaduan sari kunyit tua dan buah asam jawa dengan cita rasa asam manis yang cerah dan menyegarkan.",
        description: "Kunyit Asam merupakan jamu tradisional dari perpaduan kunyit dan asam jawa yang menghasilkan rasa asam manis menyegarkan.",
        origin: "Tradisi masyarakat Jawa, terutama Jawa Tengah dan Yogyakarta (sering disebut Kunir Asem), bagian dari tradisi perawatan perempuan Jawa.",
        characteristic: "Berwarna kuning oranye cerah dengan tekstur cair ringan dan aroma kunyit yang khas.",
        ingredients: "Kunyit, asam jawa, gula aren, gula pasir, dan sedikit garam.",
        taste: "Asam segar berpadu manis alami dengan sentuhan aroma kunyit yang ringan.",
        benefits: "Dipercaya dapat membantu meredakan nyeri haid dan menjaga kenyamanan tubuh saat menstruasi.",
        serving: "Sangat menyegarkan disajikan dingin atau ditambah es batu, dapat pula diminum hangat."
      },
      zhData: {
        category: "酸甜清爽系列",
        tagline: "酸甜清爽，薑黃飄香",
        persona: "金黃清爽型",
        shortDesc: "薑黃與羅望子調製而成的亮金草本飲，酸甜清爽，是經典的日常與生理期舒緩之選。",
        description: "Kunyit Asam 是由薑黃與羅望子調製而成的傳統草本飲品，帶有清爽的酸甜滋味。",
        origin: "源自爪哇地區，尤其盛行於中爪哇與日惹，也是當地傳統女性保養文化的一部分。",
        characteristic: "呈現明亮的金黃色澤，質地清爽，帶有淡淡的薑黃香氣。",
        ingredients: "薑黃、羅望子、椰糖、砂糖、少許鹽。",
        taste: "酸甜清爽，帶有淡淡的薑黃草本香氣。",
        benefits: "印尼民間相信，Kunyit Asam 有助於舒緩經痛，減輕生理期間的不適。",
        serving: "冰鎮或加冰塊飲用格外消暑，也可常溫或溫熱享用。"
      }
    },
    {
      id: "temulawak",
      name: "Temulawak",
      zhName: "爪哇醇香",
      img: "img/temulawak.webp",
      nenek:   { src: "design%20product%20img/Temulawak%20NENEK.PNG",       cx: 74,   cy: 57.5, sx: 0.44, targetW: 186 },
      taglineImg: "design%20product%20img/temulawak%20tagline.PNG",
      buahKeys: ["temulawak", "sereh", "kunyit"],
      size: "350 ml",
      accent: "#1D5779",
      concerns: ["digest"],
      flavors: ["sweet", "bitter"],
      temp: ["warm", "cold"],
      vibe: "sit",
      avoid: ["preg"],
      flag: [],
      idData: {
        category: "Jamu Manis & Menyegarkan",
        tagline: "Kaya Rempah, Kaya Rasa",
        persona: "Sahabat Pencernaan Harian",
        shortDesc: "Racikan rimpang temulawak asli Indonesia dengan aroma rempah hangat, manis legit dengan sedikit pahit khas.",
        description: "Temulawak merupakan jamu berbahan utama rimpang temulawak yang dikenal dengan aroma herbal kuat dan cita rasa khas.",
        origin: "Berasal dari tradisi penggunaan tanaman herbal asli Indonesia, termasuk masyarakat Jawa.",
        characteristic: "Berwarna kuning kecokelatan pekat dengan aroma rimpang yang kuat khas temulawak.",
        ingredients: "Temulawak, kunyit, jahe, kayu manis, daun pandan, dan gula aren.",
        taste: "Manis dengan sedikit pahit khas temulawak dan aroma rempah yang hangat.",
        benefits: "Dipercaya dapat membantu menjaga kesehatan hati, melancarkan pencernaan, dan meningkatkan nafsu makan.",
        serving: "Cocok dinikmati hangat maupun dingin setelah beraktivitas atau makan."
      },
      zhData: {
        category: "酸甜清爽系列",
        tagline: "濃郁草本，甘苦交織",
        persona: "溫潤調和型",
        shortDesc: "以印尼原生爪哇薑黃調製，草本香氣濃郁、甘甜微苦，陪伴日常消化與健康調理。",
        description: "Temulawak 是以爪哇薑黃為主要原料的傳統草本飲品，具有濃郁的草本香氣與獨特風味。",
        origin: "源自印尼傳統草本文化，在爪哇地區尤其常見。",
        characteristic: "呈現深黃褐色，帶有濃郁的根莖類植物香氣。",
        ingredients: "爪哇薑黃、薑黃、生薑、肉桂、香蘭葉、椰糖。",
        taste: "甘甜中帶有淡淡苦味，融合溫暖而濃郁的香料氣息。",
        benefits: "印尼民間相信，Temulawak 有助於維持肝臟健康、促進消化及增進食慾。",
        serving: "溫熱飲用香氣更醇厚，冷藏後飲用清爽順口。"
      }
    },
    {
      id: "cabe-puyang",
      name: "Cabe Puyang",
      zhName: "辛香熱浪",
      img: "img/cabe-puyang.webp",
      nenek:   { src: "design%20product%20img/Cabe%20puyang%20NENEK.PNG",   cx: 46.5, cy: 41.5, sx: 0.61, targetW: 244 },
      taglineImg: "design%20product%20img/cabe%20puyang%20tagline.PNG",
      buahKeys: ["cabe", "kunyit", "sereh"],
      size: "350 ml",
      accent: "#791313",
      concerns: ["ache"],
      flavors: ["spicy", "sweet", "bitter"],
      temp: ["warm"],
      vibe: "cold",
      avoid: ["preg"],
      flag: ["meds", "stomach"],
      idData: {
        category: "Jamu dengan Rempah yang Kuat",
        tagline: "Pedas Rempah, Hangat di Tubuh",
        persona: "Penghangat Badan & Pereda Pegal",
        shortDesc: "Perpaduan cabai jawa dan lempuyang dengan sensasi pedas hangat yang kuat untuk membantu menghangatkan tubuh.",
        description: "Cabe Puyang merupakan jamu tradisional yang memadukan cabai jawa dan lempuyang, menghasilkan sensasi pedas hangat yang khas.",
        origin: "Dikenal dalam tradisi jamu masyarakat Jawa, termasuk Jawa Tengah dan Jawa Timur.",
        characteristic: "Berwarna kuning kecokelatan dengan aroma rempah tajam serta sensasi hangat yang menyebar di tubuh.",
        ingredients: "Cabai jawa, lempuyang, jahe, kunyit, adas, dan gula aren.",
        taste: "Pedas hangat, sedikit pahit, dengan sentuhan manis gula aren.",
        benefits: "Dipercaya dapat membantu mengatasi masuk angin, meriang, gejala demam, meredakan nyeri otot, serta menghangatkan tubuh.",
        serving: "Paling nikmat diminum hangat, terutama saat cuaca dingin atau tubuh terasa lelah."
      },
      zhData: {
        category: "濃郁辛香系列",
        tagline: "辛香濃烈，暖意十足",
        persona: "熱力全開型",
        shortDesc: "結合爪哇長胡椒與紅球薑，辛香濃郁、暖意由喉頭延伸至全身，適合驅寒暖身與放鬆疲憊。",
        description: "Cabe Puyang 是結合爪哇長胡椒與 Lempuyang（爪哇傳統薑科植物）的草本飲品，具有強烈的辛香與溫熱口感。",
        origin: "源自爪哇傳統草本文化，在中爪哇與東爪哇地區相當常見。",
        characteristic: "呈現混濁的黃褐色，香料氣息濃厚，飲用時帶來明顯的辛辣溫熱感。",
        ingredients: "爪哇長胡椒、Lempuyang、生薑、薑黃、茴香、椰糖。",
        taste: "辛辣溫熱，帶有些微苦味與椰糖的甘甜。",
        benefits: "印尼民間相信，Cabe Puyang 有助於驅寒暖身，緩解著涼、發冷、肌肉痠痛及發燒時的不適。",
        serving: "建議溫熱飲用，在濕冷天氣或身體疲勞時最能感受暖意。"
      }
    },
    {
      id: "galian-singset",
      name: "Galian Singset",
      zhName: "南洋香遇",
      img: "img/galian-singset.webp",
      nenek:   { src: "design%20product%20img/Galian%20Singset%20NENEK.%20PNG", cx: 45.5, cy: 38.5, sx: 0.37, targetW: 168 },
      taglineImg: "design%20product%20img/galian%20singset%20tagline.PNG",
      buahKeys: ["kapulaga", "kunyit", "asam"],
      size: "150 ml",
      accent: "#1D5779",
      concerns: ["shape"],
      flavors: ["sour", "sweet", "spicy"],
      temp: ["warm", "cold"],
      vibe: "care",
      avoid: ["preg"],
      flag: ["meds", "stomach"],
      idData: {
        category: "Jamu dengan Rempah yang Kuat",
        tagline: "Harmoni Rempah dalam Satu Racikan",
        persona: "Perawatan Tubuh Tradisi Keraton",
        shortDesc: "Ramuan rempah kompleks dari tradisi perawatan tubuh Keraton Jawa untuk menjaga metabolisme dan bentuk tubuh ideal.",
        description: "Galian Singset merupakan jamu tradisional yang memadukan berbagai rempah dan tanaman herbal, serta dikenal dalam tradisi perawatan tubuh perempuan Jawa.",
        origin: "Berkaitan dengan tradisi perawatan tubuh masyarakat Jawa, termasuk lingkungan Keraton Surakarta (Solo) dan Yogyakarta.",
        characteristic: "Berwarna cokelat gelap dengan aroma rempah yang kaya dan berlapis.",
        ingredients: "Kunyit, temu kunci, daun jati belanda, kayu manis, kapulaga, ketumbar, asam jawa, dan gula aren.",
        taste: "Perpaduan asam, manis, pedas hangat, dengan sedikit rasa sepat dari tanaman herbal.",
        benefits: "Dipercaya dapat membantu melancarkan metabolisme, mengurangi lemak berlebih, dan menjaga bentuk tubuh tetap ideal.",
        serving: "Dapat diminum hangat maupun dingin secara teratur sebagai bagian dari rutinitas perawatan diri."
      },
      zhData: {
        category: "濃郁辛香系列",
        tagline: "多種香料，層次交織",
        persona: "自我保養型",
        shortDesc: "源自爪哇王宮的複方草本配方，融合多種香料與草本精華，協助促進新陳代謝與體態保養。",
        description: "Galian Singset 是結合多種香料與草本植物的傳統配方，在爪哇女性的身體保養文化中具有特別的意義。",
        origin: "與爪哇王宮的傳統保養文化有關，尤其是梭羅與日惹地區。",
        characteristic: "呈現深褐色，融合多種草本植物與香料的濃郁香氣。",
        ingredients: "薑黃、手指薑、爪哇山黃麻葉（Jati Belanda）、肉桂、豆蔻、芫荽籽、羅望子、椰糖。",
        taste: "酸甜中帶有溫和辛香，融合淡淡的草本澀味，口感層次豐富。",
        benefits: "印尼民間相信，Galian Singset 有助於促進新陳代謝、減少多餘脂肪，並維持理想體態。",
        serving: "溫熱或冰涼飲用皆宜，適合作為日常體態管理與自我保養飲品。"
      }
    }
  ];

  var STORAGE_TEXT = {
    id: "Simpan dalam lemari pendingin (maks. 2–3 hari), kocok sebelum diminum, dan segera habiskan setelah dibuka.",
    zh: "請冷藏保存（建議 2–3 天內飲畢），飲用前請搖勻，開封後請儘速喝完。"
  };

  function getLang() {
    try {
      var saved = localStorage.getItem("omahdjamu-lang");
      if (saved === "id" || saved === "zh") return saved;
    } catch (e) {}
    var nav = (navigator.language || "").toLowerCase();
    return nav.indexOf("zh") === 0 ? "zh" : "id";
  }

  function saveLang(lang) {
    try {
      localStorage.setItem("omahdjamu-lang", lang);
    } catch (e) {}
  }

  function findJamu(id) {
    for (var i = 0; i < JAMU_LIST.length; i++) {
      if (JAMU_LIST[i].id === id) return JAMU_LIST[i];
    }
    return JAMU_LIST[0];
  }

  /* Helper: returns centered <img> HTML for a padded 4096x3072 sprite */
  function spriteImgHtml(sprite, targetWidthPx, extraClass, alt) {
    var rawW = Math.round(targetWidthPx / sprite.sx);
    return (
      '<img class="' + (extraClass || "") + '" src="' + sprite.src + '" alt="' + (alt || "") + '" ' +
      'style="width:' + rawW + 'px;max-width:none;transform:translate(-' + sprite.cx + '%,-' + sprite.cy + '%);">'
    );
  }

  /* Top container scroll-synced Beras Kencur runner */
  function initScrollRunner() {
    var track = document.getElementById("scroll-runner-track");
    var runner = document.getElementById("scroll-runner");
    var fill = document.getElementById("scroll-runner-fill");
    if (!track || !runner) return;

    var header = document.querySelector(".site-header");
    var ticking = false;
    function update() {
      ticking = false;
      var doc = document.documentElement;
      var maxScroll = Math.max(0, doc.scrollHeight - window.innerHeight);
      var progress = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      var maxX = Math.max(0, track.clientWidth - runner.offsetWidth);
      runner.style.transform = "translateX(" + (progress * maxX).toFixed(1) + "px)";
      if (fill) {
        fill.style.width = (progress * 100).toFixed(2) + "%";
      }
      if (header && header.classList.contains("header-scroll-fade")) {
        var alpha = Math.min(1, progress / 0.20);
        header.style.setProperty("--header-bg-alpha", alpha.toFixed(3));
        header.classList.toggle("is-header-top", progress < 0.10);
      }
    }

    function onScroll() {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("load", update);
    update();
  }

  /* Pop-up rempah burst around a clicked button (e.g. Lanjut button in index.html) */
  function popSpicesAt(el) {
    if (!el) return;
    var rect = el.getBoundingClientRect();
    var cx = rect.left + rect.width / 2;
    var cy = rect.top + rect.height / 2;
    var keys = ["beras", "kunyit", "asam", "kapulaga"];
    var offsets = [
      { dx: -74, dy: -56, rot: -16 },
      { dx:  74, dy: -58, rot:  14 },
      { dx: -44, dy: -82, rot:  10 },
      { dx:  46, dy: -80, rot: -12 }
    ];
    var wrap = document.createElement("div");
    wrap.className = "spice-pop-layer";
    wrap.style.left = cx + "px";
    wrap.style.top = cy + "px";
    keys.forEach(function (k, idx) {
      var item = document.createElement("div");
      item.className = "spice-pop-item";
      item.style.setProperty("--dx", offsets[idx].dx + "px");
      item.style.setProperty("--dy", offsets[idx].dy + "px");
      item.style.setProperty("--rot", offsets[idx].rot + "deg");
      item.innerHTML = spriteImgHtml(BUAH_SPRITES[k], 62, "", "");
      wrap.appendChild(item);
    });
    document.body.appendChild(wrap);
    setTimeout(function () {
      if (wrap.parentNode) wrap.parentNode.removeChild(wrap);
    }, 650);
  }

  window.OMAH_DJAMU = {
    BUAH_SPRITES: BUAH_SPRITES,
    JAMU_LIST: JAMU_LIST,
    STORAGE_TEXT: STORAGE_TEXT,
    getLang: getLang,
    saveLang: saveLang,
    findJamu: findJamu,
    spriteImgHtml: spriteImgHtml,
    initScrollRunner: initScrollRunner,
    popSpicesAt: popSpicesAt
  };
})(window);
