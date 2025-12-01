document.addEventListener("click", (e) => {
  const navi = document.querySelector(".navi");
  const naviMenu = document.querySelector(".navi-menu");
  const naviButton = document.querySelector(".navi button");
  const targets = e.composedPath();

  if (null === naviButton || null === navi || null === naviMenu) {
    return;
  }

  if (targets.includes(naviButton)) {
    navi.classList.add("navi-expand");
    return;
  }

  if (!targets.includes(naviMenu)) {
    navi.classList.remove("navi-expand");
    return;
  }
});
