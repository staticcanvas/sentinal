/** @typedef {{ shrink?: boolean, scale?: number, shadow?: boolean }} StickyOptions */
/** @typedef {(selector: string, options?: StickyOptions) => () => void} StickyHelper */

/**
 * Install a helper that manages inline transform and shadow styles on entry and exit.
 * @param {import('../sentinal.js').Sentinal} sentinal Instance receiving the helper.
 * @returns {StickyHelper} Register a styled target and get a cleanup function.
 */
export function stickyManager(sentinal) {
  /** @type {StickyHelper} */
  const apply = (selector, { shrink = false, scale = 1, shadow = true } = {}) => {
    const element = document.querySelector(selector);
    if (!element || !('style' in element)) return () => {};
    const style = /** @type {CSSStyleDeclaration} */ (element.style);
    const { transform, boxShadow } = style;
    const restore = () => {
      style.transform = transform;
      style.boxShadow = boxShadow;
    };
    const stop = sentinal.watch(element, {
      enter() {
        if (shrink) style.transform = `scale(${scale})`;
        if (shadow) style.boxShadow = '0 4px 20px rgba(0,0,0,0.2)';
      },
      leave: restore,
    });
    return () => {
      stop();
      restore();
    };
  };
  Object.assign(sentinal, { stickyManager: apply });
  return apply;
}
