const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');

function load(file, mocks = {}, runtime = {env:{}}, fetchStub = undefined) {
  const text = fs.readFileSync(path.resolve(__dirname, '..', file), 'utf8');
  const { outputText } = ts.transpileModule(text, {
    compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS },
  });
  const exports = {};
  const dependencies = name => {
    if (Object.hasOwn(mocks, name)) return mocks[name];
    throw Error('Unexpected import ' + name);
  };
  new Function('exports', 'require', 'process', 'fetch', outputText)(exports, dependencies, runtime, fetchStub);
  return exports;
}

test('all platform URLs stay paused, uncached and on the beta page', () => {
  const { GET } = load('app/download/[platform]/route.ts', {
    'next/server': { NextResponse: { redirect: (url, status) =>
      new Response(null, {status, headers: {location: String(url)}}) } },
  });
  for (const platform of ['mac','mac-intel','windows','linux','deb','unknown']) {
    const result = GET(new Request('https://example.test/download/'+platform));
    assert.equal(result.status,302);
    assert.equal(result.headers.get('location'),'https://example.test/download');
    assert.match(result.headers.get('cache-control'),/no-store/);
  }
});

test('beta signup saves one contact and never schedules emails or claims a failed signup', async () => {
  const calls = [];
  const env = {};
  const { POST } = load('app/api/subscribe/route.ts', {'next/server': {NextResponse: Response}},
    {env},async (url,options) => {
      calls.push({url,options});
      return {ok:calls.length===1};
    });
  const signup = email => POST(new Request('https://example.test/api/subscribe',{method:'POST',body:JSON.stringify({email})}));
  assert.equal((await signup('bad')).status,400);
  assert.equal((await signup('a@example.test')).status,503);
  env.RESEND_API_KEY='stub';
  env.RESEND_AUDIENCE_ID='beta';
  assert.equal((await signup('a@example.test')).status,200);
  assert.equal(calls.length,1);
  assert.match(calls[0].url,/audiences\/beta\/contacts$/);
  assert.equal((await signup('b@example.test')).status,502);
});

test('AI proxy separates instructions and inventory, rejects oversized or invalid output', async () => {
  let seen;
  let reply = { operations: [{ action:'move', from:'a.txt', to:'Notes/a.txt' }] };
  const { POST } = load('app/api/ai/plan/route.ts', {
    'next/server': { NextResponse: Response },
    '@/lib/license': { verifyLicenseJwt: async () => null },
    '@/lib/rate-limit': { checkRateLimit: async () => ({ allowed:true, remaining:9 }) },
    '@/lib/ai-json': { aiConfigured: () => true, completeJson: async data => { seen=data; return reply; } },
  });
  const send = data => POST(new Request('https://example.test/api/ai/plan', { method:'POST', body:JSON.stringify(data) }));
  const body = { prompt:'Sort', context:{inventory:['file'.repeat(1000)]} };
  assert.equal((await send(null)).status,400);
  assert.equal((await send({...body,prompt:'a'.repeat(2001)})).status,400);
  assert.equal((await send({...body,context:{inventory:'a'.repeat(64000)}})).status,413);
  assert.equal(seen,undefined);
  const result = await send(body);
  assert.equal(result.status,200);
  assert.deepEqual((await result.json()).plan,reply);
  assert.ok(seen.user.includes(body.context.inventory[0]));
  reply = {operations:[{action:'delete',path:'a.txt'}]};
  assert.equal((await send(body)).status,502);
});

test('primary product pages avoid blanket safety claims and broad undo instructions', () => {
  for (const file of ['app/page','app/opengraph-image','app/docs/cli/page','components/Hero','components/FAQ','components/HeroDemo','components/MCPSection','app/skill/page','app/privacy/page']) {
    const source = fs.readFileSync(path.resolve(__dirname,'..',file+'.tsx'),'utf8');
    assert.doesNotMatch(source,/undo --all|free forever|25k\+|runtime vulns|files never leave|100% reversible|84 moves applied/i,file);
  }
});

test('homepage uses a sample folder, links to advanced workflows and offers one notification form', () => {
  const read = file => fs.readFileSync(path.resolve(__dirname, '..', file + '.tsx'), 'utf8');
  const page = read('app/page');
  assert.match(page, /<RealOutput/);
  const hero = read('components/Hero');
  assert.equal(hero.match(/<EmailCapture/g)?.length, 1);
  const demo = read('components/HeroDemo');
  assert.doesNotMatch(demo, /fetch\(|showDirectoryPicker|showOpenFilePicker|webkitdirectory/);
  for (const file of ['Boarding pass.pdf', 'Cape Town.jpg', 'Trip clips.zip', 'Voice note.mp3']) {
    assert.ok(demo.includes(file));
  }
  const samples = read('components/RealOutput');
  for (const href of ['/docs/cli', '/para', '/mcp']) assert.ok(samples.includes(href));
  assert.match(samples, /unreleased build/i);
  assert.doesNotMatch(samples, /--yes\b|--apply\b/);
  assert.doesNotMatch(read('components/Nav'), />\s*Download\b/);
});
