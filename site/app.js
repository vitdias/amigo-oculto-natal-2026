"use strict";

// Chaves opacas geradas com fonte criptográfica; a associação é pública por ser um site estático.
const drawsByKey = Object.freeze({
  "JS4-lKCFkaZaKggpL-FrhlZL": Object.freeze({ giver: "Enza", recipient: "Lourdes" }),
  "_DZJaKQf55fbZt4KoMsI7EHg": Object.freeze({ giver: "Juliana", recipient: "Vitor 🇺🇸" }),
  "57vmC7zByiNmMk2zpN0Bt3Kz": Object.freeze({ giver: "Vitor", recipient: "Janete (mãe Gisele)" }),
  "CF-ok2JOoRgSL-a7H5ffK2yQ": Object.freeze({ giver: "Raisa", recipient: "Gisele" }),
  "cPvcnmlHzBmF1YUlHuPSJYwu": Object.freeze({ giver: "Marcinha", recipient: "Enza" }),
  "2tcLmZcgl_aUTqfeGhPj9uu7": Object.freeze({ giver: "Hely", recipient: "Marcinha" }),
  "-RgmpzIpd54WcA4nqGjQIIjP": Object.freeze({ giver: "Gisele", recipient: "Juliana" }),
  "4kY9ALNddj6CiXwZdKrFFz06": Object.freeze({ giver: "Lourdes", recipient: "Raisa" }),
  "TcjqB-YAlRkvv-xAbAqOlaMk": Object.freeze({ giver: "Vitor 🇺🇸", recipient: "Rosângela" }),
  "9GUKot1yq4ihoTIePoshdy3K": Object.freeze({ giver: "Rosângela", recipient: "Vitor" }),
  "5FtsV-w0wIyVEkvMtpPcfPGb": Object.freeze({ giver: "Renato", recipient: "Hely" }),
  "CGg05M1be8tUC9mfVCxZZiUh": Object.freeze({ giver: "Janete (mãe Gisele)", recipient: "Renato" })
});

const revealCard = document.querySelector("#reveal-card");
const scene = document.querySelector("#scene");
const present = document.querySelector("#present");
const santaVisual = document.querySelector("#santa-visual");
const intro = document.querySelector("#intro");
const invalidMessage = document.querySelector("#invalid-message");
const revealButton = document.querySelector("#reveal-button");
const result = document.querySelector("#result");
const resultName = document.querySelector("#result-name");
const littleNote = document.querySelector("#little-note");
const key = new URLSearchParams(window.location.search).get("chave");
const draw = key && Object.prototype.hasOwnProperty.call(drawsByKey, key)
  ? drawsByKey[key]
  : undefined;

if (draw) {
  revealButton.hidden = false;
  revealButton.addEventListener("click", () => {
    revealButton.disabled = true;

    const label = revealButton.querySelector(".button-label");
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const posterPath = "assets/papai-noel-poster.png";
    const visualPath = prefersReducedMotion ? posterPath : "assets/papai-noel.webp";

    label.textContent = "Abrindo o presente…";
    scene.classList.add("is-opening");

    const showDraw = () => {
      label.textContent = "Presente revelado";
      present.hidden = true;
      santaVisual.hidden = santaVisual.naturalWidth === 0;
      resultName.textContent = draw.recipient;
      result.hidden = false;
      revealCard.classList.add("has-revealed");
      scene.classList.add("is-revealed");
    };

    const showPosterFallback = () => {
      santaVisual.removeEventListener("error", showPosterFallback);
      santaVisual.removeEventListener("load", showDraw);
      santaVisual.addEventListener("load", showDraw, { once: true });
      santaVisual.addEventListener("error", showDraw, { once: true });
      santaVisual.src = posterPath;
    };

    santaVisual.addEventListener("load", showDraw, { once: true });
    if (prefersReducedMotion) {
      santaVisual.addEventListener("error", showDraw, { once: true });
    } else {
      santaVisual.addEventListener("error", showPosterFallback, { once: true });
    }
    santaVisual.src = visualPath;
  }, { once: true });
} else {
  intro.hidden = true;
  invalidMessage.hidden = false;
  littleNote.hidden = true;
}
