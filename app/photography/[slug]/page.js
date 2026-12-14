import { notFound } from 'next/navigation';
import ArrowLink from '@/components/arrow-link';
import RelatedContent from '@/components/related-content';
import { getPhoto, getPhotos } from '@/lib/content';

export function generateStaticParams() { return getPhotos().map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }) {
  const photo = getPhoto((await params).slug);
  return photo ? { title: photo.title, description: photo.caption } : {};
}

export default async function Photograph({ params }) {
  const photo = getPhoto((await params).slug);
  if (!photo) notFound();
  return <article className="photograph"><p className="back"><ArrowLink href="/photography">All photos</ArrowLink></p><img src={photo.image} alt={photo.alt} /><div className="photo-info"><div><h1>{photo.title}</h1>{photo.caption && <p>{photo.caption}</p>}</div>{photo.date && <time>{photo.date}</time>}</div><RelatedContent item={photo} type="photo" /></article>;
}
