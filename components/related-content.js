import ArrowLink from '@/components/arrow-link';
import { getRelatedContent } from '@/lib/content';

export default function RelatedContent({ item, type }) {
  const { posts, photos } = getRelatedContent(item, type);
  if (!posts.length && !photos.length) return null;

  return <aside className="related" aria-label="Related content">
    {posts.length > 0 && <section className="related-group">
      <h2>Related writing</h2>
      <ul>{posts.map(post => <li key={post.slug}><ArrowLink href={`/blog/${post.slug}`}>{post.title}</ArrowLink></li>)}</ul>
    </section>}
    {photos.length > 0 && <section className="related-group">
      <h2>Related photos</h2>
      <ul>{photos.map(photo => <li key={photo.slug}><ArrowLink href={`/photography/${photo.slug}`}>{photo.title}</ArrowLink></li>)}</ul>
    </section>}
  </aside>;
}
