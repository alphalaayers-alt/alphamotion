# AlphaMotion

Twenty lightweight text reveal animations for plain HTML and JavaScript.

## Install

```bash
npm install alphamotion
```

## Use

```html
<link rel="stylesheet" href="/node_modules/alphamotion/style.css">

<h1 data-am="slice">AlphaMotion</h1>

<script type="module">
  import { alphamotion } from "alphamotion";

  alphamotion.auto();
</script>
```

You can initialize one element:

```js
import "alphamotion/style.css";
import { alphamotion } from "alphamotion";

const animation = alphamotion("#heading", "orbit", {
  autoplay: true,
  onView: true
});

animation.replay();
```

## Available animations

`slice`, `orbit`, `scan`, `fold`, `burst`, `prism`, `stair`, `zip`, `pop`, `outline`, `weave`, `spiral`, `neon`, `mirror`, `sling`, `sprout`, `slot`, `stamp`, `wave`, `ghost`.

## License

MIT
