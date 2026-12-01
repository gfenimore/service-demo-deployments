/**
 * MAP OF PINS (map-pins-001): one pin for every row of services_template.v_account_place_pin that carries coordinates.
 * Component ID: a0004000-0000-0000-0000-000000000093
 * Blueprint ID: c1000000-0000-0000-0000-000000000001
 *
 * Born at SJ s60 leg 2 THE CUSTOMER MAP (2026-11-29), for the Accounts screen's second view; named for the general case.
 *
 * WHAT THIS COMPONENT DOES
 *   - reads ONE source, page after page until the read is whole, as whoever is signed in;
 *   - draws one pin for every row that carries both coordinates, and says in a line how many are shown and how many are not on
 *     the map for want of coordinates;
 *   - hears a filter panel on the page (filter:filter-changed, filter:filter-cleared) and applies its conditions UNDER the role's
 *     own filters, exactly as a list does; shares its typed term with the other parts of the same screen (search:term-changed);
 *   - opens a small read-only card at a clicked pin, with at most one link to the record's own page;
 *   - ONE PIN FOR A SHARED SPOT (1.1.0, SJ s60 leg 3): rows whose two coordinates are EXACTLY the same share one pin that shows
 *     their number, and its card lists each of them with a link of its own; nearness groups nothing, at any zoom;
 *   - STANDS IN THE WINDOW (1.1.0, s60 Q18): its bottom edge is the window's bottom edge, never under its least height;
 *   - asks NOTHING before it is shown: behind a screen's selectors it remembers the condition it hears and reads when first shown.
 *
 * WHAT IT NEVER DOES: write. It carries no door.
 */

(function () {
  'use strict';

  // The markup this component renders, produced by map-pins.html.hbs during generation and handed over so the .html template
  // stays the single source of it.
  var MARKUP = "<!-- MAP OF PINS (map-pins-001): one pin for every row of services_template.v_account_place_pin that carries coordinates (SJ s60 leg 2). -->\n<!-- Component ID: a0004000-0000-0000-0000-000000000093 -->\n<div id=\"service-location-map\" class=\"map-pins\" data-map-pins=\"a0004000-0000-0000-0000-000000000093\" data-pattern=\"map-pins-001\" data-reads=\"services_template.v_account_place_pin\">\n    <div class=\"map-pins__bar\">\n        <input type=\"search\" class=\"map-pins__search\" data-mp=\"search\" placeholder=\"Search accounts...\" aria-label=\"Search accounts...\">\n        <span class=\"map-pins__count\" data-mp=\"count\" role=\"status\" aria-live=\"polite\"></span>\n    </div>\n    <div class=\"map-pins__ground\" data-mp=\"map\" data-mp-state=\"idle\" data-mp-pins=\"0\" data-mp-spots=\"0\" data-mp-unpinned=\"0\"></div>\n</div>\n";
  var CONFIG = {
  "schema": "services_template",
  "table": "v_account_place_pin",
  "destination": "services_template.v_account_place_pin",
  "tenant_scoped": true,
  "primary_key": "service_location_id",
  "latitude": "latitude",
  "longitude": "longitude",
  "select": [
    "service_location_id",
    "latitude",
    "longitude",
    "account_name",
    "street_address",
    "city",
    "place_area",
    "status",
    "phone",
    "account_id"
  ],
  "known": [
    "service_location_id",
    "latitude",
    "longitude",
    "account_name",
    "street_address",
    "city",
    "place_area",
    "status",
    "phone",
    "account_id",
    "primary_contact_name",
    "billing_city",
    "email",
    "service_frequency",
    "geographic_areas"
  ],
  "search": {
    "fields": [
      "account_name",
      "primary_contact_name",
      "billing_city",
      "phone",
      "email"
    ],
    "placeholder": "Search accounts..."
  },
  "card": {
    "title": "account_name",
    "facts": [
      {
        "label": "Place",
        "fields": [
          "street_address",
          "city"
        ],
        "as": "text"
      },
      {
        "label": "Geographic area",
        "fields": [
          "place_area"
        ],
        "as": "text"
      },
      {
        "label": "Status",
        "fields": [
          "status"
        ],
        "as": "chip"
      },
      {
        "label": "Phone",
        "fields": [
          "phone"
        ],
        "as": "text"
      }
    ],
    "link": {
      "label": "Open the account",
      "key": "account_id",
      "record_route": null
    },
    "shared": {
      "fields": [
        "street_address",
        "city"
      ]
    }
  },
  "noun": {
    "one": "place",
    "many": "places"
  },
  "page_size": 1000,
  "renderer": {
    "script": "https://api.mapbox.com/mapbox-gl-js/v3.7.0/mapbox-gl.js",
    "css": "https://api.mapbox.com/mapbox-gl-js/v3.7.0/mapbox-gl.css",
    "global": "mapboxgl",
    "style": "mapbox://styles/mapbox/streets-v12",
    "token_key": "mapboxToken"
  }
};
  // Every role's gate as the resolver attached it (null when no role says anything). The map reads the FILTERS only.
  var PERSONAS = {
  "ADMIN_FULL": {
    "fields": null,
    "readonly": [],
    "filters": null,
    "actions": [
      "view",
      "search",
      "sort",
      "filter",
      "edit",
      "delete",
      "export",
      "bulk_actions",
      "create",
      "cancel",
      "defer",
      "place",
      "place_week",
      "sequence",
      "release"
    ],
    "seated": true
  },
  "CUSTOMER_SERVICE": {
    "fields": [
      "location_name",
      "street_address",
      "city",
      "access_information"
    ],
    "readonly": [],
    "filters": {
      "status": [
        "active"
      ]
    },
    "actions": [
      "view",
      "search",
      "sort",
      "filter",
      "edit",
      "log_call",
      "schedule",
      "cancel",
      "defer",
      "place"
    ],
    "seated": true
  },
  "FIELD_TECH": {
    "fields": null,
    "readonly": [],
    "filters": {
      "status": [
        "active"
      ]
    },
    "actions": [
      "close_stop",
      "search",
      "view",
      "run_day"
    ],
    "seated": false
  },
  "GENERIC_USER": {
    "fields": null,
    "readonly": [],
    "filters": null,
    "actions": [
      "view",
      "search",
      "sort",
      "filter"
    ],
    "seated": true
  },
  "OPS_MANAGER": {
    "fields": [
      "location_name",
      "street_address",
      "city",
      "state",
      "access_information"
    ],
    "readonly": [],
    "filters": null,
    "actions": [
      "view",
      "search",
      "sort",
      "filter",
      "edit",
      "create",
      "cancel",
      "defer",
      "place",
      "place_week",
      "sequence",
      "release"
    ],
    "seated": false
  },
  "SERVICE_MANAGER": {
    "fields": [
      "location_name",
      "street_address",
      "city",
      "access_information",
      "notes"
    ],
    "readonly": [],
    "filters": {
      "status": [
        "active"
      ]
    },
    "actions": [
      "view",
      "search",
      "sort",
      "filter",
      "schedule",
      "assign_tech",
      "create",
      "cancel",
      "defer",
      "place",
      "place_week",
      "sequence",
      "release"
    ],
    "seated": true
  }
};
  var COMPONENT_ID = 'a0004000-0000-0000-0000-000000000093';
  var LABEL = '[ServiceLocationMapPinsUI]';

  var RENDERER = CONFIG.renderer;
  // THE BLANK GROUND: with no key on the deployment the pins stand on a plain ground and nothing of the map's is called.
  var BLANK_STYLE = { version: 8, name: 'blank ground', sources: {}, layers: [{ id: 'ground', type: 'background', paint: { 'background-color': '#f4f4f4' } }] };
  var SOURCE = 'mp-places', LAYER = 'mp-pins', LAYER_ON = 'mp-pins-on', PIN = 'mp-pin', PIN_ON = 'mp-pin-on';
  // The pin of a SHARED SPOT carries its number, so there is one image for each number met (made when first needed).
  var PIN_MANY = 'mp-pin-n-', PIN_MANY_ON = 'mp-pin-on-n-';
  // THE MAP STANDS IN THE WINDOW (s60 Q18): its least height, and the gap kept under it, in pixels.
  var GROUND_LEAST = 320, GROUND_MARGIN = 16;
  var SEARCH_PAUSE_MS = 300;
  // The event one typed term travels on between the parts of ONE screen (a list and a map behind the same selectors).
  var TERM_EVENT = 'search:term-changed';

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined && text !== null) e.textContent = String(text);
    return e;
  }
  function num(v) {
    if (v === null || v === undefined || v === '') return null;
    var n = Number(v);
    return isFinite(n) ? n : null;
  }
  function words(v) {
    if (v === null || v === undefined) return '';
    if (Array.isArray(v)) return v.filter(function (x) { return x !== null && x !== undefined && x !== ''; }).join(', ');
    return String(v);
  }

  // THE RENDERER, loaded once per page when a map is first shown (never at mount): the script and its stylesheet from the seams.
  function loadRenderer() {
    var lib = window[RENDERER.global];
    if (lib && lib.Map) return Promise.resolve(lib);
    window.__mpRendererLoad = window.__mpRendererLoad || {};
    if (window.__mpRendererLoad[RENDERER.script]) return window.__mpRendererLoad[RENDERER.script];
    var p = new Promise(function (resolve) {
      try {
        if (RENDERER.css && !document.querySelector('link[href="' + RENDERER.css + '"]')) {
          var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = RENDERER.css; l.setAttribute('data-mp-renderer', '1'); document.head.appendChild(l);
        }
        var existing = document.querySelector('script[src="' + RENDERER.script + '"]');
        var sc = existing || document.createElement('script');
        var done = function () { var g = window[RENDERER.global]; resolve(g && g.Map ? g : null); };
        sc.addEventListener('load', done);
        sc.addEventListener('error', function () { delete window.__mpRendererLoad[RENDERER.script]; resolve(null); });
        if (!existing) { sc.src = RENDERER.script; sc.async = true; sc.setAttribute('data-mp-renderer', '1'); document.head.appendChild(sc); }
      } catch (e) { delete window.__mpRendererLoad[RENDERER.script]; resolve(null); }
    });
    window.__mpRendererLoad[RENDERER.script] = p;
    return p;
  }

  // A pin, drawn once: a teardrop with its point at the place. Two fills -- a pin, and the pin whose card is open.
  function pinImage(fill) {
    var w = 27, h = 36, r = 2;
    var c = document.createElement('canvas'); c.width = w * r; c.height = h * r;
    var g = c.getContext('2d'); g.scale(r, r);
    g.beginPath();
    g.moveTo(13.5, 34.5);
    g.bezierCurveTo(13.5, 34.5, 3.5, 21, 3.5, 12.5);
    g.arc(13.5, 12.5, 10, Math.PI, 0, false);
    g.bezierCurveTo(23.5, 21, 13.5, 34.5, 13.5, 34.5);
    g.closePath();
    g.fillStyle = fill; g.fill();
    g.lineWidth = 1.5; g.strokeStyle = '#ffffff'; g.stroke();
    g.beginPath(); g.arc(13.5, 12.5, 3.5, 0, Math.PI * 2); g.fillStyle = '#ffffff'; g.fill();
    var d = g.getImageData(0, 0, c.width, c.height);
    return { width: c.width, height: c.height, data: d.data };
  }

  // The pin of a SHARED SPOT: the same teardrop, a little larger, with the number of rows it stands for in its head where a
  // single pin carries its dot. The number is drawn here, on a canvas, so it needs no font of the map's (a blank ground has none).
  function manyImage(fill, n) {
    var w = 36, h = 48, r = 2;
    var c = document.createElement('canvas'); c.width = w * r; c.height = h * r;
    var g = c.getContext('2d'); g.scale(r, r);
    g.beginPath();
    g.moveTo(18, 46.5);
    g.bezierCurveTo(18, 46.5, 4, 28, 4, 17);
    g.arc(18, 17, 14, Math.PI, 0, false);
    g.bezierCurveTo(32, 28, 18, 46.5, 18, 46.5);
    g.closePath();
    g.fillStyle = fill; g.fill();
    g.lineWidth = 1.5; g.strokeStyle = '#ffffff'; g.stroke();
    var text = n > 99 ? '99+' : String(n);
    g.fillStyle = '#ffffff';
    g.font = '700 ' + (text.length > 2 ? 11 : (text.length > 1 ? 13 : 15)) + 'px "Segoe UI", Helvetica, Arial, sans-serif';
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText(text, 18, 17.5);
    var d = g.getImageData(0, 0, c.width, c.height);
    return { width: c.width, height: c.height, data: d.data };
  }

  class ServiceLocationMapPinsUI {
    constructor() {
      this.id = 'service-location-map';
      this.componentId = COMPONENT_ID;
      this.container = null;
      this.root = null;
      this.context = null;
      this._client = null;
      this._mounted = false;

      // THE CONDITION: the panel's conditions and the typed term. Both narrow WITHIN the role's own filters, never past them.
      this.conditions = [];
      this.term = '';

      // THE ANSWER: every row read, the rows that carry coordinates (the pins), and how many do not.
      this.rows = [];
      this.pinned = [];
      this.byKey = {};
      this.unpinned = 0;
      // THE SPOTS: the pinned rows by where they stand. Rows on EXACTLY the same coordinates are one spot, and one pin.
      this.spots = [];
      this.spotByKey = {};
      this.state = 'idle';            // idle | loading | ready | failed
      this.failure = null;            // the words of a failed read or a map that could not be drawn
      this.dirty = true;              // the condition changed since the last read (or nothing has been read yet)
      this._drawPending = false;      // an answer stands that the map has not drawn yet (it was hidden)
      this._seq = 0;
      this._asker = null;

      // THE MAP: built when first shown.
      this.map = null;
      this._mapBuilding = null;
      this.ground = null;             // tiles | blank
      this.selected = null;           // the key of the spot whose card is open
      this._cardHolds = '';           // the rows that card lists, as their keys
      this._popup = null;

      this._docHandlers = [];
      this._observer = null;
      this._searchTimer = null;
      this._syncTimer = null;
    }

    // REQUIRED: mount(container) -- render into an EMPTY host and leave markup behind (the mount contract).
    mount(container) {
      if (this._mounted) throw new Error('Component is already mounted. Call unmount() first.');
      if (!container) throw new Error('mount(container) requires a container element');
      this.container = container;
      container.innerHTML = MARKUP;
      this.root = container.firstElementChild;
      this.countEl = this.root.querySelector('[data-mp="count"]');
      this.groundEl = this.root.querySelector('[data-mp="map"]');
      this.searchEl = this.root.querySelector('[data-mp="search"]');
      this._mounted = true;

      var self = this;
      if (this.searchEl) {
        this.searchEl.value = this.term;
        this.searchEl.addEventListener('input', function () {
          var typed = self.searchEl.value;
          if (self._searchTimer) clearTimeout(self._searchTimer);
          self._searchTimer = setTimeout(function () { self.setTerm(typed, 'typed'); }, SEARCH_PAUSE_MS);
        });
      }

      // THE PANEL IS HEARD ON THE PAGE, as a list hears it. A part off the current route lets the event pass (another feature's
      // panel is not this map's); a part hidden behind its screen's selectors remembers the condition and reads when it is shown.
      this.listen('filter:filter-changed', function (e) {
        if (self.offRoute()) return;
        self.conditions = ((e.detail && e.detail.conditions) || []).map(function (c) { return Object.assign({}, c); });
        self.changed();
      });
      this.listen('filter:filter-cleared', function () {
        if (self.offRoute()) return;
        self.conditions = [];
        self.changed();
      });
      // ONE TERM IN THE PARTS OF ONE SCREEN: the term typed in another part's box of the same screen is taken here.
      this.listen(TERM_EVENT, function (e) {
        var d = e.detail || {};
        if (!CONFIG.search || d.source === COMPONENT_ID || self.offRoute()) return;
        var scope = self.scope();
        if (!scope || d.scope !== scope) return;
        var term = typeof d.term === 'string' ? d.term : '';
        if (term === self.term) return;
        self.term = term;
        if (self.searchEl && document.activeElement !== self.searchEl) self.searchEl.value = term;
        self.changed();
      });

      // SHOWN, HIDDEN, RESIZED: the map is built and read when its ground first has a size, and fitted to it again after. The
      // PAGE is watched too (1.1.0): the map stands in the window, so a panel above it that opens or closes moves its top.
      if (typeof ResizeObserver !== 'undefined') {
        this._observer = new ResizeObserver(function () { self.sync(); });
        this._observer.observe(this.groundEl);
        if (document.body) this._observer.observe(document.body);
      }
      this._onResize = function () { self.sync(); };
      window.addEventListener('resize', this._onResize);

      this.renderCount();
      this.syncSoon();
      container.dispatchEvent(new CustomEvent('blueprint:ready', { detail: { componentId: COMPONENT_ID }, bubbles: true, composed: true }));
      return this;
    }

    unmount() {
      if (!this._mounted) return;
      this._seq++;
      if (this._searchTimer) { clearTimeout(this._searchTimer); this._searchTimer = null; }
      if (this._syncTimer) { clearTimeout(this._syncTimer); this._syncTimer = null; }
      this._docHandlers.forEach(function (h) { document.removeEventListener(h[0], h[1]); });
      this._docHandlers = [];
      if (this._observer) { this._observer.disconnect(); this._observer = null; }
      if (this._onResize) { window.removeEventListener('resize', this._onResize); this._onResize = null; }
      this.closeCard();
      if (this.map) { try { this.map.remove(); } catch (ignored) { /* gone */ } }
      this.map = null; this._mapBuilding = null;
      if (this.container) this.container.innerHTML = '';
      this.root = null; this.container = null; this.countEl = null; this.groundEl = null; this.searchEl = null;
      this._mounted = false;
      // the condition and the client survive unmount; the answer does not
      this.rows = []; this.pinned = []; this.byKey = {}; this.unpinned = 0; this.spots = []; this.spotByKey = {};
      this.state = 'idle'; this.failure = null; this.dirty = true; this._drawPending = false;
    }

    // REQUIRED: onContext(context) -- who is asking. A changed asker (tenant, role, user, or the role's own filters) reads again.
    onContext(context) {
      this.context = Object.assign({}, context || {});
      var ctx = this.context;
      var asker = [ctx.tenant_id || '', ctx.role || '', ctx.user_id || '', JSON.stringify(this.roleFilters())].join('|');
      if (asker !== this._asker) { this._asker = asker; this.dirty = true; }
      this.syncSoon();
      return this;
    }

    listen(name, handler) {
      document.addEventListener(name, handler);
      this._docHandlers.push([name, handler]);
    }

    // ---- where this part stands --------------------------------------------------------------------------------------------

    // Off the current route: the shell hides every part that is not on it (its own host, or the screen's it stands in).
    offRoute() {
      for (var n = this.container; n; n = n.parentElement) {
        if (n.classList && n.classList.contains('mounted-component') && n.style && n.style.display === 'none') return true;
      }
      return false;
    }

    // Shown: the ground has a size. Behind a screen's selectors, or off the route, it has none.
    isShown() {
      return !!(this.groundEl && this.groundEl.offsetWidth > 0 && this.groundEl.offsetHeight > 0);
    }

    // The screen this part stands in (its component id), read off the region the shell mounted it into; null outside a screen.
    scope() {
      var region = this.container && this.container.closest ? this.container.closest('[data-zone][data-parent]') : null;
      return region ? region.getAttribute('data-parent') : null;
    }

    // ---- the condition -----------------------------------------------------------------------------------------------------

    // The filters the signed-in role brings to every read ({} when it brings none).
    roleFilters() {
      var code = this.context && this.context.facet;
      var gate = code && PERSONAS ? PERSONAS[code] : null;
      return (gate && gate.filters) ? gate.filters : {};
    }

    // A term set here (typed, or by the host): kept, said to the other parts of the same screen, and read.
    setTerm(term, by) {
      term = typeof term === 'string' ? term : '';
      if (term === this.term) return this;
      this.term = term;
      if (this.searchEl && by !== 'typed') this.searchEl.value = term;
      var scope = this.scope();
      if (scope) {
        document.dispatchEvent(new CustomEvent(TERM_EVENT, { detail: { term: term, source: COMPONENT_ID, scope: scope, by: by || 'host' } }));
      }
      this.changed();
      return this;
    }

    changed() {
      this.dirty = true;
      this.sync();
    }

    // NOT IN THE SAME BREATH AS THE MOUNT. A shell mounts every part and hands the context in one pass, and a screen hides the
    // parts its selectors do not show a moment after they arrive: a map that looked at itself during the mount would find itself
    // shown, read, and load its renderer for a view nobody chose. The first look waits until the page has settled.
    syncSoon() {
      var self = this;
      if (this._syncTimer) return;
      this._syncTimer = setTimeout(function () { self._syncTimer = null; self.sync(); }, 0);
    }

    // Do what is owed, and only when shown: fit the map to its ground, read when the condition changed, draw an answer that waits.
    sync() {
      if (!this._mounted || this.offRoute() || !this.isShown()) return;
      this.stand();
      if (this.map) { try { this.map.resize(); } catch (ignored) { /* the map keeps its size */ } }
      if (this.dirty) {
        if (this.context && this.dataClient()) this.load();
      } else if (this._drawPending) {
        this.draw();
      }
    }

    // THE MAP STANDS IN THE WINDOW (1.1.0, SJ s60 Q18): its bottom edge is the window's bottom edge, and it is never lower than
    // its least height. Measured from the top of the PAGE, not of the window, so scrolling changes nothing. Before this the ground
    // asked for a share of the window's height whatever stood above it, and its middle -- where one pin left by a filter is put --
    // could lie under the window's edge.
    stand() {
      if (!this.groundEl || !this.root) return;
      var top = this.groundEl.getBoundingClientRect().top + (window.pageYOffset || document.documentElement.scrollTop || 0);
      var tall = Math.max(GROUND_LEAST, Math.floor(window.innerHeight - top - GROUND_MARGIN));
      if (Math.abs(tall - this.groundEl.offsetHeight) < 1) return;
      this.groundEl.style.height = tall + 'px';
      this.root.style.setProperty('--mp-ground-h', tall + 'px');
    }

    // ---- the read ----------------------------------------------------------------------------------------------------------

    // The client the read goes through: the shell's own (its token read fresh per request), on this part's schema. A shell that
    // publishes no ShellData gets a client of this part's own, the way a list makes one.
    dataClient() {
      var ctx = window.AppContext || {};
      var sb = (this.context && this.context.supabase) || ctx.supabase || null;
      var shellSchema = (ctx.supabase && ctx.supabase.schema) || 'public';
      var schema = CONFIG.schema;
      if (window.ShellData) return shellSchema === schema ? window.ShellData : window.ShellData.schema(schema);
      if (this._client) return this._client;
      if (!sb || !sb.url || !sb.anonKey || !window.supabase || !window.supabase.createClient) return null;
      this._client = window.supabase.createClient(sb.url, sb.anonKey, {
        db: { schema: schema },
        global: { headers: ctx.authHeaders || {} }
      });
      return this._client;
    }

    // One page of the read, under the whole condition: the tenant, the role's own filters, the panel's conditions, the term.
    pageQuery(client, from, size, counted) {
      var ctx = this.context || {};
      var q = client.from(CONFIG.table).select(CONFIG.select.join(','), counted ? { count: 'exact' } : undefined);
      if (CONFIG.tenant_scoped) q = q.eq('tenant_id', ctx.tenant_id);

      // THE ROLE'S OWN FILTERS first. One that names a column the settings do not name is skipped, as a list skips it.
      var role = this.roleFilters();
      Object.keys(role).forEach(function (column) {
        if (CONFIG.known.indexOf(column) < 0) {
          console.warn(LABEL + " the role's filter on '" + column + "' is skipped -- not a column this map's settings name");
          return;
        }
        var allowed = role[column];
        q = Array.isArray(allowed) ? q.in(column, allowed) : q.eq(column, allowed);
      });

      // THE PANEL'S CONDITIONS, ANDed, applied UNDER the role's filters above -- narrowing within the role's scope, never past
      // it. The operators are the list's own: equals / in / contains (substring) / cs (array member).
      (this.conditions || []).forEach(function (c) {
        if (!c || !c.field || c.value === '' || c.value === null || c.value === undefined) return;
        if (c.operator === 'cs') q = q.contains(c.field, [c.value]);
        else if (c.operator === 'in') q = q.in(c.field, Array.isArray(c.value) ? c.value : [c.value]);
        else if (c.operator === 'contains' || c.operator === 'ilike' || c.operator === 'like') q = q.ilike(c.field, '%' + String(c.value).replace(/[%,()*]/g, ' ').trim() + '%');
        else q = q.eq(c.field, c.value);
      });

      // THE SEARCH: the declared fields, OR across them, ANDed with everything above. Commas, parens and wildcards in the typed
      // text are neutralized -- a search box must never be a query editor.
      if (CONFIG.search && this.term) {
        var t = String(this.term).replace(/[%,()*]/g, ' ').trim();
        if (t) q = q.or(CONFIG.search.fields.map(function (f) { return f + '.ilike.%' + t + '%'; }).join(','));
      }
      return q.order(CONFIG.primary_key, { ascending: true }).range(from, from + size - 1);
    }

    // EVERY ROW IS ASKED FOR: page after page until the read is whole. The first page carries the read's own count, so a server
    // that answers fewer rows than asked cannot pass for the end.
    async load() {
      var self = this, seq = ++this._seq;
      this.dirty = false;
      this.setState('loading');
      try {
        var ctx = this.context || {};
        var client = this.dataClient();
        if (!client) throw new Error('the page offers no data client');
        if (CONFIG.tenant_scoped && !ctx.tenant_id) throw new Error('the context names no tenant');
        var rows = [], from = 0, total = null, size = CONFIG.page_size;
        for (;;) {
          var res = await this.pageQuery(client, from, size, from === 0);
          if (seq !== this._seq) return;                 // a newer condition is being read
          if (res.error) throw new Error(res.error.message || String(res.error));
          var page = res.data || [];
          if (from === 0 && typeof res.count === 'number') total = res.count;
          rows = rows.concat(page);
          from += page.length;
          if (page.length === 0) break;
          if (total !== null ? rows.length >= total : page.length < size) break;
        }
        var pinned = [], byKey = {}, unpinned = 0;
        rows.forEach(function (row) {
          var lat = num(row[CONFIG.latitude]), lng = num(row[CONFIG.longitude]);
          if (lat === null || lng === null || lat < -90 || lat > 90 || lng < -180 || lng > 180) { unpinned++; return; }
          var key = String(row[CONFIG.primary_key]);
          var pin = { key: key, lat: lat, lng: lng, row: row };
          pinned.push(pin); byKey[key] = pin;
        });
        // ONE PIN FOR A SHARED SPOT (1.1.0): rows whose two coordinates are EXACTLY the same stand on one spot. Nearness groups
        // nothing. A spot is named by the first of its rows in the read's order, so a spot of one row is that row, as before.
        var spots = [], at = {}, spotByKey = {};
        pinned.forEach(function (pin) {
          var where = pin.lat + ',' + pin.lng;
          var spot = at[where];
          if (!spot) { spot = at[where] = { key: pin.key, lat: pin.lat, lng: pin.lng, pins: [] }; spots.push(spot); spotByKey[spot.key] = spot; }
          spot.pins.push(pin);
          pin.spot = spot;
        });
        this.rows = rows; this.pinned = pinned; this.byKey = byKey; this.unpinned = unpinned; this.failure = null;
        this.spots = spots; this.spotByKey = spotByKey;
        await this.draw();
        if (seq !== this._seq) return;
        this.container.dispatchEvent(new CustomEvent('blueprint:loaded', { detail: { count: pinned.length, total: rows.length, unpinned: unpinned }, bubbles: true, composed: true }));
      } catch (e) {
        if (seq !== this._seq || !this._mounted) return;
        // A FAILED READ LOOKS FAILED: the line says so, and no pin of an older answer stays on the map.
        this.rows = []; this.pinned = []; this.byKey = {}; this.unpinned = 0; this.spots = []; this.spotByKey = {};
        this.failure = 'The ' + CONFIG.noun.many + ' could not be read from ' + CONFIG.destination + ': ' + ((e && e.message) || String(e));
        this.closeCard();
        this.putPins();
        this.setState('failed');
        console.error(LABEL + ' ' + this.failure);
        this.container.dispatchEvent(new CustomEvent('blueprint:error', { detail: { code: 'DATA_LOAD_FAILED', message: this.failure, details: { endpoint: '/' + CONFIG.table } }, bubbles: true, composed: true }));
      }
    }

    // ---- the map -----------------------------------------------------------------------------------------------------------

    // Draw the answer that stands. Hidden, it waits (sync draws it when the map is next shown).
    async draw() {
      if (!this._mounted) return;
      if (!this.isShown()) { this._drawPending = true; return; }
      this._drawPending = false;
      var seq = this._seq;
      var map = await this.ensureMap();
      if (!this._mounted || seq !== this._seq) return;   // a newer read draws itself
      if (!map) { this.setState('failed'); return; }
      // a card stays open only while its spot still holds exactly the rows it lists
      if (this.selected && this.holds(this.spotByKey[this.selected]) !== this._cardHolds) this.closeCard();
      this.putPins();
      this.fit();
      this.setState('ready');
    }

    ensureMap() {
      if (this.map) return Promise.resolve(this.map);
      if (!this._mapBuilding) this._mapBuilding = this.buildMap();
      return this._mapBuilding;
    }

    async buildMap() {
      var self = this;
      var lib = await loadRenderer();
      if (!this._mounted) return null;
      if (!lib) {
        this.failure = "The map could not be drawn: its renderer could not be loaded (" + RENDERER.script + ")";
        this._mapBuilding = null;
        return null;
      }
      // THE SEAM: the deployment's key, or none -- with none, THE BLANK GROUND: no style of the map's, no tile, no call to its API
      var ctx = window.AppContext || {};
      var token = ctx.integrations && ctx.integrations[RENDERER.token_key];
      var keyed = !!(token && !/^__/.test(String(token)));
      this.ground = keyed ? 'tiles' : 'blank';
      this.groundEl.setAttribute('data-mp-ground', this.ground);
      var opts = { container: this.groundEl, style: keyed ? RENDERER.style : BLANK_STYLE, attributionControl: keyed, testMode: !keyed };
      if (keyed) opts.accessToken = token;
      else {
        opts.accessToken = 'pk.no-key-on-this-deployment';
        opts.transformRequest = function (url) { return /^https?:\/\/[a-z.-]*mapbox\.com\//i.test(String(url)) ? { url: 'data:application/json,{}' } : { url: url }; };
        // The library's TELEMETRY goes to its events host by its own fetch and beacon, outside transformRequest: on the blank
        // ground both are answered here, so nothing of the map's is called. One patch per page, shared with the board's.
        if (!window.__bdMapQuiet) {
          window.__bdMapQuiet = true;
          var isEvents = function (u) { return /^https?:\/\/events\.mapbox\.com\//i.test(String(u && u.url ? u.url : u)); };
          var isSession = function (u) { return /^https?:\/\/api\.mapbox\.com\/map-sessions\//i.test(String(u && u.url ? u.url : u)); };
          var realFetch = window.fetch;
          if (realFetch) window.fetch = function (input) {
            if (isEvents(input)) return Promise.resolve(new Response(null, { status: 204 }));
            if (isSession(input)) return Promise.resolve(new Response('{}', { status: 200, headers: { 'Content-Type': 'application/json' } }));
            return realFetch.apply(this, arguments);
          };
          if (navigator.sendBeacon) { var realBeacon = navigator.sendBeacon.bind(navigator); navigator.sendBeacon = function (u, d) { return isEvents(u) ? true : realBeacon(u, d); }; }
        }
      }
      var map;
      try { map = new lib.Map(opts); }
      catch (e) {
        this.failure = 'The map could not be drawn: ' + e.message;
        this._mapBuilding = null;
        return null;
      }
      map.on('error', function (e) {
        var m = (e && e.error && e.error.message) || 'the renderer reports an error';
        if (!keyed && /token|access|401|unauthori/i.test(m)) return;
        console.warn(LABEL + " the map's ground: " + m);
        self.groundEl.setAttribute('data-mp-ground-note', m);
      });
      await new Promise(function (res) { if (map.loaded()) res(); else { map.once('load', res); setTimeout(res, 8000); } });
      if (!this._mounted) { try { map.remove(); } catch (ignored) { /* gone */ } return null; }
      try {
        if (lib.NavigationControl) map.addControl(new lib.NavigationControl({ showCompass: false }), 'top-right');
        if (!map.hasImage(PIN)) map.addImage(PIN, pinImage('#161616'), { pixelRatio: 2 });
        if (!map.hasImage(PIN_ON)) map.addImage(PIN_ON, pinImage('#0f62fe'), { pixelRatio: 2 });
        map.addSource(SOURCE, { type: 'geojson', data: { type: 'FeatureCollection', features: [] } });
        // EVERY SPOT IS DRAWN: pins that stand NEAR each other may overlap, and none is dropped for another. Rows on exactly the
        // same spot are ONE pin that carries their number (putPins names each spot's image).
        var layout = { 'icon-image': ['get', 'i'], 'icon-anchor': 'bottom', 'icon-allow-overlap': true, 'icon-ignore-placement': true };
        map.addLayer({ id: LAYER, type: 'symbol', source: SOURCE, layout: layout });
        map.addLayer({ id: LAYER_ON, type: 'symbol', source: SOURCE, filter: ['==', ['get', 'k'], ''], layout: Object.assign({}, layout, { 'icon-image': ['get', 'o'] }) });
        map.on('click', LAYER, function (e) {
          var f = e.features && e.features[0];
          if (f && f.properties) self.openCard(String(f.properties.k), 'click');
        });
        map.on('mouseenter', LAYER, function () { map.getCanvas().style.cursor = 'pointer'; });
        map.on('mouseleave', LAYER, function () { map.getCanvas().style.cursor = ''; });
      } catch (e) {
        this.failure = 'The pins could not be drawn: ' + e.message;
        try { map.remove(); } catch (ignored) { /* gone */ }
        this._mapBuilding = null;
        return null;
      }
      if (!keyed) {
        // THE FACE SAYS WHAT GROUND IT STANDS ON: with no key the street map is absent, and the corner says so.
        var corner = el('div', 'map-pins__ground-note', 'No street map on this deployment (no map key): the pins stand on a blank ground.');
        corner.setAttribute('data-mp', 'ground-note');
        this.groundEl.appendChild(corner);
      }
      this.map = map;
      this.groundEl.__mpMap = map;
      return map;
    }

    // The pins as the map's source: one feature for every SPOT -- a row that carries coordinates, or the several rows that stand
    // on exactly the same ones (n says how many, and the pin shows it). With no map (or a failed read) nothing.
    putPins() {
      var map = this.map;
      var features = this.spots.map(function (s) {
        var n = s.pins.length;
        if (n > 1 && map) {
          try {
            if (!map.hasImage(PIN_MANY + n)) map.addImage(PIN_MANY + n, manyImage('#161616', n), { pixelRatio: 2 });
            if (!map.hasImage(PIN_MANY_ON + n)) map.addImage(PIN_MANY_ON + n, manyImage('#0f62fe', n), { pixelRatio: 2 });
          } catch (e) { console.warn(LABEL + ' the pin of a shared spot could not be drawn: ' + e.message); }
        }
        return {
          type: 'Feature', geometry: { type: 'Point', coordinates: [s.lng, s.lat] },
          properties: { k: s.key, n: n, i: n > 1 ? PIN_MANY + n : PIN, o: n > 1 ? PIN_MANY_ON + n : PIN_ON }
        };
      });
      var collection = { type: 'FeatureCollection', features: features };
      if (this.groundEl) this.groundEl.__mpGeo = collection;
      if (!this.map) return;
      try {
        var src = this.map.getSource(SOURCE);
        if (src && src.setData) src.setData(collection);
        this.map.setFilter(LAYER_ON, ['==', ['get', 'k'], this.selected || '']);
      } catch (e) { console.warn(LABEL + " the map's source: " + e.message); }
    }

    // The map drawn to hold every pin: when it opens and after every narrowing. With no pin the map keeps its view.
    fit() {
      if (!this.map || this.pinned.length === 0) return;
      var b = [[180, 90], [-180, -90]];
      this.pinned.forEach(function (p) {
        b[0][0] = Math.min(b[0][0], p.lng); b[0][1] = Math.min(b[0][1], p.lat);
        b[1][0] = Math.max(b[1][0], p.lng); b[1][1] = Math.max(b[1][1], p.lat);
      });
      try { this.map.fitBounds(b, { padding: 56, duration: 0, maxZoom: 15 }); } catch (ignored) { /* the map keeps its view */ }
    }

    // ---- a pin's card ------------------------------------------------------------------------------------------------------

    // The rows a spot holds, as their keys in the read's order ('' for no spot): what an open card was built from.
    holds(spot) {
      return spot ? spot.pins.map(function (p) { return p.key; }).join('|') : '';
    }

    // THE ONE LINK of a row: it moves to the record's own page, the list's row click -- the id rides on the page's navigation
    // event and the shell moves to the record route. Null when the settings name no link or the row has no id for it.
    linkTo(row, text, cls, mark) {
      var self = this, link = CONFIG.card.link;
      if (!link || row[link.key] === null || row[link.key] === undefined || row[link.key] === '') return null;
      var id = String(row[link.key]);
      var route = link.record_route ? link.record_route.replace(/:[^/]+/, encodeURIComponent(id)) : null;
      var a = el('a', cls, text);
      a.setAttribute('data-mp', mark);
      a.setAttribute('data-id', id);
      a.href = route ? '#' + route : '#';
      a.addEventListener('click', function (e) {
        e.preventDefault();
        self.container.dispatchEvent(new CustomEvent('blueprint:navigate', {
          detail: { route: route || ('/service_location/' + id), id: id, record_route: link.record_route || null, params: { mode: 'view', record: row } },
          bubbles: true, composed: true
        }));
      });
      return a;
    }

    // A SHARED SPOT'S CARD (1.1.0), read only: how many stand here, then each of them by its title, A to Z, as a link to ITS OWN
    // record, with the settings' line under the name (a place's address tells two records on one spot apart).
    sharedCard(card, spot) {
      var self = this, title = CONFIG.card.title, shared = CONFIG.card.shared;
      var head = el('h3', 'map-pins__card-title', spot.pins.length + ' ' + CONFIG.noun.many + ' at this spot');
      head.setAttribute('data-mp', 'card-title');
      card.appendChild(head);
      var list = el('ul', 'map-pins__card-rows');
      list.setAttribute('data-mp', 'card-rows');
      var rows = spot.pins.map(function (p) { return p; }).sort(function (a, b) {
        var byName = words(a.row[title]).localeCompare(words(b.row[title]), undefined, { sensitivity: 'base' });
        return byName !== 0 ? byName : (a.key < b.key ? -1 : (a.key > b.key ? 1 : 0));
      });
      rows.forEach(function (p) {
        var item = el('li', 'map-pins__card-row');
        item.setAttribute('data-mp', 'card-row');
        item.setAttribute('data-key', p.key);
        var name = words(p.row[title]) || '\u2013';
        var a = self.linkTo(p.row, name, 'map-pins__card-row-link', 'card-row-link');
        if (a) item.appendChild(a);
        else { var plain = el('span', 'map-pins__card-row-name', name); plain.setAttribute('data-mp', 'card-row-name'); item.appendChild(plain); }
        if (shared) {
          var line = shared.fields.map(function (f) { return words(p.row[f]); }).filter(Boolean).join(', ');
          if (line) { var under = el('span', 'map-pins__card-row-line', line); under.setAttribute('data-mp', 'card-row-line'); item.appendChild(under); }
        }
        list.appendChild(item);
      });
      card.appendChild(list);
    }

    // A CARD THE MAP'S EDGE WOULD CUT IS BROUGHT INSIDE IT (1.1.0): the card is set above its pin and the map is moved just far
    // enough. A card that already stands whole is left where the renderer put it, as before.
    keepCardInView(card, spot, tall) {
      try {
        var lib = window[RENDERER.global], m = 8;
        var g = this.groundEl.getBoundingClientRect(), c = card.getBoundingClientRect();
        if (c.top >= g.top + m && c.bottom <= g.bottom - m && c.left >= g.left + m && c.right <= g.right - m) return;
        this._popup.remove();
        this._popup = new lib.Popup({ anchor: 'bottom', closeButton: false, closeOnClick: false, offset: [0, -tall], maxWidth: '22rem', className: 'map-pins__popup' })
          .setLngLat([spot.lng, spot.lat]).setDOMContent(card).addTo(this.map);
        c = card.getBoundingClientRect();
        var dx = 0, dy = 0;
        if (c.top < g.top + m) dy = c.top - (g.top + m);
        else if (c.bottom + tall > g.bottom - m) dy = c.bottom + tall - (g.bottom - m);   // a pin under the edge (opened by the host) comes into view with its card
        if (c.left < g.left + m) dx = c.left - (g.left + m);
        else if (c.right > g.right - m) dx = c.right - (g.right - m);
        if (dx || dy) this.map.panBy([dx, dy], { duration: 0 });
      } catch (ignored) { /* the card stays where the renderer put it */ }
    }

    // A PIN'S CARD, read only: the head, the facts with their labels, one link, a way to close it. Nothing here can be changed.
    // The key is a row's: the card opened is its SPOT's -- the row's own card, or the shared card when several rows stand there.
    openCard(key, by) {
      var pin = this.byKey[key];
      if (!pin || !this.map) return this;
      var spot = pin.spot || { key: pin.key, lat: pin.lat, lng: pin.lng, pins: [pin] };
      var many = spot.pins.length > 1;
      if (many) { pin = spot.pins[0]; key = spot.key; }
      this.closeCard();
      var self = this, row = pin.row, lib = window[RENDERER.global];
      var card = el('div', 'map-pins__card' + (many ? ' map-pins__card--shared' : ''));
      card.setAttribute('data-mp', 'card');
      card.setAttribute('data-key', key);
      card.setAttribute('data-mp-rows', String(spot.pins.length));
      var close = el('button', 'map-pins__card-close', '\u00d7');
      close.type = 'button';
      close.setAttribute('data-mp', 'card-close');
      close.setAttribute('aria-label', 'Close');
      close.addEventListener('click', function () { self.closeCard(); });
      card.appendChild(close);
      if (many) this.sharedCard(card, spot);
      else {
      var head = el('h3', 'map-pins__card-title', words(row[CONFIG.card.title]) || '\u2013');
      head.setAttribute('data-mp', 'card-title');
      card.appendChild(head);
      var list = el('dl', 'map-pins__card-facts');
      CONFIG.card.facts.forEach(function (fact) {
        var value = fact.fields.map(function (f) { return words(row[f]); }).filter(Boolean).join(', ');
        var line = el('div', 'map-pins__card-fact');
        line.appendChild(el('dt', null, fact.label));
        var dd = el('dd');
        dd.setAttribute('data-fact', fact.label);
        if (fact.as === 'chip' && value) {
          dd.appendChild(el('span', 'map-pins__chip map-pins__chip--' + value.toLowerCase().replace(/[^a-z0-9]+/g, '-'), value));
        } else dd.textContent = value || '\u2013';
        line.appendChild(dd);
        list.appendChild(line);
      });
      card.appendChild(list);
      var a = CONFIG.card.link ? this.linkTo(row, CONFIG.card.link.label, 'map-pins__card-link', 'card-link') : null;
      if (a) card.appendChild(a);
      }
      this.selected = key;
      this._cardHolds = this.holds(spot);
      // the pin of a shared spot is the taller one, so its card stands a little further from the point
      var tall = many ? 50 : 38, side = many ? 19 : 14, mid = many ? 27 : 20;
      try {
        this.map.setFilter(LAYER_ON, ['==', ['get', 'k'], key]);
        var away = { 'top': [0, 6], 'top-left': [0, 6], 'top-right': [0, 6], 'bottom': [0, -tall], 'bottom-left': [0, -tall], 'bottom-right': [0, -tall], 'left': [side, -mid], 'right': [-side, -mid] };
        this._popup = new lib.Popup({ closeButton: false, closeOnClick: false, offset: away, maxWidth: '22rem', className: 'map-pins__popup' })
          .setLngLat([spot.lng, spot.lat]).setDOMContent(card).addTo(this.map);
      } catch (e) { console.warn(LABEL + ' the card could not be opened: ' + e.message); this.selected = null; this._cardHolds = ''; return this; }
      this.keepCardInView(card, spot, tall);
      this.groundEl.setAttribute('data-mp-selected', key);
      this.container.dispatchEvent(new CustomEvent('map:pin-opened', { detail: { componentId: COMPONENT_ID, key: key, rows: spot.pins.length, by: by || 'host' }, bubbles: true, composed: true }));
      return this;
    }

    closeCard() {
      if (this._popup) { try { this._popup.remove(); } catch (ignored) { /* gone */ } this._popup = null; }
      this.selected = null;
      this._cardHolds = '';
      if (this.groundEl) this.groundEl.removeAttribute('data-mp-selected');
      if (this.map) { try { this.map.setFilter(LAYER_ON, ['==', ['get', 'k'], '']); } catch (ignored) { /* the layer is gone */ } }
      return this;
    }

    // ---- the line above the map --------------------------------------------------------------------------------------------

    setState(state) {
      this.state = state;
      if (this.groundEl) {
        this.groundEl.setAttribute('data-mp-state', state);
        // data-mp-pins: the ROWS on the map, the number the line says. data-mp-spots (1.1.0): the pins drawn -- fewer when rows
        // share a spot, the same when none does.
        this.groundEl.setAttribute('data-mp-pins', String(state === 'ready' ? this.pinned.length : 0));
        this.groundEl.setAttribute('data-mp-spots', String(state === 'ready' ? this.spots.length : 0));
        this.groundEl.setAttribute('data-mp-unpinned', String(state === 'ready' ? this.unpinned : 0));
        this.groundEl.setAttribute('data-mp-read', String(this.rows.length));
      }
      this.renderCount();
    }

    // How many are shown, and how many are NOT on the map for want of coordinates (said only when it is not zero).
    renderCount() {
      if (!this.countEl) return;
      var n = CONFIG.noun, text = '';
      if (this.state === 'failed') text = this.failure || ('The ' + n.many + ' could not be read');
      else if (this.state === 'loading') text = 'reading the ' + n.many + '...';
      else if (this.state === 'ready') {
        var shown = this.pinned.length, off = this.unpinned;
        text = shown + ' ' + (shown === 1 ? n.one : n.many) + ' shown';
        if (off > 0) text += ' \u00b7 ' + off + ' ' + (off === 1 ? n.one + ' is' : n.many + ' are') + ' not on the map (no coordinates)';
      }
      this.countEl.textContent = text;
      this.countEl.classList.toggle('map-pins__count--failed', this.state === 'failed');
    }

    getState() {
      return {
        state: this.state, shown: this.pinned.length, spots: this.spots.length, unpinned: this.unpinned, read: this.rows.length,
        term: this.term, conditions: this.conditions.map(function (c) { return Object.assign({}, c); }),
        selected: this.selected, ground: this.ground, mounted: this._mounted
      };
    }

    getMetadata() {
      return { component_id: COMPONENT_ID, blueprint_id: 'c1000000-0000-0000-0000-000000000001', pattern_type: 'MAP-PINS', entity: 'service_location', reads: CONFIG.destination };
    }
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = ServiceLocationMapPinsUI;
  }

  // SHELL CONTRACT -- register under the COMPONENT's id (the running key, SJ s55 Q10 leg 2).
  if (typeof window !== 'undefined') {
    window.ServiceLocationMapPinsUI = ServiceLocationMapPinsUI;
    window.PatternRegistry = window.PatternRegistry || {};
    window.PatternRegistry['a0004000-0000-0000-0000-000000000093'] = ServiceLocationMapPinsUI;
  }
})();
