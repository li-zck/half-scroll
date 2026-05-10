import * as vscode from "vscode";

const CMD_HALF_SCROLL_DOWN = "half-scroll.halfScrollDown";
const CMD_HALF_SCROLL_UP = "half-scroll.halfScrollUp";

function halfScroll(direction: "up" | "down"): void {
	const editor = vscode.window.activeTextEditor;
	if (!editor) return;

	const doc = editor.document;
	if (doc.lineCount === 0) return;

	const nowLine = editor.selection.active.line;
	const visible = editor.visibleRanges[0];
	if (!visible) return;

	const nowRange = visible.end.line - visible.start.line;
	const halfRange = Math.round(nowRange / 2);

	let newLine = direction === "up" ? nowLine - halfRange : nowLine + halfRange;

	const lastLine = doc.lineCount - 1;
	if (newLine < 0) {
		newLine = 0;
	} else if (newLine > lastLine) {
		newLine = lastLine;
	}

	const newSelectPos = new vscode.Position(newLine, 0);
	editor.selection = new vscode.Selection(newSelectPos, newSelectPos);
	editor.revealRange(
		new vscode.Range(newSelectPos, newSelectPos),
		vscode.TextEditorRevealType.InCenter,
	);
}

export function activate(context: vscode.ExtensionContext) {
	context.subscriptions.push(
		vscode.commands.registerCommand(CMD_HALF_SCROLL_DOWN, () =>
			halfScroll("down"),
		),
		vscode.commands.registerCommand(CMD_HALF_SCROLL_UP, () => halfScroll("up")),
	);
}

export function deactivate() {}
