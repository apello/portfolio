import GithubSlugger from 'github-slugger';
import { toString } from 'mdast-util-to-string';
import remarkGfm from 'remark-gfm';
import remarkParse from 'remark-parse';
import { unified } from 'unified';

function collectHeadings(tree) {
  const slugger = new GithubSlugger();
  const sections = [];
  const parents = [];

  function visit(node) {
    if (node.type === 'heading') {
      const label = toString(node).trim();
      if (!label) return;
      const id = slugger.slug(label) || slugger.slug('section');
      node.data = { ...node.data, hProperties: { ...node.data?.hProperties, id } };
      const section = { id, label, children: [] };
      while (parents.length && parents[parents.length - 1].depth >= node.depth) parents.pop();
      (parents.length ? parents[parents.length - 1].section.children : sections).push(section);
      parents.push({ depth: node.depth, section });
      return;
    }
    node.children?.forEach(visit);
  }

  visit(tree);
  return sections;
}

export function getMarkdownHeadings(markdown) {
  const tree = unified().use(remarkParse).use(remarkGfm).parse(markdown);
  return collectHeadings(tree);
}

export function remarkHeadingIds() {
  return tree => { collectHeadings(tree); };
}
