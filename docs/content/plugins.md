+++
title = "Plugins"
description = "Install optional instance-level helpers for counters, waypoints, and scroll progress."
+++

Load the optional ESM entry `@staticcanvas/sentinal/plugins`. Call `sentinal.plugin(installer)` to get the typed registration helper. The built-in installers also attach their method to the instance for JavaScript callers. Each registration returns a cleanup function.

```js
import { Sentinal } from '@staticcanvas/sentinal';
import { counterUp } from '@staticcanvas/sentinal/plugins';

const sentinal = new Sentinal();
const count = sentinal.plugin(counterUp);
count('.counter', 800);
```

| Installer | Attached method | Behavior |
| --- | --- | --- |
| `counterUp` | `counterUp(selector, duration?)` | Counts to `data-target` once. Reduced motion shows the final value immediately. |
| `scrollSync` | `scrollSync(selector, {target, update})` | Calls `update(ratio, element, target)` on observer notifications. Use multiple thresholds for finer updates. |
| `spotlight` | `spotlight(selector, {dimOpacity})` | Dims other matched targets while a target is visible. |
| `stickyManager` | `stickyManager(selector, options)` | Applies optional scaling and shadow on entry and restores the prior styles on exit. CSS controls sticky positioning. |
| `waypoints` | `waypoints(selector, {nav, active})` | Highlights the navigation link matching the visible section’s ID. |
