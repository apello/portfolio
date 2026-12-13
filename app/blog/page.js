import Link from 'next/link';
import { getPosts } from '@/lib/content';

export const metadata = { title: 'Blog' };

export default function Blog() {
  const posts = getPosts();
  return <><div className="page-intro"><p className="back"><Link href="/">← Home</Link></p><h1>Writing<span className="period">.</span></h1><p>Notes, ideas, and stories along the way.</p></div><section className="content-list">{posts.length ? posts.map(post => <Link className="post-row" href={`/blog/${post.slug}`} key={post.slug}><div><h2>{post.title}</h2><p>{post.description}</p></div><time>{post.date}</time></Link>) : <p className="empty-state">Nothing published here yet. Check back soon.</p>}</section></>;
}
