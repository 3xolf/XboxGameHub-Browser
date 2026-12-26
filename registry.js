/* Full Xbox controller adapter registry for Xbox Arcade. */
export const GAME_ADAPTERS = {
  fnaf: {
    name: "HD FNAF Collection",
    sources: [
      "https://github.com/irv77/hd_fnaf",
      "https://github.com/topics/five-nights-at-freddys"
    ],
    mode: "keyboard-bridge",
    buttons: { 0: "Enter", 1: "KeyB", 2: "KeyX", 3: "KeyY", 9: "Escape" },
    actions: { 0: "interact", 1: "lights", 2: "doors", 3: "cameras", 9: "pause" },
    axes: { leftStickDeadzone: 0.35, rightStickDeadzone: 0.35 },
    notes: "B=Lights, X=Doors, Y=Cameras, A=Interact, Start=Pause."
  },
  baldi: {
    name: "Baldi's Basics Online",
    sources: [
      "https://github.com/IgorNebosenko/BaldiBasicsEducation_source",
      "https://github.com/Connierollstheball/connie-baldis-basics-remake",
      "https://github.com/RogueCadet/Baldis-Basics-Cpp-Port",
      "https://github.com/topics/baldisbasics"
    ],
    mode: "same-origin-canvas",
    axesDeadzone: 0.25,
    buttons: { 0: "Enter", 2: "KeyX", 9: "Escape", 14: "ArrowLeft", 15: "ArrowRight" },
    actions: { 0: "interact", 2: "useItem", 9: "pause", 14: "inventoryPrevious", 15: "inventoryNext" },
    axes: { moveX: ["KeyA", "KeyD"], moveY: ["KeyW", "KeyS"], deadzone: 0.25 },
    notes: "D-Pad Left/Right cycles inventory, X uses selected item, Left Stick moves."
  },
  eggy: {
    name: "Eggy Car",
    sources: [
      "https://github.com/PRXYBOSS101/eggy-car",
      "https://eggy-car-free.github.io/"
    ],
    mode: "same-origin-canvas",
    axesDeadzone: 0.25,
    buttons: { 6: "ArrowLeft", 7: "ArrowRight", 9: "Escape" },
    altKeys: { 6: "KeyA", 7: "KeyD" },
    actions: { 6: "brake", 7: "accelerate", 9: "pause" },
    axes: { steerX: ["ArrowLeft", "ArrowRight"], deadzone: 0.25 },
    notes: "LT=Brake/Reverse, RT=Accelerate, Left Stick X steers."
  },
  shellshockers: {
    name: "Shell Shockers (LegacyShell)",
    sources: [
      "https://github.com/onlypuppy7/LegacyShell",
      "https://legacyshell.com/",
      "https://shellshock.io/"
    ],
    mode: "self-hosted-bridge",
    defaultUrl: "http://localhost:13370/",
    fallbackUrl: "https://shellshock.io/",
    axesDeadzone: 0.2,
    buttons: { 0: "Space", 1: "KeyV", 2: "KeyR", 3: "KeyE", 4: "KeyF", 5: "KeyQ", 6: "ShiftLeft", 9: "Escape" },
    pointerActions: { 7: "fire" },
    actions: { 0: "jump", 1: "melee", 2: "reload", 3: "swapWeapon", 4: "inspect", 5: "grenade", 6: "aim", 7: "fire", 9: "pause" },
    axes: { moveX: ["KeyA", "KeyD"], moveY: ["KeyW", "KeyS"], deadzone: 0.2 },
    notes: "LegacyShell 0.17.0 bridge + native gamepad fallback."
  }
};
