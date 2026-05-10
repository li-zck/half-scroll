import * as assert from "assert";
import * as vscode from "vscode";

function expectedLineAfterHalfScroll(
	editor: vscode.TextEditor,
	direction: "up" | "down",
): number | null {
	const doc = editor.document;
	if (doc.lineCount === 0) {
		return null;
	}

	const nowLine = editor.selection.active.line;
	const visible = editor.visibleRanges[0];
	if (!visible) {
		return nowLine;
	}

	const nowRange = visible.end.line - visible.start.line;
	const halfRange = Math.round(nowRange / 2);
	let newLine = direction === "up" ? nowLine - halfRange : nowLine + halfRange;

	const lastLine = doc.lineCount - 1;
	if (newLine < 0) {
		newLine = 0;
	} else if (newLine > lastLine) {
		newLine = lastLine;
	}

	return newLine;
}

suite("Half Scroll", () => {
	suiteSetup(async () => {
		const ext = vscode.extensions.getExtension("local.half-scroll");
		assert.ok(
			ext,
			"run tests with the extensionDevelopmentPath so local.half-scroll exists",
		);
		await ext.activate();
	});

	test("registers half scroll commands", async () => {
		const cmds = await vscode.commands.getCommands(true);
		assert.ok(cmds.includes("half-scroll.halfScrollDown"));
		assert.ok(cmds.includes("half-scroll.halfScrollUp"));
	});

	test("half scroll down moves caret and sets column 0 (matches viewport math)", async () => {
		const lineCount = 60;
		const content = Array.from(
			{ length: lineCount },
			(_, i) => `line ${i}`,
		).join("\n");
		const doc = await vscode.workspace.openTextDocument({
			content,
			language: "plaintext",
		});
		const editor = await vscode.window.showTextDocument(doc);
		const startLine = 20;
		editor.selection = new vscode.Selection(
			new vscode.Position(startLine, 7),
			new vscode.Position(startLine, 7),
		);

		const expectedLine = expectedLineAfterHalfScroll(editor, "down");
		assert.notEqual(expectedLine, null);

		await vscode.commands.executeCommand("half-scroll.halfScrollDown");

		assert.strictEqual(editor.selection.active.character, 0);
		assert.strictEqual(editor.selection.active.line, expectedLine);
	});

	test("half scroll up moves caret and sets column 0 (matches viewport math)", async () => {
		const lineCount = 60;
		const content = Array.from(
			{ length: lineCount },
			(_, i) => `line ${i}`,
		).join("\n");
		const doc = await vscode.workspace.openTextDocument({
			content,
			language: "plaintext",
		});
		const editor = await vscode.window.showTextDocument(doc);
		const startLine = 40;
		editor.selection = new vscode.Selection(
			new vscode.Position(startLine, 7),
			new vscode.Position(startLine, 7),
		);

		const expectedLine = expectedLineAfterHalfScroll(editor, "up");
		assert.notEqual(expectedLine, null);

		await vscode.commands.executeCommand("half-scroll.halfScrollUp");

		assert.strictEqual(editor.selection.active.character, 0);
		assert.strictEqual(editor.selection.active.line, expectedLine);
	});

	test("half scroll up on first line leaves caret on line 0 at column 0", async () => {
		const content = Array.from({ length: 40 }, (_, i) => `line ${i}`).join(
			"\n",
		);
		const doc = await vscode.workspace.openTextDocument({
			content,
			language: "plaintext",
		});
		const editor = await vscode.window.showTextDocument(doc);
		editor.selection = new vscode.Selection(
			new vscode.Position(0, 4),
			new vscode.Position(0, 4),
		);

		await vscode.commands.executeCommand("half-scroll.halfScrollUp");

		assert.strictEqual(editor.selection.active.line, 0);
		assert.strictEqual(editor.selection.active.character, 0);
	});

	test("half scroll down on last line leaves caret on last line at column 0", async () => {
		const lineCount = 35;
		const lastIdx = lineCount - 1;
		const content = Array.from(
			{ length: lineCount },
			(_, i) => `line ${i}`,
		).join("\n");
		const doc = await vscode.workspace.openTextDocument({
			content,
			language: "plaintext",
		});
		const editor = await vscode.window.showTextDocument(doc);
		editor.selection = new vscode.Selection(
			new vscode.Position(lastIdx, 4),
			new vscode.Position(lastIdx, 4),
		);

		await vscode.commands.executeCommand("half-scroll.halfScrollDown");

		assert.strictEqual(editor.selection.active.line, lastIdx);
		assert.strictEqual(editor.selection.active.character, 0);
	});
});
