import ts from 'typescript';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join, relative, resolve } from 'node:path';
import { createHash } from 'node:crypto';
async function files(dir) {
  const result = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, e.name);
    if (e.isDirectory()) result.push(...(await files(path)));
    else result.push(path);
  }
  return result;
}
const root = process.cwd();
const config = ts.readConfigFile('tsconfig.json', ts.sys.readFile);
const parsed = ts.parseJsonConfigFileContent(config.config, ts.sys, root);
const inventory = [];
for (const path of await files('src')) {
  if (!/\.(?:tsx?|css|json)$/.test(path)) continue;
  const text = await readFile(path, 'utf8');
  const record = {
    path,
    bytes: Buffer.byteLength(text),
    lines: text.split('\n').length,
    sha256: createHash('sha256').update(text).digest('hex'),
  };
  if (/\.tsx?$/.test(path)) {
    const ast = ts.createSourceFile(
      path,
      text,
      ts.ScriptTarget.Latest,
      true,
      path.endsWith('.tsx') ? ts.ScriptKind.TSX : ts.ScriptKind.TS,
    );
    record.client = ast.statements.some(
      (s) =>
        ts.isExpressionStatement(s) &&
        ts.isStringLiteral(s.expression) &&
        s.expression.text === 'use client',
    );
    record.imports = [];
    for (const s of ast.statements)
      if (ts.isImportDeclaration(s) && ts.isStringLiteral(s.moduleSpecifier)) {
        const spec = s.moduleSpecifier.text;
        const resolved = ts.resolveModuleName(spec, resolve(path), parsed.options, ts.sys)
          .resolvedModule?.resolvedFileName;
        record.imports.push({
          specifier: spec,
          ...(resolved && !resolved.includes('node_modules')
            ? { local: relative(root, resolved) }
            : {}),
        });
      }
    const visit = (node) => {
      if (
        ts.isCallExpression(node) &&
        node.expression.kind === ts.SyntaxKind.ImportKeyword &&
        node.arguments[0] &&
        ts.isStringLiteral(node.arguments[0])
      ) {
        const specifier = node.arguments[0].text;
        const resolved = ts.resolveModuleName(specifier, resolve(path), parsed.options, ts.sys)
          .resolvedModule?.resolvedFileName;
        record.imports.push({
          specifier,
          lazy: true,
          ...(resolved && !resolved.includes('node_modules')
            ? { local: relative(root, resolved) }
            : {}),
        });
      }
      ts.forEachChild(node, visit);
    };
    visit(ast);
    record.boundaries = {
      jsonLd: /dangerouslySetInnerHTML/.test(text),
      fetch: /\bfetch\(/.test(text),
      environment: /process\.env/.test(text),
      browserStorage: /Storage\./.test(text),
    };
  }
  inventory.push(record);
}
const referenced = new Set(
  inventory.flatMap((r) => r.imports?.map((i) => i.local).filter(Boolean) ?? []),
);
const candidates = inventory
  .filter(
    (r) =>
      /\.tsx?$/.test(r.path) &&
      !referenced.has(r.path) &&
      !r.path.startsWith('src/app/') &&
      r.path !== 'src/proxy.ts',
  )
  .map((r) => r.path);
await writeFile(
  'artifacts/phase08/repository-inventory.json',
  JSON.stringify(
    {
      method:
        'AST/static inventory; unreferenced candidates require human review, not automatic deletion',
      files: inventory,
      unreferencedCandidates: candidates,
      clientModules: inventory.filter((r) => r.client).map((r) => r.path),
    },
    null,
    2,
  ),
);
console.log({
  sourceFiles: inventory.length,
  clientModules: inventory.filter((r) => r.client).length,
  unreferencedCandidates: candidates,
});
