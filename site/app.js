"use strict";

// Chaves opacas geradas com fonte criptográfica; a associação é pública por ser um site estático.
const drawsByKey = Object.freeze({
  "2aVGKjUmU3aMLmE7txxeEQpw": Object.freeze({ giver: "Enza", recipient: "Juliana" }),
  "xtrqd82STb-j8XWuMCt8Cb3L": Object.freeze({ giver: "Juliana", recipient: "Renato" }),
  "P_CYl-u6Jm8-Y1PGng2Z5U_P": Object.freeze({ giver: "Vitor Brasileiro", recipient: "Marcinha" }),
  "gw4A-2ga4_SLPVQd_lEU5y0K": Object.freeze({ giver: "Raisa", recipient: "Lourdes" }),
  "ZlxV9xTcRcrZB7uG3D1FMCX8": Object.freeze({ giver: "Marcinha", recipient: "Vitor Brasileiro" }),
  "ltGn2MGFpKduZhkFhtGaE7Sn": Object.freeze({ giver: "Hely", recipient: "Vitor Americano" }),
  "c3wTrD5CX6m2bi9JIPia9VyJ": Object.freeze({ giver: "Gisele", recipient: "Raisa" }),
  "QcrnX9PUxb2nG4wKf3o9OM4T": Object.freeze({ giver: "Lourdes", recipient: "Hely" }),
  "8Xl-rmYZA6J5xC3kSwrRqXod": Object.freeze({ giver: "Vitor Americano", recipient: "Enza" }),
  "Q1opj8KgmgauGgn8y09-oa3W": Object.freeze({ giver: "Rosângela", recipient: "Gisele" }),
  "Qi9HTppzBi72jHpol7oYQGNv": Object.freeze({ giver: "Renato", recipient: "Rosângela" })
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
