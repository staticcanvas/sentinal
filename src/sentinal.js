/**
 * Observe elements, react to visibility changes, and coordinate scroll effects.
 * @module
 */

/** @typedef {string | Element | Iterable<Element> | null | undefined} Targets */
/** @typedef {(element: Element, entry: IntersectionObserverEntry) => void} VisibilityCallback */
/** @typedef {(element: Element, ratio: number, entry: IntersectionObserverEntry) => void} ProgressCallback */
/**
 * @template [Result=void]
 * @typedef {(instance: Sentinal) => Result} Plugin
 */
/** @typedef {ReturnType<typeof setTimeout>} PendingTimer */
/**
 * @typedef {object} TargetState
 * @property {WatchOptions} opts
 * @property {number} delay
 * @property {string[]} enterClasses
 * @property {string[]} leaveClasses
 * @property {boolean} [visible]
 * @property {PendingTimer} [timer]
 */
/**
 * @typedef {object} SentinalOptions
 * @property {number | number[]} [threshold=0.25] Observer threshold or thresholds.
 * @property {Element | Document | null} [root=null] Observer root.
 * @property {string} [rootMargin='0px'] Margin around the observer root.
 * @property {boolean} [debug=false] Show a viewport guide line.
 */
/**
 * @typedef {object} WatchOptions
 * @property {string} [addClass] Class present while visible.
 * @property {string} [inView] Class present while visible.
 * @property {string} [outView] Class present while outside the threshold.
 * @property {boolean} [once] Stop after the first entry.
 * @property {number} [delay] Milliseconds between targets in registration order.
 * @property {VisibilityCallback} [enter] Called on entry.
 * @property {VisibilityCallback} [leave] Called on exit.
 * @property {ProgressCallback} [progress] Called for each observer entry.
 */
/**
 * @typedef {object} SceneOptions
 * @property {string} [children] Child selector.
 * @property {string} [addClass] Class to add.
 * @property {number} [stagger=100] Milliseconds between children.
 */

/** Watch browser elements with one shared IntersectionObserver. */
export class Sentinal {
  /**
   * Create an observer.
   * @param {SentinalOptions} [options] Browser observer options.
   */
  constructor(options = {}) {
    if (typeof IntersectionObserver !== 'function') {
      throw new Error('Sentinal requires IntersectionObserver in the current environment.');
    }
    this.config = { threshold: 0.25, root: null, rootMargin: '0px', debug: false, ...options };
    /** @private @type {Map<Element, TargetState>} */
    this.targets = new Map();
    /** @private @type {Set<PendingTimer>} */
    this.sceneTimers = new Set();
    /** @private @type {HTMLDivElement | undefined} */
    this.overlay = undefined;
    this.observer = this._createObserver(this.config.threshold);
    if (this.config.debug) this.debug();
  }

  /**
   * Register targets and return a function that cancels this registration.
   * @param {Targets} selector Elements to watch.
   * @param {WatchOptions} [opts] Visibility behavior.
   * @returns {() => void} Stop watching targets still owned by this registration.
   */
  watch(selector, opts = {}) {
    const elements = this._resolveElements(selector);
    const options = { ...opts };
    const enterClasses =
      [options.addClass, options.inView].filter(Boolean).join(' ').match(/\S+/g) ?? [];
    const leaveClasses = options.outView?.match(/\S+/g) ?? [];
    const registrations = elements.map((element, index) => {
      const previous = this.targets.get(element);
      if (previous) this.unwatch(element);
      const state = {
        opts: options,
        delay: Math.max(0, (options.delay ?? 0) * index),
        enterClasses,
        leaveClasses,
      };
      this.targets.set(element, state);
      this.observer.observe(element);
      return state;
    });
    return () => {
      elements.forEach((element, index) => {
        if (this.targets.get(element) === registrations[index]) this.unwatch(element);
      });
    };
  }

  /**
   * Register class or callback effects.
   * @param {Targets} selector
   * @param {WatchOptions} [opts]
   * @returns {() => void}
   */
  toggle(selector, opts = {}) {
    return this.watch(selector, opts);
  }

  /**
   * Register visibility callbacks.
   * @param {Targets} selector
   * @param {WatchOptions} [opts]
   * @returns {() => void}
   */
  on(selector, opts = {}) {
    return this.watch(selector, opts);
  }

  /**
   * Run a callback on the first entry of each target.
   * @param {Targets} selector
   * @param {VisibilityCallback} callback
   * @returns {() => void}
   */
  once(selector, callback) {
    return this.observeOnce(selector, { enter: callback });
  }

  /**
   * Observe each target through its first entry.
   * @param {Targets} selector
   * @param {WatchOptions} [opts]
   * @returns {() => void}
   */
  observeOnce(selector, opts = {}) {
    return this.watch(selector, { ...opts, once: true });
  }

  /**
   * Remove matching targets and cancel their pending transitions.
   * @param {Targets} selector
   * @returns {void}
   */
  unwatch(selector) {
    for (const element of this._resolveElements(selector)) {
      clearTimeout(this.targets.get(element)?.timer);
      this.targets.delete(element);
      this.observer.unobserve(element);
    }
  }

  /** Cancel watches and pending scene work, and remove this instance’s debug guide. @returns {void} */
  disconnect() {
    this.observer.disconnect();
    for (const state of this.targets.values()) clearTimeout(state.timer);
    for (const timer of this.sceneTimers) clearTimeout(timer);
    this.targets.clear();
    this.sceneTimers.clear();
    this.overlay?.remove();
    this.overlay = undefined;
  }

  /** Recreate observation for the currently watched elements. @returns {void} */
  refresh() {
    this._replaceObserver(this.config.threshold);
  }

  /**
   * Add a class to children at intervals on first entry.
   * @param {Targets} selector
   * @param {SceneOptions} [opts]
   * @returns {() => void}
   */
  scene(selector, { children, addClass, stagger = 100 } = {}) {
    if (!children || !addClass) return () => {};
    /** @type {Set<PendingTimer>} */
    const timers = new Set();
    const stop = this.once(selector, (section) => {
      section.querySelectorAll(children).forEach((child, index) => {
        const timer = setTimeout(() => {
          this.sceneTimers.delete(timer);
          timers.delete(timer);
          child.classList.add(addClass);
        }, index * stagger);
        this.sceneTimers.add(timer);
        timers.add(timer);
      });
    });
    return () => {
      stop();
      for (const timer of timers) {
        clearTimeout(timer);
        this.sceneTimers.delete(timer);
      }
      timers.clear();
    };
  }

  /**
   * Register targets with an interval between transitions.
   * @param {Targets} selector
   * @param {WatchOptions} [opts]
   * @returns {() => void}
   */
  stagger(selector, opts = {}) {
    return this.watch(selector, opts);
  }

  /**
   * Toggle an animation class or explicit watch effects.
   * @param {Targets} selector
   * @param {string | WatchOptions} animation
   * @param {WatchOptions} [opts]
   * @returns {() => void}
   */
  reveal(selector, animation, opts = {}) {
    return this.watch(
      selector,
      typeof animation === 'string' ? { addClass: `animate-${animation}`, ...opts } : animation
    );
  }

  /**
   * Apply data-src, data-srcset, or data-bg on first entry.
   * @param {Targets} selector
   * @returns {() => void}
   */
  lazyLoad(selector) {
    return this.once(selector, (element) => {
      const srcset = element.getAttribute('data-srcset');
      const src = element.getAttribute('data-src');
      const background = element.getAttribute('data-bg');
      if (srcset) element.setAttribute('srcset', srcset);
      if (src) element.setAttribute('src', src);
      if (background && 'style' in element) {
        /** @type {CSSStyleDeclaration} */ (element.style).backgroundImage =
          `url(${JSON.stringify(background)})`;
      }
    });
  }

  /**
   * Set native thresholds and refresh current targets.
   * @param {number | number[]} value
   * @returns {void}
   */
  setThreshold(value) {
    this._replaceObserver(value);
  }

  /**
   * Show or hide this instance’s threshold guide.
   * @param {boolean} [enable=true]
   * @returns {void}
   */
  debug(enable = true) {
    this.config.debug = enable;
    this.overlay?.remove();
    this.overlay = undefined;
    if (!enable) return;
    const overlay = document.createElement('div');
    overlay.setAttribute('aria-hidden', 'true');
    overlay.dataset.sentinalDebug = '';
    Object.assign(overlay.style, {
      position: 'fixed',
      insetInline: '0',
      top: `${100 * (1 - this.observer.thresholds[0])}%`,
      borderTop: '1px dashed #ea580c',
      pointerEvents: 'none',
      zIndex: '9999',
    });
    document.body.append(overlay);
    this.overlay = overlay;
  }

  /**
   * Dispatch a custom document event.
   * @param {string} name
   * @param {unknown} [detail]
   * @returns {void}
   */
  emit(name, detail = {}) {
    document.dispatchEvent(new CustomEvent(name, { detail }));
  }

  /**
   * Install a plugin and return its result, such as a registration helper.
   * @template Result
   * @param {Plugin<Result>} pluginFn Installer for this instance.
   * @returns {Result} Value returned by the installer.
   */
  plugin(pluginFn) {
    if (typeof pluginFn !== 'function') throw new TypeError('A Sentinal plugin must be a function.');
    return pluginFn(this);
  }

  /**
   * @private
   * @param {number | number[]} threshold
   * @returns {IntersectionObserver}
   */
  _createObserver(threshold) {
    const observer = new IntersectionObserver(
      (entries) => {
        this._handle(entries, observer);
      },
      { threshold, root: this.config.root, rootMargin: this.config.rootMargin }
    );
    return observer;
  }

  /**
   * @private
   * @param {number | number[]} threshold
   * @returns {void}
   */
  _replaceObserver(threshold) {
    const next = this._createObserver(threshold);
    this.observer.disconnect();
    this.observer = next;
    this.config.threshold = threshold;
    for (const [element, state] of this.targets) {
      clearTimeout(state.timer);
      state.timer = undefined;
      next.observe(element);
    }
    if (this.config.debug) this.debug();
  }

  /**
   * @private
   * @param {IntersectionObserverEntry[]} entries
   * @param {IntersectionObserver} observer
   * @returns {void}
   */
  _handle(entries, observer) {
    for (const entry of entries) {
      if (this.observer !== observer) return;
      const element = entry.target;
      const state = this.targets.get(element);
      if (!state) continue;
      const { opts, delay } = state;
      const { progress } = opts;
      if (progress) {
        this._notify(() => progress(element, entry.intersectionRatio, entry));
        if (this.observer !== observer) return;
        if (this.targets.get(element) !== state) continue;
      }

      const visible =
        entry.isIntersecting && entry.intersectionRatio >= this.observer.thresholds[0];
      if (opts.once && state.timer !== undefined) continue;
      clearTimeout(state.timer);
      state.timer = undefined;
      if (state.visible === visible) continue;
      const apply = () => {
        state.timer = undefined;
        state.visible = visible;
        for (const name of state.enterClasses) element.classList.toggle(name, visible);
        for (const name of state.leaveClasses) element.classList.toggle(name, !visible);
        if (opts.once && visible) this.unwatch(element);
        const callback = visible ? opts.enter : opts.leave;
        if (callback) this._notify(() => callback(element, entry));
      };
      // A pending one-shot entry survives later events. Initial exits do not reserve it.
      if (delay && (!opts.once || visible)) state.timer = setTimeout(apply, delay);
      else apply();
    }
  }

  /**
   * @private
   * @param {() => void} callback
   * @returns {void}
   */
  _notify(callback) {
    try {
      callback();
    } catch (error) {
      // Report application errors without skipping the other targets in this batch.
      if (typeof globalThis.reportError === 'function') globalThis.reportError(error);
      else
        queueMicrotask(() => {
          throw error;
        });
    }
  }

  /**
   * @private
   * @param {Targets} selector
   * @returns {Element[]}
   */
  _resolveElements(selector) {
    if (typeof selector === 'string') return Array.from(document.querySelectorAll(selector));
    if (selector && 'nodeType' in selector && selector.nodeType === 1)
      return [/** @type {Element} */ (selector)];
    if (!selector || !(Symbol.iterator in selector)) return [];
    return Array.from(selector).filter((element) => element?.nodeType === 1);
  }
}

export default Sentinal;
