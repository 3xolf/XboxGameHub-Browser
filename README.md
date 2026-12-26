# Game integration status

No placeholder adapter is loaded into the live website. The previous adapter files emitted synthetic events in the parent page but could not control cross-origin game frames because the game pages do not contain a receiver.

For a real source-level integration, the game build must be same-origin / locally hosted with permission, or its own source must include a documented `postMessage` or JavaScript input bridge. FNAF's Clickteam runtime and Baldi's compiled Unity WebGL build need separate inspection and adaptation. Shell Shockers' native gamepad support should be used rather than spoofing controls from the launcher.

The `adapters/` directory is intentionally empty until a game-specific implementation can be tested against the actual game runtime.
