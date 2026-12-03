+++
title = "Observe what enters view"
description = "Sentinal is an IntersectionObserver utility for visibility, lazy loading, and scroll effects."
linkTitle = "Overview"
+++

Sentinal wraps the browser’s IntersectionObserver API for class toggles, enter and leave callbacks, one-shot effects, and lazy loading. Each instance shares one observer across its targets.

[Get started](getting-started/) · [Open the live playground](playground/)

## Watch an element

```js
import { Sentinal } from '@staticcanvas/sentinal';

const sentinal = new Sentinal({ threshold: 0.4 });
sentinal.watch('.card', { inView: 'visible' });
```

Use a scroll container as the observer root when watching content inside a panel. Open the playground to change its threshold and see the actual observer events from the built library.

## Choose an effect

- **Visibility** adds or removes classes as targets cross the configured threshold.
- **One-shot callbacks** stop observing a target after its first entry.
- **Lazy loading** sets a source or background when the target enters view.
- **Plugins** add counters, scroll-ratio updates, navigation highlighting, and other behaviors per instance.
