import "./style.css";

export const animations = [
  "slice",
  "orbit",
  "scan",
  "fold",
  "burst",
  "prism",
  "stair",
  "zip",
  "pop",
  "outline",
  "weave",
  "spiral",
  "neon",
  "mirror",
  "sling",
  "sprout",
  "slot",
  "stamp",
  "wave",
  "ghost",
];

const reducedMotion = () =>
  typeof window !== "undefined" &&
  typeof window.matchMedia === "function" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function splitText(element, animation) {
  const text = element.textContent;
  element.setAttribute("aria-label", text);
  element.textContent = "";

  const characters = Array.from(text);
  const center = (characters.length - 1) / 2;
  let characterIndex = 0;

  text.split(/(\s+)/).forEach((segment) => {
    if (!segment) return;

    if (/^\s+$/.test(segment)) {
      element.append(document.createTextNode(segment));
      return;
    }

    const word = document.createElement("span");
    word.className = "am-word";

    Array.from(segment).forEach((character) => {
      const span = document.createElement("span");
      span.className = "am-ch";
      span.setAttribute("aria-hidden", "true");
      span.dataset.even = characterIndex % 2 ? "1" : "0";

      const angle = Math.random() * Math.PI * 2;
      const distance = 70 + Math.random() * 90;
      const values = {
        i: characterIndex,
        d: Math.abs(characterIndex - center).toFixed(2),
        s: ((characterIndex - center) / (center || 1)).toFixed(2),
        rd: Math.random().toFixed(2),
        x: `${Math.cos(angle) * distance}px`,
        y: `${Math.sin(angle) * distance}px`,
        r: `${Math.random() * 180 - 90}deg`,
      };

      Object.entries(values).forEach(([key, value]) => {
        span.style.setProperty(`--${key}`, value);
      });

      if (animation === "slice") {
        span.append(character);
        ["t", "b"].forEach((half) => {
          const part = document.createElement("span");
          part.className = `am-${half}`;
          part.textContent = character;
          span.append(part);
        });
      } else {
        span.textContent = character;
      }

      word.append(span);
      characterIndex++;
    });

    element.append(word);
  });

  return text;
}

export function alphamotion(target, animation = "slice", options = {}) {
  if (typeof document === "undefined") {
    throw new Error("alphamotion: document is not available");
  }

  const element =
    typeof target === "string" ? document.querySelector(target) : target;
  if (!element) {
    throw new Error("alphamotion: element not found");
  }
  if (!animations.includes(animation)) {
    throw new Error(`alphamotion: unknown animation "${animation}"`);
  }

  const { autoplay = true, onView = false } = options;
  const text = splitText(element, animation);
  element.setAttribute("data-am", animation);
  element.setAttribute("data-am-ready", "");
  element.classList.add(`am-${animation}`);
  element.style.setProperty("--am-ink", getComputedStyle(element).color);

  let beam;
  if (animation === "scan") {
    beam = document.createElement("i");
    beam.className = "am-beam";
    beam.setAttribute("aria-hidden", "true");
    element.append(beam);
  }

  let observer;
  const play = () => {
    if (reducedMotion()) {
      element.classList.add("am-play");
      return;
    }

    element.classList.remove("am-play");
    beam?.classList.remove("am-play");
    void element.offsetWidth;
    element.classList.add("am-play");

    if (beam) {
      beam.style.setProperty("--am-beam-dur", `${text.length * 70 + 300}ms`);
      beam.classList.add("am-play");
    }
  };

  if (autoplay) {
    if (onView && "IntersectionObserver" in window) {
      observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) {
          play();
          observer.disconnect();
        }
      });
      observer.observe(element);
    } else {
      play();
    }
  }

  return {
    el: element,
    play,
    replay: play,
    destroy() {
      observer?.disconnect();
      element.textContent = text;
      element.classList.remove(`am-${animation}`, "am-play");
      element.removeAttribute("aria-label");
      element.removeAttribute("data-am");
      element.removeAttribute("data-am-ready");
    },
  };
}

alphamotion.auto = (root = document, options = {}) =>
  Array.from(root.querySelectorAll("[data-am]:not([data-am-ready])")).map(
    (element) => alphamotion(element, element.getAttribute("data-am"), options)
  );

function initializeReadyElements() {
  if (typeof document === "undefined") return;
  alphamotion.auto();
}

if (typeof window !== "undefined" && typeof document !== "undefined") {
  const start = () => {
    initializeReadyElements();

    const observer = new MutationObserver((mutations) => {
      const hasNewAnimation = mutations.some((mutation) =>
        Array.from(mutation.addedNodes).some((node) => {
          if (!(node instanceof Element)) return false;
          return (
            node.matches("[data-am]:not([data-am-ready])") ||
            node.querySelector("[data-am]:not([data-am-ready])")
          );
        })
      );

      if (hasNewAnimation) initializeReadyElements();
    });

    observer.observe(document.documentElement, {
      childList: true,
      subtree: true,
    });
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start, { once: true });
  } else {
    start();
  }
}

export default alphamotion;

// add
