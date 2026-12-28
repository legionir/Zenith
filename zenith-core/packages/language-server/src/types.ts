/**
 * \@zenith/language-server — hand-written LSP 3.17 protocol types (#160).
 *
 * No new dependency: the five wire shapes the server speaks are declared here
 * instead of pulling `vscode-languageserver-protocol` (Tooling→Tooling already
 * depends on `@zenith/compiler`; nothing else is needed). Only the subset the
 * server implements is modelled; every name is `Lsp`-prefixed so the
 * repo-wide unique-type audit (#50) stays green.
 * A document URI (`file:///…`, `untitled:…`). @public
 */
export type LspDocumentUri = string;

/** Zero-based line/character, UTF-16 code units (LSP 3.17 `Position`). @public */
export interface LspPosition {
  /** The `line` property. */
  line: number;
  /** The `character` property. */
  character: number;
}

/** A half-open range (`start` inclusive, `end` exclusive). @public */
export interface LspRange {
  /** The `start` property. */
  start: LspPosition;
  /** The `end` property. */
  end: LspPosition;
}

/** A range inside a document. @public */
export interface LspLocation {
  /** The `uri` property. */
  uri: LspDocumentUri;
  /** The `range` property. */
  range: LspRange;
}

/** Diagnostic severity values (LSP 3.17 `DiagnosticSeverity`). @public */
export type LspDiagnosticSeverity = 1 | 2 | 3 | 4;

/** Diagnostic severity constants. @public */
export const LSP_DIAGNOSTIC_SEVERITY = /* @__PURE__ */ Object.freeze({
  Error: 1,
  Warning: 2,
  Information: 3,
  Hint: 4,
});

/** Diagnostic tag values (LSP 3.17 `DiagnosticTag`). @public */
export type LspDiagnosticTag = 1 | 2;

/** Diagnostic tag constants. @public */
export const LSP_DIAGNOSTIC_TAG = /* @__PURE__ */ Object.freeze({
  Unnecessary: 1,
  Deprecated: 2,
});

/** A diagnostic with a Zenith `ZEN-xxx` / `ZEN-DEPR-xxx` code. @public */
export interface LspDiagnostic {
  /** The `range` property. */
  range: LspRange;
  /** The `severity` property. */
  severity: LspDiagnosticSeverity;
  /** e.g. `'ZEN-501'`, `'ZEN-DEPR-005'`, `'ZEN-2510'`. */
  code: string;
  /** The `source` property. */
  source: string;
  /** The `message` property. */
  message: string;
  /** The `tags` property. */
  tags?: LspDiagnosticTag[];
  /** Machine-readable payload consumed by `codeActionsFor`. */
  data?: unknown;
}

/** A single text replacement. @public */
export interface LspTextEdit {
  /** The `range` property. */
  range: LspRange;
  /** The `newText` property. */
  newText: string;
}

/** Completion item kinds used by the server. @public */
export type LspCompletionItemKind = 6 | 10 | 14 | 15;

/** Completion item kind constants (subset of LSP 3.17). @public */
export const LSP_COMPLETION_ITEM_KIND = /* @__PURE__ */ Object.freeze({
  Variable: 6,
  Property: 10,
  Keyword: 14,
  Snippet: 15,
});

/** A completion suggestion. @public */
export interface LspCompletionItem {
  /** The `label` property. */
  label: string;
  /** The `kind` property. */
  kind: LspCompletionItemKind;
  /** The `detail` property. */
  detail?: string;
  /** The `documentation` property. */
  documentation?: string | LspMarkupContent;
  /** The `insertText` property. */
  insertText?: string;
  /** The `filterText` property. */
  filterText?: string;
}

/** Markdown (or plain-text) hover/documentation payload. @public */
export interface LspMarkupContent {
  /** The `kind` property. */
  kind: 'plaintext' | 'markdown';
  /** The `value` property. */
  value: string;
}

/** Hover result. @public */
export interface LspHover {
  /** The `contents` property. */
  contents: LspMarkupContent;
  /** The `range` property. */
  range?: LspRange;
}

/** Symbol kinds used by `documentSymbols`. @public */
export type LspSymbolKind = 5 | 6 | 8 | 12 | 13;

/** Symbol kind constants (subset of LSP 3.17). @public */
export const LSP_SYMBOL_KIND = /* @__PURE__ */ Object.freeze({
  Class: 5,
  Method: 6,
  Field: 8,
  Function: 12,
  Variable: 13,
});

/** A document symbol (elements carrying `zen-*` directives). @public */
export interface LspDocumentSymbol {
  /** The `name` property. */
  name: string;
  /** The `kind` property. */
  kind: LspSymbolKind;
  /** The `range` property. */
  range: LspRange;
  /** The `selectionRange` property. */
  selectionRange: LspRange;
  /** The `children` property. */
  children?: LspDocumentSymbol[];
}

/** A folding range (multi-line element). @public */
export interface LspFoldingRange {
  /** The `startLine` property. */
  startLine: number;
  /** The `endLine` property. */
  endLine: number;
  /** The `kind` property. */
  kind?: 'region';
}

/** A document link (`zen-link="…"` with a literal target). @public */
export interface LspDocumentLink {
  /** The `range` property. */
  range: LspRange;
  /** The `target` property. */
  target: string;
  /** The `tooltip` property. */
  tooltip?: string;
}

/** Semantic tokens payload (delta-encoded, LSP 3.17). @public */
export interface LspSemanticTokens {
  /** The `resultId` property. */
  resultId?: string;
  /** The `data` property. */
  data: number[];
}

/** The token legend served in `ServerCapabilities`. @public */
export interface LspSemanticTokensLegend {
  /** The `tokenTypes` property. */
  tokenTypes: string[];
  /** The `tokenModifiers` property. */
  tokenModifiers: string[];
}

/** A quick-fix code action. @public */
export interface LspCodeAction {
  /** The `title` property. */
  title: string;
  /** The `kind` property. */
  kind: 'quickfix';
  /** The `diagnostics` property. */
  diagnostics: LspDiagnostic[];
  /** The `edit` property. */
  edit: {
    changes: Record<string, LspTextEdit[]>;
  };
}

/** An opened text document. @public */
export interface LspTextDocumentItem {
  /** The `uri` property. */
  uri: LspDocumentUri;
  /** The `languageId` property. */
  languageId?: string;
  /** The `version` property. */
  version: number;
  /** The `text` property. */
  text: string;
}

/** A versioned document reference. @public */
export interface LspVersionedTextDocumentIdentifier {
  /** The `uri` property. */
  uri: LspDocumentUri;
  /** The `version` property. */
  version: number;
}

/** Position params shared by hover/definition/completion. @public */
export interface LspTextDocumentPositionParams {
  /** The `textDocument` property. */
  textDocument: { uri: LspDocumentUri };
  /** The `position` property. */
  position: LspPosition;
}

/** Reference lookup context. @public */
export interface LspReferenceContext {
  /** The `includeDeclaration` property. */
  includeDeclaration: boolean;
}

/** Formatting options (subset of LSP 3.17). @public */
export interface LspFormattingOptions {
  /** The `tabSize` property. */
  tabSize?: number;
  /** The `insertSpaces` property. */
  insertSpaces?: boolean;
}

/** Diagnostics push payload. @public */
export interface LspPublishDiagnosticsParams {
  /** The `uri` property. */
  uri: LspDocumentUri;
  /** The `version` property. */
  version?: number;
  /** The `diagnostics` property. */
  diagnostics: LspDiagnostic[];
}

/** Server capabilities advertised on `initialize`. @public */
export interface LspServerCapabilities {
  /** The `textDocumentSync` property. */
  textDocumentSync: number;
  /** The `completionProvider` property. */
  completionProvider: { triggerCharacters: string[] };
  /** The `hoverProvider` property. */
  hoverProvider: boolean;
  /** The `definitionProvider` property. */
  definitionProvider: boolean;
  /** The `referencesProvider` property. */
  referencesProvider: boolean;
  /** The `renameProvider` property. */
  renameProvider: boolean;
  /** The `documentFormattingProvider` property. */
  documentFormattingProvider: boolean;
  /** The `foldingRangeProvider` property. */
  foldingRangeProvider: boolean;
  /** The `documentLinkProvider` property. */
  documentLinkProvider: Record<string, never>;
  /** The `semanticTokensProvider` property. */
  semanticTokensProvider: { legend: LspSemanticTokensLegend; full: boolean };
  /** The `codeActionProvider` property. */
  codeActionProvider: { codeActionKinds: string[] };
}

/** The `initialize` result. @public */
export interface LspInitializeResult {
  /** The `capabilities` property. */
  capabilities: LspServerCapabilities;
  /** The `serverInfo` property. */
  serverInfo: { name: string };
}

/** JSON-RPC 3.17 LSP message names spoken by this server. @public */
export const LSP_METHODS = /* @__PURE__ */ Object.freeze({
  InitializeRequest: 'initialize',
  InitializedNotification: 'initialized',
  ShutdownRequest: 'shutdown',
  ExitNotification: 'exit',
  DidOpenTextDocumentNotification: 'textDocument/didOpen',
  DidChangeTextDocumentNotification: 'textDocument/didChange',
  DidCloseTextDocumentNotification: 'textDocument/didClose',
  PublishDiagnosticsNotification: 'textDocument/publishDiagnostics',
  CompletionRequest: 'textDocument/completion',
  HoverRequest: 'textDocument/hover',
  DefinitionRequest: 'textDocument/definition',
  ReferencesRequest: 'textDocument/references',
  RenameRequest: 'textDocument/rename',
  FormattingRequest: 'textDocument/formatting',
  FoldingRangeRequest: 'textDocument/foldingRange',
  DocumentLinkRequest: 'textDocument/documentLink',
  SemanticTokensRequest: 'textDocument/semanticTokens/full',
  CodeActionRequest: 'textDocument/codeAction',
});

/** Standard JSON-RPC error codes. @public */
export const LSP_ERROR_CODES = /* @__PURE__ */ Object.freeze({
  ParseError: -32700,
  InvalidRequest: -32600,
  MethodNotFound: -32601,
  InvalidParams: -32602,
  InternalError: -32603,
});

/** A JSON-RPC request (or notification when `id` is absent). @public */
export interface JsonRpcRequest {
  /** The `jsonrpc` property. */
  jsonrpc: '2.0';
  /** The `id` property. */
  id?: string | number | null;
  /** The `method` property. */
  method: string;
  /** The `params` property. */
  params?: unknown;
}

/** A JSON-RPC response. @public */
export interface JsonRpcResponse {
  /** The `jsonrpc` property. */
  jsonrpc: '2.0';
  /** The `id` property. */
  id: string | number | null;
  /** The `result` property. */
  result?: unknown;
  /** The `error` property. */
  error?: { code: number; message: string; data?: unknown };
}

/** A server-to-client JSON-RPC notification. @public */
export interface JsonRpcNotification {
  /** The `jsonrpc` property. */
  jsonrpc: '2.0';
  /** The `method` property. */
  method: string;
  /** The `params` property. */
  params?: unknown;
}
