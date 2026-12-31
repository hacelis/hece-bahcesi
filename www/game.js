(() => {
  // 8 Özel Altın Kelime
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

  // 2 Heceli Günlük Türkçe Kelime Havuzu
  const WORDS_2 = [
    ["LA","LE"], ["EL","MA"], ["DE","NİZ"], ["ZEY","TİN"], ["Çİ","ÇEK"],
    ["AR","MUT"], ["Kİ","RAZ"], ["Lİ","MON"], ["EK","MEK"], ["PEY","NİR"],
    ["ÇOR","BA"], ["BÖ","REK"], ["Sİ","MİT"], ["Pİ","DE"], ["AY","RAN"],
    ["KAH","VE"], ["ŞE","KER"], ["MEY","VE"], ["SEB","ZE"], ["SO","ĞAN"],
    ["BA","HAR"], ["GÜ","NEŞ"], ["YAĞ","MUR"], ["RÜZ","GAR"], ["BU","LUT"],
    ["YIL","DIZ"], ["TOP","RAK"], ["YAP","RAK"], ["OR","MAN"], ["NE","HİR"],
    ["TA","VA"], ["KA","ŞIK"], ["ÇA","TAL"], ["TA","BAK"], ["BAR","DAK"],
    ["YAS","TIK"], ["YOR","GAN"], ["HA","LI"], ["PER","DE"], ["KA","PI"],
    ["BA","LON"], ["SA","AT"], ["Kİ","TAP"], ["KA","LEM"], ["DEF","TER"],
    ["SE","PET"], ["SOF","RA"], ["İ","PEK"], ["YÜ","ZÜK"], ["KE","Dİ"],
    ["KU","ZU"], ["SER","ÇE"], ["BA","LIK"], ["MA","Vİ"], ["YE","ŞİL"],
    ["SA","RI"], ["KA","RA"], ["BE","YAZ"], ["TAT","LI"], ["GÜ","ZEL"],
    ["SE","Vİ"], ["AN","NE"], ["BA","BA"], ["AB","LA"], ["DA","YI"],
    ["TEY","ZE"], ["TO","RUN"], ["HU","ZUR"], ["NE","ŞE"], ["Çİ","LEK"],
    ["KA","VUN"], ["E","RİK"], ["İN","CİR"], ["BA","DEM"], ["CE","VİZ"],
    ["FİN","CAN"], ["TEP","Sİ"], ["MAN","TI"], ["DOL","MA"], ["SAR","MA"],
    ["GÖZ","LÜK"], ["ÇAN","TA"], ["ŞAP","KA"], ["CE","KET"], ["ÇOR","AP"]
  ].map(s => ({ word: s.join(""), syls: s, msg: "" }));

  // 3 Heceli Günlük Türkçe Kelime Havuzu
  const ONLY_3 = [
    ["PA","PAT","YA"], ["KA","RAN","FİL"], ["ME","NEK","ŞE"],
    ["BE","GON","VİL"], ["DO","MA","TES"], ["PA","TA","TES"],
    ["KAR","DE","LEN"], ["SÜ","RA","Hİ"], ["SA","LA","TA"],
    ["GÜ","VER","CİN"], ["KE","LE","BEK"], ["SE","MA","VER"],
    ["MA","KAR","NA"], ["POR","TA","KAL"], ["I","SPA","NAK"],
    ["TE","LE","FON"], ["PEN","CE","RE"], ["MER","Dİ","VEN"],
    ["BİL","DİR","CİN"], ["AR","KA","DAŞ"], ["ŞEM","Sİ","YE"]
  ].map(s => ({ word: s.join(""), syls: s, msg: "" }));

  const SEASONS = [
    { name: "🌸 İlkbahar", cls: "season-0", dec: ["🌸","🌿","🌷","🍀"] },
    { name: "☀️ Yaz", cls: "season-1", dec: ["☀️","🌻","🍋","🌊"] },
    { name: "🍂 Sonbahar", cls: "season-2", dec: ["🍂","🍁","🍎","🌾"] },
    { name: "❄️ Kış", cls: "season-3", dec: ["❄️","🍊","☕","🌿"] }
  ];

  // Bölüm Zorluk Kuralları
  function getLevelConfig(lvl) {
    if (lvl === 1) {
      return {
        label: "Kolay", cols: 3, targetWords: 4, slots: 12,
        use3Syl: false, sameColorHint: true, shuffleOnStart: true,
        nextNote: "2. Bölümde renk ipuçları karışacak ve 5 kelime istenecek!"
      };
    }
    if (lvl === 2) {
      return {
        label: "Orta", cols: 3, targetWords: 5, slots: 12,
        use3Syl: false, sameColorHint: false, shuffleOnStart: true,
        nextNote: "3. Bölümde ilk kez 3 heceli çiçek/ev kelimeleri gelecek!"
      };
    }
    if (lvl === 3) {
      return {
        label: "Zorlu", cols: 3, targetWords: 6, slots: 12,
        use3Syl: true, sameColorHint: false, shuffleOnStart: true,
        nextNote: "4. Bölümde tahta 4×4 (16 kutu) büyüyecek — gerçek usta modu!"
      };
    }
    return {
      label: lvl < 6 ? "Usta" : "Efsane",
      cols: 4,
      targetWords: Math.min(10, 6 + (lvl - 3)),
      slots: 16,
      use3Syl: true,
      sameColorHint: false,
      shuffleOnStart: true,
      nextNote: `${lvl + 1}. Bölümde hedef ${Math.min(10, 6 + (lvl - 2))} kelimeye çıkacak!`
    };
  }

  let audioCtx;
  function playTone(freq, dur = 0.14, type = "sine", vol = 0.08) {
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      gain.gain.setValueAtTime(vol, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + dur);
    } catch {}
  }

  function spawnConfetti(count = 28) {
    const colors = ["#ff6b6b", "#ffd93d", "#6bcb77", "#4d96ff", "#ff9f43", "#f368e0"];
    for (let i = 0; i < count; i++) {
      const el = document.createElement("div");
      el.className = "confetti";
      el.style.left = Math.random() * 100 + "vw";
      el.style.background = colors[Math.floor(Math.random() * colors.length)];
      el.style.animationDuration = (1.6 + Math.random() * 1.4) + "s";
      el.style.transform = `rotate(${Math.random() * 360}deg)`;
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 3200);
    }
  }

  const saved = JSON.parse(localStorage.getItem("hece_bahcesi_v3") || "{}");
  let level = saved.level || 1;
  let score = saved.score || 0;
  let foundInLevel = 0;
  let foundWords = saved.foundWords || [];
  let tiles = [];
  let selectedIds = [];
  let busy = false;
  let activeWordMap = new Map();

  const gridEl = document.getElementById("grid");
  const wordBarEl = document.getElementById("wordBar");
  const scoreBadge = document.getElementById("scoreBadge");
  const seasonBadge = document.getElementById("seasonBadge");
  const levelLabel = document.getElementById("levelLabel");
  const goalText = document.getElementById("goalText");
  const modeBadge = document.getElementById("modeBadge");
  const progressFill = document.getElementById("progressFill");
  const albumCount = document.getElementById("albumCount");
  const toastEl = document.getElementById("toast");

  function saveState() {
    localStorage.setItem("hece_bahcesi_v3", JSON.stringify({
      level, score, foundWords
    }));
  }

  function showToast(text, dur = 1600) {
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

  function updateHeader() {
    const seasonIdx = (level - 1) % 4;
    const s = SEASONS[seasonIdx];
    const cfg = getLevelConfig(level);

    document.body.className = s.cls;
    seasonBadge.textContent = s.name;
    document.getElementById("dec1").textContent = s.dec[0];
    document.getElementById("dec2").textContent = s.dec[1];
    document.getElementById("dec3").textContent = s.dec[2];
    document.getElementById("dec4").textContent = s.dec[3];

    levelLabel.textContent = `${level}. Bölüm · ${cfg.label}`;
    scoreBadge.textContent = `⭐ ${score}`;
    goalText.textContent = `Bölüm Hedefi: ${foundInLevel} / ${cfg.targetWords} Kelime`;
    modeBadge.textContent = cfg.cols === 4 ? "4×4 Tahta" : "3×4 Tahta";
    const pct = Math.min(100, Math.round((foundInLevel / cfg.targetWords) * 100));
    progressFill.style.width = pct + "%";
    albumCount.textContent = foundWords.length;
  }

  function fillBoardWords() {
    const cfg = getLevelConfig(level);
    const chosenWords = [];
    let needed = cfg.slots;
    activeWordMap.clear();
    tiles = [];
    selectedIds = [];
    let idCounter = 1;

    const goldPick = GOLD_WORDS[(level - 1 + Math.floor(Math.random() * GOLD_WORDS.length)) % GOLD_WORDS.length];
    chosenWords.push({ ...goldPick, isGold: true });
    needed -= goldPick.syls.length;

    if (cfg.use3Syl) {
      const pool3 = shuffle([...ONLY_3]);
      for (const w of pool3) {
        if (w.syls.length <= needed && chosenWords.filter(c => c.syls.length === 3).length < (cfg.cols === 4 ? 2 : 1)) {
          chosenWords.push({ ...w, isGold: false });
          needed -= w.syls.length;
        }
      }
    }

    const pool2 = shuffle([...WORDS_2]);
    for (const w of pool2) {
      if (w.syls.length <= needed && !chosenWords.some(c => c.word === w.word)) {
        chosenWords.push({ ...w, isGold: false });
        needed -= w.syls.length;
      }
      if (needed === 0) break;
    }

    chosenWords.forEach((cw, idx) => {
      const ids = [];
      cw.syls.forEach(s => {
        const id = idCounter++;
        const colorIdx = cfg.sameColorHint ? (idx % 5) : Math.floor(Math.random() * 5);
        tiles.push({ id, text: s, word: cw.word, isGold: cw.isGold, colorIdx, msg: cw.msg });
        ids.push(id);
      });
      activeWordMap.set(cw.word, { ids, isGold: cw.isGold, msg: cw.msg, syls: cw.syls });
    });

    if (cfg.shuffleOnStart) shuffle(tiles);
    renderBoard();
    updateWordBar();
  }

  function renderBoard() {
    const cfg = getLevelConfig(level);
    gridEl.className = "grid" + (cfg.cols === 4 ? " cols-4" : "");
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

  function updateWordBar(stateClass = "", customText = "") {
    wordBarEl.className = "word-bar " + stateClass;
    if (customText) {
      wordBarEl.textContent = customText;
      return;
    }
    if (selectedIds.length === 0) {
      wordBarEl.classList.add("placeholder");
      wordBarEl.textContent = "Hecelere dokun, kelimeni kur";
      return;
    }
    const parts = selectedIds.map(id => tiles.find(t => t.id === id)?.text || "");
    wordBarEl.textContent = parts.join(" + ");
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
    playTone(460 + selectedIds.length * 75, 0.09);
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

    const maxLen = Math.max(...[...activeWordMap.values()].map(m => m.syls.length), 2);
    if (selectedIds.length >= maxLen) {
      busy = true;
      updateWordBar("error", joined + " ✕");
      playTone(210, 0.16, "triangle");
      setTimeout(() => {
        selectedIds = [];
        busy = false;
        renderBoard();
        updateWordBar();
      }, 480);
    }
  }

  function confirmWord(word, meta) {
    busy = true;
    const isGold = meta.isGold;
    const cfg = getLevelConfig(level);
    updateWordBar(isGold ? "gold-success" : "success", `${meta.syls.join(" + ")} = ${word} ✨`);

    if (isGold) {
      playTone(587, 0.12);
      setTimeout(() => playTone(784, 0.16), 110);
      setTimeout(() => playTone(1046, 0.25), 220);
      showToast(meta.msg || `✨ ${word} ✨`, 2100);
      spawnConfetti(16);
    } else {
      playTone(523, 0.11);
      setTimeout(() => playTone(659, 0.16), 95);
      showToast(`Harika! ${word} 🌸`, 1100);
    }

    selectedIds.forEach(id => {
      const el = gridEl.querySelector(`[data-id="${id}"]`);
      if (el) el.classList.add("pop");
    });

    score += isGold ? 150 : (meta.syls.length === 3 ? 90 : 50);
    foundInLevel += 1;
    if (!foundWords.some(fw => fw.word === word)) {
      foundWords.unshift({ word, isGold });
    }

    saveState();
    updateHeader();

    setTimeout(() => {
      const removeSet = new Set(selectedIds);
      tiles = tiles.filter(t => !removeSet.has(t.id));
      activeWordMap.delete(word);
      selectedIds = [];

      if (foundInLevel >= cfg.targetWords) {
        openLevelComplete(cfg);
      } else if (tiles.length === 0) {
        fillBoardWords();
      } else {
        renderBoard();
        updateWordBar();
      }
      busy = false;
    }, 520);
  }

  function openLevelComplete(cfg) {
    spawnConfetti(42);
    playTone(523, 0.14);
    setTimeout(() => playTone(659, 0.14), 120);
    setTimeout(() => playTone(784, 0.14), 240);
    setTimeout(() => playTone(1046, 0.35), 360);

    document.getElementById("levelModalTitle").textContent = `🎉 ${level}. Bölüm Bitti!`;
    document.getElementById("levelSummary").textContent =
      `Harikasın Anneciğim! ${cfg.targetWords} kelimeyi de buldun. Seni çok seviyorum!\nToplam Puan: ⭐ ${score}`;
    document.getElementById("nextLevelNote").textContent = cfg.nextNote;
    document.getElementById("nextLevelBtn").textContent = `${level + 1}. BÖLÜME GEÇ ▶`;
    document.getElementById("levelModal").classList.add("open");
  }

  document.getElementById("nextLevelBtn").addEventListener("click", () => {
    document.getElementById("levelModal").classList.remove("open");
    level += 1;
    foundInLevel = 0;
    saveState();
    updateHeader();
    fillBoardWords();
    showToast(`${level}. Bölüm Başladı! Başarılar 🌸`, 1600);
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
    selectedIds = [];
    shuffle(tiles);
    renderBoard();
    updateWordBar();
    playTone(420, 0.1);
  });

  const albumModal = document.getElementById("albumModal");
  document.getElementById("albumBtn").addEventListener("click", () => {
    const list = document.getElementById("albumList");
    list.innerHTML = foundWords.length === 0
      ? "<p style='color:#7d6247;font-weight:700;'>Henüz kelime toplanmadı.</p>"
      : foundWords.map(fw => `<span class="chip ${fw.isGold ? "gold" : ""}">${fw.isGold ? "★ " : ""}${fw.word}</span>`).join("");
    albumModal.classList.add("open");
  });
  document.getElementById("closeAlbum").addEventListener("click", () => albumModal.classList.remove("open"));

  updateHeader();
  fillBoardWords();
})();
