/*
  Tiny tab switcher for the redesigned inner pages.
  <div data-tabs [data-auto="6000"]>
    <button data-tab="a" aria-pressed="true">…</button>
    <div data-panel="a">…</div>         (data-panel can list several keys: "all food")
  </div>
  Panels are hidden with [hidden], except panels with class "fade", which stay
  in place and toggle .is-on (used for the cross-fading hero photos).
*/
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

document.querySelectorAll<HTMLElement>("[data-tabs]").forEach((root) => {
  const buttons = Array.from(root.querySelectorAll<HTMLElement>("[data-tab]"));
  const panels = Array.from(root.querySelectorAll<HTMLElement>("[data-panel]"));

  const show = (key: string) => {
    buttons.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.tab === key)));
    panels.forEach((p) => {
      const on = (p.dataset.panel ?? "").split(" ").includes(key);
      if (p.classList.contains("fade")) p.classList.toggle("is-on", on);
      else p.hidden = !on;
    });
  };

  let held = false;
  buttons.forEach((b) => b.addEventListener("click", () => { held = true; show(b.dataset.tab!); }));

  const auto = Number(root.dataset.auto);
  if (auto && !reduced && buttons.length > 1) {
    window.setInterval(() => {
      if (held || document.hidden) return;
      const i = buttons.findIndex((b) => b.getAttribute("aria-pressed") === "true");
      show(buttons[(i + 1) % buttons.length].dataset.tab!);
    }, auto);
  }
});
