+++
title = "Live playground"
linkTitle = "Playground"
description = "Change the observer threshold and test reveal, one-shot, and lazy-load behavior."
+++

Use the scrollable panel and adjust the threshold to see the browser’s IntersectionObserver drive three targets. The one-shot panel also runs the optional counter plugin.

{{< playground >}}

## What to try

1. Bring the reveal target into view and change the threshold. Compare the visible border with the live state.
2. Scroll past the one-shot target, then return. The count stays at one until you reset the instance.
3. Reveal the lazy target to request its image. Reset clears the displayed state and starts another observer instance.
