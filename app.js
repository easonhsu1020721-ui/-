/* ==========================================
   國中英文單字練習遊戲 - 核心邏輯 (app.js)
   ========================================== */

document.addEventListener("DOMContentLoaded", () => {
  // ================= 1. 遊戲狀態與初始設定 =================
  const state = {
    // 玩家個人進度
    level: 1,
    xp: 0,
    nextXp: 100,
    starred: [],      // 收藏的單字 (word 字串陣列)
    mistakes: [],     // 答錯的單字 (word 字串陣列)
    highScore: 0,     // 限時挑戰最高分
    mastered: [],     // 已掌握的單字 (word 字串陣列)
    
    // 目前篩選設定
    grade: "all",
    category: "all",
    sound: true,
    theme: "dark",
    
    // 遊戲中狀態
    currentMode: null,      // 'flashcard', 'quiz', 'spelling', 'timeattack'
    filteredVocab: [],      // 經篩選後的單字池
    gameVocab: [],          // 本次遊戲使用的單字清單 (10字或全部)
    currentIndex: 0,        // 目前第幾題
    correctCount: 0,        // 答對題數
    combo: 0,               // 連擊數
    maxCombo: 0,            // 最大連擊數
    lives: 3,               // 四選一生命值
    xpGained: 0,            // 本局獲得的 XP
    
    // 定時器
    timerInterval: null,
    timeRemaining: 0,       // 限時挑戰倒數 (秒)
    quizTimeRemaining: 0,   // 四選一單題倒數 (毫秒)
    
    // 拼字模式狀態
    spellingAnswer: "",     // 正確英文答案
    spellingInput: [],      // 玩家目前輸入的字母陣列
    hintsUsed: 0,           // 本題使用提示次數
    
    // 複習模式設定
    reviewPracticeMode: false // 是否為複習模式的測驗
  };

  // ================= 2. DOM 節點獲取 =================
  // 導覽列與全局 UI
  const themeToggle = document.getElementById("btn-toggle-theme");
  const themeIcon = document.getElementById("theme-icon");
  const soundToggle = document.getElementById("btn-toggle-sound");
  const soundIcon = document.getElementById("sound-icon");
  const reviewToggle = document.getElementById("btn-toggle-review");
  const logoHome = document.getElementById("btn-logo-home");
  
  const userLevelEl = document.getElementById("user-level");
  const userXpEl = document.getElementById("user-xp");
  const userNextXpEl = document.getElementById("user-next-xp");
  const xpBarFill = document.getElementById("xp-bar-fill");
  
  // 螢幕區塊
  const lobbyScreen = document.getElementById("lobby-screen");
  const flashcardScreen = document.getElementById("flashcard-screen");
  const quizScreen = document.getElementById("quiz-screen");
  const spellingScreen = document.getElementById("spelling-screen");
  const timeattackScreen = document.getElementById("timeattack-screen");
  const reportScreen = document.getElementById("report-screen");
  const reviewScreen = document.getElementById("review-screen");
  
  // 大廳篩選器與按鈕
  const gradeSelectors = document.getElementById("grade-selectors");
  const categorySelectors = document.getElementById("category-selectors");
  const btnModeFlashcard = document.getElementById("btn-mode-flashcard");
  const btnModeQuiz = document.getElementById("btn-mode-quiz");
  const btnModeSpelling = document.getElementById("btn-mode-spelling");
  const btnModeTimeattack = document.getElementById("btn-mode-timeattack");
  
  // 單字卡 DOM
  const flashcardContainer = document.getElementById("flashcard-container");
  const flashcardElement = document.getElementById("flashcard-element");
  const flashWordEn = document.getElementById("flash-word-en");
  const flashWordPos = document.getElementById("flash-word-pos");
  const flashWordZh = document.getElementById("flash-word-zh");
  const flashSentenceEn = document.getElementById("flash-sentence-en");
  const flashSentenceZh = document.getElementById("flash-sentence-zh");
  const flashGradeTag = document.getElementById("flash-card-grade-tag");
  const flashThemeTag = document.getElementById("flash-card-theme-tag");
  const flashCount = document.getElementById("flashcard-count");
  const flashProgressFill = document.getElementById("flashcard-progress-fill");
  const flashStarBtnFront = document.getElementById("flash-card-star-btn");
  const flashStarBtnBack = document.getElementById("flash-card-star-btn-back");
  const flashAudioBtn = document.getElementById("flash-audio-btn");
  
  const btnFlashPrev = document.getElementById("btn-flash-prev");
  const btnFlashNext = document.getElementById("btn-flash-next");
  const btnFlashKnown = document.getElementById("btn-flash-known");
  
  // 四選一 DOM
  const quizComboBadge = document.getElementById("quiz-combo-badge");
  const quizHeartContainer = document.getElementById("quiz-heart-container");
  const quizCount = document.getElementById("quiz-count");
  const quizProgressFill = document.getElementById("quiz-progress-fill");
  const quizTimerBarFill = document.getElementById("quiz-timer-bar-fill");
  const quizQuestionWord = document.querySelector("#quiz-question-word span");
  const quizAudioBtn = document.getElementById("quiz-audio-btn");
  const quizChoiceGrid = document.getElementById("quiz-choice-grid");
  const quizQuestionTitle = document.getElementById("quiz-question-title");
  
  // 拼字 DOM
  const spellingComboBadge = document.getElementById("spelling-combo-badge");
  const spellingCount = document.getElementById("spelling-count");
  const spellingProgressFill = document.getElementById("spelling-progress-fill");
  const spellingTranslationText = document.getElementById("spelling-translation-text");
  const spellingPosText = document.getElementById("spelling-pos-text");
  const spellingAudioBtn = document.getElementById("spelling-audio-btn");
  const spellingWordSlots = document.getElementById("spelling-word-slots");
  const spellingSentenceEn = document.getElementById("spelling-sentence-en");
  const spellingSentenceZh = document.getElementById("spelling-sentence-zh");
  const spellingVirtualKeyboard = document.getElementById("spelling-virtual-keyboard");
  const spellingHiddenInput = document.getElementById("spelling-hidden-input");
  
  const btnSpellingHint = document.getElementById("btn-spelling-hint");
  const btnSpellingSubmit = document.getElementById("btn-spelling-submit");
  
  // 限時挑戰 DOM
  const timeattackComboBadge = document.getElementById("timeattack-combo-badge");
  const timeattackTimerValue = document.getElementById("timeattack-timer-value");
  const timeattackScoreValue = document.getElementById("timeattack-score-value");
  const timeattackQuestionWord = document.querySelector("#timeattack-question-word span");
  const timeattackChoiceGrid = document.getElementById("timeattack-choice-grid");
  
  // 結算報告 DOM
  const reportIcon = document.getElementById("report-icon");
  const reportTitle = document.getElementById("report-title");
  const reportSubtitle = document.getElementById("report-subtitle");
  const reportStatAccuracy = document.getElementById("report-stat-accuracy");
  const reportStatCombo = document.getElementById("report-stat-combo");
  const reportStatXp = document.getElementById("report-stat-xp");
  const btnReportRestart = document.getElementById("btn-report-restart");
  const btnReportLobby = document.getElementById("btn-report-lobby");
  
  // 回顧頁面 DOM
  const reviewMistakesTab = document.getElementById("tab-review-mistakes");
  const reviewStarredTab = document.getElementById("tab-review-starred");
  const countMistakesEl = document.getElementById("count-mistakes");
  const countStarredEl = document.getElementById("count-starred");
  const reviewSearchInput = document.getElementById("review-search-input");
  const reviewListContainer = document.getElementById("review-list-container");
  const btnReviewPracticeAll = document.getElementById("btn-review-practice-all");
  const btnReviewBackLobby = document.getElementById("btn-review-back-lobby");
  
  let currentReviewTab = "mistakes"; // 'mistakes' or 'starred'

  // ================= 3. 音效合成器 (Web Audio API) =================
  let audioCtx = null;

  function initAudio() {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
  }

  function playSound(type) {
    if (!state.sound) return;
    initAudio();
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    
    const now = audioCtx.currentTime;
    
    switch (type) {
      case "correct":
        // 答對音效：清脆的上升兩音 (E5 -> A5)
        playTone(659.25, 0.08, "sine", now);
        playTone(880.00, 0.15, "sine", now + 0.08);
        break;
      case "incorrect":
        // 答錯音效：低沉警示音 (C3 -> G#2 鋸齒波)
        playTone(130.81, 0.15, "sawtooth", now);
        playTone(103.83, 0.25, "sawtooth", now + 0.12);
        break;
      case "combo":
        // 連擊音效：隨著 combo 增高音階
        const pitchMultiplier = 1 + (state.combo * 0.05);
        playTone(523.25 * pitchMultiplier, 0.1, "sine", now);
        playTone(659.25 * pitchMultiplier, 0.12, "sine", now + 0.06);
        break;
      case "levelup":
        // 升級音效：大調和弦琶音 (C5 -> E5 -> G5 -> C6)
        playTone(523.25, 0.1, "triangle", now);
        playTone(659.25, 0.1, "triangle", now + 0.1);
        playTone(783.99, 0.1, "triangle", now + 0.2);
        playTone(1046.50, 0.3, "triangle", now + 0.3);
        break;
      case "click":
        // 一般按鍵音：極短促的木魚聲
        playTone(400, 0.04, "sine", now);
        break;
    }
  }

  function playTone(freq, duration, type, startTime) {
    const osc = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();
    
    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);
    
    gainNode.gain.setValueAtTime(0.15, startTime);
    // 漸弱避免爆音
    gainNode.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);
    
    osc.connect(gainNode);
    gainNode.connect(audioCtx.destination);
    
    osc.start(startTime);
    osc.stop(startTime + duration);
  }

  // ================= 4. 真人語音發音 (Web Speech API) =================
  function speak(text) {
    if (!window.speechSynthesis) {
      console.warn("此瀏覽器不支援 Web Speech API。");
      return;
    }
    
    // 停止目前正在播放的語音
    window.speechSynthesis.cancel();
    
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-US"; // 美式英語
    
    // 嘗試尋找美音
    const voices = window.speechSynthesis.getVoices();
    const usVoice = voices.find(voice => voice.lang.includes("en-US") || voice.lang.includes("en_US"));
    if (usVoice) {
      utterance.voice = usVoice;
    }
    
    utterance.rate = 0.9; // 速度稍微慢一點點，讓學生聽得更清晰
    utterance.pitch = 1.0;
    
    window.speechSynthesis.speak(utterance);
  }
  // 載入語音清單 (SpeechSynthesis 延遲載入的問題)
  if (window.speechSynthesis && window.speechSynthesis.onvoiceschanged !== undefined) {
    window.speechSynthesis.onvoiceschanged = () => {};
  }

  // ================= 5. 本地儲存與進度管理 =================
  function loadProgress() {
    state.level = parseInt(localStorage.getItem("wq_level")) || 1;
    state.xp = parseInt(localStorage.getItem("wq_xp")) || 0;
    state.nextXp = state.level * 100;
    
    try {
      state.starred = JSON.parse(localStorage.getItem("wq_starred")) || [];
      state.mistakes = JSON.parse(localStorage.getItem("wq_mistakes")) || [];
      state.mastered = JSON.parse(localStorage.getItem("wq_mastered")) || [];
    } catch(e) {
      state.starred = [];
      state.mistakes = [];
      state.mastered = [];
    }
    
    state.highScore = parseInt(localStorage.getItem("wq_highScore")) || 0;
    state.sound = localStorage.getItem("wq_sound") !== "false";
    state.theme = localStorage.getItem("wq_theme") || "dark";
    
    updateHeaderUI();
    applyTheme();
    updateSoundIcon();
  }

  function saveProgress() {
    localStorage.setItem("wq_level", state.level);
    localStorage.setItem("wq_xp", state.xp);
    localStorage.setItem("wq_starred", JSON.stringify(state.starred));
    localStorage.setItem("wq_mistakes", JSON.stringify(state.mistakes));
    localStorage.setItem("wq_mastered", JSON.stringify(state.mastered));
    localStorage.setItem("wq_highScore", state.highScore);
    localStorage.setItem("wq_sound", state.sound);
    localStorage.setItem("wq_theme", state.theme);
  }

  function gainXP(amount) {
    state.xp += amount;
    state.xpGained += amount;
    
    // 升級檢測
    let leveledUp = false;
    while (state.xp >= state.nextXp) {
      state.xp -= state.nextXp;
      state.level++;
      state.nextXp = state.level * 100;
      leveledUp = true;
    }
    
    if (leveledUp) {
      setTimeout(() => {
        playSound("levelup");
        createConfetti();
        alert(`恭喜！你升級到了 Lv.${state.level}！`);
      }, 300);
    }
    
    updateHeaderUI();
    saveProgress();
  }

  function updateHeaderUI() {
    userLevelEl.textContent = state.level;
    userXpEl.textContent = state.xp;
    userNextXpEl.textContent = state.nextXp;
    
    const xpPercent = Math.min((state.xp / state.nextXp) * 100, 100);
    xpBarFill.style.width = `${xpPercent}%`;
  }

  // 主題切換
  function applyTheme() {
    document.body.setAttribute("data-theme", state.theme);
    if (state.theme === "dark") {
      themeIcon.className = "fa-solid fa-moon";
    } else {
      themeIcon.className = "fa-solid fa-sun";
    }
  }

  themeToggle.addEventListener("click", () => {
    playSound("click");
    state.theme = state.theme === "dark" ? "light" : "dark";
    applyTheme();
    saveProgress();
  });

  // 音效開關
  function updateSoundIcon() {
    if (state.sound) {
      soundIcon.className = "fa-solid fa-volume-high";
    } else {
      soundIcon.className = "fa-solid fa-volume-xmark";
    }
  }

  soundToggle.addEventListener("click", () => {
    state.sound = !state.sound;
    updateSoundIcon();
    playSound("click");
    saveProgress();
  });

  // ================= 6. 畫面切換控制 =================
  function showScreen(screen) {
    // 隱藏所有螢幕
    const screens = [lobbyScreen, flashcardScreen, quizScreen, spellingScreen, timeattackScreen, reportScreen, reviewScreen];
    screens.forEach(s => s.classList.remove("active"));
    
    // 停止所有計時器
    clearInterval(state.timerInterval);
    
    // 顯示指定螢幕
    screen.classList.add("active");
  }

  // 返回大廳
  document.querySelectorAll(".btn-back, #btn-review-back-lobby").forEach(btn => {
    btn.addEventListener("click", () => {
      playSound("click");
      state.currentMode = null;
      state.reviewPracticeMode = false;
      showScreen(lobbyScreen);
    });
  });

  logoHome.addEventListener("click", () => {
    playSound("click");
    state.currentMode = null;
    state.reviewPracticeMode = false;
    showScreen(lobbyScreen);
  });

  // 進入錯題本/收藏夾
  reviewToggle.addEventListener("click", () => {
    playSound("click");
    openReviewScreen();
  });

  // ================= 7. 背景粒子與彩帶系統 (Canvas) =================
  const canvas = document.getElementById("particle-canvas");
  const ctx = canvas.getContext("2d");
  let particles = [];
  const particleCount = 40;
  let confettis = []; // 用於儲存彩帶碎紙
  
  let mouse = { x: null, y: null, radius: 100 };
  window.addEventListener("mousemove", (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });
  window.addEventListener("mouseleave", () => {
    mouse.x = null;
    mouse.y = null;
  });

  class Particle {
    constructor() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 2.5 + 0.5;
      this.speedX = Math.random() * 0.4 - 0.2;
      this.speedY = Math.random() * 0.4 - 0.2;
      this.color = Math.random() > 0.5 ? 'rgba(139, 92, 246, 0.15)' : 'rgba(6, 182, 212, 0.15)'; // 紫或藍
    }
    
    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      
      // 碰撞邊界反彈
      if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
      if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
      
      // 游標排斥效果
      if (mouse.x !== null && mouse.y !== null) {
        let dx = this.x - mouse.x;
        let dy = this.y - mouse.y;
        let distance = Math.sqrt(dx * dx + dy * dy);
        if (distance < mouse.radius) {
          let force = (mouse.radius - distance) / mouse.radius;
          let directionX = dx / distance;
          let directionY = dy / distance;
          this.x += directionX * force * 1.5;
          this.y += directionY * force * 1.5;
        }
      }
    }
    
    draw() {
      ctx.fillStyle = this.color;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    initParticles();
  }

  function initParticles() {
    particles = [];
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // 1. 繪製與更新背景粒子
    particles.forEach(p => {
      p.update();
      p.draw();
    });
    
    // 2. 繪製與更新彩帶碎紙
    if (confettis.length > 0) {
      // 僅保留還在畫面內的彩帶
      confettis = confettis.filter(c => c.y < window.innerHeight);
      confettis.forEach(c => {
        c.update();
        c.draw();
      });
    }
    
    requestAnimationFrame(animate);
  }

  window.addEventListener("resize", resizeCanvas);
  resizeCanvas();
  animate();

  // ================= 8. Canvas 慶祝彩帶 (Confetti) 特效 =================
  class Confetti {
    constructor() {
      this.x = Math.random() * window.innerWidth;
      this.y = Math.random() * -20 - 10;
      this.size = Math.random() * 8 + 4;
      this.color = `hsl(${Math.random() * 360}, 90%, 60%)`;
      this.speedX = Math.random() * 3 - 1.5;
      this.speedY = Math.random() * 4 + 2;
      this.rotation = Math.random() * 360;
      this.rotationSpeed = Math.random() * 6 - 3;
    }
    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      this.rotation += this.rotationSpeed;
    }
    draw() {
      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.rotate(this.rotation * Math.PI / 180);
      ctx.fillStyle = this.color;
      ctx.fillRect(-this.size/2, -this.size/2, this.size, this.size);
      ctx.restore();
    }
  }

  function createConfetti() {
    confettis = [];
    for (let i = 0; i < 100; i++) {
      confettis.push(new Confetti());
    }
  }

  // ================= 9. 題目與篩選池過濾 =================
  // 篩選按鈕點擊事件
  gradeSelectors.addEventListener("click", (e) => {
    const btn = e.target.closest(".selector-btn");
    if (!btn) return;
    
    playSound("click");
    gradeSelectors.querySelectorAll(".selector-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    state.grade = btn.dataset.grade;
  });

  categorySelectors.addEventListener("click", (e) => {
    const btn = e.target.closest(".selector-btn");
    if (!btn) return;
    
    playSound("click");
    categorySelectors.querySelectorAll(".selector-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    state.category = btn.dataset.category;
  });

  function getFilteredVocabulary() {
    let pool = VOCABULARY;
    
    // 依年級篩選
    if (state.grade !== "all") {
      const gradeVal = parseInt(state.grade);
      pool = pool.filter(w => w.level === gradeVal);
    }
    
    // 依主題篩選
    if (state.category !== "all") {
      pool = pool.filter(w => w.category === state.category);
    }
    
    return pool;
  }

  // ================= 10. 模式一：單字卡學習邏輯 =================
  btnModeFlashcard.addEventListener("click", () => {
    playSound("click");
    startFlashcardMode();
  });

  function startFlashcardMode() {
    state.currentMode = "flashcard";
    state.filteredVocab = getFilteredVocabulary();
    
    if (state.filteredVocab.length === 0) {
      alert("目前篩選的單字庫為空，請重新選擇年級或主題！");
      return;
    }
    
    // 排除「已掌握」的單字，除非全都被掌握了
    let studyPool = state.filteredVocab.filter(w => !state.mastered.includes(w.word));
    if (studyPool.length === 0) {
      studyPool = state.filteredVocab; // 全都掌握了，就重新複習
    }
    
    state.gameVocab = studyPool;
    state.currentIndex = 0;
    
    showScreen(flashcardScreen);
    renderFlashcard();
  }

  function renderFlashcard() {
    if (state.gameVocab.length === 0) return;
    
    // 確保卡片回到正面
    flashcardElement.classList.remove("flipped");
    
    const wordData = state.gameVocab[state.currentIndex];
    
    flashWordEn.textContent = wordData.word;
    flashWordPos.textContent = wordData.partOfSpeech;
    flashWordZh.textContent = wordData.translation;
    
    flashSentenceEn.textContent = wordData.sentence;
    flashSentenceZh.textContent = wordData.sentenceTranslation;
    
    flashGradeTag.textContent = `${wordData.level} 年級`;
    
    // 主題中文名稱對照
    const themeNames = {
      food_drinks: "餐飲主題",
      animals_nature: "自然主題",
      people_family: "家庭主題",
      school_jobs: "學校職業",
      actions_feelings: "動作感覺",
      time_numbers: "時間數字",
      places_travel: "地點旅遊",
      clothing_colors: "生活用品"
    };
    flashThemeTag.textContent = themeNames[wordData.category] || "其他主題";
    
    // 更新進度
    flashCount.textContent = `${state.currentIndex + 1} / ${state.gameVocab.length}`;
    const percent = ((state.currentIndex + 1) / state.gameVocab.length) * 100;
    flashProgressFill.style.width = `${percent}%`;
    
    // 更新星星按鈕狀態
    const isStarred = state.starred.includes(wordData.word);
    if (isStarred) {
      flashStarBtnFront.classList.add("starred");
      flashStarBtnBack.classList.add("starred");
    } else {
      flashStarBtnFront.classList.remove("starred");
      flashStarBtnBack.classList.remove("starred");
    }
    
    // 自動朗讀
    setTimeout(() => {
      if (state.currentMode === "flashcard" && !flashcardElement.classList.contains("flipped")) {
        speak(wordData.word);
      }
    }, 450);
  }

  // 翻轉卡片
  flashcardContainer.addEventListener("click", (e) => {
    // 排除星號按鈕與朗讀按鈕，避免點擊它們也引發翻牌
    if (e.target.closest(".flash-star-btn") || e.target.closest(".flash-audio-btn")) {
      return;
    }
    playSound("click");
    flashcardElement.classList.toggle("flipped");
    
    // 如果翻到背面且發音開啟，就朗讀例句
    if (flashcardElement.classList.contains("flipped")) {
      const wordData = state.gameVocab[state.currentIndex];
      setTimeout(() => {
        if (state.currentMode === "flashcard" && flashcardElement.classList.contains("flipped")) {
          speak(wordData.sentence);
        }
      }, 500);
    }
  });

  // 發音按鈕
  flashAudioBtn.addEventListener("click", () => {
    const wordData = state.gameVocab[state.currentIndex];
    speak(wordData.word);
  });

  // 收藏按鈕
  function toggleStarCurrentWord() {
    const wordData = state.gameVocab[state.currentIndex];
    const index = state.starred.indexOf(wordData.word);
    
    if (index === -1) {
      state.starred.push(wordData.word);
      flashStarBtnFront.classList.add("starred");
      flashStarBtnBack.classList.add("starred");
    } else {
      state.starred.splice(index, 1);
      flashStarBtnFront.classList.remove("starred");
      flashStarBtnBack.classList.remove("starred");
    }
    playSound("click");
    saveProgress();
  }

  flashStarBtnFront.addEventListener("click", toggleStarCurrentWord);
  flashStarBtnBack.addEventListener("click", toggleStarCurrentWord);

  // 上下一個單字
  btnFlashPrev.addEventListener("click", () => {
    if (state.currentIndex > 0) {
      playSound("click");
      state.currentIndex--;
      renderFlashcard();
    }
  });

  btnFlashNext.addEventListener("click", () => {
    if (state.currentIndex < state.gameVocab.length - 1) {
      playSound("click");
      state.currentIndex++;
      renderFlashcard();
    } else {
      alert("已經是最後一個單字囉！快去挑戰其他模式吧！");
    }
  });

  // 我已掌握按鈕
  btnFlashKnown.addEventListener("click", () => {
    const wordData = state.gameVocab[state.currentIndex];
    if (!state.mastered.includes(wordData.word)) {
      state.mastered.push(wordData.word);
      gainXP(5); // 掌握單字獲得微量 XP
    }
    playSound("correct");
    
    // 自動切換到下一個
    if (state.currentIndex < state.gameVocab.length - 1) {
      state.currentIndex++;
      renderFlashcard();
    } else {
      alert("太棒了！本組單字已全部複習完成！");
      showScreen(lobbyScreen);
    }
  });

  // ================= 11. 模式二：四選一測驗邏輯 =================
  btnModeQuiz.addEventListener("click", () => {
    playSound("click");
    startQuizMode();
  });

  function startQuizMode(useCustomPool = null) {
    state.currentMode = "quiz";
    state.filteredVocab = useCustomPool || getFilteredVocabulary();
    
    if (state.filteredVocab.length < 4) {
      alert("目前篩選的單字數不足 4 個，無法進行四選一測驗！");
      return;
    }
    
    // 隨機抽選 10 個單字
    state.gameVocab = shuffleArray([...state.filteredVocab]).slice(0, 10);
    state.currentIndex = 0;
    state.correctCount = 0;
    state.combo = 0;
    state.maxCombo = 0;
    state.lives = 3;
    state.xpGained = 0;
    
    showScreen(quizScreen);
    updateQuizLives();
    renderQuizQuestion();
  }

  function updateQuizLives() {
    quizHeartContainer.innerHTML = "";
    for (let i = 0; i < 3; i++) {
      const heart = document.createElement("i");
      heart.className = i < state.lives ? "fa-solid fa-heart heart-icon" : "fa-solid fa-heart heart-icon lost";
      quizHeartContainer.appendChild(heart);
    }
  }

  function renderQuizQuestion() {
    if (state.currentIndex >= state.gameVocab.length) {
      endGameSession();
      return;
    }
    
    quizComboBadge.style.display = state.combo > 0 ? "inline-block" : "none";
    quizComboBadge.textContent = `Combo ${state.combo}`;
    
    // 更新進度
    quizCount.textContent = `${state.currentIndex + 1} / ${state.gameVocab.length}`;
    const percent = (state.currentIndex / state.gameVocab.length) * 100;
    quizProgressFill.style.width = `${percent}%`;
    
    const wordData = state.gameVocab[state.currentIndex];
    
    // 隨機決定「英翻中」還是「中翻英」 (70%英翻中, 30%中翻英)
    const isEngToZh = Math.random() < 0.7;
    
    // 生成選項
    let options = [];
    const correctOptionText = isEngToZh ? wordData.translation : wordData.word;
    options.push(correctOptionText);
    
    // 從大單字庫抽選干擾選項
    let distractorPool = VOCABULARY.filter(w => w.word !== wordData.word);
    distractorPool = shuffleArray(distractorPool);
    
    for (let i = 0; i < distractorPool.length && options.length < 4; i++) {
      const optionText = isEngToZh ? distractorPool[i].translation : distractorPool[i].word;
      if (!options.includes(optionText)) {
        options.push(optionText);
      }
    }
    
    options = shuffleArray(options);
    
    // 渲染 UI
    if (isEngToZh) {
      quizQuestionTitle.textContent = "請選擇正確的中文翻譯：";
      quizQuestionWord.textContent = wordData.word;
      quizAudioBtn.classList.remove("hidden");
    } else {
      quizQuestionTitle.textContent = "請選擇正確的英文單字：";
      quizQuestionWord.textContent = wordData.translation;
      quizAudioBtn.classList.add("hidden"); // 中文問題隱藏朗讀
    }
    
    // 重設選項按鈕狀態
    const choiceButtons = quizChoiceGrid.querySelectorAll(".choice-btn");
    choiceButtons.forEach((btn, index) => {
      btn.className = "choice-btn";
      const txtSpan = btn.querySelector(".choice-text");
      txtSpan.textContent = options[index];
      
      const icon = btn.querySelector(".choice-status-icon");
      icon.className = "fa-solid fa-circle-question choice-status-icon";
      
      // 綁定點擊事件
      btn.replaceWith(btn.cloneNode(true)); // 清除舊的 EventListener
    });
    
    // 重新取得並設定點擊監聽
    const newChoiceButtons = quizChoiceGrid.querySelectorAll(".choice-btn");
    newChoiceButtons.forEach((btn, index) => {
      btn.addEventListener("click", () => handleQuizAnswer(btn, options[index], correctOptionText));
    });
    
    // 發音
    if (isEngToZh) {
      speak(wordData.word);
    }
    
    // 重設單題計時器 (10秒)
    startQuizTimer();
  }

  // 單題倒數計時器
  function startQuizTimer() {
    clearInterval(state.timerInterval);
    const totalDuration = 10000; // 10秒
    let elapsed = 0;
    
    quizTimerBarFill.style.width = "100%";
    quizTimerBarFill.style.background = "var(--secondary)";
    
    state.timerInterval = setInterval(() => {
      elapsed += 100;
      const percent = Math.max(100 - (elapsed / totalDuration) * 100, 0);
      quizTimerBarFill.style.width = `${percent}%`;
      
      // 時間快到時變紅
      if (percent < 30) {
        quizTimerBarFill.style.background = "var(--danger)";
      }
      
      if (elapsed >= totalDuration) {
        clearInterval(state.timerInterval);
        handleQuizTimeout();
      }
    }, 100);
  }

  function handleQuizTimeout() {
    // 視同答錯
    playSound("incorrect");
    state.combo = 0;
    state.lives--;
    updateQuizLives();
    
    // 加入錯題本
    const wordData = state.gameVocab[state.currentIndex];
    addWordToMistakes(wordData.word);
    
    // 亮出正確答案
    const isEngToZh = !quizAudioBtn.classList.contains("hidden");
    const correctAnswer = isEngToZh ? wordData.translation : wordData.word;
    
    highlightCorrectAnswer(correctAnswer);
    
    nextQuizQuestionDelay();
  }

  function handleQuizAnswer(selectedBtn, selectedText, correctText) {
    clearInterval(state.timerInterval);
    
    // 禁用所有按鈕點擊，防止重複點擊
    quizChoiceGrid.querySelectorAll(".choice-btn").forEach(btn => btn.style.pointerEvents = "none");
    
    const isCorrect = (selectedText === correctText);
    const wordData = state.gameVocab[state.currentIndex];
    
    if (isCorrect) {
      selectedBtn.classList.add("correct");
      selectedBtn.querySelector(".choice-status-icon").className = "fa-solid fa-circle-check choice-status-icon";
      
      state.combo++;
      state.maxCombo = Math.max(state.maxCombo, state.combo);
      playSound(state.combo > 3 ? "combo" : "correct");
      
      state.correctCount++;
      // 連擊 XP 加成
      const xp = 10 + Math.floor(state.combo / 2) * 2;
      gainXP(xp);
    } else {
      selectedBtn.classList.add("incorrect");
      selectedBtn.querySelector(".choice-status-icon").className = "fa-solid fa-circle-xmark choice-status-icon";
      
      state.combo = 0;
      state.lives--;
      updateQuizLives();
      playSound("incorrect");
      
      // 加入錯題本
      addWordToMistakes(wordData.word);
      
      // 顯示正確答案
      highlightCorrectAnswer(correctText);
    }
    
    nextQuizQuestionDelay();
  }

  function highlightCorrectAnswer(correctText) {
    quizChoiceGrid.querySelectorAll(".choice-btn").forEach(btn => {
      if (btn.querySelector(".choice-text").textContent === correctText) {
        btn.classList.add("correct");
        btn.querySelector(".choice-status-icon").className = "fa-solid fa-circle-check choice-status-icon";
      }
    });
  }

  function nextQuizQuestionDelay() {
    setTimeout(() => {
      // 恢復按鈕點擊
      quizChoiceGrid.querySelectorAll(".choice-btn").forEach(btn => btn.style.pointerEvents = "auto");
      
      if (state.lives <= 0) {
        endGameSession();
      } else {
        state.currentIndex++;
        renderQuizQuestion();
      }
    }, 1500);
  }

  // 四選一朗讀按鈕
  quizAudioBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const wordData = state.gameVocab[state.currentIndex];
    speak(wordData.word);
  });

  // ================= 12. 模式三：拼字大挑戰邏輯 =================
  btnModeSpelling.addEventListener("click", () => {
    playSound("click");
    startSpellingMode();
  });

  function startSpellingMode(useCustomPool = null) {
    state.currentMode = "spelling";
    state.filteredVocab = useCustomPool || getFilteredVocabulary();
    
    if (state.filteredVocab.length === 0) {
      alert("目前篩選的單字庫為空，無法進行拼字練習！");
      return;
    }
    
    state.gameVocab = shuffleArray([...state.filteredVocab]).slice(0, 10);
    state.currentIndex = 0;
    state.correctCount = 0;
    state.combo = 0;
    state.maxCombo = 0;
    state.xpGained = 0;
    
    showScreen(spellingScreen);
    renderSpellingQuestion();
    
    // 綁定隱藏輸入框焦點與事件
    spellingHiddenInput.focus();
    document.addEventListener("click", focusSpellingInput);
  }

  function focusSpellingInput(e) {
    if (state.currentMode === "spelling" && spellingScreen.classList.contains("active")) {
      // 避免點擊其他按鈕時強制 focus 導致按鈕失效
      if (!e.target.closest("button") && !e.target.closest("a") && !e.target.closest("input")) {
        spellingHiddenInput.focus();
      }
    }
  }

  function renderSpellingQuestion() {
    if (state.currentIndex >= state.gameVocab.length) {
      document.removeEventListener("click", focusSpellingInput);
      endGameSession();
      return;
    }
    
    spellingComboBadge.style.display = state.combo > 0 ? "inline-block" : "none";
    spellingComboBadge.textContent = `Combo ${state.combo}`;
    
    spellingCount.textContent = `${state.currentIndex + 1} / ${state.gameVocab.length}`;
    const percent = (state.currentIndex / state.gameVocab.length) * 100;
    spellingProgressFill.style.width = `${percent}%`;
    
    const wordData = state.gameVocab[state.currentIndex];
    state.spellingAnswer = wordData.word.toLowerCase();
    state.spellingInput = [];
    state.hintsUsed = 0;
    
    spellingTranslationText.textContent = wordData.translation;
    spellingPosText.textContent = `(${wordData.partOfSpeech})`;
    
    // 設定例句 (英文部分將單字遮蔽)
    const maskedWord = "_".repeat(wordData.word.length);
    // 忽略大小寫與標點符號的遮蔽
    const regex = new RegExp(`\\b${wordData.word}\\b`, 'gi');
    const displaySentence = wordData.sentence.replace(regex, maskedWord);
    spellingSentenceEn.textContent = displaySentence;
    spellingSentenceZh.textContent = wordData.sentenceTranslation;
    
    // 渲染空插槽
    renderSpellingSlots();
    
    // 渲染虛擬鍵盤
    renderVirtualKeyboard();
    
    // 重設隱藏輸入框內容
    spellingHiddenInput.value = "";
    
    // 語音發音
    speak(wordData.word);
  }

  function renderSpellingSlots() {
    spellingWordSlots.innerHTML = "";
    for (let i = 0; i < state.spellingAnswer.length; i++) {
      const slot = document.createElement("span");
      slot.className = "letter-slot";
      
      const char = state.spellingInput[i];
      if (char) {
        slot.textContent = char;
        slot.classList.add("filled");
      } else {
        slot.textContent = "";
      }
      
      spellingWordSlots.appendChild(slot);
    }
  }

  function renderVirtualKeyboard() {
    spellingVirtualKeyboard.innerHTML = "";
    
    // 第一排字母
    const layout = [
      "q", "w", "e", "r", "t", "y", "u", "i", "o", "p",
      "a", "s", "d", "f", "g", "h", "j", "k", "l",
      "delete", "z", "x", "c", "v", "b", "n", "m", "space"
    ];
    
    layout.forEach(key => {
      const btn = document.createElement("button");
      btn.className = "key-btn";
      
      if (key === "delete") {
        btn.innerHTML = `<i class="fa-solid fa-delete-left"></i>`;
        btn.classList.add("special-key");
        btn.addEventListener("click", handleBackspace);
      } else if (key === "space") {
        btn.textContent = "SPACE";
        btn.classList.add("special-key");
        btn.style.minWidth = "70px";
        btn.addEventListener("click", () => handleLetterInput(" "));
      } else {
        btn.textContent = key;
        btn.addEventListener("click", () => handleLetterInput(key));
      }
      
      spellingVirtualKeyboard.appendChild(btn);
    });
  }

  function handleLetterInput(char) {
    if (state.spellingInput.length < state.spellingAnswer.length) {
      playSound("click");
      state.spellingInput.push(char);
      renderSpellingSlots();
    }
  }

  function handleBackspace() {
    if (state.spellingInput.length > 0) {
      playSound("click");
      state.spellingInput.pop();
      renderSpellingSlots();
    }
  }

  // 攔截實體鍵盤事件
  spellingHiddenInput.addEventListener("input", (e) => {
    const val = e.target.value.toLowerCase();
    // 檢查是否有新增的字元
    if (val.length > state.spellingInput.length) {
      const newChar = val[val.length - 1];
      if (/^[a-z\s-]$/.test(newChar)) {
        handleLetterInput(newChar);
      }
    }
    // 同步長度
    e.target.value = state.spellingInput.join("");
  });

  // 監聽 backspace 與 enter
  spellingHiddenInput.addEventListener("keydown", (e) => {
    if (e.key === "Backspace") {
      e.preventDefault();
      handleBackspace();
      spellingHiddenInput.value = state.spellingInput.join("");
    } else if (e.key === "Enter") {
      e.preventDefault();
      submitSpellingAnswer();
    }
  });

  // 拼音發音按鈕
  spellingAudioBtn.addEventListener("click", () => {
    const wordData = state.gameVocab[state.currentIndex];
    speak(wordData.word);
  });

  // 提示按鈕邏輯
  btnSpellingHint.addEventListener("click", () => {
    if (state.spellingInput.length >= state.spellingAnswer.length) {
      alert("拼字欄位已滿！請先按刪除鍵。");
      return;
    }
    
    // 填入目前空缺的第一個正確字母
    const nextEmptyIndex = state.spellingInput.length;
    const correctLetter = state.spellingAnswer[nextEmptyIndex];
    
    playSound("click");
    state.spellingInput.push(correctLetter);
    state.hintsUsed++;
    
    renderSpellingSlots();
    
    // 給予提示插槽的視覺提示
    const slots = spellingWordSlots.querySelectorAll(".letter-slot");
    slots[nextEmptyIndex].classList.add("hinted");
    
    spellingHiddenInput.value = state.spellingInput.join("");
    spellingHiddenInput.focus();
  });

  // 提交答案按鈕
  btnSpellingSubmit.addEventListener("click", submitSpellingAnswer);

  function submitSpellingAnswer() {
    const wordData = state.gameVocab[state.currentIndex];
    const playerAnswer = state.spellingInput.join("").trim().toLowerCase();
    const correctAnswer = state.spellingAnswer.trim();
    
    // 阻擋空白送出
    if (playerAnswer.length === 0) {
      alert("請先輸入單字拼寫！");
      return;
    }
    
    const isCorrect = (playerAnswer === correctAnswer);
    const slots = spellingWordSlots.querySelectorAll(".letter-slot");
    
    // 鎖定 UI 互動
    btnSpellingSubmit.style.pointerEvents = "none";
    btnSpellingHint.style.pointerEvents = "none";
    spellingVirtualKeyboard.style.pointerEvents = "none";
    
    if (isCorrect) {
      slots.forEach(slot => slot.style.borderBottomColor = "var(--success)");
      playSound(state.combo > 3 ? "combo" : "correct");
      state.combo++;
      state.maxCombo = Math.max(state.maxCombo, state.combo);
      state.correctCount++;
      
      // 拼字答對 XP 基礎較高 (+15)
      let xpEarned = 15 + Math.floor(state.combo / 2) * 3;
      // 扣除提示的扣分 (每用一次提示扣 3 XP，最多扣到剩 2 XP)
      xpEarned = Math.max(xpEarned - (state.hintsUsed * 3), 2);
      gainXP(xpEarned);
    } else {
      slots.forEach(slot => {
        slot.style.borderBottomColor = "var(--danger)";
        slot.style.color = "var(--danger)";
      });
      playSound("incorrect");
      state.combo = 0;
      
      // 自動加入錯題
      addWordToMistakes(wordData.word);
      
      // 亮出正確拼寫
      state.spellingInput = correctAnswer.split("");
      renderSpellingSlots();
      spellingWordSlots.querySelectorAll(".letter-slot").forEach(slot => {
        slot.style.color = "var(--success)";
      });
    }
    
    // 延遲跳下題
    setTimeout(() => {
      btnSpellingSubmit.style.pointerEvents = "auto";
      btnSpellingHint.style.pointerEvents = "auto";
      spellingVirtualKeyboard.style.pointerEvents = "auto";
      
      state.currentIndex++;
      renderSpellingQuestion();
    }, 2000);
  }

  // ================= 13. 模式四：限時挑戰邏輯 =================
  btnModeTimeattack.addEventListener("click", () => {
    playSound("click");
    startTimeAttackMode();
  });

  function startTimeAttackMode() {
    state.currentMode = "timeattack";
    state.filteredVocab = getFilteredVocabulary();
    
    if (state.filteredVocab.length < 4) {
      alert("目前篩選的單字數不足 4 個，無法進行限時挑戰！");
      return;
    }
    
    state.gameVocab = shuffleArray([...state.filteredVocab]);
    state.currentIndex = 0;
    state.correctCount = 0;
    state.combo = 0;
    state.maxCombo = 0;
    state.timeRemaining = 60; // 60秒
    state.xpGained = 0;
    
    showScreen(timeattackScreen);
    timeattackScoreValue.textContent = "0";
    timeattackTimerValue.textContent = `${state.timeRemaining}s`;
    
    renderTimeAttackQuestion();
    startTimeAttackTimer();
  }

  function renderTimeAttackQuestion() {
    // 若題庫答完了，就把單字池洗牌再加進去，確保源源不絕的題目
    if (state.currentIndex >= state.gameVocab.length) {
      state.gameVocab = state.gameVocab.concat(shuffleArray([...state.filteredVocab]));
    }
    
    timeattackComboBadge.style.display = state.combo > 0 ? "inline-block" : "none";
    timeattackComboBadge.textContent = `Combo ${state.combo}`;
    
    const wordData = state.gameVocab[state.currentIndex];
    
    // 限時模式皆為「英翻中」
    let options = [wordData.translation];
    
    let distractorPool = VOCABULARY.filter(w => w.word !== wordData.word);
    distractorPool = shuffleArray(distractorPool);
    for (let i = 0; i < distractorPool.length && options.length < 4; i++) {
      if (!options.includes(distractorPool[i].translation)) {
        options.push(distractorPool[i].translation);
      }
    }
    options = shuffleArray(options);
    
    timeattackQuestionWord.textContent = wordData.word;
    
    const choiceButtons = timeattackChoiceGrid.querySelectorAll(".choice-btn");
    choiceButtons.forEach((btn, index) => {
      btn.className = "choice-btn";
      btn.querySelector(".choice-text").textContent = options[index];
      
      btn.replaceWith(btn.cloneNode(true));
    });
    
    const newChoiceButtons = timeattackChoiceGrid.querySelectorAll(".choice-btn");
    newChoiceButtons.forEach((btn, index) => {
      btn.addEventListener("click", () => handleTimeAttackAnswer(btn, options[index], wordData.translation));
    });
  }

  function startTimeAttackTimer() {
    clearInterval(state.timerInterval);
    state.timerInterval = setInterval(() => {
      state.timeRemaining--;
      timeattackTimerValue.textContent = `${state.timeRemaining}s`;
      
      if (state.timeRemaining <= 0) {
        clearInterval(state.timerInterval);
        endGameSession();
      }
    }, 1000);
  }

  function handleTimeAttackAnswer(selectedBtn, selectedText, correctText) {
    const isCorrect = (selectedText === correctText);
    const wordData = state.gameVocab[state.currentIndex];
    
    timeattackChoiceGrid.querySelectorAll(".choice-btn").forEach(btn => btn.style.pointerEvents = "none");
    
    if (isCorrect) {
      selectedBtn.classList.add("correct");
      state.combo++;
      state.maxCombo = Math.max(state.maxCombo, state.combo);
      playSound(state.combo > 3 ? "combo" : "correct");
      state.correctCount++;
      
      // 加時間 (答對 +2 秒，上限 99 秒)
      state.timeRemaining = Math.min(state.timeRemaining + 2, 99);
      timeattackTimerValue.textContent = `${state.timeRemaining}s`;
      
      // 加分與加 XP
      const basePoints = 50;
      const comboBonus = state.combo * 10;
      const score = parseInt(timeattackScoreValue.textContent) + basePoints + comboBonus;
      timeattackScoreValue.textContent = score;
      
      gainXP(5 + Math.floor(state.combo / 3));
    } else {
      selectedBtn.classList.add("incorrect");
      // 顯示正確答案以作警示
      timeattackChoiceGrid.querySelectorAll(".choice-btn").forEach(btn => {
        if (btn.querySelector(".choice-text").textContent === correctText) {
          btn.classList.add("correct");
        }
      });
      
      state.combo = 0;
      playSound("incorrect");
      
      // 扣時間 (答錯 -3 秒)
      state.timeRemaining = Math.max(state.timeRemaining - 3, 0);
      timeattackTimerValue.textContent = `${state.timeRemaining}s`;
      
      // 自動加入錯題
      addWordToMistakes(wordData.word);
    }
    
    // 快速切換下一題 (0.5秒)
    setTimeout(() => {
      timeattackChoiceGrid.querySelectorAll(".choice-btn").forEach(btn => btn.style.pointerEvents = "auto");
      state.currentIndex++;
      renderTimeAttackQuestion();
    }, 500);
  }

  // ================= 14. 結算報告處理 =================
  function endGameSession() {
    clearInterval(state.timerInterval);
    
    // 切換到報告螢幕
    showScreen(reportScreen);
    
    // 預設報告圖標
    reportIcon.textContent = "🎉";
    reportTitle.textContent = "完成挑戰！";
    
    // 依據分數或答對率調整標題
    let accuracyText = "";
    
    if (state.currentMode === "timeattack") {
      const finalScore = parseInt(timeattackScoreValue.textContent);
      accuracyText = `得分: ${finalScore}`;
      reportStatAccuracy.textContent = finalScore;
      document.querySelector(".report-stat-card:first-child .report-stat-label").textContent = "最終得分";
      
      // 更新最高分
      if (finalScore > state.highScore) {
        state.highScore = finalScore;
        saveProgress();
        reportTitle.textContent = "新歷史紀錄！";
        reportIcon.textContent = "🏆";
      }
      reportSubtitle.textContent = `限時挑戰結束！你的歷史最高分是 ${state.highScore}`;
    } else {
      // 四選一或拼字
      document.querySelector(".report-stat-card:first-child .report-stat-label").textContent = "答題數 / 答對數";
      reportStatAccuracy.textContent = `${state.gameVocab.length} / ${state.correctCount}`;
      
      const rate = state.correctCount / state.gameVocab.length;
      if (rate === 1) {
        reportIcon.textContent = "👑";
        reportTitle.textContent = "完美通關！";
        reportSubtitle.textContent = "你太棒了！所有的單字都拼寫/答對了！";
      } else if (rate >= 0.8) {
        reportIcon.textContent = "⭐️";
        reportTitle.textContent = "表現優異！";
        reportSubtitle.textContent = "實力非常堅強，繼續保持！";
      } else {
        reportIcon.textContent = "💪";
        reportTitle.textContent = "繼續努力！";
        reportSubtitle.textContent = "答錯的題目已經自動收錄到「錯題本」囉！";
      }
    }
    
    reportStatCombo.textContent = state.maxCombo;
    reportStatXp.textContent = `+${state.xpGained} XP`;
    
    // 重設粒子特效
    if (state.correctCount / state.gameVocab.length >= 0.8 || state.currentMode === "timeattack") {
      createConfetti();
    }
  }

  // 報告頁按鈕點擊
  btnReportRestart.addEventListener("click", () => {
    playSound("click");
    if (state.currentMode === "flashcard") startFlashcardMode();
    else if (state.currentMode === "quiz") {
      if (state.reviewPracticeMode) startQuizMode(state.filteredVocab); // 如果是錯題/收藏夾複習
      else startQuizMode();
    }
    else if (state.currentMode === "spelling") {
      if (state.reviewPracticeMode) startSpellingMode(state.filteredVocab);
      else startSpellingMode();
    }
    else if (state.currentMode === "timeattack") startTimeAttackMode();
  });

  btnReportLobby.addEventListener("click", () => {
    playSound("click");
    state.currentMode = null;
    state.reviewPracticeMode = false;
    showScreen(lobbyScreen);
  });

  // ================= 15. 錯題與收藏夾管理 (Review System) =================
  function addWordToMistakes(word) {
    if (!state.mistakes.includes(word)) {
      state.mistakes.push(word);
      saveProgress();
    }
  }

  function openReviewScreen() {
    showScreen(reviewScreen);
    updateReviewStats();
    renderReviewList();
  }

  function updateReviewStats() {
    countMistakesEl.textContent = state.mistakes.length;
    countStarredEl.textContent = state.starred.length;
  }

  function renderReviewList() {
    reviewListContainer.innerHTML = "";
    
    // 依據目前分頁與搜尋框過濾
    const searchKey = reviewSearchInput.value.toLowerCase().trim();
    let wordList = (currentReviewTab === "mistakes") ? state.mistakes : state.starred;
    
    // 對應到詳細單字資料
    let dataList = wordList.map(wStr => VOCABULARY.find(v => v.word === wStr)).filter(Boolean);
    
    // 搜尋過濾
    if (searchKey.length > 0) {
      dataList = dataList.filter(w => 
        w.word.toLowerCase().includes(searchKey) || 
        w.translation.includes(searchKey)
      );
    }
    
    if (dataList.length === 0) {
      const emptyDiv = document.createElement("div");
      emptyDiv.className = "review-list-empty";
      emptyDiv.innerHTML = `
        <i class="fa-regular fa-folder-open"></i>
        <p>清單目前是空的唷！</p>
      `;
      reviewListContainer.appendChild(emptyDiv);
      btnReviewPracticeAll.style.display = "none";
      return;
    }
    
    btnReviewPracticeAll.style.display = "block";
    
    dataList.forEach(wordData => {
      const item = document.createElement("div");
      item.className = "review-item";
      
      const isStarred = state.starred.includes(wordData.word);
      const starIconClass = isStarred ? "fa-solid fa-star" : "fa-regular fa-star";
      const starColor = isStarred ? "color: var(--warning)" : "";
      
      item.innerHTML = `
        <div class="review-item-info">
          <div class="review-item-word-info">
            <span class="review-item-word">${wordData.word}</span>
            <span class="review-item-pos">${wordData.partOfSpeech}</span>
          </div>
          <div class="review-item-translation">${wordData.translation}</div>
        </div>
        <div class="review-item-actions">
          <button class="btn-circle btn-sm btn-speak-item" data-word="${wordData.word}" title="播放發音" style="width:32px; height:32px; font-size:0.85rem;">
            <i class="fa-solid fa-volume-high"></i>
          </button>
          <button class="btn-circle btn-sm btn-star-item" data-word="${wordData.word}" title="收藏狀態" style="width:32px; height:32px; font-size:0.85rem; ${starColor}">
            <i class="${starIconClass}"></i>
          </button>
          ${currentReviewTab === "mistakes" ? `
            <button class="btn-circle btn-sm btn-delete-mistake" data-word="${wordData.word}" title="移出錯題本" style="width:32px; height:32px; font-size:0.85rem; color: var(--danger);">
              <i class="fa-solid fa-trash-can"></i>
            </button>
          ` : ""}
        </div>
      `;
      
      // 綁定單項事件
      item.querySelector(".btn-speak-item").addEventListener("click", () => speak(wordData.word));
      
      item.querySelector(".btn-star-item").addEventListener("click", (e) => {
        const starBtn = e.currentTarget;
        const wStr = starBtn.dataset.word;
        const idx = state.starred.indexOf(wStr);
        
        playSound("click");
        if (idx === -1) {
          state.starred.push(wStr);
          starBtn.querySelector("i").className = "fa-solid fa-star";
          starBtn.style.color = "var(--warning)";
        } else {
          state.starred.splice(idx, 1);
          starBtn.querySelector("i").className = "fa-regular fa-star";
          starBtn.style.color = "";
        }
        saveProgress();
        updateReviewStats();
        
        // 如果目前是「收藏」頁面，取消收藏後重新渲染列表
        if (currentReviewTab === "starred") {
          renderReviewList();
        }
      });
      
      if (currentReviewTab === "mistakes") {
        item.querySelector(".btn-delete-mistake").addEventListener("click", (e) => {
          const wStr = e.currentTarget.dataset.word;
          const idx = state.mistakes.indexOf(wStr);
          if (idx !== -1) {
            playSound("click");
            state.mistakes.splice(idx, 1);
            saveProgress();
            updateReviewStats();
            renderReviewList();
          }
        });
      }
      
      reviewListContainer.appendChild(item);
    });
  }

  // 分頁切換
  reviewMistakesTab.addEventListener("click", () => {
    playSound("click");
    currentReviewTab = "mistakes";
    reviewMistakesTab.classList.add("active");
    reviewStarredTab.classList.remove("active");
    renderReviewList();
  });

  reviewStarredTab.addEventListener("click", () => {
    playSound("click");
    currentReviewTab = "starred";
    reviewStarredTab.classList.add("active");
    reviewMistakesTab.classList.remove("active");
    renderReviewList();
  });

  // 即時搜尋
  reviewSearchInput.addEventListener("input", renderReviewList);

  // 複習此清單按鈕
  btnReviewPracticeAll.addEventListener("click", () => {
    const list = (currentReviewTab === "mistakes") ? state.mistakes : state.starred;
    const pool = list.map(wStr => VOCABULARY.find(v => v.word === wStr)).filter(Boolean);
    
    if (pool.length === 0) return;
    
    playSound("click");
    state.reviewPracticeMode = true;
    
    // 優先以四選一進行，如果大於等於 4 字就做四選一，否則做拼寫
    if (pool.length >= 4) {
      startQuizMode(pool);
    } else {
      startSpellingMode(pool);
    }
  });

  // ================= 16. 輔助函數 =================
  // 陣列隨機洗牌
  function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
  }

  // 頁面初次載入
  loadProgress();
});
