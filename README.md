# Outline View

WebWorker for the outline view functionality in Lvce Editor. It shows the document symbols of the active editor as a tree, similar to the outline view in VS Code.

Symbols are requested from extensions through the existing document symbol provider API (`registerDocumentSymbolProvider`, activation event `onDocumentSymbol:<languageId>`). The outline refreshes when the active editor changes, when diagnostics of the active document change, or when the refresh action is used.

## Worker commands

The worker exposes `Outline.*` commands for the renderer worker:

- `Outline.create(uid, uri, x, y, width, height, platform, assetDir, applicationId?)`
- `Outline.loadContent(uid, savedState)`, `Outline.diff2(uid)`, `Outline.render2(uid, diffTypes)`, `Outline.renderActions(uid)`, `Outline.renderEventListeners()`
- `Outline.resize(uid, dimensions)`, `Outline.saveState(uid)`, `Outline.getKeyBindings()`, `Outline.getCommandIds()`
- `Outline.handleActiveEditorChange(uid, uri)`, `Outline.handleDiagnosticsChange(uid, uri)`, `Outline.refresh(uid)`
- `Outline.collapseAll(uid)`, `Outline.expandAll(uid)` and keyboard navigation commands (`focusNext`, `focusPrevious`, `focusFirst`, `focusLast`, `focusParentOrCollapse`, `focusChildOrExpand`, `selectFocused`, `toggleFocused`)

## Contributing

```sh
git clone git@github.com:lvce-editor/outline-view.git &&
cd outline-view &&
npm ci &&
npm test
```
