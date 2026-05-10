# Half Scroll

Move the caret by about **half** the current viewport (in whole lines), then **reveal that line in the center** of the editor; scroll follows the caret, not a bare window scroll.

## Commands

| Command                      | Title              |
| ---------------------------- | ------------------ |
| `half-scroll.halfScrollDown` | Half scroll down   |
| `half-scroll.halfScrollUp`   | Half scroll up     |

Open the Command Palette and run **Half scroll down** or **Half scroll up**, or use the default keybindings below.

## Default keybindings

| Command            | Key        |
| ------------------ | ---------- |
| Half scroll down   | `Ctrl+D`   |
| Half scroll up     | `Ctrl+U`   |

Bindings apply when the active editor has focus and is not read-only. You can override them in **Keyboard Shortcuts**.


## Release notes

### 0.0.1

Initial release: half-line up/down moves the caret and reveals the target line in the center of the viewport.

## License

MIT