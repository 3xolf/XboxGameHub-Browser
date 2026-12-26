/* Full Gamepad-to-keyboard / postMessage bridge for Xbox Arcade. */
export function pollGamepadToFrame(frameEl, adapter, prevState = { buttons: [], axes: {} }, targetOrigin = window.location.origin) {
  const pads = Array.from(navigator.getGamepads?.() || []);
  const pad = pads.find(p => p && p.connected);
  if (!pad || !adapter || !frameEl) return prevState;

  const targetWin = frameEl.contentWindow;
  const prevButtons = Array.isArray(prevState.buttons) ? prevState.buttons : [];
  const nextButtons = pad.buttons.map((btn, idx) => {
    const pressed = Boolean(btn && btn.pressed);
    const code = adapter.buttons?.[idx];
    const action = adapter.actions?.[idx];
    if (code && pressed !== Boolean(prevButtons[idx]) && targetWin) {
      targetWin.postMessage({ type: "XBOX_ARCADE_INPUT", code, action, pressed }, targetOrigin);
    }
    return pressed;
  });

  const deadzone = adapter.axesDeadzone ?? adapter.axes?.deadzone ?? 0.25;
  const axes = pad.axes || [];
  const prevAxes = prevState.axes || {};
  const nextAxes = { ...prevAxes };

  const emitAxis = (key, code, active) => {
    if (!code || !targetWin) return;
    if (Boolean(prevAxes[key]) !== active) {
      targetWin.postMessage({ type: "XBOX_ARCADE_INPUT", code, action: key, pressed: active }, targetOrigin);
    }
    nextAxes[key] = active;
  };

  if (adapter.axes?.moveX) {
    const [neg, pos] = adapter.axes.moveX;
    emitAxis("moveLeft", neg, (axes[0] || 0) < -deadzone);
    emitAxis("moveRight", pos, (axes[0] || 0) > deadzone);
  }
  if (adapter.axes?.moveY) {
    const [neg, pos] = adapter.axes.moveY;
    emitAxis("moveForward", neg, (axes[1] || 0) < -deadzone);
    emitAxis("moveBackward", pos, (axes[1] || 0) > deadzone);
  }
  if (adapter.axes?.steerX) {
    const [neg, pos] = adapter.axes.steerX;
    emitAxis("steerLeft", neg, (axes[0] || 0) < -deadzone);
    emitAxis("steerRight", pos, (axes[0] || 0) > deadzone);
  }

  return { buttons: nextButtons, axes: nextAxes };
}

export function installSameOriginReceiver(target = document, allowedOrigin = window.location.origin) {
  window.addEventListener("message", (event) => {
    if (allowedOrigin !== "*" && event.origin !== allowedOrigin) return;
    const msg = event.data;
    if (!msg || msg.type !== "XBOX_ARCADE_INPUT" || !msg.code) return;
    const type = msg.pressed ? "keydown" : "keyup";
    const ev = new KeyboardEvent(type, { code: msg.code, key: msg.code, bubbles: true, cancelable: true });
    target.dispatchEvent(ev);
  });
}
