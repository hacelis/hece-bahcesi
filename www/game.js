(() => {
  const GOLD_WORDS = [
    { word: "GÖKHAN", syls: ["GÖK", "HAN"], msg: "Canım Gökhan! 🌟💛" },
    { word: "FİKRİ", syls: ["FİK", "Rİ"], msg: "Fikri çiçeği açtı! 🌟❤️" },
    { word: "ÇINAR", syls: ["ÇI", "NAR"], msg: "Ulu Çınar gibi! 🌳💛" },
    { word: "ESENGÜL", syls: ["E", "SEN", "GÜL"], msg: "Esengül açtı! 🌹💛" },
    { word: "GÜROL", syls: ["GÜR", "OL"], msg: "Harikasın Anneciğim! Gürol'dan sevgiler, seni çok seviyorum ❤️" },
    { word: "HIFZI", syls: ["HIF", "ZI"], msg: "Hıfzı yıldızı parladı! 🌟💛" },
    { word: "KEZBAN", syls: ["KEZ", "BAN"], msg: "Kezban çiçeği! 🌸❤️" },
    { word: "TRABZON", syls: ["TRAB", "ZON"], msg: "Güzel Trabzon! 🌊💙" }
  ];

  // Genişletilmiş Konu Paketi (2 ve 3 Heceli)
  const NORMAL_WORDS = [
    // Çiçekler & Doğa
    ["LA","LE"], ["Çİ","ÇEK"], ["BA","HAR"], ["GÜ","NEŞ"], ["YAĞ","MUR"],
    ["RÜZ","GAR"], ["BU","LUT"], ["YIL","DIZ"], ["TO","PRAK"], ["YA","PRAK"],
    ["OR","MAN"], ["NE","HİR"], ["DE","NİZ"], ["ZEY","TİN"], ["Çİ","LEK"],
    ["PA","PAT","YA"], ["KA","RAN","FİL"], ["ME","NEK","ŞE"], ["LA","VAN","TA"], ["KE","LE","BEK"],
    ["YA","SE","MİN"], ["SU","SAM"], ["İ","PEK"], ["YÜ","ZÜK"], ["BA","LON"],
    // Meyve & Mutfak
    ["EL","MA"], ["AR","MUT"], ["Kİ","RAZ"], ["Lİ","MON"], ["EK","MEK"],
    ["PEY","NİR"], ["ÇOR","BA"], ["BÖ","REK"], ["Sİ","MİT"], ["Pİ","DE"],
    ["AY","RAN"], ["KAH","VE"], ["ŞE","KER"], ["MEY","VE"], ["SEB","ZE"],
    ["SO","ĞAN"], ["KA","VUN"], ["ER","İK"], ["İN","CİR"], ["BA","DEM"],
    ["CE","VİZ"], ["FİN","CAN"], ["TEP","Sİ"], ["TA","VA"], ["KA","ŞIK"],
    ["ÇA","TAL"], ["TA","BAK"], ["BAR","DAK"], ["DO","MA","TES"], ["POR","TA","KAL"],
    ["MAN","TA","R"], ["MA","KAR","NA"], ["SA","LA","TA"], ["ŞEF","TA","Lİ"], ["FA","SUL","YE"],
    // Ev, Renk, Aile & Günlük
    ["YAS","TIK"], ["YOR","GAN"], ["HA","LI"], ["PER","DE"], ["KA","PI"],
    ["SA","AT"], ["KI","TAP"], ["KA","LEM"], ["DEF","TER"], ["SE","PET"],
    ["SOF","RA"], ["KE","Dİ"], ["KU","ZU"], ["SER","ÇE"], ["BA","LIK"],
    ["MA","Vİ"], ["YE","ŞİL"], ["SA","RI"], ["KA","RA"], ["BEY","AZ"],
    ["TAT","LI"], ["GÜ","ZEL"], ["AN","NE"], ["BA","BA"], ["AB","LA"],
    ["DA","YI"], ["TEY","ZE"], ["TO","RUN"], ["HU","ZUR"], ["NE","ŞE"],
    ["İZ","MİR"], ["BUR","SA"], ["AN","KA","RA"], ["AY","DIN"], ["MUĞ","LA"],
    ["ÇAY","DAN"], ["KÖP","RÜ"], ["MA","SA"], ["KOL","TUK"], ["SEH","PA"],
    ["ŞA","Pİ","KA"], ["PEN","CE","RE"], ["HA","Tİ","RA"], ["TE","BES","SÜM"], ["GÜ","LÜM","SE"]
  ].map(syls => {
    const clean = syls[0] === "MAN" ? ["MAN","TAR"] : syls;
    return { word: clean.join(""), syls: clean, msg: "" };
  });

  const REWARD_FLOWERS = ["🌷","🌻","🌹","🌼","🌺","🌸","🪷","💐","🌳","⭐"];
  const SEASONS = [
    { name: "🌸 İlkbahar", cls: "season-0" },
    { name: "☀️ Yaz", cls: "season-1" },
    { name: "🍂 Sonbahar", cls: "season-2" },
    { name: "❄️ Kış", cls: "season-3" }
  ];

  let audioCtx;
  function playTone(freq, dur = 0.14, type = "sine") {
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + dur);
    } catch {}
  }

  const saved = JSON.parse(localStorage.getItem("hece_bahcesi_v3") || "{}");
  let score = saved.score || 0;
  let level = saved.level || 1;
  let foundInLevel = saved.foundInLevel || 0;
  let foundWords = saved.foundWords || [];
  let rewards = saved.rewards || [];
  let darkMode = saved.darkMode || false;

  let tiles = [];
  let selectedIds = [];
  let busy = false;
  let activeWordMap = new Map();

  const gridEl = document.getElementById("grid");
  const wordBarEl = document.getElementById("wordBar");
  const scoreBadge = document.getElementById("scoreBadge");
  const seasonBadge = document.getElementById("seasonBadge");
  const levelTitle = document.getElementById("levelTitle");
  const goalText = document.getElementById("goalText");
  const progressBar = document.getElementById("progressBar");
  const albumCount = document.getElementById("albumCount");
  const toastEl = document.getElementById("toast");
  const themeBtn = document.getElementById("themeBtn");

  function getLevelGoal() { return Math.min(4 + Math.floor((level - 1) * 1.2), 10); }
  function getGridSize() { return level >= 4 ? 16 : 12; }

  function saveState() {
    localStorage.setItem("hece_bahcesi_v3", JSON.stringify({
      score, level, foundInLevel, foundWords, rewards, darkMode
    }));
  }

  function applyTheme() {
    const seasonIdx = (level - 1) % 4;
    document.body.className = `${SEASONS[seasonIdx].cls}${darkMode ? " dark" : ""}`;
    themeBtn.textContent = darkMode ? "☀️" : "🌙";
  }

  function updateHeader() {
    const seasonIdx = (level - 1) % 4;
    const goal = getLevelGoal();
    applyTheme();
    seasonBadge.textContent = SEASONS[seasonIdx].name;
    levelTitle.textContent = `${level}. Bölüm`;
    scoreBadge.textContent = `⭐ ${score}`;
    goalText.textContent = `Hedef: ${foundInLevel} / ${goal} Kelime`;
    progressBar.style.width = `${Math.min(100, (foundInLevel / goal) * 100)}%`;
    albumCount.textContent = foundWords.length;
  }

  function showToast(text, dur = 1800) {
    toastEl.textContent = text;
    toastEl.classList.add("show");
    clearTimeout(toastEl._t);
    toastEl._t = setTimeout(() => toastEl.classList.remove("show"), dur);
  }

  function shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function buildBoard() {
    selectedIds = [];
    tiles = [];
    activeWordMap.clear();
    let idCounter = 1;
    const totalSlots = getGridSize();
    gridEl.className = totalSlots === 16 ? "grid grid-4" : "grid";

    const goldPick = GOLD_WORDS[Math.floor(Math.random() * GOLD_WORDS.length)];
    const chosenWords = [{ ...goldPick, isGold: true }];
    let neededSlots = totalSlots - goldPick.syls.length;

    const allow3Syl = level >= 3;
    const pool = shuffle(NORMAL_WORDS.filter(w => allow3Syl || w.syls.length === 2));

    for (const w of pool) {
      if (w.syls.length <= neededSlots && !chosenWords.some(c => c.word === w.word)) {
        chosenWords.push({ ...w, isGold: false });
        neededSlots -= w.syls.length;
      }
      if (neededSlots === 0) break;
    }

    // Kalan tek slot olursa 2'li yerine yeniden dene
    if (neededSlots > 0) return buildBoard();

    chosenWords.forEach((cw, idx) => {
      const colorIdx = idx % 4;
      const ids = [];
      cw.syls.forEach(s => {
        const id = idCounter++;
        const tileColor = level === 1 ? colorIdx : Math.floor(Math.random() * 4);
        tiles.push({ id, text: s, word: cw.word, isGold: cw.isGold, colorIdx: tileColor, msg: cw.msg });
        ids.push(id);
      });
      activeWordMap.set(cw.word, { ids, isGold: cw.isGold, msg: cw.msg, syls: cw.syls });
    });

    shuffle(tiles);
    renderBoard();
    updateWordBar();
  }

  function renderBoard() {
    gridEl.innerHTML = "";
    tiles.forEach(t => {
      const btn = document.createElement("button");
      btn.className = `tile ${t.isGold ? "gold" : "c" + t.colorIdx}`;
      btn.textContent = t.text;
      btn.dataset.id = t.id;
      if (selectedIds.includes(t.id)) btn.classList.add("selected");
      btn.addEventListener("click", () => onTileTap(t.id));
      gridEl.appendChild(btn);
    });
  }

  function updateWordBar(stateClass = "") {
    wordBarEl.className = "word-bar " + stateClass;
    if (selectedIds.length === 0) {
      wordBarEl.classList.add("placeholder");
      wordBarEl.textContent = "Hecelere dokun, kelimeni kur";
      return;
    }
    const parts = selectedIds.map(id => tiles.find(t => t.id === id)?.text || "");
    wordBarEl.textContent = parts.join(" + ") + (stateClass.includes("success") ? " = " + parts.join("") + " ✨" : "");
  }

  function onTileTap(id) {
    if (busy) return;
    document.querySelectorAll(".tile.hint").forEach(el => el.classList.remove("hint"));

    const existingIdx = selectedIds.indexOf(id);
    if (existingIdx !== -1) {
      selectedIds.splice(existingIdx, 1);
      playTone(300, 0.08);
      renderBoard();
      updateWordBar();
      return;
    }

    selectedIds.push(id);
    playTone(460 + selectedIds.length * 70, 0.1);
    renderBoard();
    updateWordBar();
    checkAutoConfirm();
  }

  function checkAutoConfirm() {
    const joined = selectedIds.map(id => tiles.find(t => t.id === id)?.text || "").join("");

    for (const [word, meta] of activeWordMap.entries()) {
      if (joined === word && selectedIds.length === meta.syls.length) {
        confirmWord(word, meta);
        return;
      }
    }

    if (selectedIds.length >= 3) {
      busy = true;
      updateWordBar("shake");
      setTimeout(() => {
        selectedIds = [];
        busy = false;
        playTone(220, 0.15, "triangle");
        renderBoard();
        updateWordBar();
      }, 420);
    }
  }

  function confirmWord(word, meta) {
    busy = true;
    const isGold = meta.isGold;
    updateWordBar(isGold ? "gold-success" : "success");

    if (isGold) {
      playTone(587, 0.12);
      setTimeout(() => playTone(784, 0.18), 110);
      setTimeout(() => playTone(1046, 0.28), 230);
      showToast(meta.msg || `✨ ${word} ✨`, 2400);
    } else {
      playTone(523, 0.12);
      setTimeout(() => playTone(659, 0.18), 100);
      showToast(`Harika! ${word} 🌸`, 1100);
    }

    selectedIds.forEach(id => {
      const el = gridEl.querySelector(`[data-id="${id}"]`);
      if (el) el.classList.add("pop");
    });

    score += isGold ? 150 : 50;
    foundInLevel += 1;
    if (!foundWords.some(fw => fw.word === word)) {
      foundWords.unshift({ word, isGold });
    }

    const goal = getLevelGoal();
    const levelDone = foundInLevel >= goal;

    saveState();
    updateHeader();

    setTimeout(() => {
      const removeSet = new Set(selectedIds);
      tiles = tiles.filter(t => !removeSet.has(t.id));
      activeWordMap.delete(word);
      selectedIds = [];
      busy = false;

      if (levelDone) {
        openLevelModal();
      } else if (tiles.length === 0) {
        buildBoard();
      } else {
        renderBoard();
        updateWordBar();
      }
    }, 520);
  }

  function openLevelModal() {
    const icon = REWARD_FLOWERS[(level - 1) % REWARD_FLOWERS.length];
    rewards.push({ level, icon });
    saveState();

    document.getElementById("levelRewardIcon").textContent = icon;
    document.getElementById("levelModalTitle").textContent = `🎉 ${level}. Bölüm Bitti!`;
    document.getElementById("levelModalDesc").textContent =
      `Harikasın Anneciğim! ${getLevelGoal()} kelimeyi de buldun. Seni çok seviyorum!`;
    document.getElementById("levelRewardText").textContent =
      `Ödül: ${icon} ${level}. Bölüm Çiçeği Bahçe Defterine Eklendi!`;
    document.getElementById("nextLevelBtn").textContent = `${level + 1}. BÖLÜME GEÇ ▶`;
    document.getElementById("levelModal").classList.add("open");
  }

  document.getElementById("nextLevelBtn").addEventListener("click", () => {
    level += 1;
    foundInLevel = 0;
    saveState();
    document.getElementById("levelModal").classList.remove("open");
    updateHeader();
    buildBoard();
  });

  themeBtn.addEventListener("click", () => {
    darkMode = !darkMode;
    saveState();
    applyTheme();
  });

  document.getElementById("hintBtn").addEventListener("click", () => {
    if (busy || activeWordMap.size === 0) return;
    selectedIds = [];
    renderBoard();
    updateWordBar();
    const first = [...activeWordMap.values()][0];
    first.ids.forEach(id => {
      const el = gridEl.querySelector(`[data-id="${id}"]`);
      if (el) el.classList.add("hint");
    });
    playTone(680, 0.15);
  });

  document.getElementById("shuffleBtn").addEventListener("click", () => {
    if (busy) return;
    playTone(400, 0.12);
    buildBoard();
  });

  const albumModal = document.getElementById("albumModal");
  document.getElementById("albumBtn").addEventListener("click", () => {
    const shelf = document.getElementById("gardenShelf");
    shelf.innerHTML = rewards.length === 0
      ? "<span style='font-size:13px;opacity:0.75;'>Bölümleri bitirdikçe çiçeklerin burada büyüyecek.</span>"
      : rewards.map(r => `<div class="flower-badge">${r.icon}<span>B.${r.level}</span></div>`).join("");

    const list = document.getElementById("albumList");
    list.innerHTML = foundWords.length === 0
      ? "<p style='opacity:0.75;font-weight:600;'>Henüz kelime toplanmadı.</p>"
      : foundWords.map(fw => `<span class="chip ${fw.isGold ? "gold" : ""}">${fw.isGold ? "★ " : ""}${fw.word}</span>`).join("");
    albumModal.classList.add("open");
  });
  document.getElementById("closeAlbum").addEventListener("click", () => albumModal.classList.remove("open"));

  updateHeader();
  buildBoard();
})();
