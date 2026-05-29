(function () {
  const blockedKeys = new Set(["F12"]);
  const blockedCtrlKeys = new Set(["u", "s"]);
  const blockedCtrlShiftKeys = new Set(["i", "j", "c"]);

  function block(event) {
    event.preventDefault();
    event.stopPropagation();
    return false;
  }

  document.addEventListener("contextmenu", block, true);
  document.addEventListener("dragstart", block, true);

  document.addEventListener(
    "keydown",
    (event) => {
      const key = event.key.toLowerCase();

      if (blockedKeys.has(event.key)) {
        block(event);
        return;
      }

      if ((event.ctrlKey || event.metaKey) && blockedCtrlKeys.has(key)) {
        block(event);
        return;
      }

      if ((event.ctrlKey || event.metaKey) && event.shiftKey && blockedCtrlShiftKeys.has(key)) {
        block(event);
      }
    },
    true
  );
})();
