/* The old address of the dashboard (/quint). The dashboard moved to /intellect; this hidden page
   sends bookmarks, kiosk screens, apps and default dashboards that still open /quint on to it,
   keeping anything after the path (?kiosk, #...). */
(() => {
  if (customElements.get("quint-go")) return;
  const target = (to, path, search, hash) => {
    const old = path.replace(/^(\/[^/]+).*$/, "$1");        // "/quint"
    const rest = path.length > old.length ? path.slice(old.length) : "";
    return to + rest + (search || "") + (hash || "");
  };
  class QuintGo extends HTMLElement {
    set panel(p) { this._to = (p && p.config && p.config.to) || "/intellect"; this._go(); }
    set hass(h) {}
    set narrow(n) {}
    set route(r) {}
    connectedCallback() { this._go(); }
    _go() {
      if (this._done || !this.isConnected) return;
      const to = this._to || "/intellect";
      if (location.pathname === to || location.pathname.startsWith(to + "/")) return;
      this._done = true;
      history.replaceState(null, "", target(to, location.pathname, location.search, location.hash));
      window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: true } }));
    }
  }
  customElements.define("quint-go", QuintGo);
  window.__quintGoTarget = target;   // for tests
})();
