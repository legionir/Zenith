/**
 * Generates the React port of every Angular documentation page.
 *
 *   node scripts/generate-docs.mjs
 *
 * Input : angular/src/app/app.routes.ts (route -> component file -> export)
 *         angular/src/app/components/**\/*.ts
 * Output: src/portal/docs/auto/<file>.ts  (component class + __zenTemplate + __zenStyles)
 *         src/portal/docs/registry.ts     (route path -> lazy import)
 *
 * The Angular templates are parsed with @angular/compiler and serialised into a
 * small descriptor understood by src/portal/docs/runtime.ts. Component metadata
 * (@Component, @ViewChild) is stripped so the classes can run as plain ES modules.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createRequire } from 'node:module';

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const reactRoot = path.resolve(scriptDir, '..');
const kitRoot = path.resolve(reactRoot, '..');
const docsDir = path.resolve(reactRoot, 'src/portal/docs');
const autoDir = path.resolve(docsDir, 'auto');
const routesFile = path.resolve(kitRoot, 'angular/src/app/app.routes.ts');
const componentsDir = path.resolve(kitRoot, 'angular/src/app/components');
const compilerFile = path.resolve(
  kitRoot,
  'node_modules/@angular/compiler/fesm2022/compiler.mjs',
);

const require = createRequire(path.resolve(reactRoot, 'package.json'));
const ts = require('typescript');
const { parseTemplate } = await import(pathToFileURL(compilerFile).href);

const EXPECTED_ROUTES = 172;

/* ------------------------------------------------------------------ */
/* Routes                                                              */
/* ------------------------------------------------------------------ */

const routesSource = fs.readFileSync(routesFile, 'utf8');
const routeRe =
  /path:\s*'([^']*)'\s*,\s*loadComponent:\s*\(\)\s*=>\s*import\('\.\/components\/([^']+)'\)\.then\(\s*m\s*=>\s*m\.(\w+)\s*\)/g;
const routes = [];
let match;
while ((match = routeRe.exec(routesSource))) {
  routes.push({ path: match[1], fileRel: match[2], exportName: match[3] });
}
if (routes.length !== EXPECTED_ROUTES) {
  throw new Error(`Expected ${EXPECTED_ROUTES} routes, found ${routes.length}`);
}
const seenPaths = new Set();
for (const r of routes) {
  if (seenPaths.has(r.path)) throw new Error(`Duplicate route path: ${r.path}`);
  seenPaths.add(r.path);
}

/* ------------------------------------------------------------------ */
/* Import specifier mapping                                            */
/* ------------------------------------------------------------------ */

function mapSpecifier(spec, rel) {
  if (spec.startsWith('@angular/')) return '@portal-docs/runtime';
  if (spec === '@zenith/angular') return '@portal-docs/ng-services';
  if (spec === '@zenith/ecosystem') return '@portal-docs/ecosystem-shim';
  if (spec.startsWith('@zenith/')) return '@portal-docs/zen-shim';
  if (spec === 'prismjs' || spec.startsWith('prismjs/')) return spec;
  if (spec.startsWith('.')) {
    if (
      spec.includes('zen-code-block') ||
      spec.includes('zen-doc-helpers') ||
      spec.includes('zen-doc-api-table') ||
      spec.includes('zen-doc-notes')
    ) {
      return '@portal-docs/doc-shared-shim';
    }
    throw new Error(`Unmapped relative import ${JSON.stringify(spec)} in ${rel}`);
  }
  throw new Error(`Unmapped import ${JSON.stringify(spec)} in ${rel}`);
}

/* ------------------------------------------------------------------ */
/* Template AST -> compact descriptor                                  */
/* ------------------------------------------------------------------ */

const IDENT_RE = /^[A-Za-z_$][\w$]*$/;

function unwrap(node) {
  let n = node;
  while (n && n.constructor && n.constructor.name === 'ASTWithSource') n = n.ast;
  return n;
}

function nodeKind(node) {
  return node ? node.constructor?.name || 'Object' : String(node);
}

function propertyAccess(receiverNode, receiverCode, name, safe) {
  if (IDENT_RE.test(name)) {
    return receiverCode ? `${receiverCode}${safe ? '?.' : '.'}${name}` : name;
  }
  const bracket = `[${JSON.stringify(name)}]`;
  if (!receiverCode) return `this${bracket}`;
  return safe ? `${receiverCode}?${bracket}` : `${receiverCode}${bracket}`;
}

function wrapReceiver(node, code) {
  const k = nodeKind(node);
  if (
    k === 'Binary' ||
    k === 'Unary' ||
    k === 'Conditional' ||
    k === 'BindingPipe' ||
    k === 'PrefixNot' ||
    k === 'Chain' ||
    k === 'LiteralPrimitive' ||
    k === 'LiteralArray'
  ) {
    return `(${code})`;
  }
  return code;
}

function exprToJs(rawNode, rel) {
  const n = unwrap(rawNode);
  if (!n) throw new Error(`Empty expression in ${rel}`);
  const k = nodeKind(n);
  switch (k) {
    case 'ImplicitReceiver':
    case 'ThisReceiver':
      return 'this';
    case 'PropertyRead': {
      if (nodeKind(n.receiver) === 'ImplicitReceiver' || nodeKind(n.receiver) === 'ThisReceiver') {
        return IDENT_RE.test(n.name) ? n.name : `this[${JSON.stringify(n.name)}]`;
      }
      const recvCode = exprToJs(n.receiver, rel);
      return propertyAccess(n.receiver, wrapReceiver(n.receiver, recvCode), n.name, false);
    }
    case 'SafePropertyRead': {
      if (nodeKind(n.receiver) === 'ImplicitReceiver' || nodeKind(n.receiver) === 'ThisReceiver') {
        return IDENT_RE.test(n.name) ? n.name : `this[${JSON.stringify(n.name)}]`;
      }
      const recvCode = exprToJs(n.receiver, rel);
      return propertyAccess(n.receiver, wrapReceiver(n.receiver, recvCode), n.name, true);
    }
    case 'Call': {
      const callee = exprToJs(n.receiver, rel);
      const calleeWrapped =
        ['Binary', 'Unary', 'Conditional', 'BindingPipe', 'PrefixNot'].includes(nodeKind(n.receiver))
          ? `(${callee})`
          : callee;
      const args = (n.args || []).map((a) => exprToJs(a, rel)).join(', ');
      return `${calleeWrapped}(${args})`;
    }
    case 'SafeCall': {
      const callee = exprToJs(n.receiver, rel);
      const args = (n.args || []).map((a) => exprToJs(a, rel)).join(', ');
      return `${callee}?.(${args})`;
    }
    case 'Binary': {
      const left = exprToJs(n.left, rel);
      const right = exprToJs(n.right, rel);
      if (n.operation === '=') return `${left} = ${right}`;
      return `(${left} ${n.operation} ${right})`;
    }
    case 'Conditional': {
      const c = exprToJs(n.condition, rel);
      const t = exprToJs(n.trueExp, rel);
      const f = exprToJs(n.falseExp, rel);
      return `(${c} ? ${t} : ${f})`;
    }
    case 'PrefixNot':
      return `(!${exprToJs(n.expression, rel)})`;
    case 'Unary':
      return `(${n.operator}${exprToJs(n.expr ?? n.expression, rel)})`;
    case 'LiteralPrimitive': {
      const v = n.value;
      if (v === undefined) return 'undefined';
      return JSON.stringify(v);
    }
    case 'LiteralArray':
      return `[${(n.expressions || []).map((e) => exprToJs(e, rel)).join(', ')}]`;
    case 'KeyedRead': {
      const recvCode = exprToJs(n.receiver, rel);
      return `${wrapReceiver(n.receiver, recvCode)}[${exprToJs(n.key, rel)}]`;
    }
    case 'NonNullAssert':
      return exprToJs(n.expression, rel);
    case 'ParenthesizedExpression':
      return `(${exprToJs(n.expression, rel)})`;
    case 'BindingPipe': {
      const exp = exprToJs(n.exp, rel);
      const args = (n.args || []).map((a) => `, ${exprToJs(a, rel)}`).join('');
      return `__zenPipe(${JSON.stringify(n.name)}, ${exp}${args})`;
    }
    default:
      throw new Error(`Unsupported expression node ${k} in ${rel}`);
  }
}

function stmtToJs(rawNode, rel) {
  const n = unwrap(rawNode);
  if (!n) throw new Error(`Empty statement in ${rel}`);
  const k = nodeKind(n);
  if (k === 'Chain') {
    return (n.expressions || []).map((e) => stmtToJs(e, rel)).join('; ');
  }
  if (k === 'Binary' && n.operation === '=') {
    return `${exprToJs(n.left, rel)} = ${exprToJs(n.right, rel)}`;
  }
  // Call (and any other expression form) used as a statement.
  return exprToJs(n, rel);
}

function convertInterpolation(rawBoundTextValue, rel) {
  const ast = unwrap(rawBoundTextValue);
  const k = nodeKind(ast);
  if (k !== 'Interpolation') {
    throw new Error(`Expected Interpolation for BoundText, got ${k} in ${rel}`);
  }
  const strings = ast.strings || [];
  const expressions = ast.expressions || [];
  const parts = [];
  for (let i = 0; i < strings.length; i++) {
    parts.push(strings[i]);
    if (i < expressions.length) parts.push(exprToJs(expressions[i], rel));
  }
  if (parts.length % 2 === 0) parts.push('');
  return parts;
}

function convertNodes(nodes, rel) {
  const out = [];
  for (const n of nodes || []) {
    const k = nodeKind(n);
    switch (k) {
      case 'Text': {
        const text = n.value;
        if (text !== null && text !== undefined && text !== '') out.push(['t', String(text)]);
        break;
      }
      case 'BoundText': {
        out.push(['b', convertInterpolation(n.value, rel)]);
        break;
      }
      case 'Element': {
        out.push(convertElement(n, rel));
        break;
      }
      case 'IfBlock': {
        const branches = (n.branches || []).map((b) => {
          const expr = b.expression ? exprToJs(b.expression, rel) : null;
          let alias = null;
          if (b.expressionAlias) {
            alias = b.expressionAlias.name ?? b.expressionAlias.value ?? null;
          }
          return [expr, alias, convertNodes(b.children || [], rel)];
        });
        out.push(['if', branches]);
        break;
      }
      case 'ForLoopBlock': {
        const itemName = n.item?.name;
        if (!itemName) throw new Error(`ForLoopBlock without item name in ${rel}`);
        const expr = exprToJs(n.expression, rel);
        const track = exprToJs(n.trackBy, rel);
        const children = convertNodes(n.children || [], rel);
        const empty = n.empty ? convertNodes(n.empty.children || [], rel) : null;
        out.push(['for', itemName, expr, track, children, empty]);
        break;
      }
      default:
        throw new Error(`Unsupported template node ${k} in ${rel}`);
    }
  }
  return out;
}

function convertElement(n, rel) {
  let tag = n.name;
  let svg = false;
  if (tag.startsWith(':svg:')) {
    tag = tag.slice(5);
    svg = true;
  }
  const isMatIcon = tag === 'mat-icon';
  if (isMatIcon) tag = 'span';

  const attrs = {};
  let hasAttrs = false;
  for (const a of n.attributes || []) {
    attrs[a.name] = a.value ?? '';
    hasAttrs = true;
  }
  if (isMatIcon) {
    attrs['class'] = attrs['class'] ? `material-icons ${attrs['class']}` : 'material-icons';
    hasAttrs = true;
  }

  const inputs = [];
  for (const i of n.inputs || []) {
    let type = i.type;
    const name = i.name;
    if (type === 0 && name === 'class') type = 4;
    const code = exprToJs(i.value, rel);
    const entry = [type, name, code];
    if (i.unit !== null && i.unit !== undefined) entry.push(i.unit);
    inputs.push(entry);
  }

  const outputs = (n.outputs || []).map((o) => [o.name, stmtToJs(o.handler, rel)]);
  const refs = (n.references || []).map((r) => r.name);
  const children = convertNodes(n.children || [], rel);

  const desc = ['e', tag, hasAttrs ? attrs : null, inputs, outputs, refs, children];
  if (svg) desc.push(1);
  return desc;
}

/* ------------------------------------------------------------------ */
/* Component extraction + source edits                                 */
/* ------------------------------------------------------------------ */

function literalText(init, rel, what) {
  if (!init) throw new Error(`Missing ${what} initializer in ${rel}`);
  if (ts.isStringLiteral(init) || ts.isNoSubstitutionTemplateLiteral(init)) return init.text;
  throw new Error(`Non-literal ${what} in ${rel}: ${ts.SyntaxKind[init.kind]}`);
}

function extractComponent(sf, src, rel) {
  const components = [];
  for (const st of sf.statements) {
    if (!ts.isClassDeclaration(st) || !st.name) continue;
    const decorators = ts.getDecorators(st) || [];
    for (const d of decorators) {
      const expr = d.expression;
      if (!ts.isCallExpression(expr)) continue;
      const callee = expr.expression;
      const calleeName = ts.isIdentifier(callee) ? callee.text : callee.getText(sf);
      if (calleeName !== 'Component') continue;
      const arg = expr.arguments[0];
      if (!arg || !ts.isObjectLiteralExpression(arg)) {
        throw new Error(`@Component without object literal in ${rel}`);
      }
      let template = null;
      let styles = [];
      for (const p of arg.properties) {
        if (!p.name) continue;
        const propName = p.name.getText(sf).replace(/^['"]|['"]$/g, '');
        if (propName === 'template') {
          template = literalText(p.initializer, rel, 'template');
        } else if (propName === 'styles') {
          const init = p.initializer;
          if (!init || !ts.isArrayLiteralExpression(init)) {
            throw new Error(`Non-array styles in ${rel}`);
          }
          styles = init.elements.map((e) => literalText(e, rel, 'styles entry'));
        } else if (propName === 'styleUrls') {
          const init = p.initializer;
          if (!init || !ts.isArrayLiteralExpression(init)) {
            throw new Error(`Non-array styleUrls in ${rel}`);
          }
          if (init.elements.length > 0) {
            throw new Error(`External styleUrls are not supported in ${rel}`);
          }
        }
      }
      if (template === null) throw new Error(`Component without template in ${rel}`);
      const isExported = (ts.getModifiers(st) || []).some(
        (m) => m.kind === ts.SyntaxKind.ExportKeyword,
      );
      if (!isExported) throw new Error(`Component class ${st.name.text} is not exported in ${rel}`);
      components.push({ clsName: st.name.text, template, styles, decorator: d });
    }
  }
  return components;
}

function collectEdits(sf, src, rel, components) {
  const edits = [];
  const legacyRefs = [];

  // Tag the @Component decorator nodes so we can skip message-less removal separately.
  // (All decorators are removed; @ViewChild properties are replaced as a whole.)
  function addImportRewrite(st) {
    if (
      (ts.isImportDeclaration(st) || ts.isExportDeclaration(st)) &&
      st.moduleSpecifier &&
      ts.isStringLiteral(st.moduleSpecifier)
    ) {
      const spec = st.moduleSpecifier.text;
      const mapped = mapSpecifier(spec, rel);
      if (mapped !== spec) {
        edits.push({
          start: st.moduleSpecifier.getStart(sf),
          end: st.moduleSpecifier.getEnd(),
          text: JSON.stringify(mapped),
        });
      }
    }
  }

  for (const st of sf.statements) addImportRewrite(st);

  function visit(node) {
    const decorators = ts.canHaveDecorators(node) ? ts.getDecorators(node) : undefined;
    if (decorators && decorators.length > 0) {
      const viewChildDecs = [];
      for (const d of decorators) {
        const expr = d.expression;
        let name = '';
        if (ts.isCallExpression(expr) && ts.isIdentifier(expr.expression)) {
          name = expr.expression.text;
        } else if (ts.isIdentifier(expr)) {
          name = expr.text;
        }
        if (name === 'ViewChild') viewChildDecs.push(d);
      }

      if (viewChildDecs.length > 0 && ts.isPropertyDeclaration(node) && node.name) {
        if (viewChildDecs.length !== decorators.length) {
          throw new Error(`Unexpected mixed decorators on property in ${rel}`);
        }
        if (viewChildDecs.length !== 1) {
          throw new Error(`Multiple @ViewChild decorators on one property in ${rel}`);
        }
        const d = viewChildDecs[0];
        const call = d.expression;
        if (
          !ts.isCallExpression(call) ||
          call.arguments.length < 1 ||
          !ts.isStringLiteral(call.arguments[0])
        ) {
          throw new Error(`Unsupported @ViewChild form in ${rel}: ${d.getText(sf)}`);
        }
        const propName = node.name.getText(sf);
        const refName = call.arguments[0].text;
        if (!IDENT_RE.test(propName)) {
          throw new Error(`Unsupported @ViewChild property name ${propName} in ${rel}`);
        }
        legacyRefs.push(refName);
        edits.push({
          start: node.getStart(sf),
          end: node.getEnd(),
          text: `${propName} = __legacyViewChild(this, ${JSON.stringify(refName)});`,
        });
        // Do not descend into the replaced property.
        return;
      }

      for (const d of decorators) {
        edits.push({ start: d.getStart(sf), end: d.getEnd(), text: '' });
      }
    }
    ts.forEachChild(node, visit);
  }

  visit(sf);
  return { edits, legacyRefs };
}

function applyEdits(src, edits, rel) {
  const sorted = [...edits].sort((a, b) => b.start - a.start || b.end - a.end);
  let out = src;
  let lastStart = Infinity;
  for (const e of sorted) {
    if (e.end > lastStart) {
      throw new Error(`Overlapping source edits in ${rel} at ${e.start}-${e.end}`);
    }
    out = out.slice(0, e.start) + e.text + out.slice(e.end);
    lastStart = e.start;
  }
  return out;
}

/* ------------------------------------------------------------------ */
/* Generate                                                            */
/* ------------------------------------------------------------------ */

fs.rmSync(autoDir, { recursive: true, force: true });
fs.mkdirSync(autoDir, { recursive: true });

const fileCache = new Map();
const registryEntries = [];
let generatedFiles = 0;
let totalClasses = 0;

for (const route of routes) {
  const rel = `${route.fileRel}.ts`;
  let info = fileCache.get(rel);
  if (!info) {
    const abs = path.resolve(componentsDir, rel);
    if (!fs.existsSync(abs)) throw new Error(`Component file not found: ${rel}`);
    const src = fs.readFileSync(abs, 'utf8');
    const sf = ts.createSourceFile(abs, src, ts.ScriptTarget.ES2022, true);
    const components = extractComponent(sf, src, rel);
    if (components.length === 0) {
      throw new Error(`No @Component found in ${rel}`);
    }
    for (const comp of components) {
      const templateAst = parseTemplate(comp.template, rel, { preserveWhitespaces: false });
      if (templateAst.errors && templateAst.errors.length > 0) {
        throw new Error(
          `Template parse errors in ${rel}: ${templateAst.errors.map((e) => e.msg || String(e)).join('; ')}`,
        );
      }
      comp.templateDesc = convertNodes(templateAst.nodes, rel);
    }

    const { edits, legacyRefs } = collectEdits(sf, src, rel, components);
    const edited = applyEdits(src, edits, rel);

    const transpiled = ts.transpileModule(edited, {
      fileName: rel,
      reportDiagnostics: false,
      compilerOptions: {
        target: ts.ScriptTarget.ES2022,
        module: ts.ModuleKind.ESNext,
        moduleResolution: ts.ModuleResolutionKind.Bundler,
        useDefineForClassFields: false,
        isolatedModules: true,
        removeComments: false,
      },
    });
    let js = transpiled.outputText;
    for (const comp of components) {
      if (!new RegExp(`export\\s+class\\s+${comp.clsName}\\b`).test(js)) {
        throw new Error(`Transpiled output for ${rel} is missing export class ${comp.clsName}`);
      }
    }
    // Strip any source map comment if one ever appears.
    js = js.replace(/\n?\/\/# sourceMappingURL=.*$/m, '');

    const out = [];
    out.push('// @ts-nocheck');
    out.push(
      `// AUTO-GENERATED from angular/src/app/components/${rel} by react/scripts/generate-docs.mjs — do not edit.`,
    );
    if (legacyRefs.length > 0) {
      out.push(`import { __legacyViewChild } from '@portal-docs/runtime';`);
    }
    out.push(js.endsWith('\n') ? js : `${js}\n`);
    for (const comp of components) {
      out.push(`${comp.clsName}.__zenTemplate = ${JSON.stringify(comp.templateDesc)};`);
      out.push(`${comp.clsName}.__zenStyles = ${JSON.stringify(comp.styles)};`);
    }
    out.push('');

    info = {
      rel,
      exportNames: components.map((c) => c.clsName),
      code: out.join('\n'),
    };
    fileCache.set(rel, info);
    generatedFiles++;
    totalClasses += components.length;
  }

  if (!info.exportNames.includes(route.exportName)) {
    throw new Error(
      `Route ${route.path} expects ${route.exportName} in ${rel}, found: ${info.exportNames.join(', ')}`,
    );
  }

  registryEntries.push(
    `  ${JSON.stringify(route.path)}: () => import('./auto/${route.fileRel}').then((m) => m.${route.exportName}),`,
  );
}

// Write generated modules.
let totalBytes = 0;
for (const info of fileCache.values()) {
  const abs = path.resolve(autoDir, info.rel);
  fs.mkdirSync(path.dirname(abs), { recursive: true });
  fs.writeFileSync(abs, info.code, 'utf8');
  totalBytes += Buffer.byteLength(info.code, 'utf8');
}

// Write registry.
const registry = [
  '// AUTO-GENERATED by react/scripts/generate-docs.mjs — do not edit.',
  '// Maps every Angular doc route path to its lazily-loaded React-ported component.',
  'export const DOC_REGISTRY: Record<string, () => Promise<any>> = {',
  ...registryEntries,
  '};',
  '',
].join('\n');
fs.writeFileSync(path.resolve(docsDir, 'registry.ts'), registry, 'utf8');

console.log(
  `Generated ${routes.length} routes from ${generatedFiles} files (${totalClasses} components), ${(totalBytes / 1024 / 1024).toFixed(2)} MB of auto modules.`,
);
