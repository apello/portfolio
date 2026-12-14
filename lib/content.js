import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';

const root = path.join(process.cwd(), 'content');
const validSlug = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function files(directory, extension) {
  const folder = path.join(root, directory);
  if (!fs.existsSync(folder)) return [];
  return fs.readdirSync(folder).filter(file => file.endsWith(extension));
}

export function getPosts() {
  return files('posts', '.md').map(file => {
    const slug = file.slice(0, -3);
    const { data, content } = matter(fs.readFileSync(path.join(root, 'posts', file), 'utf8'));
    return { ...data, slug, content, date: String(data.date || '') };
  }).sort((a, b) => b.date.localeCompare(a.date));
}

export function getPost(slug) {
  return validSlug.test(slug) ? getPosts().find(post => post.slug === slug) : undefined;
}

export function getPhotos() {
  return files('photos', '.json').map(file => ({
    ...JSON.parse(fs.readFileSync(path.join(root, 'photos', file), 'utf8')),
    slug: file.slice(0, -5),
  })).sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));
}

export function getPhoto(slug) {
  return validSlug.test(slug) ? getPhotos().find(photo => photo.slug === slug) : undefined;
}

export function parseRelatedSlugs(value) {
  const slugs = value.trim() ? value.split(',').map(slug => slug.trim()) : [];
  return slugs.every(slug => slug.length <= 100 && validSlug.test(slug)) ? [...new Set(slugs)] : null;
}

function relatedSlugs(value, field, slug) {
  if (value == null || value === '') return [];
  const slugs = Array.isArray(value) ? value : [value];
  if (slugs.some(item => typeof item !== 'string' || item.length > 100 || !validSlug.test(item))) {
    throw new Error(`Invalid ${field} in "${slug}": use a slug or an array of slugs.`);
  }
  return slugs;
}

export function getRelatedContent(item, type) {
  if (!['post', 'photo'].includes(type)) throw new Error(`Invalid content type: ${type}`);
  const outgoingPosts = relatedSlugs(item.relatedPost, 'relatedPost', item.slug);
  const outgoingPhotos = relatedSlugs(item.relatedPhoto, 'relatedPhoto', item.slug);
  const reverseField = type === 'post' ? 'relatedPost' : 'relatedPhoto';
  const isRelated = (candidate, outgoing, candidateType) => {
    if (type === candidateType && candidate.slug === item.slug) return false;
    return outgoing.includes(candidate.slug) || relatedSlugs(candidate[reverseField], reverseField, candidate.slug).includes(item.slug);
  };
  return {
    posts: getPosts().filter(post => isRelated(post, outgoingPosts, 'post')),
    photos: getPhotos().filter(photo => isRelated(photo, outgoingPhotos, 'photo')),
  };
}
