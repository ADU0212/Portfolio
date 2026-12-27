const copy = document.getElementById("copy");
copy.addEventListener("click", async () => {
  let words = "Copied";
  try {
    await navigator.clipboard.writeText("adityastambe0212@gmail.com");
  } catch {
    words = "Select it to copy";
  }
  copy.textContent = words;
  setTimeout(() => (copy.textContent = "Copy email"), 2000);
});

// Two tabs, Resume and My projects. The address decides what is on screen:
// #my-projects opens that tab, and #atlas opens that project's window over it.
const views = [...document.querySelectorAll(".view")];
const windows = [...document.querySelectorAll("dialog")];
const tabs = [...document.querySelectorAll(".tabs a")];
const items = [...document.querySelectorAll("nav .links a")];
let view = views[0];

// Underline the menu item for the section on screen
const mark = () => {
  const end = innerHeight + scrollY >= document.body.scrollHeight - 4;
  const now = end ? items.at(-1) : items.findLast((a) => document.querySelector(a.hash).getBoundingClientRect().top < innerHeight * 0.35);
  for (const a of items) a.classList.toggle("here", a === now);
};

const show = () => {
  const target = document.getElementById(location.hash.slice(1) || "top");
  const wanted = windows.find((w) => w === target);
  const source = wanted ? document.querySelector(`.view a[href="#${wanted.id}"]`) : target;
  const next = source?.closest(".view") ?? view;

  if (next !== view) {
    view = next;
    for (const v of views) v.hidden = v !== view;
    tabs.forEach((tab, i) => (views[i] === view ? tab.setAttribute("aria-current", "page") : tab.removeAttribute("aria-current")));
    document.querySelector("nav .links").hidden = view !== views[0];
    scrollTo({ top: 0, behavior: "instant" });
    if (!wanted && target !== view) target.scrollIntoView({ behavior: "instant" });
  }

  for (const w of windows) if (w.open && w !== wanted) w.close();
  if (wanted && !wanted.open) {
    wanted.showModal();
    wanted.querySelector(".body").scrollTop = 0;
  }
  document.documentElement.classList.toggle("locked", Boolean(wanted));
  mark();
};

for (const w of windows) {
  w.addEventListener("click", (event) => {
    if (event.target === w || event.target.closest(".close")) w.close();
  });
  w.addEventListener("close", () => {
    if (location.hash !== "#" + w.id) return;
    const tab = view === views[0] ? "" : "#" + view.id;
    history.replaceState(null, "", location.pathname + location.search + tab);
    document.documentElement.classList.remove("locked");
  });
}
addEventListener("scroll", mark, { passive: true });
addEventListener("hashchange", show);
show();
