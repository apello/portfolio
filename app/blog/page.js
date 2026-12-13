import Link from 'next/link';
import { getPosts } from '@/lib/content';

export const metadata = { title: 'Writing' };

export default function Blog() {
  const posts = getPosts();
  return <><div className="page-intro"><h1>Writing</h1></div><section className="content-list">{posts.length ? posts.map(post => <Link className="post-row" href={`/blog/${post.slug}`} key={post.slug}><time>{post.date}</time><h2>{post.title}</h2></Link>) : <p className="empty-state">Nothing published here yet. Check back soon.</p>}</section></>;
}
