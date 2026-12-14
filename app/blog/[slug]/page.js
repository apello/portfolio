import { notFound } from 'next/navigation';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import ArrowLink from '@/components/arrow-link';
import PageContents from '@/components/page-contents';
import RelatedContent from '@/components/related-content';
import { getPost, getPosts } from '@/lib/content';
import { getMarkdownHeadings, remarkHeadingIds } from '@/lib/markdown-headings';

export function generateStaticParams() { return getPosts().map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }) {
  const post = getPost((await params).slug);
  return post ? { title: post.title, description: post.description } : {};
}

export default async function Post({ params }) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  const sections = getMarkdownHeadings(post.content);
  return <article className={`reading-page${sections.length ? ' post-layout' : ''}`}>
    <div className="post-intro"><p className="back"><ArrowLink href="/blog">All writing</ArrowLink></p><header><time>{post.date}</time><h1>{post.title}</h1>{post.description && <p className="article-description">{post.description}</p>}</header></div>
    {sections.length > 0 && <PageContents sections={sections} />}
    <div className="post-body"><div className="prose"><ReactMarkdown remarkPlugins={[remarkGfm, remarkHeadingIds]}>{post.content}</ReactMarkdown></div><RelatedContent item={post} type="post" /></div>
  </article>;
}
