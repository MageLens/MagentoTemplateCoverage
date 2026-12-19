// SPDX-FileCopyrightText: MageLens
// SPDX-License-Identifier: MIT
// License: see LICENSE in the repository root.

'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const {analyzeStatements} = require('../lib/statements');
const id = 'a'.repeat(32);

test('malformed surrogate text preserves binding locations during template analysis', () => {
    const source = '\uDC00\uDC00\n<span data-bind="text: title"></span>';
    const result = analyzeStatements(source, id);
    assert.equal(result.statements.length, 1);
    assert.equal(result.statements[0].binding, 'text');
    assert.equal(result.statements[0].start.line, 2);
    assert.ok(result.content.startsWith('\uDC00\uDC00\n'));
    assert.equal(result.content.replace(/\/\*mtc_[^*]+\*\//g, ''), source);
});

test('unterminated nested templates finish analysis without recursive parser overflow', () => {
    const source = '<template>'.repeat(12000);
    const result = analyzeStatements(source, id);
    assert.deepEqual(result.statements, []);
    assert.equal(result.content, source);
});

function assertTextBinding(expression, context, expected) {
    const binding = `text: ${expression}`;
    const source = `<span data-bind="${binding}"></span>`;
    const result = analyzeStatements(source, id);
    assert.equal(result.statements.length, 1);
    assert.equal(result.statements[0].binding, 'text');
    const instrumented = /data-bind="([^"]+)"/.exec(result.content)[1];
    const marker = /\/\*mtc_[a-f0-9]{32}_\d+_[a-f0-9]+\*\//;
    assert.match(instrumented, marker);
    assert.equal(result.content.replace(marker, ''), source);
    assert.equal(vm.runInNewContext(`({${binding}}).text`, context), expected);
    assert.equal(vm.runInNewContext(`({${instrumented}}).text`, context), expected);
}

test('optional keyword properties followed by division preserve binding semantics', () => {
    for (const property of ['return', 'of', 'class', 'function']) {
        assertTextBinding(`model?.${property} / 2`, {model: {[property]: 8}}, 4);
    }
});

test('repeated optional class and function properties preserve nullish fallback', () => {
    const context = {a: null, b: {}, c: {class: 'fallback'}};
    assertTextBinding('a?.class ?? b?.function ?? c?.class', context, 'fallback');
});
