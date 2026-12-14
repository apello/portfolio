import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { getMarkdownHeadings, remarkHeadingIds } from '../lib/markdown-headings.js';

test('builds nested contents and matching heading anchors from Markdown', () => {
  const markdown = [
    '## Hello *world*',
    '### Details `code`',
    '#### 深い話',
    '## Hello **world**',
    '## !!!',
    '```md',
    '## Not a heading',
    '```',
  ].join('\n\n');
  const headings = getMarkdownHeadings(markdown);
  assert.deepEqual(headings, [
    { id: 'hello-world', label: 'Hello world', children: [
      { id: 'details-code', label: 'Details code', children: [
        { id: '深い話', label: '深い話', children: [] },
      ] },
    ] },
    { id: 'hello-world-1', label: 'Hello world', children: [] },
    { id: 'section', label: '!!!', children: [] },
  ]);
  const html = renderToStaticMarkup(React.createElement(ReactMarkdown, { remarkPlugins: [remarkGfm, remarkHeadingIds] }, markdown));
  for (const id of ['hello-world', 'details-code', '深い話', 'hello-world-1', 'section']) {
    assert.ok(html.includes(`id="${id}"`), `Missing rendered heading id: ${id}`);
  }
  assert.deepEqual(getMarkdownHeadings('A post without headings.'), []);
});

test('resolves related writing and photos in both directions without duplicates or self-links', async () => {
  const original = process.cwd();
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'portfolio-content-test-'));
  try {
    fs.mkdirSync(path.join(temp, 'content/posts'), { recursive: true });
    fs.mkdirSync(path.join(temp, 'content/photos'), { recursive: true });
    fs.writeFileSync(path.join(temp, 'content/posts/first.md'), '---\ntitle: First\ndate: "2026-01-01"\nrelatedPost: [first, second, second, missing]\nrelatedPhoto: [one, two, first, missing, one]\n---\nFirst post');
    fs.writeFileSync(path.join(temp, 'content/posts/second.md'), '---\ntitle: Second\ndate: "2026-01-02"\nrelatedPost: first\n---\nSecond post');
    fs.writeFileSync(path.join(temp, 'content/posts/third.md'), '---\ntitle: Third\ndate: "2026-01-03"\nrelatedPost: [first]\n---\nThird post');
    fs.writeFileSync(path.join(temp, 'content/posts/lonely.md'), '---\ntitle: Lonely\ndate: "2026-01-04"\nrelatedPhoto: missing\n---\nNo related items');
    fs.writeFileSync(path.join(temp, 'content/photos/one.json'), JSON.stringify({ title: 'One', date: '2026-01-01', relatedPost: 'first', relatedPhoto: ['two', 'one', 'missing'] }));
    fs.writeFileSync(path.join(temp, 'content/photos/two.json'), JSON.stringify({ title: 'Two', date: '2026-01-02', relatedPost: 'third', relatedPhoto: 'one' }));
    fs.writeFileSync(path.join(temp, 'content/photos/first.json'), JSON.stringify({ title: 'First photo', date: '2026-01-03' }));
    fs.writeFileSync(path.join(temp, 'content/photos/lonely.json'), JSON.stringify({ title: 'Lonely photo', date: '2026-01-04' }));
    process.chdir(temp);
    const { getPost, getPhoto, getRelatedContent, parseRelatedSlugs } = await import('../lib/content.js');
    const slugs = ({ posts, photos }) => ({ posts: posts.map(item => item.slug), photos: photos.map(item => item.slug) });
    assert.deepEqual(slugs(getRelatedContent(getPost('first'), 'post')), { posts: ['third', 'second'], photos: ['first', 'two', 'one'] });
    assert.deepEqual(slugs(getRelatedContent(getPost('second'), 'post')), { posts: ['first'], photos: [] });
    assert.deepEqual(slugs(getRelatedContent(getPost('third'), 'post')), { posts: ['first'], photos: ['two'] });
    assert.deepEqual(slugs(getRelatedContent(getPhoto('one'), 'photo')), { posts: ['first'], photos: ['two'] });
    assert.deepEqual(slugs(getRelatedContent(getPhoto('two'), 'photo')), { posts: ['third', 'first'], photos: ['one'] });
    assert.deepEqual(slugs(getRelatedContent(getPhoto('first'), 'photo')), { posts: ['first'], photos: [] });
    assert.deepEqual(slugs(getRelatedContent(getPost('lonely'), 'post')), { posts: [], photos: [] });
    assert.deepEqual(slugs(getRelatedContent(getPhoto('lonely'), 'photo')), { posts: [], photos: [] });
    assert.throws(() => getRelatedContent({ slug: 'first', relatedPost: ['valid', 123] }, 'post'), /Invalid relatedPost/);
    assert.deepEqual(parseRelatedSlugs('  first, second-post, first  '), ['first', 'second-post']);
    assert.deepEqual(parseRelatedSlugs('  '), []);
    for (const invalid of ['first,,second', 'first,', 'UPPER', 'two words', 'a'.repeat(101)]) {
      assert.equal(parseRelatedSlugs(invalid), null, invalid);
    }
    assert.equal(getPost('../first'), undefined);
  } finally {
    process.chdir(original);
    fs.rmSync(temp, { recursive: true, force: true });
  }
});
