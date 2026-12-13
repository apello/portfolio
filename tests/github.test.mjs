import { test } from 'node:test';
import assert from 'node:assert/strict';
import { publishFiles } from '../lib/github.js';

test('publishes photo and metadata together in a single non-forced commit', async () => {
  const originalFetch = globalThis.fetch;
  const calls = [];
  const replies = [
    { object: { sha: 'head' } }, { sha: 'head', tree: { sha: 'old-tree' } },
    { tree: [], truncated: false }, { sha: 'image-blob' }, { sha: 'metadata-blob' },
    { sha: 'new-tree' }, { sha: 'new-commit' }, {},
  ];
  globalThis.fetch = async (url, options) => {
    calls.push({ url, ...options });
    return new Response(JSON.stringify(replies.shift()), { status: 200 });
  };
  try {
    await publishFiles('token', { repo: 'owner/site', branch: 'main' }, [
      { path: 'public/photos/test.png', content: 'image', encoding: 'base64' },
      { path: 'content/photos/test.json', content: '{}', encoding: 'utf-8' },
    ], 'Publish photo');
    const tree = JSON.parse(calls[5].body);
    assert.equal(tree.base_tree, 'old-tree');
    assert.deepEqual(tree.tree.map(item => item.path), ['public/photos/test.png', 'content/photos/test.json']);
    assert.deepEqual(JSON.parse(calls[7].body), { sha: 'new-commit', force: false });
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test('refuses to overwrite existing content', async () => {
  const originalFetch = globalThis.fetch;
  const replies = [{ object: { sha: 'head' } }, { sha: 'head', tree: { sha: 'tree' } }, { tree: [{ path: 'content/posts/existing.md' }], truncated: false }];
  globalThis.fetch = async () => new Response(JSON.stringify(replies.shift()), { status: 200 });
  try {
    await assert.rejects(publishFiles('token', { repo: 'owner/site', branch: 'main' }, [{ path: 'content/posts/existing.md' }], 'Publish'), /already exists/);
    assert.equal(replies.length, 0);
  } finally {
    globalThis.fetch = originalFetch;
  }
});
