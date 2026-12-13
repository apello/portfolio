import Link from 'next/link';
import { notFound } from 'next/navigation';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import ArrowLink from '@/components/arrow-link';
import { getPost, getPosts, relatedPhotos } from '@/lib/content';

export function generateStaticParams() { return getPosts().map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }) {
  const post = getPost((await params).slug);
  return post ? { title: post.title, description: post.description } : {};
}

export default async function Post({ params }) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  const photos = relatedPhotos(post);
  return <article className="reading-page"><p className="back"><Link href="/blog">← All writing</Link></p><header><time>{post.date}</time><h1>{post.title}</h1>{post.description && <p className="article-description">{post.description}</p>}</header><div className="prose"><ReactMarkdown remarkPlugins={[remarkGfm]}>{post.content}</ReactMarkdown></div>{photos.length > 0 && <aside className="related"><h2>Related photographs</h2>{photos.map(photo => <ArrowLink key={photo.slug} href={`/photography/${photo.slug}`}>{photo.title}</ArrowLink>)}</aside>}</article>;
}
