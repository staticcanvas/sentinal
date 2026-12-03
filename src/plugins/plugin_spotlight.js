/** @typedef {{dimOpacity?: number}} SpotlightOptions */
/** @typedef {(selector: string, options?: SpotlightOptions) => () => void} SpotlightHelper */

/**
 * Install a helper that dims other matching elements while a target is visible.
 * @param {import('../sentinal.js').Sentinal} sentinal Instance receiving the helper.
 * @returns {SpotlightHelper} Register targets and get a function that restores their styles.
 */
export function spotlight(sentinal) {
  /** @type {SpotlightHelper} */
  const highlight = (selector, { dimOpacity = 0.2 } = {}) => {
    const items = Array.from(document.querySelectorAll(selector)).filter((item) => 'style' in item);
    const styles = items.map((item) => /** @type {CSSStyleDeclaration} */ (item.style));
    const original = styles.map((style) => style.opacity);
    const visible = new Set();
    const update = () => {
      items.forEach((item, index) => {
        styles[index].opacity =
          visible.size && !visible.has(item) ? String(dimOpacity) : original[index];
      });
    };
    const stop = sentinal.watch(items, {
      enter(item) {
        visible.add(item);
        update();
      },
      leave(item) {
        visible.delete(item);
        update();
      },
    });
    return () => {
      stop();
      visible.clear();
      update();
    };
  };
  Object.assign(sentinal, { spotlight: highlight });
  return highlight;
}
