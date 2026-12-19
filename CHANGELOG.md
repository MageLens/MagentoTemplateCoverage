<!--
SPDX-FileCopyrightText: MageLens
SPDX-License-Identifier: MIT
License: see LICENSE in the repository root.
-->

# Changelog

## 2.1.7

- Update Acorn to 8.19.2 so optional properties named `return`, `of`, `class` or `function` parse correctly in bindings and template expressions, including following division operators. Existing Node.js requirements and CommonJS exports remain unchanged.
- Resolve the development lockfile to security-patched semver 6.3.2/7.8.6 and use the security-patched Chrome for Testing 159.0.8154.112 in the real-browser CI case.

## 2.1.6 - 2026-12-14

- Keep the first node of HTML fragments intact so Magento can strip license comments and remove loading masks. The marker leaves with the mask so a fresh collector on the same page no longer reports the removed loader. Regenerate instrumented copies after upgrading.
- Preserve DOM presence when Knockout replaces or clears the contents of an Underscore template during binding.

## 2.1.5 - 2026-11-27

- Update entities to 9.0.0 for corrected interrupted named references in attributes and faster Alpine and binding analysis, sharing the decoder dependency with parse5. Existing Node.js requirements and CommonJS exports remain unchanged.

## 2.1.4 - 2026-11-24

- Deduplicate Alpine directive rebinds in the same mutation batch and retain template attribution through morphdom updates. Regenerate instrumented copies to use binding markers that survive attribute reordering.

## 2.1.3 - 2026-11-24

- Preserve Alpine template coverage when an existing element's bindings are rebound after a morphdom update.

## 2.1.2 - 2026-11-24

- Preserve Alpine property-path behavior in instrumented pages opened outside a coverage context, including Hyvä CSP. Regenerate instrumented template copies after upgrading.

## 2.1.1 - 2026-11-21

- Correct the package repository URL after the repository rename so npm trusted publishing can verify provenance.
- Include the metadata improvements from 2.1.0, which was not published to npm.

## 2.1.0 - 2026-11-21

- Accept a `metadata` function in the Cypress `registerTemplateCoverage` options. It is called once per test, and its fields are added to the record without replacing the record's own fields, as the Playwright `metadata` option already does.
- Keep custom `metadata` passed to `withTemplateCoverage` through `templateCoverageOptions`. The fixture used to replace it with the test identity fields, which still take precedence.

## 2.0.1

- Publish under `@magelens/magento-template-coverage` with the same CLI and exports. Existing versions remain available under the previous scope.

## 2.0.0 - 2026-11-09

- Update parse5 to 8.1.1 to fix malformed-HTML crashes, excessive parsing time and incorrect foreign-content tree construction used during template analysis.
- Require Node.js ^20.19.0 or >=22.12.0 for synchronous loading of the ESM-only parser; CommonJS package exports remain available. Recreate manifests and instrumented copies, then regenerate coverage reports after upgrading.

## 1.5.5 - 2026-11-07

- Update Acorn to 8.19.0 for Unicode 17/18 identifiers and expression-validation fixes in Alpine, Knockout and template parsing, preserving Node.js 18.3 compatibility.

## 1.5.4 - 2026-11-06

- Verify Playwright 1.65 compatibility with Chrome for Testing 156.0.8078.80, including inert controls, rendered accessible names and authenticated CSP fixtures with path-scoped cookies.

## 1.5.3 - 2026-10-29

- Verify Node.js 26 compatibility alongside Node.js 24 for template analysis, Playwright integration and TypeScript declarations.

## 1.5.2 - 2026-10-27

- Keep unsupported-binding warnings on their original PHTML lines after multiline PHP-generated Alpine event names.

## 1.5.1 - 2026-10-27

- Measure Alpine listeners with PHP-generated event names, including Hyvä gallery and price updates, at their original PHTML locations.
- Preserve modifier-only listeners such as `@submit.prevent` without warnings or invented expression coverage.
- Keep other Alpine bindings working when PHP omits a conditional listener.
- Recreate manifests, instrumented copies and raw records when upgrading: version 1.5.1 uses new template identities.

## 1.5.0 - 2026-10-18

- Support Hyvä CSP Alpine bindings without dynamic code generation, preserving event arguments, model writes, loop locals and inserted templates.
- Collect DOM observations under strict CSP without requiring `unsafe-eval`, while retaining Magento Admin’s Prototype DOM extensions.
- Measure PHP-selected lexical declarations in inline scripts, including the Hyvä CSP date-option template.
- Keep auxiliary Playwright login contexts functional without adding their setup activity to measured records.
- Provide `installTemplateRuntime` for Playwright warm-up contexts that serve instrumented templates without recording coverage.
- Recreate manifests, instrumented copies and raw records when upgrading: version 1.5 uses new template identities.


## 1.4.0

- Link PHP-rendered JavaScript fragments to instrumented child templates in HTML and JSON reports.
- Distinguish empty output, linked child sources, unresolved generated code and output not observed during the run.
- Preserve execution counts at the child source; rendering a fragment does not cover its functions or branches.
- Collect source references through Cypress and Playwright across navigation, without adding template entries to JavaScript coverage.

Recreate manifests, disposable copies, static assets and raw records when upgrading. Version 1.4 changes template identities; JSON remains schema 2.

## 1.3.0

- Include inline classic/module scripts in HTML/PHTML template coverage, with statement, function and branch counters mapped to the original template.
- Collect script execution through the existing Cypress and Playwright adapters, including inserted fragments and consumed native templates, without adding template entries to JavaScript coverage.
- Include static PHTML browser markup in DOM coverage and detect Knockout, legacy engines and Alpine bindings in PHTML.
- Preserve PHP code and line positions; show unsupported scripts and PHP-generated fragments as explicit coverage gaps.
- Keep inline scripts and JavaScript template literals in Alpine attributes from affecting template-engine detection and retain zero counters for unused templates and handlers.

Recreate manifests, disposable copies, static assets and raw records when upgrading. Version 1.3 changes template identities and adds script/function/branch details to schema 2 reports.

## 1.2.0

- Added a Playwright context collector and composable fixtures, including TypeScript declarations and elgentos fixture examples.
- Added Alpine directive execution coverage in HTML and Hyvä PHTML while preserving PHP code/source lines and source-copy isolation.
- Preserved mixed Knockout/Alpine HTML, two-way model updates, radio groups, unexecuted branches, and existing Cypress engine integration.
- Fixed collection for global Knockout builds that populate their exports after publishing the object.
- Added real Playwright navigation/frame/page-close and Alpine/Knockout regressions. Unsupported directive forms are reported explicitly.

## 1.1.2

- Run DOM observation and traversal in the application window's JavaScript realm, preserving Prototype DOM extensions on Magento admin pages during Cypress coverage.
- Verify legacy Magento fieldset interaction and template markers alongside the existing rendering and execution coverage regressions.

## 1.1.1

- Let instrumented Underscore and Magento literal templates render safely while the execution collector is unavailable.
- Restore a deleted execution helper when Cypress reconnects to a retained document.

## 1.1.0

- Inventory all and only `.html` files under configured roots, independent of directory layout.
- Add directory reports with breadcrumbs, aggregated line/statement/DOM totals and an optional searchable file list.
- Measure Underscore/mage-template, legacy jQuery tmpl and Magento UI literal execution in HTML files.
- Support inert template bodies stored inside HTML files, bare/default Magento bindings and SVG markup.
- Keep malformed or server-only syntax visible with explicit DOM-only explanations; allow engine overrides.
- Verify real engine output, cached/nested renders, escaping, false branches, directory totals and offline links.

Recreate manifests, disposable copies and raw records. Source identities change; the JSON metric is now `template-execution` (schema 2).

## 1.0.0

- Measure actual Knockout binding value evaluations in addition to template DOM presence.
- Map `data-bind`, virtual KO comments, and Magento shorthand to original lines and columns.
- Add source HTML reports with execution counts and uncovered/partial binding lines.
- Preserve observable identity, property writers, expression evaluation, and normal Magento rendering.
- Reset execution counters across tests and reattach across navigation and retained documents.
- Use schema version 2 and reject stale manifests, unsupported statement IDs, and invalid counts.
- Verify source mapping and merging with unit tests, plus real Magento/Knockout browser regressions.

Binding lines count declaration start lines. Callback bodies and expression branches are outside this metric.

## 0.1.0

- Initial inventory, disposable instrumentation, Cypress DOM collection, and template presence reports.
