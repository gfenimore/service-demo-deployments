/**
 * SCREEN (screen-filters-list-001): a screen with regions -- SJ s56 Q9, 2026-10-10.
 * Component ID: a0004000-0000-0000-0000-000000000015
 * Blueprint ID: c1000000-0000-0000-0000-000000000001
 *
 * A composite pattern one level down from the shell. It renders its regions as pattern-mounts and does nothing
 * else: the shell mounts the parts whose rows name this screen as parent into the region each row names
 * (app_components.parent_component_id + zone). No entity, no doors, no fetch.
 */

(function () {
  'use strict';

  // The markup this screen renders, produced by screen.html.hbs during generation and handed over so the .html
  // template stays the single source of it.
  const MARKUP = "<!-- SCREEN (screen-filters-list-001): a screen with regions -- the shells' mount_points applied one level down (SJ s56 Q9). -->\n<!-- Each region is a pattern-mount the shell fills with the components whose rows name THIS screen as parent and the region as zone. -->\n<div id=\"account-screen\" class=\"screen screen--stacked\" data-screen=\"a0004000-0000-0000-0000-000000000015\" data-pattern=\"screen-filters-list-001\">\n    <div class=\"screen__regions screen__regions--stacked\">\n        <div class=\"pattern-mount screen__region screen__region--filters\" data-zone=\"filters\" data-parent=\"a0004000-0000-0000-0000-000000000015\" data-region-of=\"account-screen\">\n            <!-- the parts placed in region \"filters\" mount here -->\n        </div>\n        <!-- THE CONSTANT SELECTORS over region \"list\" (screen grammar 43): the labels never change and never carry data. -->\n        <div class=\"screen__selectors\" role=\"tablist\" data-selectors-of=\"list\" data-parent=\"a0004000-0000-0000-0000-000000000015\">\n            <button type=\"button\" class=\"screen__selector\" role=\"tab\" data-selector=\"account-list-view\" aria-selected=\"false\">List</button>\n            <button type=\"button\" class=\"screen__selector\" role=\"tab\" data-selector=\"account-map-view\" aria-selected=\"false\">Map</button>\n        </div>\n        <div class=\"pattern-mount screen__region screen__region--list\" data-zone=\"list\" data-parent=\"a0004000-0000-0000-0000-000000000015\" data-region-of=\"account-screen\" data-one-at-a-time=\"true\">\n            <!-- the parts placed in region \"list\" mount here -->\n        </div>\n    </div>\n</div>\n";
  const REGIONS = [
  "filters",
  "list"
];
  // THE CONSTANT SELECTORS (SJ s58 window 1c; screen grammar 43): one region's parts show one at a time behind labels that
  // never change. The screen shows the selected part and hides the rest; which part opens first is the host's: select(part).
  const SELECTORS = {
  "region": "list",
  "tabs": [
    {
      "label": "List",
      "part": "account-list-view"
    },
    {
      "label": "Map",
      "part": "account-map-view"
    }
  ],
  "emits": "screen:selected"
};

  class AccountScreenUI {
    constructor() {
      this.id = 'account-screen';
      this.componentId = 'a0004000-0000-0000-0000-000000000015';
      this.regions = REGIONS.slice();
      this.layout = 'stacked';
      this.container = null;
      this.root = null;
      this.context = null;
      this._mounted = false;
      this.selectors = SELECTORS;
      this.selected = SELECTORS.tabs[0].part;
      this._observer = null;
      this._warned = {};
    }

    // REQUIRED: mount(container) -- render into an EMPTY host and leave markup behind (the mount contract).
    mount(container) {
      if (this._mounted) {
        throw new Error('Screen is already mounted. Call unmount() first.');
      }
      if (!container) {
        throw new Error('mount(container) requires a container element');
      }
      this.container = container;
      container.innerHTML = MARKUP;
      this.root = container.firstElementChild;
      this._mounted = true;
      const missing = this.regions.filter(r => !this.getRegion(r));
      if (missing.length) {
        throw new Error('the screen rendered without its region(s): ' + missing.join(', '));
      }
      this._wireSelectors();
      if (typeof document !== 'undefined') {
        document.dispatchEvent(new CustomEvent('screen:mounted', {
          detail: { componentId: this.componentId, regions: this.regions.slice(), layout: this.layout }
        }));
      }
      return this;
    }

    unmount() {
      if (!this._mounted) return;
      if (this._observer) { this._observer.disconnect(); this._observer = null; }
      if (this.container) this.container.innerHTML = '';
      this.root = null;
      this.container = null;
      this._mounted = false;
    }

    // The shell hands every mounted component the app context; a screen keeps it for its own records only.
    onContext(context) {
      this.context = context || null;
    }

    // The region element a part mounts into -- the shell resolves it by [data-zone][data-parent]; this is the same lookup
    // offered to anyone holding the instance.
    getRegion(name) {
      if (!this.root) return null;
      return this.root.querySelector('[data-zone="' + name + '"][data-parent="' + this.componentId + '"]');
    }

    getState() {
      return { regions: this.regions.slice(), layout: this.layout, mounted: this._mounted };
    }

    // The part the selectors show now (its component slug).
    getSelected() {
      return this.selected;
    }

    // Show one part of the selected region and hide the rest; the host calls this to say which opens first (the screen tells,
    // the host decides). A part no selector names is refused by name.
    select(part, by) {
      const tab = this.selectors.tabs.find(t => t.part === part);
      if (!tab) {
        throw new Error('no selector shows the part "' + part + '" (the selectors: ' + this.selectors.tabs.map(t => t.part).join(', ') + ')');
      }
      this.selected = part;
      this._applySelection();
      if (typeof document !== 'undefined') {
        document.dispatchEvent(new CustomEvent(this.selectors.emits, {
          detail: { componentId: this.componentId, region: this.selectors.region, part: part, label: tab.label, by: by || 'host' }
        }));
      }
      return this;
    }

    _wireSelectors() {
      const bar = this.root.querySelector('[data-selectors-of="' + this.selectors.region + '"][data-parent="' + this.componentId + '"]');
      if (!bar) {
        throw new Error('the screen rendered without its selectors over region ' + this.selectors.region);
      }
      bar.addEventListener('click', (e) => {
        const b = e.target && e.target.closest ? e.target.closest('[data-selector]') : null;
        if (b && bar.contains(b)) this.select(b.getAttribute('data-selector'), 'click');
      });
      // The shell mounts the parts AFTER the screen: the selection is re-applied as each part's host arrives.
      const region = this.getRegion(this.selectors.region);
      if (typeof MutationObserver !== 'undefined') {
        this._observer = new MutationObserver(() => this._applySelection());
        this._observer.observe(region, { childList: true });
      }
      this._applySelection();
    }

    _applySelection() {
      if (!this.root) return;
      const bar = this.root.querySelector('[data-selectors-of="' + this.selectors.region + '"][data-parent="' + this.componentId + '"]');
      Array.prototype.forEach.call(bar.querySelectorAll('[data-selector]'), (b) => {
        const on = b.getAttribute('data-selector') === this.selected;
        b.setAttribute('aria-selected', on ? 'true' : 'false');
        b.classList.toggle('screen__selector--selected', on);
      });
      const region = this.getRegion(this.selectors.region);
      const named = this.selectors.tabs.map(t => t.part);
      Array.prototype.forEach.call(region.children, (host) => {
        const slug = host.getAttribute('data-component');
        if (!slug) return;
        if (named.indexOf(slug) < 0 && !this._warned[slug]) {
          this._warned[slug] = true;
          console.warn('[Screen] the part "' + slug + '" stands in region ' + this.selectors.region + ' but no selector shows it -- it stays hidden');
        }
        host.hidden = slug !== this.selected;
      });
    }
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = AccountScreenUI;
  }

  // SHELL CONTRACT -- register under the COMPONENT's id (the running key, SJ s55 Q10 leg 2).
  if (typeof window !== 'undefined') {
    window.AccountScreenUI = AccountScreenUI;
    window.PatternRegistry = window.PatternRegistry || {};
    window.PatternRegistry['a0004000-0000-0000-0000-000000000015'] = AccountScreenUI;
  }
})();
