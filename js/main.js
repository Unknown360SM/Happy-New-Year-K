import { CONFIG } from "./config.js";
import { getTimeRemaining } from "./countdown.js";
import { FireworksEngine } from "./fireworks.js";
import { SoundManager } from "./audio.js";
import {
  hydrateTexts,
  renderCountdown,
  showCelebrationView,
  setFinalMinuteMode,
  triggerFinalSecondPulse,
  updateSoundButton,
  getButtons
} from "./ui.js";

let celebrationStarted = false;
let timerId = null;
let activeTargetDate = CONFIG.targetDate;

hydrateTexts(CONFIG);

const sound = new SoundManager(CONFIG.audio);
const canvas = document.getElementById("fireworks");
const fireworks = new FireworksEngine(canvas, {
  ...CONFIG.fireworks,
  onLaunch: null
});

const { previewBtn, lastMinuteBtn, soundBtn } = getButtons();

function startCelebration() {
  if (celebrationStarted) return;
  celebrationStarted = true;
  if (timerId) clearInterval(timerId);
  showCelebrationView();
  fireworks.start();
  updateSoundButton(sound.enabled);
  sound.play();
}

function tick() {
  if (celebrationStarted) return;
  const remaining = getTimeRemaining(activeTargetDate);
  if (remaining.finished) {
    startCelebration();
    return;
  }

  const isFinalMinute =
    remaining.days === 0 &&
    remaining.hours === 0 &&
    remaining.minutes === 0;
  setFinalMinuteMode(isFinalMinute);
  if (isFinalMinute) {
    triggerFinalSecondPulse(remaining.seconds);
    if (remaining.seconds > 0) {
      sound.playTick(remaining.seconds);
    }
  }

  renderCountdown(remaining);
}

function startLastMinuteTest() {
  if (celebrationStarted) return;
  activeTargetDate = Date.now() + 59500;
  if (timerId) clearInterval(timerId);
  sound.unlock(true);
  tick();
  timerId = setInterval(tick, 1000);
}

previewBtn.addEventListener("click", startCelebration);
lastMinuteBtn.addEventListener("click", startLastMinuteTest);

soundBtn.addEventListener("click", () => {
  const enabled = sound.toggle();
  updateSoundButton(enabled);
});

document.addEventListener("click", (event) => {
  if (event.target.closest(".floating-controls")) return;
  if (!celebrationStarted) {
    sound.unlock();
  }
});

document.addEventListener("pointerdown", (event) => {
  if (event.target.closest(".floating-controls")) return;
  if (celebrationStarted) {
    fireworks.launch(event.clientX, event.clientY);
    if (sound.enabled && sound.audio.paused) {
      sound.play();
    }
  }
});

tick();
timerId = setInterval(tick, 1000);