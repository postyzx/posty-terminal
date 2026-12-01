/* ==========================================================================
   POSTYZX APP CONTROLLER (PUBLIC MASTERPIECE EDITIONS)
   UI/UX Pro Max: Zero Modals • Pure Public Showcase • Kinetic Micro-Feedback
   Compatible with all 4 concepts: Chrome, Blue Fire, Crimson, Neo-Tokyo Lain
   ========================================================================== */

// Global Toast System
window.showToast = function (message, duration = 2600) {
  const toast = document.getElementById('system-toast');
  if (!toast) return;

  const toastText = document.getElementById('toast-message-text') ||
    document.getElementById('toast-message') ||
    document.getElementById('toast-message-content') ||
    toast.querySelector('span:last-child');
  if (toastText) {
    toastText.textContent = message;
  }

  toast.classList.add('active');

  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => {
    toast.classList.remove('active');
  }, duration);
};

document.addEventListener('DOMContentLoaded', () => {
  /* ---------------- 0. Global Background Pause Controller (Zero-Lag Modals) ---------------- */
  function syncBackgroundActivity() {
    const anyModalOpen = Boolean(document.querySelector('.cyber-modal-backdrop:not([hidden]), .cyber-cmd-backdrop:not([hidden])'));
    document.body.classList.toggle('modal-open', anyModalOpen);
    if (window.nocturneMist && window.nocturneMist.setModalPaused) {
      window.nocturneMist.setModalPaused(anyModalOpen);
    }
    if (window.matrixEngine && window.matrixEngine.setModalPaused) {
      window.matrixEngine.setModalPaused(anyModalOpen);
    }
  }
  window.setBackgroundPaused = function () {
    syncBackgroundActivity();
  };

  /* ---------------- 1. Precision Digital Clock ---------------- */
  const clockElements = document.querySelectorAll('#hud-clock, #live-clock, #clockDisplay');
  function updateClock() {
    const now = new Date();
    const h = String(now.getHours()).padStart(2, '0');
    const m = String(now.getMinutes()).padStart(2, '0');
    const s = String(now.getSeconds()).padStart(2, '0');
    const timeStr = `${h}:${m}:${s}`;
    clockElements.forEach(el => {
      el.textContent = timeStr;
      if (el.tagName === 'TIME') el.setAttribute('datetime', timeStr);
    });
  }
  updateClock();
  setInterval(updateClock, 1000);

  /* ---------------- 2. Live Online Nodes Simulation ---------------- */
  const nodeElements = document.querySelectorAll('#online-counter, #nodes-val, #nodes-count');
  let activeNodes = 538;
  function updateNodes() {
    const delta = Math.floor(Math.random() * 7) - 3;
    activeNodes = Math.max(515, Math.min(562, activeNodes + delta));
    nodeElements.forEach(el => {
      el.textContent = activeNodes;
    });
  }
  setInterval(updateNodes, 3400);

  /* ---------------- 3. Y2K Cyber Star Supernova ---------------- */
  // Particle effects are handled with 60 FPS GPU acceleration in chrome-core.js & liquid-bg.js

  /* ---------------- 4. Discord 1-Tap Clipboard Copy ---------------- */
  const discordUsername = 'postyzx';
  const discordButtons = document.querySelectorAll('#btn-copy-discord, #btn-discord');
  discordButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const badge = btn.querySelector('#discord-badge, .tag-discord, .card-tag, #discord-badge-label');
      const cta = btn.querySelector('#discord-cta-label, #discord-cta-text, .footer-label');
      const icon = btn.querySelector('#discord-cta-icon, .footer-arrow, #discordAction');

      navigator.clipboard.writeText(discordUsername).then(() => {
        if (badge) {
          badge.textContent = 'COPIED! ✓';
          badge.style.color = '#00ff88';
        }
        if (cta) cta.textContent = 'COPIED TO CLIPBOARD';
        if (icon) icon.textContent = '✓';

        if (window.cyberAudio) window.cyberAudio.playClickSound();
        window.showToast(`DISCORD: "${discordUsername}" COPIED!`); if (window.openTransmissionModal) window.openTransmissionModal();

        setTimeout(() => {
          if (badge) {
            badge.textContent = '1-TAP COPY';
            badge.style.color = '';
          }
          if (cta) cta.textContent = 'TAP TO COPY';
          if (icon) icon.textContent = '📋';
        }, 2400);
      }).catch(() => {
        window.showToast(`DISCORD: ${discordUsername}`);
      });
    });
  });

  /* ---------------- 5. Audio BGM Controls (ALWAYS ON BY DEFAULT) ---------------- */
  const audioButtons = document.querySelectorAll('#bgm-quick-btn, #capsule-play-btn, #audio-toggle-btn, #soundToggle, #capsule-toggle');

  function updateAudioVisuals(isPlaying, statusText) {
    audioButtons.forEach(btn => {
      if (isPlaying) btn.classList.add('active');
      else btn.classList.remove('active');

      const soundLabel = btn.querySelector('#soundLabel, .audio-label, .mode-tag');
      if (soundLabel) {
        if (statusText) {
          soundLabel.textContent = statusText;
        } else {
          soundLabel.textContent = isPlaying ? 'ENJOY THE SILENCE [ON 🔊]' : 'ENJOY THE SILENCE [OFF 🔇]';
        }
      }
    });

    const capsule = document.getElementById('audio-capsule') || document.getElementById('audio-capsule-widget');
    const speakerIcon = document.getElementById('capsule-speaker-icon') || document.getElementById('capsule-sound-icon');
    const songName = document.querySelector('.capsule-song-name');

    if (capsule) {
      if (isPlaying) capsule.classList.add('playing');
      else capsule.classList.remove('playing');
    }
    if (speakerIcon) {
      speakerIcon.textContent = isPlaying ? '🔊' : '🔈';
    }
    if (songName) {
      songName.textContent = isPlaying
        ? 'DEPECHE MODE • ENJOY THE SILENCE 🩸'
        : 'ENJOY THE SILENCE [MUTED]';
    }

    if (window.startVisualizer && window.stopVisualizer) {
      if (isPlaying) window.startVisualizer();
      else window.stopVisualizer();
    }
  }
  window.updateAudioVisuals = updateAudioVisuals;

  // Sync state if audio is already playing
  if (window.cyberAudio && window.cyberAudio.isPlaying) {
    updateAudioVisuals(true);
  }

  function handleAudioToggle(e) {
    if (e) {
      e.stopPropagation();
      e.preventDefault();
    }
    if (window.cyberAudio) {
      window.cyberAudio.toggleBGM();
    }
  }

  audioButtons.forEach(btn => {
    btn.addEventListener('click', handleAudioToggle);
  });

  /* ---------------- 6. Sound Effects on Links & Buttons ---------------- */
  const clickableLinks = document.querySelectorAll('a.bento-card, a.link-button, .social-pill, .switcher-pill');
  clickableLinks.forEach(link => {
    link.addEventListener('mouseenter', () => {
      if (window.cyberAudio) window.cyberAudio.playClickSound();
    });
  });

  /* ---------------- 7. Creator Meta Capsules Tactile Feedback ---------------- */
  const metaCapsules = document.querySelectorAll('.meta-capsule');
  metaCapsules.forEach(cap => {
    cap.addEventListener('click', () => {
      const title = cap.querySelector('.meta-text')?.textContent || 'AESTHETIC EDITS';
      if (window.cyberAudio) window.cyberAudio.playClickSound();
      if (window.liquidBackground) {
        const rect = cap.getBoundingClientRect();
        window.liquidBackground.addRipple(rect.left + rect.width / 2, rect.top + rect.height / 2, 1.2);
      }
      window.showToast(`POSTYZX // ${title}`);
    });
  });

  /* ---------------- 8. Upper TVD Romantic Quote (Exclusive: Stefan's Eternity Quote) ---------------- */
  const quoteCard = document.getElementById('tvd-upper-quote-card');
  const quoteText = document.getElementById('tvd-quote-text');
  const quoteAuthor = document.getElementById('tvd-quote-author');

  // Exclusive single iconic quote: Stefan Salvatore
  const stefanEternityQuote = {
    text: "“Eternity is a long time... but with you, it will never be long enough.”",
    author: "Stefan Salvatore // The Vampire Diaries"
  };

  if (quoteText && quoteAuthor) {
    quoteText.textContent = stefanEternityQuote.text;
    quoteAuthor.textContent = `— ${stefanEternityQuote.author}`;
  }

  // Tapping the card plays romantic chime & floats hearts while keeping Stefan's quote
  if (quoteCard) {
    quoteCard.addEventListener('click', () => {
      if (window.cyberAudio) window.cyberAudio.playChimeSound();
      floatHeartsFromVampire();
      showVampireSpeech('♡ "Eternity with you is never long enough."', 3500);
      window.showToast('🩸 “Eternity is a long time... but with you, it will never be long enough.”');
    });
  }

  /* ---------------- 9. Little Anime Vampire Companion ("SMALL SMALLL" Interactive Controller) ---------------- */
  const littleVampire = document.getElementById('little-vampire');
  const speechBubble = document.getElementById('vampire-speech-bubble');
  const speechText = document.getElementById('speech-bubble-text');
  let speechTimer = null;

  function showVampireSpeech(text, duration = 3000) {
    if (!speechBubble || !speechText) return;
    speechText.textContent = text;
    speechBubble.classList.add('visible');
    clearTimeout(speechTimer);
    speechTimer = setTimeout(() => {
      speechBubble.classList.remove('visible');
    }, duration);
  }

  function floatHeartsFromVampire() {
    if (!littleVampire) return;
    for (let i = 0; i < 4; i++) {
      setTimeout(() => {
        const heart = document.createElement('span');
        heart.className = 'vampire-float-heart';
        heart.textContent = (i % 2 === 0) ? '🩸' : '♡';
        heart.style.setProperty('--rand-x', (Math.random() * 40 - 20));
        heart.style.left = `${10 + Math.random() * 12}px`;
        heart.style.top = '8px';
        littleVampire.appendChild(heart);
        setTimeout(() => heart.remove(), 2300);
      }, i * 180);
    }
  }

  // Tap directly on Little Vampire -> Whispers romantic TVD quote & floats hearts
  if (littleVampire) {
    littleVampire.addEventListener('click', (e) => {
      e.stopPropagation();
      floatHeartsFromVampire();
      if (window.cyberAudio) {
        window.cyberAudio.playChimeSound();
        window.cyberAudio.playClickSound();
      }
      showVampireSpeech('♡ "Eternity with you is never long enough."', 3500);
      window.showToast('🩸 “Eternity is a long time... but with you, it will never be long enough.”');
    });
  }

  /* ---------------- 10. Mystic Falls Stage & TVD Buttons Connected to Little Anime Vampire ---------------- */
  const sceneViewport = document.getElementById('scene-viewport');
  const btnBite = document.getElementById('btn-vampire-bite');

  function triggerImmortalBite(x = null, y = null) {
    if (window.cyberAudio) window.cyberAudio.playBiteSound();

    // Little vampire performs lethal bite lunge attack
    if (littleVampire) {
      littleVampire.classList.add('bite-attacking');
      showVampireSpeech('🩸 "Bloodthirst fed."', 2500);
      setTimeout(() => {
        littleVampire.classList.remove('bite-attacking');
      }, 480);
    }

    if (window.liquidBackground) {
      const px = x || window.innerWidth / 2;
      const py = y || window.innerHeight * 0.35;
      window.liquidBackground.triggerSupernova(px, py);
    }

    // Spawn bleeding bite puncture on the stage
    if (sceneViewport) {
      const rect = sceneViewport.getBoundingClientRect();
      const bx = (x !== null) ? (x - rect.left) : (rect.width / 2);
      const by = (y !== null) ? (y - rect.top) : (rect.height / 2);
      const bite = document.createElement('div');
      bite.className = 'vampire-bite-mark';
      bite.style.left = `${bx}px`;
      bite.style.top = `${by}px`;
      bite.innerHTML = '<span class="fang-puncture"></span><span class="fang-puncture"></span>';
      sceneViewport.appendChild(bite);
      setTimeout(() => bite.remove(), 2800);
    }

    window.showToast('🩸 SANK FANGS INTO THE JUGULAR // BLOODTHIRST SATIATED');
  }

  // Click anywhere on Scene Viewport: Little vampire dashes to that position & strikes
  if (sceneViewport) {
    sceneViewport.addEventListener('click', (e) => {
      if (e.target.closest('#little-vampire, #scene-moon')) return;
      const rect = sceneViewport.getBoundingClientRect();
      const clickXPercent = Math.max(10, Math.min(84, ((e.clientX - rect.left) / rect.width) * 100));

      if (littleVampire) {
        const curLeft = parseFloat(littleVampire.style.left || '20');
        if (clickXPercent < curLeft) {
          littleVampire.style.transform = 'scaleX(-1)';
        } else {
          littleVampire.style.transform = 'scaleX(1)';
        }
        littleVampire.style.left = `${clickXPercent}%`;
      }
      triggerImmortalBite(e.clientX, e.clientY);
    });
  }

  if (btnBite) {
    btnBite.addEventListener('click', (e) => {
      e.stopPropagation();
      triggerImmortalBite();
    });
  }

  // 10.1. Tap Mystic Falls Blood Moon (Wolf Howl & Blood Eclipse)
  const sceneMoon = document.getElementById('scene-moon');
  if (sceneMoon) {
    sceneMoon.addEventListener('click', (e) => {
      e.stopPropagation();
      if (window.cyberAudio) {
        window.cyberAudio.playHowlSound();
        window.cyberAudio.playEclipseSound();
      }
      if (littleVampire) {
        showVampireSpeech('🌕 "The blood moon has risen."', 3000);
      }
      if (window.liquidBackground) {
        const rect = sceneMoon.getBoundingClientRect();
        window.liquidBackground.triggerVoidEclipse(rect.left + rect.width / 2, rect.top + rect.height / 2);
      }
      if (window.matrixEngine) {
        window.matrixEngine.triggerBurst(window.innerWidth / 2, window.innerHeight * 0.3);
      }
      window.showToast('🌕 MYSTIC FALLS BLOOD MOON SURGING // HYBRID AWAKENED');
    });
  }

  // 10.2. Button 1: ⚡ VAMPIRE SPEED -> Little vampire dashes across the stage with super-speed blur
  const btnSpeed = document.getElementById('btn-vampire-speed');
  if (btnSpeed) {
    btnSpeed.addEventListener('click', (e) => {
      e.stopPropagation();

      document.body.classList.add('vampire-rush-active');
      if (window.cyberAudio) window.cyberAudio.playSpeedSound();

      if (littleVampire) {
        littleVampire.classList.add('speed-dashing');
        showVampireSpeech('⚡ "Too slow to catch me?"', 2500);

        // Instant vampire sprint across stage
        littleVampire.style.left = '76%';
        littleVampire.style.transform = 'scaleX(1)';

        setTimeout(() => {
          littleVampire.style.transform = 'scaleX(-1)';
          littleVampire.style.left = '22%';
          setTimeout(() => {
            littleVampire.style.transform = 'scaleX(1)';
            littleVampire.classList.remove('speed-dashing');
          }, 360);
        }, 420);
      }

      if (window.liquidBackground) {
        window.liquidBackground.triggerMercuryOverdrive(window.innerWidth / 2, window.innerHeight / 2);
      }
      if (window.matrixEngine) {
        window.matrixEngine.triggerBurst(window.innerWidth / 2, window.innerHeight * 0.4);
      }
      window.showToast('⚡ VAMPIRE SUPER-SPEED DASH EXECUTED');
      setTimeout(() => document.body.classList.remove('vampire-rush-active'), 850);
    });
  }

  // 10.3. Feature 5: UNIFIED HUMANITY SWITCH & AURA THEME ENGINE (DAYLIGHT ⇄ RIPPER)
  const btnHumanity = document.getElementById('btn-humanity-switch');
  const humanityLabel = document.getElementById('humanity-label');
  const hudHumanityChip = document.getElementById('hud-humanity-chip');
  const hudHumanityLabel = document.getElementById('hud-humanity-label');
  let humanityState = true;

  function toggleHumanitySwitch(forcedState) {
    if (typeof forcedState === 'boolean') {
      humanityState = forcedState;
    } else {
      humanityState = !humanityState;
    }

    if (!humanityState) {
      // Ripper Mode ON (Humanity OFF)
      document.body.classList.add('humanity-off-mode');
      document.documentElement.setAttribute('data-aura', 'ripper');
      if (humanityLabel) humanityLabel.textContent = 'HUMANITY: [OFF - RIPPER]';
      if (hudHumanityLabel) hudHumanityLabel.textContent = 'RIPPER [OFF]';
      if (btnHumanity) btnHumanity.classList.add('active-state');

      if (littleVampire) {
        littleVampire.classList.add('ripper-mode');
        showVampireSpeech('💀 "Humanity is off. I\'m a Ripper."', 3500);
      }

      if (window.matrixEngine && window.matrixEngine.setDaylightMode) {
        window.matrixEngine.setDaylightMode(false);
      }
      if (window.nocturneMist && window.nocturneMist.setAura) {
        window.nocturneMist.setAura('ripper');
      }
      const medStatus = document.getElementById('medallion-status');
      const medFlash = document.getElementById('medallion-flash');
      if (medStatus) medStatus.textContent = 'RIPPER';
      if (medFlash) {
        medFlash.classList.remove('burst');
        void medFlash.offsetWidth;
        medFlash.classList.add('burst');
      }

      if (window.cyberAudio) window.cyberAudio.playHeartbeatSound();
      window.showToast('💀 HUMANITY SWITCH OFF: RIPPER MODE ENGAGED');
    } else {
      // Humanity Restored: Daylight Lapis Amulet Mode
      document.body.classList.remove('humanity-off-mode');
      document.documentElement.setAttribute('data-aura', 'daylight');
      if (humanityLabel) humanityLabel.textContent = 'HUMANITY: [ON]';
      if (hudHumanityLabel) hudHumanityLabel.textContent = 'DAYLIGHT [ON]';
      if (btnHumanity) btnHumanity.classList.remove('active-state');

      if (littleVampire) {
        littleVampire.classList.remove('ripper-mode');
        showVampireSpeech('💍 "Conscience restored."', 2800);
      }

      if (window.matrixEngine && window.matrixEngine.setDaylightMode) {
        window.matrixEngine.setDaylightMode(true);
      }
      if (window.nocturneMist && window.nocturneMist.setAura) {
        window.nocturneMist.setAura('daylight');
      }
      const medStatus = document.getElementById('medallion-status');
      const medFlash = document.getElementById('medallion-flash');
      if (medStatus) medStatus.textContent = 'DAYLIGHT';
      if (medFlash) {
        medFlash.classList.remove('burst');
        void medFlash.offsetWidth;
        medFlash.classList.add('burst');
      }

      if (window.cyberAudio) window.cyberAudio.playClickSound();
      window.showToast('💍 SALVATORE DAYLIGHT AMULET RESTORED');
    }
  }
  window.toggleHumanitySwitch = toggleHumanitySwitch;

  const portraitMedallion = document.getElementById('portrait-medallion');
  if (portraitMedallion) {
    portraitMedallion.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleHumanitySwitch();
    });
  }

  if (btnHumanity) {
    btnHumanity.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleHumanitySwitch();
    });
  }

  if (hudHumanityChip) {
    hudHumanityChip.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleHumanitySwitch();
    });
  }

  // 10.4. Button 3: 🥃 DAMON'S BOURBON -> Little vampire holds crystal glass & toasts
  const btnBourbon = document.getElementById('btn-damon-bourbon');
  if (btnBourbon) {
    btnBourbon.addEventListener('click', (e) => {
      e.stopPropagation();
      if (window.cyberAudio) window.cyberAudio.playBourbonSound();

      if (littleVampire) {
        littleVampire.classList.add('drinking-bourbon');
        showVampireSpeech('🥃 "Hello, brother. Care for a drink?"', 3200);
        setTimeout(() => {
          littleVampire.classList.remove('drinking-bourbon');
        }, 3200);
      }

      window.showToast('🥃 "Hello, brother. Care for a drink?" — Damon Salvatore');
    });
  }

  // 10.5. Button 5: 🦇 BAT SWARM -> Little vampire poofs into red mist and summons swarm of bats
  const btnBatSwarm = document.getElementById('btn-bat-swarm');
  if (btnBatSwarm) {
    btnBatSwarm.addEventListener('click', () => {
      if (window.cyberAudio) window.cyberAudio.playGlitchSound();

      if (littleVampire) {
        littleVampire.classList.add('bat-poof');
        showVampireSpeech('🦇 "We own the night."', 3000);
        setTimeout(() => {
          littleVampire.classList.remove('bat-poof');
        }, 680);
      }

      for (let i = 0; i < 8; i++) {
        setTimeout(() => {
          const bat = document.createElement('div');
          bat.className = 'scene-bat';
          bat.style.position = 'fixed';
          bat.style.top = `${15 + Math.random() * 65}vh`;
          bat.style.left = '-10%';
          bat.style.fontSize = `${1.2 + Math.random() * 1.5}rem`;
          bat.style.zIndex = '999';
          bat.textContent = '🦇';
          bat.style.animation = `batFlutter ${4 + Math.random() * 3}s linear forwards`;
          document.body.appendChild(bat);
          setTimeout(() => bat.remove(), 7000);
        }, i * 200);
      }
      window.showToast('🦇 BATS SWARMING MYSTIC FALLS CEMETERY');
    });
  }

  /* ---------------- 11. Audio Seek & Skip Controls ---------------- */
  const jumpVocalsBtn = document.getElementById('jump-vocals-btn');
  const jumpRiffBtn = document.getElementById('jump-riff-btn');
  const jumpStartBtn = document.getElementById('jump-start-btn');

  if (jumpVocalsBtn) {
    jumpVocalsBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (window.cyberAudio) window.cyberAudio.seekToVocals();
    });
  }
  if (jumpRiffBtn) {
    jumpRiffBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (window.cyberAudio) window.cyberAudio.seekToRiff();
    });
  }
  if (jumpStartBtn) {
    jumpStartBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (window.cyberAudio) window.cyberAudio.seekToStart();
    });
  }

  /* ---------------- 12. Cinematic Vampire Walk Intro Controller (First Scene Only) ---------------- */
  const introStage = document.getElementById('vampire-intro-stage');
  const introVideo = document.getElementById('vampire-intro-video');
  const introSkipBtn = document.getElementById('intro-skip-btn');
  const introPaceTag = document.getElementById('intro-pace-tag');
  const introShockwave = document.getElementById('intro-speed-shockwave');
  const introProgressFill = document.getElementById('intro-progress-fill');
  const btnReplayIntro = document.getElementById('btn-replay-intro');

  let introTransitionDone = false;
  const INTRO_DURATION = 3.0; // Strictly 3.0 seconds

  function openSiteSmoothly() {
    if (introTransitionDone) return;
    introTransitionDone = true;

    // 1. Vampire Speed Rush effect
    if (introVideo) introVideo.classList.add('speed-rush');
    if (introShockwave) introShockwave.classList.add('active');
    if (introPaceTag) {
      introPaceTag.textContent = '⚡ PACE: [VAMPIRE SPEED] ⚡';
      introPaceTag.style.color = '#00f0ff';
      introPaceTag.style.textShadow = '0 0 12px #00f0ff';
    }

    // Play TVD speed dash sound
    if (window.cyberAudio && window.cyberAudio.playSpeedSound) {
      window.cyberAudio.playSpeedSound();
    }

    // Dismiss floating unmute hint if visible
    const hintEl = document.getElementById('intro-audio-hint');
    if (hintEl) {
      hintEl.style.opacity = '0';
      try { hintEl.remove(); } catch (e) { }
    }

    // 2. Start the main background soundtrack (Depeche Mode Enjoy The Silence) at 0:34 vocal drop
    if (window.cyberAudio) {
      window.cyberAudio.unmuteAndPlay();
    }

    // 3. Smoothly fade out the intro stage into the site
    setTimeout(() => {
      // Resume high-performance background rain & WebGL mist now that video is finishing
      if (window.matrixEngine && window.matrixEngine.resume) {
        window.matrixEngine.resume();
      }
      if (window.nocturneMist && window.nocturneMist.resume) {
        window.nocturneMist.resume();
      }

      if (introStage) {
        introStage.classList.add('dismissed');
        setTimeout(() => {
          introStage.style.display = 'none';
          if (introVideo) {
            try {
              introVideo.pause();
              introVideo.removeAttribute('src');
              introVideo.load();
            } catch (e) { }
          }
        }, 700);
      }
    }, 400);

    if (window.showToast) {
      setTimeout(() => {
        window.showToast('✦ WELCOME TO MYSTIC FALLS // IMMORTAL NOCTURNE ✦', 3000);
      }, 650);
    }
  }

  window.openSiteSmoothly = openSiteSmoothly;

  if (introVideo) {
    // Autoplay scene 1 immediately on page load
    introVideo.currentTime = 0;
    introVideo.muted = true;
    const playPromise = introVideo.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => { });
    }

    // Laser progress bar and trigger smooth site open at exactly 3.0s
    introVideo.addEventListener('timeupdate', () => {
      if (introProgressFill) {
        const pct = Math.min(100, (introVideo.currentTime / INTRO_DURATION) * 100);
        introProgressFill.style.width = pct + '%';
      }

      // At exactly 3.0s of intro, smoothly speed-rush and open the site!
      if (introVideo.currentTime >= INTRO_DURATION && !introTransitionDone) {
        openSiteSmoothly();
      }
    });

    // Fallback safety timeout at exactly 3.0s
    setTimeout(() => {
      if (!introTransitionDone) {
        openSiteSmoothly();
      }
    }, INTRO_DURATION * 1000);

    introVideo.addEventListener('ended', () => {
      openSiteSmoothly();
    });

    introVideo.addEventListener('error', (e) => {
      console.warn('Intro video error, opening site:', e);
      openSiteSmoothly();
    });

    // Tap/click anywhere on intro to open site immediately and unlock sound
    introStage.addEventListener('click', (e) => {
      if (e.target.closest('#intro-skip-btn')) return;
      if (window.cyberAudio) window.cyberAudio.unmuteAndPlay();
      openSiteSmoothly();
    });

    // Instant sound unlock on any pointer down during intro
    introStage.addEventListener('pointerdown', () => {
      if (window.cyberAudio) window.cyberAudio.unmuteAndPlay();
      const hint = document.getElementById('intro-audio-hint');
      if (hint) {
        hint.style.opacity = '0';
        setTimeout(() => { try { hint.remove(); } catch (err) { } }, 300);
      }
    }, { once: true });
  }

  // Floating audio unmute hint on intro video
  const introAudioHint = document.getElementById('intro-audio-hint');
  if (introAudioHint) {
    introAudioHint.addEventListener('click', (e) => {
      e.stopPropagation();
      if (window.cyberAudio) window.cyberAudio.unmuteAndPlay();
      introAudioHint.style.opacity = '0';
      setTimeout(() => { try { introAudioHint.remove(); } catch (err) { } }, 300);
    });
  }

  // Skip button
  if (introSkipBtn) {
    introSkipBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (window.cyberAudio) window.cyberAudio.unmuteAndPlay();
      openSiteSmoothly();
    });
  }


  /* ---------------- 13. POSTYZX // CYBER VAMPIRE & IT HACKER DOSSIER ---------------- */
  function initHackerDossier() {
    const techPills = document.querySelectorAll('.tech-pill');
    const feed = document.getElementById('hacker-feed-output');
    const btnPing = document.getElementById('btn-hacker-ping');
    const btnCipher = document.getElementById('btn-hacker-cipher');
    const btnRipper = document.getElementById('btn-hacker-ripper');

    if (!feed) return;

    const skillData = {
      'security': [
        '<div class="feed-line line-header">// [AUDIT: REVERSE_ENGINEERING_SUITE]</div>',
        '<div class="feed-line">&gt; DOMAIN: Cybersecurity, Vulnerability Discovery &amp; Binary Triage</div>',
        '<div class="feed-line line-highlight">&gt; METHODOLOGY: Static &amp; Dynamic analysis, Memory corruption defense</div>',
        '<div class="feed-line line-ruby">&gt; VAMPIRE DIRECTIVE: Like compulsion, discover the backdoor before the target realizes.</div>'
      ],
      'python': [
        '<div class="feed-line line-header">// [MODULE: PYTHON_EXPLOIT_PAYLOADS]</div>',
        '<div class="feed-line">&gt; APPARATUS: Custom automation tooling, OSINT scrapers &amp; packet analysis</div>',
        '<div class="feed-line line-highlight">&gt; SPEED: Rapid prototyping, cryptographic primitives, asynchronous sockets</div>',
        '<div class="feed-line line-ruby">&gt; VAMPIRE DIRECTIVE: Clean, silent execution. In and out like a shadow in the night.</div>'
      ],
      'cpp': [
        '<div class="feed-line line-header">// [LOW_LEVEL: C++ / KERNEL_SUBSYSTEM]</div>',
        '<div class="feed-line">&gt; RUNTIME: Zero-cost abstractions, direct memory control, pointer arithmetic</div>',
        '<div class="feed-line line-highlight">&gt; FOCUS: High-performance systems programming &amp; low-level hardware control</div>',
        '<div class="feed-line line-ruby">&gt; VAMPIRE DIRECTIVE: Unyielding speed. Immortal uptime with zero segmentation faults.</div>'
      ],
      'linux': [
        '<div class="feed-line line-header">// [ENVIRONMENT: ARCH_LINUX_CYBERSHELL]</div>',
        '<div class="feed-line">&gt; WORKFLOW: Minimalist tiling WM, raw POSIX bash scripting, Vim keybindings</div>',
        '<div class="feed-line line-highlight">&gt; NETWORK: WireShark, nmap, netcat, custom systemd daemon monitoring</div>',
        '<div class="feed-line line-ruby">&gt; VAMPIRE DIRECTIVE: The terminal is our crypt. Cold, dark, and impenetrable.</div>'
      ],
      'vampire': [
        '<div class="feed-line line-header">// [ARCHIVE: MYSTIC_FALLS_1864_LORE]</div>',
        '<div class="feed-line">&gt; LORE: Stefan Salvatore\'s humanity struggle • Damon Salvatore\'s unapologetic cunning</div>',
        '<div class="feed-line line-highlight">&gt; AMULET: Daylight Ring embedded with Katherine\'s Lapis Lazuli stone</div>',
        '<div class="feed-line line-ruby">&gt; QUOTE: “If you\'re going to be bad, be bad with purpose.” — Damon Salvatore</div>'
      ]
    };

    techPills.forEach(pill => {
      pill.addEventListener('click', () => {
        techPills.forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        const skill = pill.getAttribute('data-skill');
        const lines = skillData[skill] || skillData['security'];
        feed.innerHTML = lines.join('');
        if (window.cyberAudio && window.cyberAudio.playClickSound) {
          window.cyberAudio.playClickSound();
        }
      });
    });

    if (btnPing) {
      btnPing.addEventListener('click', () => {
        const ms = (Math.random() * 0.4 + 0.1).toFixed(2);
        feed.innerHTML = `
          <div class="feed-line line-header">// [ICMP PING: MYSTIC-FALLS.LOCAL]</div>
          <div class="feed-line">&gt; 64 bytes from 1864.salvatore.coven: icmp_seq=1 ttl=128 time=${ms}ms</div>
          <div class="feed-line line-highlight">&gt; LATENCY: ${ms}ms [TELEPORTATION SPEED]</div>
          <div class="feed-line line-ruby">&gt; PACKET STATUS: 0% LOSS • ENCRYPTED CIPHER VERIFIED</div>
        `;
        if (window.cyberAudio && window.cyberAudio.playSpeedSound) {
          window.cyberAudio.playSpeedSound();
        }
        if (window.showToast) window.showToast(`✦ PING: ${ms}ms [VAMPIRE SPEED] ✦`);
      });
    }

    const covenQuotes = [
      '“We choose our own path. Our values and our actions, they define who we are.” — Stefan Salvatore',
      '“Hello, brother. What’s an eternity without a little mystery?” — Damon Salvatore',
      '“I am the hybrid. I cannot be killed. My bloodline is eternal.” — Klaus Mikaelson',
      '“The best way to stay alive is to never let them see what you are truly capable of.” — Postyzx'
    ];
    let quoteIndex = 0;

    if (btnCipher) {
      btnCipher.addEventListener('click', () => {
        const targetQuote = covenQuotes[quoteIndex % covenQuotes.length];
        quoteIndex++;
        feed.innerHTML = `
          <div class="feed-line line-header">// [CIPHER DECRYPTION ENGINE v3.4]</div>
          <div class="feed-line line-ruby">&gt; DECRYPTING SHA-256 SALVATORE KEYSTREAM...</div>
          <div class="feed-line line-highlight">&gt; ${targetQuote}</div>
        `;
        if (window.cyberAudio && window.cyberAudio.playChimeSound) {
          window.cyberAudio.playChimeSound();
        }
        if (window.showToast) window.showToast('🔓 CIPHER DECRYPTED');
      });
    }

    if (btnRipper) {
      btnRipper.addEventListener('click', () => {
        feed.innerHTML = `
          <div class="feed-line line-header">// [WARNING: RIPPER_PROTOCOL_OVERDRIVE]</div>
          <div class="feed-line line-ruby">&gt; BLOODLUST SURGE: HUMANITY SWITCH OVERRIDDEN</div>
          <div class="feed-line line-highlight">&gt; ALL MONTEREY 1917 LIMITERS REMOVED</div>
          <div class="feed-line">&gt; REVERSE ENGINEERING ENGINE OPERATING AT PEAK CAPACITY</div>
        `;
        if (window.cyberAudio && window.cyberAudio.playBiteSound) {
          window.cyberAudio.playBiteSound();
        }
        if (window.matrixEngine && window.matrixEngine.triggerBurst) {
          window.matrixEngine.triggerBurst();
        }
        if (window.showToast) window.showToast('🩸 RIPPER OVERDRIVE ACTIVE');
      });
    }
  }

  initHackerDossier();


  // Replay Function
  window.replayVampireIntro = function () {
    introTransitionDone = false;
    if (introVideo) {
      introVideo.classList.remove('speed-rush');
      introVideo.currentTime = 0;
      introVideo.muted = false;
      if (!introVideo.src || introVideo.src === window.location.href) {
        introVideo.src = 'vampire-walk.mp4';
        introVideo.load();
      }
    }
    if (introShockwave) introShockwave.classList.remove('active');
    if (introPaceTag) {
      introPaceTag.textContent = 'PACE: [WALK]';
      introPaceTag.style.color = '';
      introPaceTag.style.textShadow = '';
    }
    if (introProgressFill) introProgressFill.style.width = '0%';
    if (introStage) {
      introStage.style.display = 'flex';
      introStage.classList.remove('dismissed');
    }
    if (introVideo) {
      introVideo.play().catch(() => {
        introVideo.muted = true;
        introVideo.play().catch(() => { });
      });
    }
    if (window.cyberAudio) {
      window.cyberAudio.stop();
    }
    if (window.nocturneMist && window.nocturneMist.pause) {
      window.nocturneMist.pause();
    }
    if (window.matrixEngine && window.matrixEngine.pause) {
      window.matrixEngine.pause();
    }
  };

  if (btnReplayIntro) {
    btnReplayIntro.addEventListener('click', (e) => {
      e.stopPropagation();
      window.replayVampireIntro();
    });
  }

  /* ---------------- 14. FEATURE 8: GLASSMORPHIC TRANSMISSION MODAL ---------------- */
  function initEncryptedTransmissionModal() {
    const modal = document.getElementById('transmission-modal');
    const btnClose = document.getElementById('btn-close-transmission');
    const btnCopyModal = document.getElementById('modal-copy-discord-btn');
    const copyModalText = document.getElementById('modal-copy-text');
    const btnSendSignal = document.getElementById('btn-send-signal');
    const signalInput = document.getElementById('signal-input-text');
    const signalFeedback = document.getElementById('signal-feedback-text');

    if (!modal) return;

    function openModal() {
      modal.removeAttribute('hidden');
      document.body.style.overflow = 'hidden';
      syncBackgroundActivity();
      if (signalInput) signalInput.focus();
    }

    function closeModal() {
      modal.setAttribute('hidden', '');
      document.body.style.overflow = '';
      syncBackgroundActivity();
      if (signalFeedback) signalFeedback.textContent = '';
      if (signalInput) signalInput.value = '';
    }

    window.openTransmissionModal = openModal;
    window.closeTransmissionModal = closeModal;

    if (btnClose) btnClose.addEventListener('click', closeModal);

    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !modal.hasAttribute('hidden')) {
        closeModal();
      }
    });

    // Modal Copy Discord
    if (btnCopyModal) {
      btnCopyModal.addEventListener('click', () => {
        navigator.clipboard.writeText('postyzx').then(() => {
          if (copyModalText) copyModalText.textContent = 'COPIED ✓';
          if (window.showToast) window.showToast('DISCORD: postyzx COPIED');
          setTimeout(() => {
            if (copyModalText) copyModalText.textContent = 'COPY TAG';
          }, 2000);
        });
      });
    }

    // Quick Signal Dispatch (Real Web Crypto API SHA-256 Digest)
    if (btnSendSignal && signalInput) {
      btnSendSignal.addEventListener('click', async () => {
        const text = signalInput.value.trim();
        if (!text) {
          if (signalFeedback) {
            signalFeedback.textContent = '⚠️ Enter a transmission signal first.';
            signalFeedback.style.color = '#f59e0b';
          }
          return;
        }

        let digestHex = '';
        try {
          if (window.crypto && window.crypto.subtle) {
            const bytes = new TextEncoder().encode(`POSTYZX:1864:${text}`);
            const hashBuf = await window.crypto.subtle.digest('SHA-256', bytes);
            digestHex = Array.from(new Uint8Array(hashBuf))
              .map(b => b.toString(16).padStart(2, '0'))
              .join('')
              .slice(0, 16)
              .toUpperCase();
          }
        } catch (e) { }

        if (!digestHex) {
          let h = 2166136261;
          for (let i = 0; i < text.length; i++) {
            h ^= text.charCodeAt(i);
            h = Math.imul(h, 16777619);
          }
          digestHex = (h >>> 0).toString(16).padStart(8, '0').toUpperCase() + '1864NOCT';
        }

        const hashTag = '0x' + digestHex;
        if (signalFeedback) {
          signalFeedback.textContent = `⚡ SHA-256 SIGNED [${hashTag}] — Handle & cipher copied!`;
          signalFeedback.style.color = '#34d399';
        }
        try {
          await navigator.clipboard.writeText(`postyzx // SHA-256:${hashTag} // ${text}`);
        } catch (e) { }
        if (window.cyberAudio) window.cyberAudio.playChimeSound();
        if (window.showToast) window.showToast(`SHA-256 SIGNAL SIGNED [${hashTag}]`);
      });
    }
  }
  initEncryptedTransmissionModal();


  /* ---------------- 15. FEATURE 6: CYBER "CMD+K" COMMAND PALETTE ---------------- */
  function initCyberCmdPalette() {
    const modal = document.getElementById('cmd-palette-modal');
    const input = document.getElementById('cmd-palette-input');
    const list = document.getElementById('cmd-results-list');
    const btnClose = document.getElementById('btn-close-cmd');
    const hudBtn = document.getElementById('hud-cmd-chip');

    if (!modal || !input || !list) return;

    let selectedIndex = 0;
    let visibleCommands = [];

    const commands = [
      // Comms & Contact
      { group: 'COMMS & CONTACT', icon: '🎮', title: 'Join Grand-V-Mobile (GTA V Legacy Discord)', action: () => window.open('https://discord.gg/cshwsKpP5', '_blank', 'noopener,noreferrer'), shortcut: 'Join' },
      { group: 'COMMS & CONTACT', icon: '💬', title: 'Open Transmission Portal (Direct Contact)', action: () => window.openTransmissionModal && window.openTransmissionModal(), shortcut: 'Modal' },
      { group: 'COMMS & CONTACT', icon: '📱', title: 'Open Obsidian QR Share Card (IRL Scan)', action: () => window.openQRShareCard && window.openQRShareCard(), shortcut: 'QR' },
      { group: 'COMMS & CONTACT', icon: '📋', title: 'Copy Discord Tag: postyzx', action: () => { navigator.clipboard.writeText('postyzx'); window.showToast && window.showToast('DISCORD: postyzx COPIED'); }, shortcut: 'Copy' },
      { group: 'COMMS & CONTACT', icon: '📸', title: 'Open Instagram Profile (@postyzx)', action: () => window.open('https://www.instagram.com/postyzx/', '_blank', 'noopener,noreferrer'), shortcut: 'Link' },
      { group: 'COMMS & CONTACT', icon: '⚡', title: 'Open TikTok Motion Vault (@p0sty00)', action: () => window.open('https://www.tiktok.com/@p0sty00', '_blank', 'noopener,noreferrer'), shortcut: 'Link' },
      { group: 'COMMS & CONTACT', icon: '✈️', title: 'Open Telegram Channel (@p0styzx)', action: () => window.open('https://t.me/p0styzx', '_blank', 'noopener,noreferrer'), shortcut: 'Link' },

      // Audio & Music
      { group: 'AUDIO // ENJOY THE SILENCE', icon: '🎵', title: 'Toggle Playback: Enjoy The Silence', action: () => window.cyberAudio && window.cyberAudio.toggleBGM(), shortcut: 'Space' },
      { group: 'AUDIO // ENJOY THE SILENCE', icon: '⚡', title: 'Jump to Vocals Drop (0:34)', action: () => window.cyberAudio && window.cyberAudio.seekToVocals(), shortcut: '0:34' },
      { group: 'AUDIO // ENJOY THE SILENCE', icon: '🎸', title: 'Jump to Guitar & Synth Riff (0:17)', action: () => window.cyberAudio && window.cyberAudio.seekToRiff(), shortcut: '0:17' },
      { group: 'AUDIO // ENJOY THE SILENCE', icon: '⏪', title: 'Play Track From Start (0:00)', action: () => window.cyberAudio && window.cyberAudio.seekToStart(), shortcut: '0:00' },

      // Vampire Directives
      { group: 'VAMPIRE DIRECTIVES', icon: '💍', title: 'Inspect 3D Salvatore Daylight Ring & Blood Ruby', action: () => window.openRingModal && window.openRingModal(), shortcut: '3D Ring' },
      { group: 'VAMPIRE DIRECTIVES', icon: '⚡', title: 'Unlock Hidden 1864 Salvatore Vault (Secret)', action: () => window.unlockSalvatoreVault && window.unlockSalvatoreVault(), shortcut: '1864' },
      { group: 'VAMPIRE DIRECTIVES', icon: '📂', title: 'Inspect Live Projects Tab (4 Built Web Apps)', action: () => window.switchCyberdeckTab && window.switchCyberdeckTab('projects'), shortcut: 'Apps' },
      { group: 'LIVE BUILT APPS', icon: '🔬', title: 'Launch AEGIS-BIN (Live PE/ELF/Hex Analyzer)', action: () => window.openLiveProject && window.openLiveProject('aegis-bin'), shortcut: 'Launch' },
      { group: 'LIVE BUILT APPS', icon: '🔐', title: 'Launch CIPHER-FORGE (AES-256-GCM Crypto Studio)', action: () => window.openLiveProject && window.openLiveProject('cipher-forge'), shortcut: 'Launch' },
      { group: 'LIVE BUILT APPS', icon: '🎹', title: 'Launch SYNTH-NOIR (Darkwave Web Audio Sequencer)', action: () => window.openLiveProject && window.openLiveProject('synth-noir'), shortcut: 'Launch' },
      { group: 'LIVE BUILT APPS', icon: '🌐', title: 'Launch GRAND-V-HUB (Live GTA Community Website)', action: () => window.openLiveProject && window.openLiveProject('grand-v-hub'), shortcut: 'Launch' },
      { group: 'VAMPIRE DIRECTIVES', icon: '👁️', title: 'Mind Compulsion: Hypnotic Trance', action: () => window.openCompulsionModal && window.openCompulsionModal(), shortcut: 'Compel' },
      { group: 'VAMPIRE DIRECTIVES', icon: '📖', title: 'Stefan Salvatore: Read 1864 Leather Journal', action: () => window.openJournalModal && window.openJournalModal(), shortcut: 'Journal' },
      { group: 'VAMPIRE DIRECTIVES', icon: '🩸', title: 'Toggle Humanity Switch (Daylight ⇄ Ripper)', action: () => window.toggleHumanitySwitch && window.toggleHumanitySwitch(), shortcut: 'Theme' },
      { group: 'VAMPIRE DIRECTIVES', icon: '🎬', title: 'Replay Cinematic Vampire Walk Intro (3s Scene)', action: () => window.replayVampireIntro && window.replayVampireIntro(), shortcut: 'Intro' },
      {
        group: 'VAMPIRE DIRECTIVES', icon: '⚡', title: 'Engage Vampire Speed Dash Rush', action: () => {
          const btnSpeed = document.getElementById('btn-vampire-speed');
          if (btnSpeed) btnSpeed.click();
        }, shortcut: 'Speed'
      },
      {
        group: 'VAMPIRE DIRECTIVES', icon: '🦇', title: 'Summon Mystic Falls Bat Swarm', action: () => {
          const btnBats = document.getElementById('btn-bat-swarm');
          if (btnBats) btnBats.click();
        }, shortcut: 'Bats'
      },
      {
        group: 'VAMPIRE DIRECTIVES', icon: '🥃', title: 'Damon Salvatore\'s Crystal Bourbon Toast', action: () => {
          const btnBourbon = document.getElementById('btn-damon-bourbon');
          if (btnBourbon) btnBourbon.click();
        }, shortcut: 'Bourbon'
      },
      {
        group: 'VAMPIRE DIRECTIVES', icon: '🩸', title: 'Compel: Sink Fangs (Immortal Bite)', action: () => {
          const btnBite = document.getElementById('btn-vampire-bite');
          if (btnBite) btnBite.click();
        }, shortcut: 'Bite'
      },

      // Hacker Dossier & Telemetry
      {
        group: 'HACKER DECK & TELEMETRY', icon: '⚡', title: 'Ping Salvatore Coven (ICMP Check)', action: () => {
          const btn = document.getElementById('btn-hacker-ping');
          if (btn) btn.click();
        }, shortcut: 'Ping'
      },
      {
        group: 'HACKER DECK & TELEMETRY', icon: '🔓', title: 'Decrypt Salvatore SHA-256 Cipher', action: () => {
          const btn = document.getElementById('btn-hacker-cipher');
          if (btn) btn.click();
        }, shortcut: 'Decrypt'
      },
      {
        group: 'HACKER DECK & TELEMETRY', icon: '🩸', title: 'Engage Ripper Overdrive Telemetry Burst', action: () => {
          const btn = document.getElementById('btn-hacker-ripper');
          if (btn) btn.click();
        }, shortcut: 'Burst'
      },
      {
        group: 'HACKER DECK & TELEMETRY', icon: '🛡️', title: 'Inspect Skill: Cybersecurity & Reverse Eng', action: () => {
          const pill = document.querySelector('.tech-pill[data-skill="security"]');
          if (pill) pill.click();
        }, shortcut: 'Skill'
      },
      {
        group: 'HACKER DECK & TELEMETRY', icon: '🐍', title: 'Inspect Skill: Python Exploit Dev', action: () => {
          const pill = document.querySelector('.tech-pill[data-skill="python"]');
          if (pill) pill.click();
        }, shortcut: 'Skill'
      },
      {
        group: 'HACKER DECK & TELEMETRY', icon: '⚙️', title: 'Inspect Skill: C++ Low-Level Kernel', action: () => {
          const pill = document.querySelector('.tech-pill[data-skill="cpp"]');
          if (pill) pill.click();
        }, shortcut: 'Skill'
      }
    ];

    function renderCommands(query = '') {
      list.innerHTML = '';
      const q = query.toLowerCase().trim();
      visibleCommands = commands.filter(c =>
        !q || c.title.toLowerCase().includes(q) || c.group.toLowerCase().includes(q) || c.shortcut.toLowerCase().includes(q)
      );

      if (visibleCommands.length === 0) {
        list.innerHTML = '<div style="padding: 16px; text-align: center; color: #64748b; font-family: var(--font-mono); font-size: 0.72rem;">No matching commands found.</div>';
        return;
      }

      if (selectedIndex >= visibleCommands.length) selectedIndex = 0;

      let currentGroup = '';
      visibleCommands.forEach((cmd, idx) => {
        if (cmd.group !== currentGroup) {
          currentGroup = cmd.group;
          const groupEl = document.createElement('div');
          groupEl.className = 'cmd-group-label';
          groupEl.textContent = currentGroup;
          list.appendChild(groupEl);
        }

        const item = document.createElement('div');
        item.className = 'cmd-item' + (idx === selectedIndex ? ' selected' : '');
        item.setAttribute('role', 'option');
        item.setAttribute('aria-selected', idx === selectedIndex ? 'true' : 'false');
        item.innerHTML = `
          <div class="cmd-item-left">
            <span class="cmd-item-icon">${cmd.icon}</span>
            <span class="cmd-item-title">${cmd.title}</span>
          </div>
          <span class="cmd-item-shortcut">${cmd.shortcut}</span>
        `;

        item.addEventListener('click', () => {
          executeCommand(idx);
        });

        item.addEventListener('mouseenter', () => {
          selectedIndex = idx;
          updateSelection();
        });

        list.appendChild(item);
      });

      scrollSelectedIntoView();
    }

    function updateSelection() {
      const items = list.querySelectorAll('.cmd-item');
      items.forEach((el, idx) => {
        if (idx === selectedIndex) {
          el.classList.add('selected');
          el.setAttribute('aria-selected', 'true');
        } else {
          el.classList.remove('selected');
          el.setAttribute('aria-selected', 'false');
        }
      });
      scrollSelectedIntoView();
    }

    function scrollSelectedIntoView() {
      const selected = list.querySelector('.cmd-item.selected');
      if (selected) {
        selected.scrollIntoView({ block: 'nearest' });
      }
    }

    function executeCommand(idx) {
      const cmd = visibleCommands[idx];
      if (cmd && typeof cmd.action === 'function') {
        closePalette();
        cmd.action();
      }
    }

    function openPalette() {
      modal.removeAttribute('hidden');
      input.value = '';
      selectedIndex = 0;
      renderCommands('');
      setTimeout(() => input.focus(), 30);
      document.body.style.overflow = 'hidden';
      syncBackgroundActivity();
    }

    function closePalette() {
      modal.setAttribute('hidden', '');
      document.body.style.overflow = '';
      syncBackgroundActivity();
    }

    window.openCommandPalette = openPalette;
    window.closeCommandPalette = closePalette;

    if (hudBtn) hudBtn.addEventListener('click', openPalette);
    if (btnClose) btnClose.addEventListener('click', closePalette);

    modal.addEventListener('click', (e) => {
      if (e.target === modal) closePalette();
    });

    input.addEventListener('input', () => {
      selectedIndex = 0;
      renderCommands(input.value);
    });

    input.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (visibleCommands.length > 0) {
          selectedIndex = (selectedIndex + 1) % visibleCommands.length;
          updateSelection();
        }
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (visibleCommands.length > 0) {
          selectedIndex = (selectedIndex - 1 + visibleCommands.length) % visibleCommands.length;
          updateSelection();
        }
      } else if (e.key === 'Enter') {
        e.preventDefault();
        executeCommand(selectedIndex);
      } else if (e.key === 'Escape') {
        e.preventDefault();
        closePalette();
      }
    });

    // Global keyboard shortcut: Ctrl+K or Cmd+K or "/"
    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (modal.hasAttribute('hidden')) openPalette();
        else closePalette();
      } else if (e.key === '/' && modal.hasAttribute('hidden')) {
        const active = document.activeElement;
        const isInput = active && (active.tagName === 'INPUT' || active.tagName === 'TEXTAREA' || active.isContentEditable);
        if (!isInput) {
          e.preventDefault();
          openPalette();
        }
      } else if (e.key === 'Escape' && !modal.hasAttribute('hidden')) {
        closePalette();
      }
    });
  }
  initCyberCmdPalette();


  /* ---------------- 16. FEATURE 10: MICRO-PARALLAX SCENE DEPTH (ZERO-THRASH rAF) ---------------- */
  function initMicroParallaxTilt() {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const cards = document.querySelectorAll('.hacker-deck, .mystic-falls-stage, .bento-card, .tvd-upper-quote-card');

    cards.forEach(card => {
      card.classList.add('tilt-card-active');
      let rect = null;
      let targetRotX = 0;
      let targetRotY = 0;
      let currentRotX = 0;
      let currentRotY = 0;
      let pendingMx = 0;
      let pendingMy = 0;
      let hasPointer = false;
      let isTilting = false;

      const updateRect = () => {
        rect = card.getBoundingClientRect();
      };

      const animateTilt = () => {
        if (hasPointer) {
          card.style.setProperty('--mx', `${pendingMx}px`);
          card.style.setProperty('--my', `${pendingMy}px`);
          hasPointer = false;
        }

        const diffX = targetRotX - currentRotX;
        const diffY = targetRotY - currentRotY;

        if (Math.abs(diffX) < 0.03 && Math.abs(diffY) < 0.03) {
          currentRotX = targetRotX;
          currentRotY = targetRotY;
          if (targetRotX === 0 && targetRotY === 0) {
            card.style.transform = '';
          } else {
            card.style.transform = `perspective(900px) rotateX(${currentRotX.toFixed(2)}deg) rotateY(${currentRotY.toFixed(2)}deg)`;
          }
          isTilting = false;
          return;
        }

        currentRotX += diffX * 0.16;
        currentRotY += diffY * 0.16;
        card.style.transform = `perspective(900px) rotateX(${currentRotX.toFixed(2)}deg) rotateY(${currentRotY.toFixed(2)}deg)`;
        requestAnimationFrame(animateTilt);
      };

      card.addEventListener('mouseenter', () => {
        updateRect();
      }, { passive: true });

      card.addEventListener('mousemove', (e) => {
        if (!rect || rect.width === 0) updateRect();
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;

        pendingMx = Math.round(mouseX);
        pendingMy = Math.round(mouseY);
        hasPointer = true;

        const normX = (mouseX / Math.max(1, rect.width)) * 2 - 1;
        const normY = (mouseY / Math.max(1, rect.height)) * 2 - 1;
        targetRotY = normX * 2.4;
        targetRotX = -normY * 2.4;

        if (!isTilting) {
          isTilting = true;
          requestAnimationFrame(animateTilt);
        }
      }, { passive: true });

      card.addEventListener('mouseleave', () => {
        rect = null;
        targetRotX = 0;
        targetRotY = 0;
        if (!isTilting) {
          isTilting = true;
          requestAnimationFrame(animateTilt);
        }
      }, { passive: true });
    });
  }
  initMicroParallaxTilt();

  /* ---------------- 17. FEATURE 2: INTERACTIVE HACKER SHELL CLI (HISTORY + AUTOCOMPLETE) ---------------- */
  function initInteractiveHackerShell() {
    const input = document.getElementById('hacker-shell-input');
    const btnExec = document.getElementById('btn-shell-exec');
    const feed = document.getElementById('hacker-feed-output');
    const chips = document.querySelectorAll('.shell-chip');

    if (!input || !feed) return;

    const history = [];
    let historyPtr = -1;
    const cmdList = [
      'help', 'neofetch', 'skills', 'projects', 'repos', 'whoami', 'gta', 'coven',
      'bourbon', 'ring', 'qr', 'secret', '1864', 'ripper', 'daylight',
      'silence', 'rain', 'ping', 'decrypt', 'journal', 'compel', 'discord', 'github', 'clear'
    ];

    const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

    function appendOutput(html) {
      const wrap = document.createElement('div');
      wrap.innerHTML = html;
      while (wrap.firstElementChild) {
        feed.appendChild(wrap.firstElementChild);
      }
      while (feed.children.length > 60) {
        feed.firstElementChild.remove();
      }
      feed.scrollTop = feed.scrollHeight;
    }

    function executeShellCommand(rawCmd) {
      const cleaned = rawCmd.trim();
      const cmd = cleaned.toLowerCase().split(/\s+/)[0];
      if (!cmd) return;

      history.push(cleaned);
      historyPtr = history.length;

      if (cmd === 'clear' || cmd === 'cls') {
        feed.innerHTML = '<div class="feed-line line-header">// [TERMINAL CLEARED: AWAITING COMMAND]</div><div class="feed-line">&gt; Type "help", "neofetch", "skills", "ripper", or press Tab</div>';
        input.value = '';
        return;
      }

      let outputHtml = `<div class="feed-line line-cmd"><span style="color:var(--pro-accent);">$</span> ${esc(cleaned)}</div>`;

      switch (cmd) {
        case 'neofetch':
          outputHtml += `
            <div class="feed-line line-ruby">// [NEOFETCH // 0xPOSTYZX]</div>
            <div class="feed-line" style="font-family: monospace; white-space: pre; line-height: 1.3; color: #fecdd3;">  /\\        OS: Arch Linux x86_64 // Mystic Falls Kernel
 /  \\       Host: Salvatore Cyberdeck (1864 Heritage)
/\\   \\      WM: Hyprland (Nocturne Pro Edition)
/      \\     Shell: zsh 5.9 (Ripper Protocol)</div>
            <div class="feed-line line-highlight">&gt; STACK: C++, Python, Reverse Eng, WebGL2, Audio FFT</div>
          `;
          break;

        case 'whoami':
          outputHtml += `
            <div class="feed-line line-header">// [OPERATIVE IDENTITY: 0xPOSTYZX]</div>
            <div class="feed-line line-highlight">&gt; USER: postyzx [UID: 0x1864_NOCTURNE]</div>
            <div class="feed-line">&gt; ROLE: IT Student • Cybersecurity Researcher • Nightwalker</div>
            <div class="feed-line line-ruby">&gt; STATUS: ONLINE [NIGHT CYCLE] • Salvatore Syndicate</div>
          `;
          break;

        case 'skills':
          outputHtml += `
            <div class="feed-line line-header">// [TACTICAL ARSENAL &amp; PROFICIENCY]</div>
            <div class="feed-line">&gt; [CYBERSECURITY]       ████████████████░░ 88%</div>
            <div class="feed-line">&gt; [PYTHON EXPLOIT]      ███████████████░░░ 85%</div>
            <div class="feed-line">&gt; [C++ / KERNEL]        ██████████████░░░░ 80%</div>
            <div class="feed-line">&gt; [ARCH LINUX / BASH]   ██████████████████ 95%</div>
            <div class="feed-line line-ruby">&gt; [MYSTIC FALLS LORE]   ██████████████████ 100%</div>
          `;
          break;

        case 'coven':
          outputHtml += `
            <div class="feed-line line-header">// [MYSTIC FALLS SALVATORE COVEN NETWORK]</div>
            <div class="feed-line line-ruby">&gt; 1864 BOARDING HOUSE: 127.0.0.1 (ONLINE)</div>
            <div class="feed-line">&gt; DAYLIGHT ENCHANTMENT: Emily Bennett Lapis Lazuli</div>
            <div class="feed-line line-highlight">&gt; SIGNATURE: WebCrypto SHA-256 Salvatore Keystream</div>
          `;
          break;

        case 'gta':
        case 'server':
        case 'grand-v':
        case 'discord-server': {
          const liveM = window.liveGtaStats ? window.liveGtaStats.members : '5,600+';
          const liveO = window.liveGtaStats ? window.liveGtaStats.online : '150+';
          outputHtml += `
            <div class="feed-line line-header">// [COMMUNITY UPLINK // GRAND-V-MOBILE]</div>
            <div class="feed-line line-emerald">&gt; SERVER: Grand-V-Mobile (Grand Theft Auto V Legacy)</div>
            <div class="feed-line line-highlight">&gt; ACTIVE OPERATIVES: ${liveM} Members • ${liveO} Online</div>
            <div class="feed-line line-ruby">&gt; INVITE: <a href="https://discord.gg/cshwsKpP5" target="_blank" rel="noopener noreferrer" style="color:#38bdf8; text-decoration:underline;">discord.gg/cshwsKpP5</a></div>
          `;
          break;
        }

        case 'bourbon':
          outputHtml += `
            <div class="feed-line line-ruby">// [DAMON SALVATORE TUMBLER]</div>
            <div class="feed-line line-highlight">&gt; Poured a crystal glass of bourbon. Cheers, brother.</div>
          `;
          if (window.cyberAudio && window.cyberAudio.playBourbonSound) window.cyberAudio.playBourbonSound();
          break;

        case 'ripper':
          if (window.toggleHumanitySwitch) window.toggleHumanitySwitch(false);
          outputHtml += `<div class="feed-line line-ruby">&gt; HUMANITY OFF: RIPPER MODE ENGAGED</div>`;
          break;

        case 'daylight':
          if (window.toggleHumanitySwitch) window.toggleHumanitySwitch(true);
          outputHtml += `<div class="feed-line line-highlight">&gt; SALVATORE DAYLIGHT RING RESTORED</div>`;
          break;

        case 'silence':
        case 'music':
          if (window.cyberAudio) window.cyberAudio.toggleBGM();
          outputHtml += `<div class="feed-line line-highlight">&gt; TOGGLED SOUNDTRACK: Depeche Mode — Enjoy The Silence</div>`;
          break;

        case 'rain':
          if (window.matrixEngine) window.matrixEngine.toggle();
          outputHtml += `<div class="feed-line line-highlight">&gt; JAPANESE KANJI RAINFALL TOGGLED</div>`;
          break;

        case 'ping': {
          const ms = (Math.random() * 0.35 + 0.11).toFixed(2);
          outputHtml += `<div class="feed-line line-emerald">&gt; 64 bytes from 1864.salvatore.coven: time=${ms}ms [0% LOSS]</div>`;
          if (window.cyberAudio) window.cyberAudio.playSpeedSound();
          break;
        }

        case 'decrypt':
          outputHtml += `<div class="feed-line line-ruby">&gt; DECRYPTED: “Eternity is a long time... but with you, it will never be long enough.”</div>`;
          if (window.cyberAudio) window.cyberAudio.playChimeSound();
          break;

        case 'journal':
          if (window.openJournalModal) window.openJournalModal();
          outputHtml += `<div class="feed-line line-highlight">&gt; Opened Stefan Salvatore’s 1864 Leather Journal.</div>`;
          break;

        case 'compel':
          if (window.openCompulsionModal) window.openCompulsionModal();
          outputHtml += `<div class="feed-line line-ruby">&gt; Mind Compulsion Protocol active.</div>`;
          break;

        case 'discord':
          navigator.clipboard?.writeText('postyzx').catch(() => { });
          if (window.showToast) window.showToast('DISCORD: "postyzx" COPIED!');
          outputHtml += `<div class="feed-line line-emerald">&gt; Copied Discord handle: <strong>postyzx</strong></div>`;
          break;

        case 'github':
          window.open('https://github.com/postyzx', '_blank', 'noopener,noreferrer');
          outputHtml += `<div class="feed-line line-highlight">&gt; Launching github.com/postyzx...</div>`;
          break;

        case 'projects':
        case 'repos':
          if (window.switchCyberdeckTab) window.switchCyberdeckTab('projects');
          outputHtml += `<div class="feed-line line-emerald">&gt; Switched Cyberdeck to LIVE PROJECTS (@postyzx).</div>`;
          break;

        case 'ring':
        case 'ruby':
          if (window.openRingModal) window.openRingModal();
          outputHtml += `<div class="feed-line line-highlight">&gt; Launched 3D Salvatore Daylight Ring &amp; Blood Ruby Inspector.</div>`;
          break;

        case 'qr':
        case 'share':
          if (window.openQRShareCard) window.openQRShareCard();
          outputHtml += `<div class="feed-line line-emerald">&gt; Rendered Obsidian QR Share Card in Uplink Portal.</div>`;
          break;

        case 'secret':
        case '1864':
        case 'vault':
          if (window.unlockSalvatoreVault) window.unlockSalvatoreVault();
          outputHtml += `<div class="feed-line line-ruby">&gt; SEQUENCE [1864] ACCEPTED — UNLOCKING SALVATORE VAULT...</div>`;
          break;

        case 'help':
          outputHtml += `
            <div class="feed-line line-header">// [AVAILABLE COMMANDS — TAB TO AUTOCOMPLETE]</div>
            <div class="feed-line">&gt; <strong>neofetch</strong> • <strong>projects</strong> • <strong>skills</strong> • <strong>whoami</strong> • <strong>gta</strong> • <strong>ping</strong></div>
            <div class="feed-line">&gt; <strong>ring</strong> • <strong>qr</strong> • <strong>secret</strong> • <strong>ripper</strong> • <strong>daylight</strong> • <strong>silence</strong></div>
            <div class="feed-line">&gt; <strong>journal</strong> • <strong>compel</strong> • <strong>bourbon</strong> • <strong>rain</strong> • <strong>discord</strong> • <strong>clear</strong></div>
          `;
          break;

        default:
          outputHtml += `<div class="feed-line line-ruby">&gt; Unknown directive "${esc(cmd)}". Type <strong>help</strong> for commands.</div>`;
          break;
      }

      appendOutput(outputHtml);
      input.value = '';
    }

    if (btnExec) {
      btnExec.addEventListener('click', () => executeShellCommand(input.value));
    }

    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        executeShellCommand(input.value);
      } else if (e.key === 'ArrowUp') {
        if (history.length > 0 && historyPtr > 0) {
          e.preventDefault();
          historyPtr--;
          input.value = history[historyPtr];
        }
      } else if (e.key === 'ArrowDown') {
        if (historyPtr < history.length - 1) {
          e.preventDefault();
          historyPtr++;
          input.value = history[historyPtr];
        } else {
          historyPtr = history.length;
          input.value = '';
        }
      } else if (e.key === 'Tab') {
        const prefix = input.value.trim().toLowerCase();
        if (prefix) {
          const match = cmdList.find(c => c.startsWith(prefix));
          if (match) {
            e.preventDefault();
            input.value = match;
          }
        }
      }
    });

    chips.forEach(chip => {
      chip.addEventListener('click', () => {
        const cmd = chip.getAttribute('data-cmd');
        if (cmd) executeShellCommand(cmd);
      });
    });
  }
  initInteractiveHackerShell();


  /* ---------------- 19. FEATURE 3: VAMPIRE COMPULSION MODAL ---------------- */
  function initCompulsionModal() {
    const modal = document.getElementById('compulsion-modal');
    const btnOpen = document.getElementById('btn-vampire-compulsion');
    const btnResist = document.getElementById('btn-resist-compulsion');

    if (!modal) return;

    function openModal() {
      modal.removeAttribute('hidden');
      document.body.style.overflow = 'hidden';
      syncBackgroundActivity();
      if (window.cyberAudio && window.cyberAudio.playHeartbeatSound) {
        window.cyberAudio.playHeartbeatSound();
      }
    }

    function closeModal() {
      modal.setAttribute('hidden', '');
      document.body.style.overflow = '';
      syncBackgroundActivity();
    }

    window.openCompulsionModal = openModal;

    if (btnOpen) btnOpen.addEventListener('click', (e) => {
      e.stopPropagation();
      openModal();
    });

    if (btnResist) btnResist.addEventListener('click', () => {
      closeModal();
      if (window.showToast) window.showToast('🌿 VERVAIN DETECTED: COMPULSION BROKEN');
    });

    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !modal.hasAttribute('hidden')) {
        closeModal();
      }
    });
  }
  initCompulsionModal();


  /* ---------------- 20. FEATURE 6: STEFAN'S 1864 LEATHER JOURNAL MODAL ---------------- */
  function initJournalModal() {
    const modal = document.getElementById('journal-modal');
    const btnOpen = document.getElementById('btn-open-journal');
    const btnClose = document.getElementById('btn-close-journal');

    if (!modal) return;

    function openModal() {
      modal.removeAttribute('hidden');
      document.body.style.overflow = 'hidden';
      syncBackgroundActivity();
      if (window.cyberAudio && window.cyberAudio.playClickSound) {
        window.cyberAudio.playClickSound();
      }
    }

    function closeModal() {
      modal.setAttribute('hidden', '');
      document.body.style.overflow = '';
      syncBackgroundActivity();
    }

    window.openJournalModal = openModal;

    if (btnOpen) btnOpen.addEventListener('click', (e) => {
      e.stopPropagation();
      openModal();
    });

    if (btnClose) btnClose.addEventListener('click', closeModal);

    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !modal.hasAttribute('hidden')) {
        closeModal();
      }
    });

    // Multi-Entry 1864 Leather Journal Switcher
    const entries = [
      {
        date: '// SEPTEMBER 25, 1864 — MYSTIC FALLS, VA',
        lines: [
          '“For over a century, I’ve lived in secret. Hiding in the shadows, alone in the world. Until now. I know the risk, but I had to know her.”',
          '“Damon is back. He promised me an eternity of misery... but I know his code better than he thinks. In the dark, all we have are our routines, our daylight rings, and the quiet rhythm of compiling at midnight.”'
        ]
      },
      {
        date: '// OCTOBER 14, 1864 — SALVATORE BOARDING HOUSE',
        lines: [
          '“Every midnight repeats the same loop: cold iron gates, velvet fog, and a mind tuned to catch what everyone else scrolls past.”',
          '“Whether written in ink or compiled machine code, craft belongs to whoever refuses to cut corners when nobody is watching.”'
        ]
      },
      {
        date: '// NOVEMBER 02, 1864 — EMILY BENNETT’S LAPIS RING',
        lines: [
          '“The Lapis Lazuli daylight ring does not erase what we are—it lets us walk cleanly between both worlds without burning.”',
          '“Humanity is a choice renewed every dawn. Flip the switch, and the Ripper remembers everything you locked away.”'
        ]
      }
    ];
    const jTabs = modal.querySelectorAll('.journal-tab-btn[data-jentry]');
    const jDate = document.getElementById('journal-entry-date');
    const jBody = document.getElementById('journal-entry-paragraphs');

    jTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const idx = parseInt(tab.getAttribute('data-jentry') || '0', 10);
        const entry = entries[idx] || entries[0];
        jTabs.forEach(t => t.classList.toggle('active', t === tab));
        if (jDate) jDate.textContent = entry.date;
        if (jBody) {
          jBody.innerHTML = entry.lines.map(p => `<p class="journal-entry-text">${p}</p>`).join('');
        }
        if (window.cyberAudio) window.cyberAudio.playClickSound();
      });
    });
  }
  initJournalModal();


  /* ---------------- 21. FEATURE 5: REAL WEB AUDIO FFT SPECTRUM VISUALIZER + SCRUBBER ---------------- */
  function initAudioSpectrumVisualizer() {
    const canvas = document.getElementById('audio-visualizer-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const progressRail = document.getElementById('capsule-progress-rail');
    if (progressRail) {
      progressRail.addEventListener('click', (e) => {
        e.stopPropagation();
        const rect = progressRail.getBoundingClientRect();
        const pct = (e.clientX - rect.left) / Math.max(1, rect.width);
        if (window.cyberAudio && window.cyberAudio.seekPercent) {
          window.cyberAudio.seekPercent(pct);
        }
      });
    }

    const barCount = 14;
    const barWidth = 5;
    const gap = 3;
    const heights = new Array(barCount).fill(3);
    let animId = null;
    let isLoopRunning = false;

    const daylightGrad = ctx.createLinearGradient(0, canvas.height, 0, 0);
    daylightGrad.addColorStop(0, '#0284c7');
    daylightGrad.addColorStop(0.7, '#00f0ff');
    daylightGrad.addColorStop(1, '#ffffff');

    const crimsonGrad = ctx.createLinearGradient(0, canvas.height, 0, 0);
    crimsonGrad.addColorStop(0, '#881337');
    crimsonGrad.addColorStop(0.7, '#ff003c');
    crimsonGrad.addColorStop(1, '#ffffff');

    const medallionEl = document.getElementById('portrait-medallion');
    const crestHaloEl = medallionEl ? medallionEl.querySelector('.crest-halo') : null;
    const crestWrapEl = medallionEl ? medallionEl.querySelector('.crest-svg-wrap') : null;
    let smoothBass = 0;
    let lastBarDraw = 0;

    function resetMedallionPulse() {
      smoothBass = 0;
      if (crestHaloEl) {
        crestHaloEl.style.transform = '';
        crestHaloEl.style.opacity = '';
      }
      if (crestWrapEl) {
        crestWrapEl.style.transform = '';
      }
    }

    function drawIdleBars() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const isDaylight = document.documentElement.getAttribute('data-aura') === 'daylight';
      ctx.fillStyle = isDaylight ? daylightGrad : crimsonGrad;
      for (let i = 0; i < barCount; i++) {
        const x = i * (barWidth + gap) + 8;
        ctx.fillRect(x, canvas.height - 3, barWidth, 3);
      }
      resetMedallionPulse();
    }

    function renderBars(now = performance.now()) {
      const isPlaying = window.cyberAudio && window.cyberAudio.isPlaying;

      if (!isPlaying) {
        drawIdleBars();
        isLoopRunning = false;
        animId = null;
        return;
      }

      animId = requestAnimationFrame(renderBars);

      // Cap spectrum + bass pulse to ~30 FPS and skip when tab is hidden
      if (document.hidden || (now - lastBarDraw) < 33) return;
      lastBarDraw = now;

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const isDaylight = document.documentElement.getAttribute('data-aura') === 'daylight';
      const colorGrad = isDaylight ? daylightGrad : crimsonGrad;
      ctx.fillStyle = colorGrad;

      const fft = window.cyberAudio && window.cyberAudio.getFrequencyData
        ? window.cyberAudio.getFrequencyData()
        : null;

      let energySum = 0;
      let bassRaw = 0;

      for (let i = 0; i < barCount; i++) {
        let target;
        if (fft) {
          const bin = Math.min(fft.length - 1, i + 1);
          const norm = fft[bin] / 255;
          energySum += norm;
          if (i < 4) bassRaw += norm;
          target = Math.max(3, norm * (canvas.height - 2));
        } else {
          const t = now * 0.0045;
          const wave = Math.abs(Math.sin(t + i * 0.58) * Math.cos(t * 0.62 - i * 0.3));
          energySum += wave * 0.65;
          if (i < 4) bassRaw += Math.pow(Math.abs(Math.sin(now * 0.0059)), 3) * 0.85;
          target = 3 + wave * (canvas.height - 5);
        }

        heights[i] += (target - heights[i]) * 0.38;

        const x = i * (barWidth + gap) + 8;
        const h = Math.max(2, heights[i]);
        const y = canvas.height - h;

        ctx.fillRect(x, y, barWidth, h);

        if (h > 6) {
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(x, y, barWidth, 1.5);
          ctx.fillStyle = colorGrad;
        }
      }

      // Direct GPU-composited transform/opacity bass pulse (zero CSS variable subtree recalc)
      const bassNorm = Math.min(1, (bassRaw / 4) * 1.35);
      smoothBass += (bassNorm - smoothBass) * (bassNorm > smoothBass ? 0.48 : 0.2);
      if (crestHaloEl) {
        crestHaloEl.style.transform = `scale(${(1 + smoothBass * 0.18).toFixed(3)})`;
        crestHaloEl.style.opacity = (0.34 + smoothBass * 0.58).toFixed(3);
      }
      if (crestWrapEl) {
        crestWrapEl.style.transform = `scale(${(1 + smoothBass * 0.055).toFixed(3)})`;
      }

      if (window.nocturneMist && window.nocturneMist.setAudioEnergy) {
        window.nocturneMist.setAudioEnergy(Math.min(1, (energySum / barCount) * 1.45));
      }
    }

    window.startVisualizer = function () {
      if (!isLoopRunning) {
        isLoopRunning = true;
        lastBarDraw = 0;
        renderBars();
      }
    };

    window.stopVisualizer = function () {
      if (animId) {
        cancelAnimationFrame(animId);
        animId = null;
      }
      isLoopRunning = false;
      drawIdleBars();
    };

    drawIdleBars();
  }
  initAudioSpectrumVisualizer();

  /* ---------------- 22. SUBTLE FINE-POINTER RETICLE (ZERO-IDLE rAF) ---------------- */
  (function initCursorReticle() {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const reticle = document.getElementById('cursor-reticle');
    if (!reticle) return;

    let rx = -100, ry = -100, tx = -100, ty = -100, visible = false, rafId = null;
    let lastTarget = null;

    const tick = () => {
      const dx = tx - rx;
      const dy = ty - ry;
      if (Math.abs(dx) < 0.3 && Math.abs(dy) < 0.3) {
        rx = tx;
        ry = ty;
        reticle.style.transform = `translate3d(${rx.toFixed(1)}px, ${ry.toFixed(1)}px, 0)`;
        rafId = null;
        return;
      }
      rx += dx * 0.28;
      ry += dy * 0.28;
      reticle.style.transform = `translate3d(${rx.toFixed(1)}px, ${ry.toFixed(1)}px, 0)`;
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', (e) => {
      tx = e.clientX;
      ty = e.clientY;
      if (!visible) {
        visible = true;
        rx = tx;
        ry = ty;
        reticle.style.transform = `translate3d(${rx.toFixed(1)}px, ${ry.toFixed(1)}px, 0)`;
        reticle.classList.add('visible');
      }
      if (e.target !== lastTarget) {
        lastTarget = e.target;
        const isInteractive = e.target.closest('a, button, [role="button"], input, .cmd-item, .capsule-progress-rail');
        reticle.classList.toggle('hovering', Boolean(isInteractive));
      }
      if (!rafId) {
        rafId = requestAnimationFrame(tick);
      }
    }, { passive: true });

    document.addEventListener('pointerleave', () => {
      visible = false;
      lastTarget = null;
      reticle.classList.remove('visible');
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    });
  })();

  /* ---------------- 23. LIVE SYNCED LYRICS WHISPER BAR (ENJOY THE SILENCE) ---------------- */
  (function initSyncedLyricsWhisper() {
    const audioEl = document.getElementById('bgm-audio');
    const bar = document.getElementById('lyrics-whisper-bar');
    const textEl = document.getElementById('lyrics-whisper-text');
    if (!audioEl || !bar || !textEl) return;

    const cues = [
      { t: 0, text: '— Mystic Falls Nocturne // Darkwave Intro —' },
      { t: 16.8, text: '— Iconic Synth & Guitar Riff // Enjoy The Silence —' },
      { t: 33.0, text: '“Words like violence, break the silence…”' },
      { t: 49.5, text: '“Painful to me, pierce right through me…”' },
      { t: 65.5, text: '“All I ever wanted, all I ever needed, is here in my arms…”' },
      { t: 80.5, text: '“Words are very unnecessary — they can only do harm…”' },
      { t: 98.0, text: '— Velvet Darkwave Interlude —' },
      { t: 114.5, text: '“Vows are spoken, to be broken…”' },
      { t: 131.5, text: '“Feelings are intense, words are trivial…”' },
      { t: 147.5, text: '“All I ever wanted, all I ever needed, is here in my arms…”' },
      { t: 163.0, text: '“Words are very unnecessary — they can only do harm…”' },
      { t: 181.0, text: '— Midnight Synth Drift // 1864 —' },
      { t: 212.5, text: '“All I ever wanted, all I ever needed, is here in my arms…”' },
      { t: 244.0, text: '“Enjoy the silence…”' }
    ];

    let activeIdx = -1;

    function updateLyric() {
      if (audioEl.paused || audioEl.muted) {
        bar.classList.remove('live-lyric');
        return;
      }
      bar.classList.add('live-lyric');
      const nowT = audioEl.currentTime || 0;
      let idx = 0;
      for (let i = cues.length - 1; i >= 0; i--) {
        if (nowT >= cues[i].t) { idx = i; break; }
      }
      if (idx !== activeIdx) {
        activeIdx = idx;
        textEl.classList.add('fading');
        setTimeout(() => {
          textEl.textContent = cues[idx].text;
          textEl.classList.remove('fading');
        }, 200);
      }
    }

    audioEl.addEventListener('timeupdate', updateLyric);
    audioEl.addEventListener('play', updateLyric);
    audioEl.addEventListener('pause', () => bar.classList.remove('live-lyric'));
  })();

  /* ---------------- 24. REAL LIVE DISCORD INVITE TELEMETRY (cshwsKpP5) ---------------- */
  (function initLiveDiscordTelemetry() {
    const CACHE_KEY = 'postyzx_discord_cshwsKpP5_v1';
    const cardBadge = document.getElementById('gta-live-count');
    const modalBadge = document.getElementById('gta-modal-live-count');

    function applyCounts(members, online) {
      if (!members) return;
      const mFmt = Number(members).toLocaleString();
      const oFmt = Number(online || 0).toLocaleString();
      window.liveGtaStats = { members: mFmt, online: oFmt };
      if (cardBadge) cardBadge.textContent = `${mFmt} MEMBERS // ${oFmt} ONLINE`;
      if (modalBadge) modalBadge.textContent = `${mFmt} MEMBERS • ${oFmt} ONLINE`;
    }

    try {
      const cached = JSON.parse(sessionStorage.getItem(CACHE_KEY) || 'null');
      if (cached && (Date.now() - cached.ts < 180000)) {
        applyCounts(cached.members, cached.online);
        return;
      }
    } catch (_) {}

    fetch('https://discord.com/api/v10/invites/cshwsKpP5?with_counts=true')
      .then(r => (r.ok ? r.json() : null))
      .then(data => {
        if (data && data.approximate_member_count) {
          applyCounts(data.approximate_member_count, data.approximate_presence_count);
          try {
            sessionStorage.setItem(CACHE_KEY, JSON.stringify({
              ts: Date.now(),
              members: data.approximate_member_count,
              online: data.approximate_presence_count
            }));
          } catch (_) {}
        }
      })
      .catch(() => {});
  })();

  /* ---------------- 25. REAL BUILT PROJECTS + LIVE EMBEDDED APP INSPECTOR MODAL ---------------- */
  (function initLiveGitHubProjects() {
    const tabBtns = document.querySelectorAll('.deck-tab-btn[data-decktab]');
    const filterBtns = document.querySelectorAll('.proj-filter-btn[data-pfilter]');
    const paneTerminal = document.getElementById('deck-pane-terminal');
    const paneProjects = document.getElementById('deck-pane-projects');
    const reposList = document.getElementById('gh-repos-list');
    const statsSummary = document.getElementById('gh-stats-summary');
    const countPill = document.getElementById('github-repo-count');

    const projModal = document.getElementById('project-detail-modal');
    const btnCloseProj = document.getElementById('btn-close-project');
    const projKicker = document.getElementById('proj-modal-kicker');
    const projTitle = document.getElementById('proj-modal-title');
    const projSub = document.getElementById('proj-modal-sub');
    const projStatus = document.getElementById('proj-modal-status');
    const projDesc = document.getElementById('proj-modal-desc');
    const projHighlights = document.getElementById('proj-modal-highlights');
    const projTags = document.getElementById('proj-modal-tags');
    const btnProjPrimary = document.getElementById('btn-proj-primary');
    const btnProjGithub = document.getElementById('btn-proj-github');
    const btnFullLink = document.getElementById('btn-proj-fullscreen');
    const btnViewLive = document.getElementById('btn-pview-live');
    const btnViewSpecs = document.getElementById('btn-pview-specs');
    const paneLive = document.getElementById('proj-pane-live');
    const paneSpecs = document.getElementById('proj-pane-specs');
    const liveIframe = document.getElementById('proj-live-iframe');
    const switchBtns = document.querySelectorAll('.pswitch-btn[data-openproj]');

    if (!paneTerminal || !paneProjects || !reposList) return;

    const escHtml = (s) => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

    const realProjects = [
      {
        id: 'aegis-bin',
        index: '01',
        name: 'aegis-bin',
        subtitle: 'Client-Side PE32+, ELF64, Hex & Entropy Analyzer',
        category: 'security',
        lang: 'JS / Binary',
        status: 'LIVE APP',
        statusTone: 'emerald',
        appPath: 'projects/aegis-bin/index.html',
        desc: 'Real working browser binary inspector—drag & drop any file or load built-in PE32+/ELF64 samples to inspect headers, section tables, Shannon entropy, hex dump, ASCII strings & SHA-256.',
        highlights: [
          'Parses real Windows PE32+ & Linux ELF64 section headers using DataView & ArrayBuffer.',
          'Computes live Shannon entropy (0–8 bits/byte) with a 256-byte distribution visualizer.',
          '100% client-side WebCrypto SHA-256/SHA-1 hashing, live Hex/ASCII viewer & string search.'
        ],
        stack: ['PE32+ / ELF64', 'Shannon Entropy', 'Hex Viewer', 'WebCrypto SHA-256'],
        url: 'https://github.com/postyzx/aegis-bin'
      },
      {
        id: 'cipher-forge',
        index: '02',
        name: 'cipher-forge',
        subtitle: 'AES-256-GCM & Cryptographic Workbench',
        category: 'security',
        lang: 'WebCrypto',
        status: 'LIVE APP',
        statusTone: 'emerald',
        appPath: 'projects/cipher-forge/index.html',
        desc: 'Full authenticated encryption suite powered by native SubtleCrypto—AES-256-GCM with 250k-round PBKDF2-SHA256, live SHA-256/512/HMAC signing & CSPRNG key entropy generator.',
        highlights: [
          'True AES-256-GCM authenticated encryption with random 16B salt + 12B IV + 128-bit GCM tag.',
          'Real-time SHA-256, SHA-512, and HMAC-SHA256 digest generation as you type.',
          'CSPRNG password & raw 256-bit hex key lab with cryptographic bit-entropy calculation.'
        ],
        stack: ['AES-256-GCM', 'PBKDF2 250K', 'HMAC-SHA256', 'CSPRNG'],
        url: 'https://github.com/postyzx/cipher-forge'
      },
      {
        id: 'synth-noir',
        index: '03',
        name: 'synth-noir',
        subtitle: 'Darkwave 16-Step Sequencer & C-Minor Web Synth',
        category: 'web',
        lang: 'Web Audio',
        status: 'LIVE SYNTH',
        statusTone: 'emerald',
        appPath: 'projects/synth-noir/index.html',
        pauseBgm: true,
        desc: 'Playable darkwave drum machine & C-minor synthesizer—4-track 16-step sequencer, live low-pass filter cutoff, computer keyboard synth (A–K), 3 presets & live oscilloscope.',
        highlights: [
          'Zero-sample procedural Web Audio synthesis for Kick, Snare, Hi-Hat, Bass & Saw/Sub Lead.',
          'Interactive 16-step grid with Mystic 1864, Darkwave 80s & Ripper Pulse presets.',
          'Real-time Canvas oscilloscope driven directly by AnalyserNode time-domain data.'
        ],
        stack: ['Web Audio API', '16-Step Grid', 'Oscilloscope', 'Lowpass Filter'],
        url: 'https://github.com/postyzx/synth-noir'
      },
      {
        id: 'grand-v-hub',
        index: '04',
        name: 'grand-v-hub',
        subtitle: 'Grand-V-Mobile Community & Driver Portal',
        category: 'community',
        lang: 'Live Web',
        status: '5,600+ LIVE',
        statusTone: 'emerald',
        appPath: 'projects/grand-v-hub/index.html',
        desc: 'Standalone GTA V Legacy optimization portal—live Discord API member counts, filterable Mesa Turnip & Mali GPU driver matrix, and interactive settings.xml FPS preset builder.',
        highlights: [
          'Live Discord Invite API integration displaying real member & online telemetry.',
          'Filterable Adreno / Mali driver compatibility table for GTA V Legacy builds.',
          'Interactive settings.xml FPS preset generator with 1-click clipboard copy.'
        ],
        stack: ['Discord API', 'Driver Matrix', 'FPS Configurator', 'GTA V Legacy'],
        url: 'https://discord.gg/cshwsKpP5'
      }
    ];

    let activeFilter = 'all';
    let currentModalProject = null;

    function setInspectorView(mode) {
      const showLive = mode === 'live';
      if (btnViewLive) btnViewLive.classList.toggle('active', showLive);
      if (btnViewSpecs) btnViewSpecs.classList.toggle('active', !showLive);
      if (paneLive) {
        if (showLive) paneLive.removeAttribute('hidden');
        else paneLive.setAttribute('hidden', '');
      }
      if (paneSpecs) {
        if (showLive) paneSpecs.setAttribute('hidden', '');
        else paneSpecs.removeAttribute('hidden');
      }
    }

    function openProjectModal(proj) {
      if (!projModal || !proj) return;
      currentModalProject = proj;

      // Pause background music cleanly if launching the interactive Darkwave Synth
      if (proj.pauseBgm && window.cyberAudio && window.cyberAudio.isPlaying) {
        window.cyberAudio.stop();
        window.showToast?.('BGM PAUSED FOR SYNTH-NOIR AUDIO');
      }

      if (projKicker) projKicker.textContent = `postyzx.root/${proj.appPath}`;
      if (projTitle) projTitle.textContent = proj.name;
      if (projSub) projSub.textContent = proj.subtitle;
      if (projStatus) {
        const liveLabel = (proj.id === 'grand-v-hub' && window.liveGtaStats)
          ? `${window.liveGtaStats.members} LIVE`
          : proj.status;
        projStatus.textContent = liveLabel;
      }
      if (projDesc) projDesc.textContent = proj.desc;
      if (projHighlights) {
        projHighlights.innerHTML = proj.highlights.map(h => `<li>${escHtml(h)}</li>`).join('');
      }
      if (projTags) {
        projTags.innerHTML = proj.stack.map(t => `<span>${escHtml(t)}</span>`).join('');
      }
      if (btnFullLink) btnFullLink.href = proj.appPath;
      if (btnProjGithub) {
        btnProjGithub.href = proj.url || 'https://github.com/postyzx';
        btnProjGithub.textContent = proj.id === 'grand-v-hub' ? 'JOIN DISCORD ↗' : 'GITHUB ↗';
      }

      switchBtns.forEach(b => b.classList.toggle('active', b.getAttribute('data-openproj') === proj.id));

      if (liveIframe) {
        liveIframe.src = proj.appPath;
      }
      setInspectorView('live');

      projModal.removeAttribute('hidden');
      document.body.style.overflow = 'hidden';
      syncBackgroundActivity();
      if (window.cyberAudio && !proj.pauseBgm) window.cyberAudio.playClickSound();
    }

    function closeProjectModal() {
      if (!projModal) return;
      projModal.setAttribute('hidden', '');
      document.body.style.overflow = '';
      if (liveIframe) liveIframe.src = 'about:blank';
      syncBackgroundActivity();
    }

    window.openLiveProject = (id) => {
      const target = realProjects.find(p => p.id === id) || realProjects[0];
      openProjectModal(target);
    };

    if (btnCloseProj) btnCloseProj.addEventListener('click', closeProjectModal);
    if (btnViewLive) btnViewLive.addEventListener('click', () => setInspectorView('live'));
    if (btnViewSpecs) btnViewSpecs.addEventListener('click', () => setInspectorView('specs'));
    if (btnProjPrimary) btnProjPrimary.addEventListener('click', () => setInspectorView('live'));

    switchBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const target = realProjects.find(p => p.id === btn.getAttribute('data-openproj'));
        if (target) openProjectModal(target);
      });
    });

    if (projModal) {
      projModal.addEventListener('click', (e) => { if (e.target === projModal) closeProjectModal(); });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !projModal.hasAttribute('hidden')) closeProjectModal();
      });
    }

    function renderProjects() {
      const filtered = activeFilter === 'all'
        ? realProjects
        : realProjects.filter(p => p.category === activeFilter);

      if (countPill) countPill.textContent = String(realProjects.length);
      if (statsSummary) statsSummary.textContent = `${filtered.length} LIVE APPS • INTERACTIVE`;

      reposList.innerHTML = filtered.map(proj => {
        const liveStatus = (proj.id === 'grand-v-hub' && window.liveGtaStats)
          ? `${window.liveGtaStats.members} LIVE`
          : proj.status;
        const chips = proj.stack.slice(0, 3).map(s => `<span>${escHtml(s)}</span>`).join('');
        return `
          <button type="button" class="gh-repo-item" data-proj-id="${escHtml(proj.id)}">
            <div class="gh-repo-top">
              <span class="gh-repo-name">${escHtml(proj.name)}</span>
              <span class="gh-repo-meta">
                <span class="gh-lang-badge">● ${escHtml(proj.lang)}</span>
                <span class="gh-status-pill emerald">${escHtml(liveStatus)}</span>
              </span>
            </div>
            <div class="gh-repo-desc">${escHtml(proj.desc)}</div>
            <div class="gh-repo-tags">
              <div class="gh-tag-chips">${chips}</div>
              <span class="gh-inspect-cue">LAUNCH LIVE →</span>
            </div>
          </button>
        `;
      }).join('');

      reposList.querySelectorAll('.gh-repo-item[data-proj-id]').forEach(btn => {
        btn.addEventListener('click', () => {
          const target = realProjects.find(p => p.id === btn.getAttribute('data-proj-id'));
          if (target) openProjectModal(target);
        });
      });
    }

    function switchDeckTab(mode) {
      const showProjects = mode === 'projects';
      tabBtns.forEach(btn => {
        const active = btn.getAttribute('data-decktab') === mode;
        btn.classList.toggle('active', active);
        btn.setAttribute('aria-selected', String(active));
      });
      if (showProjects) {
        paneTerminal.setAttribute('hidden', '');
        paneProjects.removeAttribute('hidden');
        renderProjects();
      } else {
        paneProjects.setAttribute('hidden', '');
        paneTerminal.removeAttribute('hidden');
      }
      if (window.cyberAudio) window.cyberAudio.playClickSound();
    }

    window.switchCyberdeckTab = switchDeckTab;

    tabBtns.forEach(btn => {
      btn.addEventListener('click', () => switchDeckTab(btn.getAttribute('data-decktab')));
    });

    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        activeFilter = btn.getAttribute('data-pfilter') || 'all';
        filterBtns.forEach(b => b.classList.toggle('active', b === btn));
        renderProjects();
        if (window.cyberAudio) window.cyberAudio.playClickSound();
      });
    });

    renderProjects();
  })();

  /* ---------------- 26. INTERACTIVE 3D SALVATORE DAYLIGHT RING MODAL ---------------- */
  (function initRingInspectorModal() {
    const modal = document.getElementById('ring-modal');
    const btnOpen = document.getElementById('btn-ring-inspector');
    const btnClose = document.getElementById('btn-close-ring');
    const btnRing = document.getElementById('btn-ring-mode-ring');
    const btnRuby = document.getElementById('btn-ring-mode-ruby');
    const btnFlipAura = document.getElementById('btn-ring-flip-aura');

    if (!modal) return;

    function openRing() {
      modal.removeAttribute('hidden');
      document.body.style.overflow = 'hidden';
      syncBackgroundActivity();
      if (window.salvatoreRing3D) window.salvatoreRing3D.start();
      if (window.cyberAudio) window.cyberAudio.playChimeSound();
    }

    function closeRing() {
      modal.setAttribute('hidden', '');
      document.body.style.overflow = '';
      if (window.salvatoreRing3D) window.salvatoreRing3D.stop();
      syncBackgroundActivity();
    }

    window.openRingModal = openRing;

    if (btnOpen) btnOpen.addEventListener('click', (e) => { e.stopPropagation(); openRing(); });
    if (btnClose) btnClose.addEventListener('click', closeRing);
    modal.addEventListener('click', (e) => { if (e.target === modal) closeRing(); });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !modal.hasAttribute('hidden')) closeRing();
    });

    if (btnRing) {
      btnRing.addEventListener('click', () => {
        btnRing.classList.add('active');
        btnRuby?.classList.remove('active');
        window.salvatoreRing3D?.setArtifact('ring');
      });
    }
    if (btnRuby) {
      btnRuby.addEventListener('click', () => {
        btnRuby.classList.add('active');
        btnRing?.classList.remove('active');
        window.salvatoreRing3D?.setArtifact('ruby');
      });
    }
    if (btnFlipAura) {
      btnFlipAura.addEventListener('click', () => {
        window.toggleHumanitySwitch?.();
      });
    }
  })();

  /* ---------------- 27. OBSIDIAN QR SHARE CARD DRAWER (INSIDE TRANSMISSION MODAL) ---------------- */
  (function initObsidianQRShare() {
    const btnToggle = document.getElementById('btn-toggle-qr');
    const drawer = document.getElementById('qr-share-drawer');
    const canvas = document.getElementById('qr-share-canvas');
    const urlLabel = document.getElementById('qr-drawer-url');
    const btnDownload = document.getElementById('btn-download-qr');
    const btnCopyUrl = document.getElementById('btn-copy-site-url');

    if (!btnToggle || !drawer || !canvas) return;

    function getShareUrl() {
      if (window.location.protocol === 'http:' || window.location.protocol === 'https:') {
        return window.location.href.split('#')[0];
      }
      return 'https://postyzx.vercel.app';
    }

    function renderQR() {
      const shareUrl = getShareUrl();
      if (urlLabel) urlLabel.textContent = shareUrl;
      if (window.nocturneQR) window.nocturneQR.render(canvas, shareUrl);
    }

    function toggleDrawer(forceOpen) {
      const open = typeof forceOpen === 'boolean' ? forceOpen : drawer.hasAttribute('hidden');
      if (open) {
        drawer.removeAttribute('hidden');
        btnToggle.classList.add('active');
        renderQR();
      } else {
        drawer.setAttribute('hidden', '');
        btnToggle.classList.remove('active');
      }
    }

    window.openQRShareCard = function () {
      if (window.openTransmissionModal) window.openTransmissionModal();
      toggleDrawer(true);
    };

    btnToggle.addEventListener('click', () => toggleDrawer());

    if (btnCopyUrl) {
      btnCopyUrl.addEventListener('click', () => {
        const u = getShareUrl();
        navigator.clipboard?.writeText(u).catch(() => {});
        window.showToast?.('PORTFOLIO URL COPIED!');
      });
    }

    if (btnDownload) {
      btnDownload.addEventListener('click', () => {
        renderQR();
        const exportCanvas = document.createElement('canvas');
        exportCanvas.width = 360;
        exportCanvas.height = 440;
        const ctx = exportCanvas.getContext('2d');
        ctx.fillStyle = '#070104';
        ctx.fillRect(0, 0, 360, 440);
        ctx.strokeStyle = '#ff0a44';
        ctx.lineWidth = 3;
        ctx.strokeRect(10, 10, 340, 420);

        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 20px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText('POSTYZX // 1864', 180, 48);

        ctx.drawImage(canvas, 60, 74, 240, 240);

        ctx.fillStyle = '#fda4af';
        ctx.font = 'bold 12px monospace';
        ctx.fillText('MYSTIC FALLS IMMORTAL NOCTURNE', 180, 352);
        ctx.fillStyle = '#94a3b8';
        ctx.font = '11px monospace';
        ctx.fillText(getShareUrl().slice(0, 38), 180, 378);
        ctx.fillStyle = '#ff4d6d';
        ctx.fillText('@postyzx • discord: postyzx', 180, 404);

        const link = document.createElement('a');
        link.download = 'postyzx-nocturne-qr.png';
        link.href = exportCanvas.toDataURL('image/png');
        link.click();
        window.showToast?.('OBSIDIAN QR CARD DOWNLOADED');
      });
    }
  })();

  /* ---------------- 28. HIDDEN 1864 SALVATORE VAULT MODAL ---------------- */
  (function initSalvatoreVaultModal() {
    const modal = document.getElementById('vault-1864-modal');
    const btnClose = document.getElementById('btn-close-vault');
    const btnCopySeal = document.getElementById('btn-vault-copy-seal');
    const btnRipper = document.getElementById('btn-vault-ripper');
    const sealEl = document.getElementById('vault-seal-hash');

    if (!modal) return;

    function closeVault() {
      modal.setAttribute('hidden', '');
      document.body.style.overflow = '';
      syncBackgroundActivity();
    }

    if (btnClose) btnClose.addEventListener('click', closeVault);
    modal.addEventListener('click', (e) => { if (e.target === modal) closeVault(); });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !modal.hasAttribute('hidden')) closeVault();
    });

    if (btnCopySeal) {
      btnCopySeal.addEventListener('click', () => {
        const seal = sealEl ? sealEl.textContent : '0x1864SALVATORE';
        navigator.clipboard?.writeText(seal).catch(() => {});
        window.showToast?.(`VAULT SEAL COPIED: ${seal.slice(0, 14)}…`);
      });
    }

    if (btnRipper) {
      btnRipper.addEventListener('click', () => {
        closeVault();
        window.toggleHumanitySwitch?.(false);
      });
    }
  })();

});
