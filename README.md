# AlphaMotion

AlphaMotion is a lightweight collection of motion effects for modern websites and React apps.

The package includes its CSS. For React, use refs and `useEffect` so initialization and cleanup are predictable.

## Features

- 20 current text reveal animations
- Plain HTML and JavaScript support
- React and Next.js support
- Automatic CSS loading
- Automatic DOM observation for HTML and JavaScript
- Predictable React lifecycle with refs and cleanup
- Reduced-motion support
- Zero runtime dependencies

## Installation

```bash
npm install alphamotion
```

Or with Yarn:

```bash
yarn add alphamotion
```

Or with pnpm:

```bash
pnpm add alphamotion
```

## Basic usage

Import the stylesheet and package:

```js
import "alphamotion/style.css";
import { alphamotion } from "alphamotion";
```

Then initialize an element:

```js
const animation = alphamotion("#heading", "slice");
```

The stylesheet import is recommended for explicit integrations. The package also loads its stylesheet when imported by itself.

## HTML

### 1. Install the package

```bash
npm install alphamotion
```

### 2. Create an HTML file

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>AlphaMotion</title>
  </head>
  <body>
    <h1 data-am="slice">Hello, AlphaMotion</h1>

    <script type="module">
      import "alphamotion/style.css";
      import { alphamotion } from "alphamotion";

      alphamotion.auto();
    </script>
  </body>
</html>
```

### 3. Run it with a development server

Do not open the file with `file://`. Use a local server or a bundler such as Vite:

```bash
npx vite
```

## Vanilla JavaScript

### 1. Install AlphaMotion

```bash
npm install alphamotion
```

### 2. Import it

```js
import "alphamotion/style.css";
import { alphamotion } from "alphamotion";
```

### 3. Add animated text

```html
<h1 data-am="orbit">Animated heading</h1>
<p data-am="wave">Animated paragraph</p>
```

You can also call `alphamotion.auto()` after adding elements to the DOM.

### Manual initialization

You can initialize a specific element when you need direct control:

```js
import "alphamotion/style.css";
import { alphamotion } from "alphamotion";

const animation = alphamotion("#heading", "scan", {
  autoplay: true,
  onView: true
});

animation.replay();
```

To remove the animation:

```js
animation.destroy();
```

## React

### 1. Install AlphaMotion

```bash
npm install alphamotion
```

### 2. Import the stylesheet and package

```jsx
import { useEffect, useRef } from "react";
import "alphamotion/style.css";
import { alphamotion } from "alphamotion";
```

### 3. Create refs and initialize them

```jsx
import { useEffect, useRef } from "react";
import "alphamotion/style.css";
import { alphamotion } from "alphamotion";

export default function Hero() {
  const headingRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    const headingAnimation = alphamotion(headingRef.current, "slice");
    const textAnimation = alphamotion(textRef.current, "fold");

    return () => {
      headingAnimation.destroy();
      textAnimation.destroy();
    };
  }, []);

  return (
    <section>
      <h1 ref={headingRef}>Make every moment special</h1>
      <p ref={textRef}>Welcome to our animated experience</p>
    </section>
  );
}
```

Use `destroy()` in the cleanup function to prevent duplicate animations during React remounts or Strict Mode development checks.

### React with a reusable component

```jsx
import { useEffect, useRef } from "react";
import "alphamotion/style.css";
import { alphamotion } from "alphamotion";

export function AnimatedText({ children, animation = "slice" }) {
  const textRef = useRef(null);

  useEffect(() => {
    const instance = alphamotion(textRef.current, animation);
    return () => instance.destroy();
  }, [animation]);

  return <span ref={textRef}>{children}</span>;
}
```

## Next.js

AlphaMotion uses browser APIs, so use it from a Client Component. Dynamic import prevents server-side execution and keeps the effect safe during navigation and Strict Mode.

### 1. Install AlphaMotion

```bash
npm install alphamotion
```

### 2. Create a client component

```tsx
"use client";

import { useEffect, useRef } from "react";
import "alphamotion/style.css";

export default function WishfulMomentsApp({ initialStep = "home" }) {
  const isCreatePage = initialStep === "occasion";
  const introRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    let animation;
    let cancelled = false;

    import("alphamotion")
      .then(({ alphamotion }) => {
        if (cancelled || !introRef.current) return;

        animation = alphamotion(introRef.current, "fold", {
          autoplay: true,
          onView: true
        });
      })
      .catch((error) => {
        console.error("Could not initialize the intro text animation.", error);
      });

    return () => {
      cancelled = true;
      animation?.destroy();
    };
  }, []);

  return (
    <section>
      <h1 ref={introRef}>
        {isCreatePage ? "Create your moment" : "Make every moment special"}
      </h1>
    </section>
  );
}
```

The `cancelled` guard prevents initialization if the component unmounts before the dynamic import finishes. The optional cleanup removes the animation when the component unmounts.

### 3. Render it from a page

```tsx
import WishfulMomentsApp from "./WishfulMomentsApp";

export default function Page() {
  return <WishfulMomentsApp initialStep="home" />;
}
```

Do not statically import AlphaMotion from a Server Component. Keep the dynamic import inside the Client Component effect.

## Vite

### 1. Create or open a Vite project

```bash
npm create vite@latest
cd your-project
```

### 2. Install AlphaMotion

```bash
npm install alphamotion
```

### 3. Use it in React

```jsx
import { useEffect, useRef } from "react";
import "alphamotion/style.css";
import { alphamotion } from "alphamotion";

export default function App() {
  const headingRef = useRef(null);

  useEffect(() => {
    const animation = alphamotion(headingRef.current, "prism");
    return () => animation.destroy();
  }, []);

  return <h1 ref={headingRef}>AlphaMotion with Vite</h1>;
}
```

### 4. Start the development server

```bash
npm run dev
```

## Node.js

The package is browser-focused. Importing it in Node.js does not run DOM animations because Node.js has no `document`.

Use AlphaMotion in a browser entry point, React component, or client-side framework component.

## Animation names

| Animation | Name |
| --- | --- |
| Slice Lock | `slice` |
| Orbit Snap | `orbit` |
| Scan Beam | `scan` |
| Fold Deck | `fold` |
| Core Drop | `burst` |
| Prism Shift | `prism` |
| Stair Cut | `stair` |
| Zip Close | `zip` |
| Pop Shuffle | `pop` |
| Outline Fill | `outline` |
| Ribbon Weave | `weave` |
| Spiral In | `spiral` |
| Neon Flicker | `neon` |
| Mirror Flip | `mirror` |
| Elastic Sling | `sling` |
| Sprout | `sprout` |
| Slot Roll | `slot` |
| Letterpress | `stamp` |
| Wave Rise | `wave` |
| Ghost Merge | `ghost` |

## API

### `alphamotion(target, animation, options)`

Initializes one element.

```js
const animation = alphamotion("#heading", "orbit", {
  autoplay: true,
  onView: true
});
```

Options:

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `autoplay` | `boolean` | `true` | Starts the animation automatically |
| `onView` | `boolean` | `false` | Starts when the element enters the viewport |

Returned methods:

```js
animation.play();
animation.replay();
animation.destroy();
```

### `alphamotion.auto(root, options)`

Initializes all new elements with a `data-am` attribute inside a root element.

```js
alphamotion.auto(document, {
  onView: true
});
```

Automatic DOM observation means this is normally unnecessary.

### `animations`

The available animation names:

```js
import { animations } from "alphamotion";

console.log(animations);
```

## Reduced motion

AlphaMotion respects the user's `prefers-reduced-motion` setting and displays the final text state without animation.

## Browser support

AlphaMotion supports modern browsers with:

- ES modules
- CSS custom properties
- CSS animations
- `MutationObserver`
- `IntersectionObserver` when `onView` is enabled

## License

MIT
