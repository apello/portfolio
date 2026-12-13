import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

test('links posts and photos in both directions regardless of which names the relationship', async () => {
  const original = process.cwd();
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'portfolio-content-test-'));
  try {
    fs.mkdirSync(path.join(temp, 'content/posts'), { recursive: true });
    fs.mkdirSync(path.join(temp, 'content/photos'), { recursive: true });
    fs.writeFileSync(path.join(temp, 'content/posts/first.md'), '---\ntitle: First\ndate: "2026-01-01"\nrelatedPhoto: one\n---\nFirst post');
    fs.writeFileSync(path.join(temp, 'content/posts/second.md'), '---\ntitle: Second\ndate: "2026-01-02"\n---\nSecond post');
    fs.writeFileSync(path.join(temp, 'content/photos/one.json'), JSON.stringify({ title: 'One', date: '2026-01-01' }));
    fs.writeFileSync(path.join(temp, 'content/photos/two.json'), JSON.stringify({ title: 'Two', date: '2026-01-02', relatedPost: 'second' }));
    process.chdir(temp);
    const { getPost, getPhoto, relatedPhotos, relatedPosts } = await import('../lib/content.js');
    assert.deepEqual(relatedPhotos(getPost('first')).map(item => item.slug), ['one']);
    assert.deepEqual(relatedPosts(getPhoto('one')).map(item => item.slug), ['first']);
    assert.deepEqual(relatedPhotos(getPost('second')).map(item => item.slug), ['two']);
    assert.deepEqual(relatedPosts(getPhoto('two')).map(item => item.slug), ['second']);
    assert.equal(getPost('../first'), undefined);
  } finally {
    process.chdir(original);
    fs.rmSync(temp, { recursive: true, force: true });
  }
});
