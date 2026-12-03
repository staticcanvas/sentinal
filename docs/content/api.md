+++
title = "API reference"
linkTitle = "API"
description = "Sentinal constructor options, observation lifecycle, and visibility callbacks."
+++

## Constructor

The core exports both `Sentinal` and a default constructor. Imports work in ESM and CommonJS. Creating an instance requires a browser implementation of `IntersectionObserver`.

| Option | Type | Default | Behavior |
| --- | --- | --- | --- |
| `threshold` | `number\|number[]` | `0.25` | Native thresholds. The lowest threshold determines inside or outside. |
| `root` | `Element\|Document\|null` | `null` | Defines the observation viewport. |
| `rootMargin` | `string` | `0px` | Expands or contracts the native observer root. |
| `debug` | `boolean` | `false` | Shows a viewport guide at the lowest threshold. |

## Methods

Targets can be a CSS selector, an element, or an iterable of elements. A selector is evaluated when you register or remove it. Combine effects in one watch when they share a target.

| Method | Behavior |
| --- | --- |
| `watch(targets, options?)` | Registers or replaces options for each target and returns a cleanup function. |
| `on()`, `toggle()`, `stagger()` | Aliases for `watch()`. |
| `once(targets, callback)` | Calls the callback once per target when it enters. |
| `observeOnce(targets, options?)` | Applies watch options and stops after one entry. |
| `reveal(targets, name, options?)` | Toggles `animate-<name>`. You can also pass a watch options object as the second argument. |
| `scene(targets, { children, addClass, stagger })` | Adds a class to matching children when the section first enters. The default interval is 100 ms. The returned cleanup function cancels pending child effects. |
| `lazyLoad(targets)` | Applies `data-src` or `data-bg` at first entry. |
| `unwatch(targets)` | Removes matches and cancels their pending transitions. |
| `refresh()` | Recreates the observer for current targets. Call `watch()` again to register new DOM nodes. |
| `setThreshold(value)` | Recreates the observer with a new threshold. |
| `debug(enable?)` | Toggles the viewport guide. |
| `disconnect()` | Cancels watches and pending scene work and removes the guide. |
| `emit(name, detail?)` | Dispatches a `CustomEvent` on `document`. |
| `plugin(install)` | Calls the installer with this instance and returns its typed result. |

## Watch options

| Option | Behavior |
| --- | --- |
| `addClass`, `inView`, `outView` | CSS class names controlled by visibility. Separate multiple names with spaces. |
| `enter(element, entry)`, `leave(element, entry)` | Receive the target and native observer entry. The first sample initializes the inside or outside state. |
| `once` | Stops observing after the first entry. |
| `delay` | Spacing between targets in registration order in milliseconds. |
| `progress(element, ratio, entry)` | Receives native ratio updates at configured threshold crossings. |
