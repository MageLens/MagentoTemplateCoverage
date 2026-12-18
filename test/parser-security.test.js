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

test('optional keyword properties followed by division preserve binding semantics', () => {
    for (const property of ['return', 'of', 'class', 'function']) {
        const binding = `text: model?.${property} / 2`;
        const source = `<span data-bind="${binding}"></span>`;
        const result = analyzeStatements(source, id);
        assert.equal(result.statements.length, 1);
        assert.equal(result.statements[0].binding, 'text');
        assert.equal(result.content.replace(/\/\*mtc_[^*]+\*\//g, ''), source);
        const instrumented = /data-bind="([^"]+)"/.exec(result.content)[1];
        const context = {model: {[property]: 8}};
        assert.equal(vm.runInNewContext(`({${binding}}).text`, context), 4);
        assert.equal(vm.runInNewContext(`({${instrumented}}).text`, context), 4);
    }
});
