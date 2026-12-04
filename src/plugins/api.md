# 🎢 Sentinal Plugin

Enhance depth and motion by applying parallax transforms based on scroll position.

## Plugins

### Parallax Scroller

**📁 File**: `src/plugins/parallax.js`

🟩 What it does

 - Moves elements at different speeds to create a depth effect.
 - Uses Intersection Observer to activate only when visible.
 - GPU-accelerated transform updates.

*🔸 Integration Example*

```javascript
Sentinal.use(stl => {
  stl.parallax = (selector, speed = 0.2) => {
    stl.watch(selector, {
      callback: el => {
        const y = window.scrollY * speed;
        el.style.transform = `translateY(${y}px)`;
      }
    });
  };
});

// Usage
Sentinal.parallax('.hero-parallax', 0.15);
```


### 🔢 Counter-Up on Visibility

Animated number counters that ramp up once the element becomes visible.

**📁 File**: `src/plugins/counter-up.js`

🟩 What it does

 - Reads numbers from the DOM (data-target or text).
 - Animates to final number once visible.
 - Optional duration + easing.

*🔸 Integration Example*

```javascript
Sentinal.use(stl => {
  stl.counterUp = (selector, duration = 1200) => {
    stl.observeOnce(selector, {
      callback: el => {
        const target = parseInt(el.dataset.target, 10);
        let start = 0;
        const step = timestamp => {
          start += (target / (duration / 16));
          el.textContent = Math.floor(start);
          if (start < target) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      }
    });
  };
});

// Usage
Sentinal.counterUp('.stat-number');
```

### CSS Variable-Driven Progress Bars

Track scroll progress within a section and expose it to CSS via `--progress`.

Usecase:
 - timeline UI
 - documentation navigators
 - “scroll to continue” UI
 - step sequences

🟩 What it does
 - Measures percentage of element scrolled.
 - Writes value to a CSS variable --progress.
 - Allows CSS-only progress animations.

*🔸 Integration Example:*

```javascript
vladimir.use(vlad => {
  vlad.progress = selector => {
    vlad.watch(selector, {
      callback: el => {
        const rect = el.getBoundingClientRect();
        const progress = 1 - (rect.top / window.innerHeight);
        el.style.setProperty('--progress', Math.max(0, Math.min(1, progress)));
      }
    });
  };
});

// Usage
vladimir.progress('.progress-section');
```
*🔸 CSS Example:*

```css
.progress-bar {
  width: calc(var(--progress) * 100%);
}
```

### Analytics Logger Plugin

Non-invasive analytics suited for static sites — no external dependencies.

- Trigger events when certain sections become visible.
- Batched or immediate logging.
- Can integrate with:
  - Cloudflare beacons
  - Netlify analytics
  - Custom endpoints
  - LocalStorage history

*🔸 Integration Example:*

```javascript
vladimir.use(vlad => {
  vlad.analytics = (selector, eventName) => {
    vlad.observeOnce(selector, {
      callback: () => {
        fetch('/analytics', {
          method: 'POST',
          body: JSON.stringify({ event: eventName, ts: Date.now() })
        });
      }
    });
  };
});

// Usage
vladimir.analytics('.pricing', 'section_pricing_viewed');
```

### Themed Reveal Effects

Reveal animations automatically themed based on a selected color mode or brand palette.

*🔸 Integration Example:*

```javascript
vladimir.use(vlad => {
  const themes = ['aqua', 'magenta', 'gold', 'violet'];

  vlad.themeReveal = (selector, options = {}) => {
    const { random = true, theme = 'aqua' } = options;

    vlad.watch(selector, {
      addClass: random
        ? `reveal-${themes[Math.floor(Math.random() * themes.length)]}`
        : `reveal-${theme}`,
      once: true
    });
  };
});

// Usage
vladimir.themeReveal('.card');
```

*🔸 CSS Example:*

```css
.reveal-aqua     { animation: fade-up 0.6s ease; border-color: #1be6c2; }
.reveal-magenta  { animation: fade-up 0.6s ease; border-color: #ff00c8; }
.reveal-gold     { animation: fade-up 0.6s ease; border-color: #e7c455; }
.reveal-violet   { animation: fade-up 0.6s ease; border-color: #b073ff; }
```