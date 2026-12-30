/**
 * Aviso breve abajo de la pantalla. Se lee en voz alta y se va solo.
 * Con accion (por ejemplo, deshacer) dura mas.
 *
 *   toast("Suscripcion borrada", { label: "Deshacer", onClick: restore })
 */
let box;
let timer;

export function toast(message, action) {
  if (!box) {
    box = document.createElement("div");
    box.className = "toast";
    box.popover = "manual";
    box.setAttribute("role", "status");
    document.body.append(box);
  }
  clearTimeout(timer);
  if (box.matches(":popover-open")) box.hidePopover();
  box.replaceChildren(document.createTextNode(message));
  if (action) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = action.label;
    button.addEventListener("click", () => {
      hide();
      action.onClick();
    });
    box.append(button);
  }
  box.showPopover();
  timer = setTimeout(hide, action ? 8000 : 3500);
}

function hide() {
  clearTimeout(timer);
  if (box?.matches(":popover-open")) box.hidePopover();
}
