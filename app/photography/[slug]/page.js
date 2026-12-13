import Link from 'next/link';
import { notFound } from 'next/navigation';
import ArrowLink from '@/components/arrow-link';
import { getPhoto, getPhotos, relatedPosts } from '@/lib/content';

export function generateStaticParams() { return getPhotos().map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }) {
  const photo = getPhoto((await params).slug);
  return photo ? { title: photo.title, description: photo.caption } : {};
}

export default async function Photograph({ params }) {
  const photo = getPhoto((await params).slug);
  if (!photo) notFound();
  const posts = relatedPosts(photo);
  return <article className="photograph"><p className="back"><Link href="/photography">← All photographs</Link></p><img src={photo.image} alt={photo.alt} /><div className="photo-info"><div><h1>{photo.title}</h1>{photo.caption && <p>{photo.caption}</p>}</div>{photo.date && <time>{photo.date}</time>}</div>{posts.length > 0 && <aside className="related"><h2>Related writing</h2>{posts.map(post => <ArrowLink key={post.slug} href={`/blog/${post.slug}`}>{post.title}</ArrowLink>)}</aside>}</article>;
}
