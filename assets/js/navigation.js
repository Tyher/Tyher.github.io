(() => {
  const nav = document.querySelector("#site-nav");
  const links = nav.querySelector(".nav-links");
  const button = nav.querySelector("button");
  const menu = nav.querySelector("#nav-overflow");

  function setOpen(open) {
    menu.hidden = !open;
    button.setAttribute("aria-expanded", String(open));
  }

  // Keep as many section links as fit beside the title and language switch.
  function fitLinks() {
    setOpen(false);
    links.append(...menu.children);
    button.hidden = true;
    const rightEdge = nav.getBoundingClientRect().right;
    if (links.getBoundingClientRect().right <= rightEdge) return;

    button.hidden = false;
    const limit = button.getBoundingClientRect().left - 30;
    while (links.lastElementChild && links.getBoundingClientRect().right > limit) {
      menu.prepend(links.lastElementChild);
    }
  }

  button.addEventListener("click", () => setOpen(menu.hidden));
  document.addEventListener("click", event => {
    if (!button.contains(event.target)) setOpen(false);
  });
  nav.addEventListener("keydown", event => {
    if (event.key === "Escape" && !menu.hidden) {
      setOpen(false);
      button.focus();
    }
  });

  new ResizeObserver(fitLinks).observe(nav);
  new MutationObserver(fitLinks).observe(document.documentElement, { attributeFilter: ["lang"] });
  fitLinks();
})();
