+++
title = "Get started"
description = "Install Sentinal and observe your first element."
+++

## Install

After the first release, install the npm package or add it from JSR.

```sh
npm install @staticcanvas/sentinal
deno add jsr:@staticcanvas/sentinal
```

To build directly from the repository, run `npm ci` and `npm run build`. The staged package is in `dist/sentinal/`.

## Toggle a class

```js
import { Sentinal } from '@staticcanvas/sentinal';

const sentinal = new Sentinal({ threshold: 0.25 });
sentinal.watch('.feature', { inView: 'in-view', outView: 'out-of-view' });
```

Load a module after the target markup is available. Keep the content readable before observation starts and respect reduced motion in your styles.

## Observe a scroll container

```js
const viewport = document.querySelector('.viewport');
const inside = new Sentinal({ root: viewport, threshold: 0.5 });
inside.once('.sample', (element) => {
  element.classList.add('visited');
});
```

Pass an element reference or select only elements in that root. Call `unwatch(target)` to remove targets and `disconnect()` when disposing of the instance.

## Lazy loading

Set `data-src` on an image or compatible media element, `data-srcset` for responsive sources, or `data-bg` for a CSS background. The target receives the source on entry and then stops observing.

```js
sentinal.lazyLoad('img[data-src], [data-bg]');
```

## Manage application lifecycle

Create the observer after the host element mounts. Return its cleanup to the same lifecycle that created it. The cleanup stops observation and leaves any classes already applied to the DOM.

```js
import { Sentinal } from '@staticcanvas/sentinal';

export function mountVisibility(host) {
  const sentinal = new Sentinal();
  sentinal.watch(host.querySelectorAll('[data-reveal]'), { inView: 'visible' });
  return () => sentinal.disconnect();
}
```

After replacing a component’s DOM nodes, register the new nodes with `watch()`. Use `refresh()` when the target elements stay the same and the observer needs to be recreated.
