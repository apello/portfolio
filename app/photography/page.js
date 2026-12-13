import Link from 'next/link';
import { getPhotos } from '@/lib/content';

export const metadata = { title: 'Photos' };

export default function Photography() {
  const photos = getPhotos();
  return <><div className="page-intro"><h1>Photos</h1></div>{photos.length ? <div className="photo-grid">{photos.map(photo => <Link href={`/photography/${photo.slug}`} key={photo.slug}><img src={photo.image} alt={photo.alt} /><span>{photo.title}</span>{photo.caption && <small>{photo.caption}</small>}</Link>)}</div> : <p className="empty-state">No photographs here yet. Check back soon.</p>}</>;
}
