import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir, mkdtemp, writeFile, rm } from 'node:fs/promises';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { compile } from 'svelte/compiler';
import { render } from 'svelte/server';
import ts from 'typescript';
const transpile = source => ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText;
const { followLink } = await import(`data:text/javascript;base64,${Buffer.from(transpile(await readFile('src/navigation.ts', 'utf8'))).toString('base64')}`);

test('optional navigation intercepts only ordinary same-context clicks', () => {
  let destination;
  function click(overrides = {}, navigate = href => destination = href) {
    let prevented = false;
    followLink({ button: 0, defaultPrevented: false, currentTarget: { target: '', hasAttribute: () => false }, preventDefault() { prevented = true; }, ...overrides }, '/people/example/', navigate);
    return prevented;
  }
  assert.equal(click(), true);
  assert.equal(destination, '/people/example/');
  for (const key of ['metaKey', 'ctrlKey', 'shiftKey', 'altKey', 'defaultPrevented']) assert.equal(click({ [key]: true }), false);
  assert.equal(click({ button: 1 }), false);
  assert.equal(click({ currentTarget: { target: '_blank', hasAttribute: () => false } }), false);
  assert.equal(click({ currentTarget: { target: '', hasAttribute: () => true } }), false);
  let prevented = false;
  followLink({ preventDefault() { prevented = true; } }, '/native/');
  assert.equal(prevented, false);
});

test('shared UI renders without website data and keeps utility links outside record links', async () => {
  const directory = await mkdtemp(join(process.cwd(), '.ui-test-'));
  try {
    for (const filename of await readdir('src')) {
      if (filename.endsWith('.svelte')) {
        const source = await readFile(join('src', filename), 'utf8');
        assert.doesNotMatch(source, /from ['"][^'"]*(?:data\/|lib\/(?:entities|results|facets|entity-images|person-avatar))/);
        const compiled = compile(source, { filename, generate: 'server' }).js.code.replace(/\.svelte(['"])/g, '.mjs$1');
        await writeFile(join(directory, filename.replace('.svelte', '.mjs')), compiled);
      } else if (filename.endsWith('.ts')) {
        await writeFile(join(directory, filename.replace('.ts', '.js')), transpile(await readFile(join('src', filename), 'utf8')));
      }
    }
    const fixture = `<script>
      import IndexCard from './IndexCard.mjs';
      import SiteHeader from './SiteHeader.mjs';
      import Avatar from './Avatar.mjs';
      import ResultCardFrame from './ResultCardFrame.mjs';
      import ResultCandidate from './ResultCandidate.mjs';
    </script>
    <SiteHeader brand="Example ELUT project" navId="test-navigation" items={[{label:'People',href:'/people/',current:true}]} />
    <IndexCard title="A long example person name" href="/person/" variant="person" count="12 records">
      <Avatar slot="media" className="card-avatar" />
      <a slot="utilities" href="https://example.org/source">Independent source</a>
    </IndexCard>
    <ResultCardFrame><h3 slot="heading">Example contest</h3><ResultCandidate slot="results"><span slot="name">Example candidate</span><span slot="share">—</span><span slot="votes">Not reported</span></ResultCandidate><p slot="certification">Status supplied by the application</p></ResultCardFrame>`;
    await writeFile(join(directory, 'Fixture.mjs'), compile(fixture, { filename: 'Fixture.svelte', generate: 'server' }).js.code);
    const { default: Fixture } = await import(pathToFileURL(join(directory, 'Fixture.mjs')).href);
    const html = render(Fixture).body;
    assert.match(html, /aria-current="page"/);
    assert.match(html, /aria-controls="test-navigation"/);
    assert.match(html, /aria-expanded="false"/);
    const record = html.match(/<a[^>]+class="card-record-link"[\s\S]*?<\/a>/)?.[0];
    assert.ok(record);
    assert.doesNotMatch(record, /Independent source/);
    assert.match(html, /Independent source/);
    assert.match(html, /Not reported/);
    assert.match(html, /Status supplied by the application/);
    assert.match(html, /aria-hidden="true"/);
  } finally { await rm(directory, { recursive: true, force: true }); }
});
