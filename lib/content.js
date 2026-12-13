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

export function relatedPhotos(post) {
  return getPhotos().filter(photo => photo.slug === post.relatedPhoto || photo.relatedPost === post.slug);
}

export function relatedPosts(photo) {
  return getPosts().filter(post => post.slug === photo.relatedPost || post.relatedPhoto === photo.slug);
}
