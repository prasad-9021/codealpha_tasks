/* ==========================================================================
   HangMaster AI — front-end controller
   Vanilla JavaScript. Handles chrome (loader, cursor, sound), the hero
   animation and the full gameplay loop against the Flask JSON API.
   ========================================================================== */

(function () {
  "use strict";

  /* ----------------------------- Sound engine ---------------------------- */
  const Sound = (function () {
    let ctx = null;
    let master = null;
    let muted = localStorage.getItem("hangmaster.muted") !== "false";
    let musicTimer = null;

    function context() {
      if (!ctx) {
        const Ctor = window.AudioContext || window.webkitAudioContext;
        if (!Ctor) return null;
        ctx = new Ctor();
        master = ctx.createGain();
        master.gain.value = muted ? 0 : 0.35;
        master.connect(ctx.destination);
      }
      if (ctx.state === "suspended") ctx.resume();
      return ctx;
    }

    function tone(freq, start, duration, type, gain) {
      const audio = context();
      if (!audio || muted) return;
      const osc = audio.createOscillator();
      const env = audio.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, audio.currentTime + start);
      env.gain.setValueAtTime(0.0001, audio.currentTime + start);
      env.gain.exponentialRampToValueAtTime(gain, audio.currentTime + start + 0.02);
      env.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + start + duration);
      osc.connect(env);
      env.connect(master);
      osc.start(audio.currentTime + start);
      osc.stop(audio.currentTime + start + duration + 0.05);
    }

    const cues = {
      click: () => tone(520, 0, 0.09, "triangle", 0.18),
      hint: () => { tone(700, 0, 0.1, "sine", 0.2); tone(980, 0.08, 0.14, "sine", 0.18); },
      correct: () => { tone(660, 0, 0.12, "sine", 0.25); tone(880, 0.09, 0.16, "sine", 0.22); },
      wrong: () => { tone(180, 0, 0.2, "sawtooth", 0.22); tone(120, 0.1, 0.25, "sawtooth", 0.18); },
      win: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.11, 0.22, "triangle", 0.24)),
      lose: () => [392, 330, 262, 196].forEach((f, i) => tone(f, i * 0.14, 0.3, "sawtooth", 0.2)),
    };

    function startMusic() {
      if (musicTimer) return;
      const notes = [174.6, 220, 261.6, 329.6, 261.6, 220];
      let step = 0;
      musicTimer = setInterval(() => {
        if (muted) return;
        tone(notes[step % notes.length], 0, 1.1, "sine", 0.06);
        step += 1;
      }, 900);
    }

    function stopMusic() { clearInterval(musicTimer); musicTimer = null; }

    return {
      play: (cue) => { if (!muted && cues[cue]) cues[cue](); },
      isMuted: () => muted,
      toggle() {
        muted = !muted;
        localStorage.setItem("hangmaster.muted", String(muted));
        if (master) master.gain.value = muted ? 0 : 0.35;
        if (muted) stopMusic(); else { startMusic(); cues.click(); }
        return muted;
      },
    };
  })();

  /* ------------------------------- Chrome -------------------------------- */
  function initChrome() {
    const loader = document.getElementById("loader");
    if (loader) setTimeout(() => loader.classList.add("hidden"), 900);

    const cursor = document.getElementById("cursor");
    if (cursor && !window.matchMedia("(pointer: coarse)").matches) {
      document.addEventListener("mousemove", (e) => {
        cursor.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
      });
      document.addEventListener("mousedown", () => { cursor.style.opacity = "0.5"; });
      document.addEventListener("mouseup", () => { cursor.style.opacity = "1"; });
    }

    const mute = document.getElementById("mute");
    if (mute) {
      const paint = (m) => { mute.textContent = m ? "🔇 Muted" : "🔊 Sound"; };
      paint(Sound.isMuted());
      mute.addEventListener("click", () => paint(Sound.toggle()));
    }

    document.querySelectorAll(".btn, .key, .card__btn").forEach((el) => {
      el.addEventListener("click", () => Sound.play("click"));
    });
  }

  /* --------------------------- Floating letters -------------------------- */
  function initFloatingLetters() {
    const host = document.getElementById("floating-letters");
    if (!host) return;
    const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    for (let i = 0; i < 18; i += 1) {
      const span = document.createElement("span");
      span.textContent = alphabet[Math.floor(Math.random() * alphabet.length)];
      span.style.left = `${Math.random() * 94}%`;
      span.style.top = `${Math.random() * 86}%`;
      span.style.fontSize = `${1.4 + Math.random() * 3.4}rem`;
      span.style.opacity = String(0.06 + Math.random() * 0.13);
      span.style.animationDelay = `${Math.random() * 6}s`;
      span.style.animationDuration = `${6 + Math.random() * 8}s`;
      host.appendChild(span);
    }
  }

  /* ------------------------------- Confetti ------------------------------ */
  function burstConfetti(host) {
    if (!host) return;
    const colors = ["#3ddbd0", "#e05ce0", "#ffc857", "#4ade80", "#ff9f45"];
    for (let i = 0; i < 110; i += 1) {
      const bit = document.createElement("i");
      bit.style.left = `${Math.random() * 100}%`;
      bit.style.background = colors[i % colors.length];
      bit.style.setProperty("--dx", `${(Math.random() - 0.5) * 260}px`);
      bit.style.animationDelay = `${Math.random() * 1.2}s`;
      bit.style.animationDuration = `${2.2 + Math.random() * 1.6}s`;
      if (Math.random() > 0.6) bit.style.borderRadius = "999px";
      host.appendChild(bit);
    }
  }

  /* ------------------------------ Gameplay ------------------------------- */
  function initGame() {
    const root = document.querySelector(".game");
    if (!root) return;

    const maxWrong = Number(root.dataset.maxWrong || 6);
    let seconds = Number(root.dataset.seconds || 60);
    const total = seconds || 1;
    let finished = false;

    const wordEl = document.getElementById("word");
    const keyboard = document.getElementById("keyboard");
    const clock = document.getElementById("clock");
    const bar = document.getElementById("timer-bar");
    const timerBox = clock.closest(".timer");
    const livesEl = document.getElementById("lives");
    const livesLabel = document.getElementById("lives-label");
    const hintEl = document.getElementById("hint");
    const statusEl = document.getElementById("status");
    const hintBtn = document.getElementById("hint-btn");
    const revealBtn = document.getElementById("reveal-btn");
    const skipBtn = document.getElementById("skip-btn");

    async function api(path, body) {
      const res = await fetch(path, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body || {}),
      });
      return res.json();
    }

    function renderWord(masked, revealAll) {
      const chars = masked.split(" ");
      wordEl.innerHTML = "";
      chars.forEach((ch) => {
        const slot = document.createElement("span");
        slot.className = "word__slot";
        if (ch !== "_") { slot.textContent = ch; slot.classList.add("filled"); }
        else if (revealAll) { slot.textContent = "_"; slot.classList.add("missed"); }
        else { slot.textContent = "_"; }
        wordEl.appendChild(slot);
      });
    }

    function renderLives(lives) {
      livesEl.innerHTML = "";
      for (let i = 0; i < maxWrong; i += 1) {
        const heart = document.createElement("span");
        heart.textContent = "❤️";
        if (i >= lives) heart.className = "lost";
        livesEl.appendChild(heart);
      }
      livesLabel.textContent = `${lives} lives left`;
    }

    function renderGallows(wrong) {
      document.querySelectorAll("#body-parts .part").forEach((part) => {
        part.classList.toggle("show", Number(part.dataset.part) <= wrong);
      });
      document.getElementById("body-parts").setAttribute("stroke", wrong >= maxWrong ? "#ff5d73" : "#f2f0ff");
    }

    function paintKeys(state) {
      keyboard.querySelectorAll(".key").forEach((key) => {
        const letter = key.dataset.letter;
        const used = state.guessed.indexOf(letter) !== -1;
        key.disabled = used || state.status !== "live";
        key.classList.remove("hit", "miss");
        if (used) key.classList.add(state.masked.indexOf(letter) !== -1 ? "hit" : "miss");
      });
    }

    function endRound(state) {
      finished = true;
      Sound.play(state.status === "won" ? "win" : "lose");
      statusEl.textContent = state.status === "won"
        ? "Solved! Tallying your score…"
        : `The word was “${state.word}”…`;
      statusEl.className = `game__status ${state.status === "won" ? "win" : "lose"}`;
      setTimeout(() => { window.location.href = window.HANGMASTER_RESULT_URL || "/result"; }, 1400);
    }

    function render(state, feedback) {
      if (!state || state.error) return;
      renderWord(state.masked, state.status !== "live");
      renderLives(state.lives);
      renderGallows(state.wrong);
      paintKeys(state);
      hintBtn.textContent = `💡 Hint (${state.hints_left})`;
      revealBtn.textContent = `🔓 Free Reveal (${state.reveals_left})`;
      hintBtn.disabled = state.hints_left <= 0 || state.status !== "live";
      revealBtn.disabled = state.reveals_left <= 0 || state.status !== "live";
      skipBtn.disabled = state.status !== "live";
      if (state.hint) { hintEl.hidden = false; hintEl.textContent = `💡 ${state.hint}`; }
      if (feedback === "wrong") {
        wordEl.classList.add("shake");
        setTimeout(() => wordEl.classList.remove("shake"), 460);
      }
      if (state.status !== "live" && !finished) endRound(state);
    }

    async function guess(letter) {
      if (finished) return;
      const previousWrong = Number(root.dataset.wrong || 0);
      const state = await api("/api/guess", { letter });
      if (state.error) return;
      const missed = state.wrong > previousWrong;
      Sound.play(missed ? "wrong" : "correct");
      root.dataset.wrong = state.wrong;
      render(state, missed ? "wrong" : null);
    }


    keyboard.addEventListener("click", (e) => {
      const key = e.target.closest(".key");
      if (key && !key.disabled) guess(key.dataset.letter);
    });

    document.addEventListener("keydown", (e) => {
      const letter = e.key.toLowerCase();
      if (/^[a-z]$/.test(letter)) {
        const key = keyboard.querySelector(`.key[data-letter="${letter}"]`);
        if (key && !key.disabled) guess(letter);
      }
    });

    hintBtn.addEventListener("click", async () => { Sound.play("hint"); render(await api("/api/hint")); });
    revealBtn.addEventListener("click", async () => { Sound.play("hint"); render(await api("/api/reveal")); });
    skipBtn.addEventListener("click", async () => {
      const state = await api("/api/skip");
      finished = false;
      statusEl.textContent = "";
      hintEl.hidden = true;
      seconds = total;
      render(state);
    });

    /* Countdown */
    function tick() {
      if (finished) return;
      seconds -= 1;
      const mins = String(Math.floor(Math.max(seconds, 0) / 60)).padStart(2, "0");
      const secs = String(Math.max(seconds, 0) % 60).padStart(2, "0");
      clock.textContent = `${mins}:${secs}`;
      bar.style.width = `${Math.max(0, (seconds / total) * 100)}%`;
      timerBox.classList.toggle("timer--low", seconds <= 10);
      if (seconds <= 0) {
        clearInterval(timerId);
        api("/api/timeout").then((state) => render(state));
      }
    }

    const timerId = setInterval(tick, 1000);
    seconds += 1;
    tick();

    fetch("/api/state").then((r) => r.json()).then((state) => render(state));
    Sound.play("click");
  }

  /* -------------------------------- Result ------------------------------- */
  function initResult() {
    burstConfetti(document.getElementById("confetti"));
    const share = document.getElementById("share");
    if (!share) return;
    share.addEventListener("click", async () => {
      const text = share.dataset.share;
      try {
        if (navigator.share) await navigator.share({ title: "HangMaster AI", text });
        else await navigator.clipboard.writeText(text);
        share.textContent = "✅ Copied!";
        setTimeout(() => { share.textContent = "📤 Share Score"; }, 2200);
      } catch (err) { /* user dismissed the share sheet */ }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initChrome();
    initFloatingLetters();
    initGame();
    initResult();
  });
})();
