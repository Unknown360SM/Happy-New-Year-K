import { padNumber } from "./countdown.js";

function createFlipUnit(unitName) {
  const el = document.querySelector(`[data-unit="${unitName}"]`);
  return {
    el,
    staticTop: el.querySelector(".static-top .digit"),
    staticBottom: el.querySelector(".static-bottom .digit"),
    flapTop: el.querySelector(".flap-top .digit"),
    flapBottom: el.querySelector(".flap-bottom .digit"),
    value: null,
    finishTimer: null
  };
}

const elements = {
  card: document.getElementById("main-card"),
  countdownView: document.getElementById("countdown-view"),
  celebrationView: document.getElementById("celebration-view"),
  previewBtn: document.getElementById("preview-btn"),
  lastMinuteBtn: document.getElementById("last-minute-btn"),
  soundBtn: document.getElementById("sound-btn"),

  countdownSubtitle: document.getElementById("countdown-subtitle"),
  countdownTitleText: document.getElementById("countdown-title-text"),
  countdownTitleEmoji: document.getElementById("countdown-title-emoji"),
  countdownIntro: document.getElementById("countdown-intro"),

  celebrationSubtitle: document.getElementById("celebration-subtitle"),
  celebrationTitleText: document.getElementById("celebration-title-text"),
  celebrationTitleEmoji: document.getElementById("celebration-title-emoji"),
  celebrationMessage: document.getElementById("celebration-message"),
  celebrationSignatureLabel: document.getElementById("celebration-signature-label"),
  celebrationSignature: document.getElementById("celebration-signature"),
  celebrationTapNote: document.getElementById("celebration-tap-note")
};

const flipUnits = {
  days: createFlipUnit("days"),
  hours: createFlipUnit("hours"),
  minutes: createFlipUnit("minutes"),
  seconds: createFlipUnit("seconds")
};

let lastPulseSecond = null;

function setHalfDigits(unit, value) {
  unit.staticTop.textContent = value;
  unit.staticBottom.textContent = value;
  unit.flapTop.textContent = value;
  unit.flapBottom.textContent = value;
}

// Drives the two-stage top/bottom split-flap fold only when the digit changes
function updateFlipUnit(unit, value) {
  const formatted = padNumber(value);
  if (unit.value === formatted) return;

  if (unit.value === null) {
    unit.value = formatted;
    setHalfDigits(unit, formatted);
    return;
  }

  const prev = unit.value;
  unit.value = formatted;

  if (unit.finishTimer) {
    clearTimeout(unit.finishTimer);
    unit.finishTimer = null;
  }

  unit.staticTop.textContent = formatted;
  unit.staticBottom.textContent = prev;
  unit.flapTop.textContent = prev;
  unit.flapBottom.textContent = formatted;

  unit.el.classList.remove("is-flipping");
  void unit.el.offsetWidth;
  unit.el.classList.add("is-flipping");

  unit.finishTimer = setTimeout(() => {
    setHalfDigits(unit, unit.value);
    unit.el.classList.remove("is-flipping");
    unit.finishTimer = null;
  }, 620);
}

export function hydrateTexts(config) {
  elements.countdownSubtitle.textContent = config.countdown.subtitle;
  elements.countdownTitleText.textContent = config.countdown.title;
  elements.countdownTitleEmoji.textContent = config.countdown.titleEmoji || "";
  elements.countdownIntro.textContent = config.countdown.intro;

  elements.celebrationSubtitle.textContent = config.celebration.subtitle;
  elements.celebrationTitleText.textContent = config.celebration.title;
  elements.celebrationTitleEmoji.textContent = config.celebration.titleEmoji || "";
  elements.celebrationMessage.textContent = config.celebration.message;
  elements.celebrationSignatureLabel.textContent = config.celebration.signatureLabel;
  elements.celebrationSignature.textContent = config.celebration.signature;
  elements.celebrationTapNote.textContent = config.celebration.tapNote;

  if (!config.showPreviewButton) {
    elements.previewBtn.classList.add("hidden");
    elements.lastMinuteBtn.classList.add("hidden");
  }
}

export function renderCountdown({ days, hours, minutes, seconds }) {
  updateFlipUnit(flipUnits.days, days);
  updateFlipUnit(flipUnits.hours, hours);
  updateFlipUnit(flipUnits.minutes, minutes);
  updateFlipUnit(flipUnits.seconds, seconds);
}

export function showCelebrationView() {
  elements.countdownView.classList.add("hidden");
  elements.celebrationView.classList.add("show");
  elements.previewBtn.classList.add("hidden");
  elements.lastMinuteBtn.classList.add("hidden");
  elements.soundBtn.classList.remove("hidden");

  elements.card.classList.remove("is-countdown", "is-final-minute", "pulse-tick");
  elements.card.classList.add("is-celebrating");
  lastPulseSecond = null;
}

export function setFinalMinuteMode(active) {
  elements.card.classList.toggle("is-final-minute", active);
}

// Pulses the card once per second during the final minute
export function triggerFinalSecondPulse(seconds) {
  if (lastPulseSecond === seconds) return;
  lastPulseSecond = seconds;

  elements.card.classList.remove("pulse-tick");
  void elements.card.offsetWidth;
  elements.card.classList.add("pulse-tick");
}

export function updateSoundButton(enabled) {
  elements.soundBtn.textContent = enabled ? "🔊 Sonido" : "🔇 Sonido";
}

export function getButtons() {
  return {
    previewBtn: elements.previewBtn,
    lastMinuteBtn: elements.lastMinuteBtn,
    soundBtn: elements.soundBtn
  };
}