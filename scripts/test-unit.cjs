const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { spawnSync } = require("node:child_process");
const ts = require("typescript");
const root = path.resolve(__dirname, "..");
const temp = fs.mkdtempSync(path.join(os.tmpdir(), "cvbravo-tests-"));
try {
  const files = ["lib/document-format.ts", "lib/document-extraction.ts", "lib/cv-source.ts", "lib/job-normalize.ts", "lib/job-lifecycle.ts", "lib/job-match-v1.ts", "lib/application-v1.ts", "lib/admin-policy.ts", "lib/task-supervision.ts", "lib/whatsapp-webhook.ts", "lib/assistant-session.ts", "lib/cv-editor.ts", "lib/cvparse.ts", "lib/cv-review.ts", "lib/cv-layout.ts", "lib/cv-catalogue.ts", "lib/cv-template-selection.ts", "lib/cv-evidence.ts", "lib/cv-questions.ts", "lib/career-discovery.ts", ...fs.readdirSync(path.join(root, "tests")).filter(f => f.endsWith(".test.ts")).map(f => "tests/" + f)];
  for (const file of files) {
    const source = fs.readFileSync(path.join(root, file), "utf8");
    const result = ts.transpileModule(source, { fileName: file, compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS, esModuleInterop: true }, reportDiagnostics: true });
    if (result.diagnostics?.some(d => d.category === ts.DiagnosticCategory.Error)) throw new Error("Transpilation failed: " + file);
    const output = path.join(temp, file.replace(/\.ts$/, ".js"));
    fs.mkdirSync(path.dirname(output), { recursive: true });
    fs.writeFileSync(output, result.outputText);
  }
  const tests = files.filter(f => f.startsWith("tests/")).map(f => path.join(temp, f.replace(/\.ts$/, ".js")));
  if (!tests.length) throw new Error("No tests found");
  const result = spawnSync(process.execPath, ["--test", ...tests], { stdio: "inherit" });
  process.exitCode = result.status ?? 1;
} finally {
  fs.rmSync(temp, { recursive: true, force: true });
}
