import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import postcss from 'postcss';
const css = await readFile('src/tokens.css', 'utf8');
const tokens = JSON.parse(await readFile('src/tokens.json', 'utf8'));
test('every CSS reference resolves and token names are unique', () => {
 const names = [];
 postcss.parse(css).walkDecls(/^--/, d => names.push(d.prop));
 assert.equal(names.length, new Set(names).size);
 assert.deepEqual(new Set(names), new Set(Object.keys(tokens)));
 for (const value of Object.values(tokens)) for (const match of value.matchAll(/var\((--[\w-]+)/g)) assert.ok(tokens[match[1]], match[1]);
});
test('foundation values preserve the website contract', () => {
 assert.equal(tokens['--color-blue'], '#006eb7');
 assert.equal(tokens['--space-6'], '24px');
 assert.equal(tokens['--size-touch-target'], '44px');
});
