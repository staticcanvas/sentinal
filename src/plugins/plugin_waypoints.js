/** @typedef {{nav?: string, active?: string}} WaypointOptions */
/** @typedef {(targets: import('../sentinal.js').Targets, options?: WaypointOptions) => () => void} WaypointHelper */

/**
 * Install a helper that highlights the navigation link of the last section to enter view.
 * @param {import('../sentinal.js').Sentinal} sentinal Instance receiving the helper.
 * @returns {WaypointHelper} Register sections and get their cleanup function.
 */
export function waypoints(sentinal) {
  /** @type {WaypointHelper} */
  const highlight = (selector, { nav = 'nav a', active = 'active' } = {}) => {
    const links = document.querySelectorAll(nav);
    return sentinal.watch(selector, {
      enter(element) {
        if (!element.id) return;
        for (const link of links) {
          link.classList.toggle(active, link.getAttribute('href') === `#${element.id}`);
        }
      },
    });
  };
  Object.assign(sentinal, { waypoints: highlight });
  return highlight;
}
