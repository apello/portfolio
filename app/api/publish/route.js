import matter from 'gray-matter';
import { config, session } from '@/lib/auth';
import { parseRelatedSlugs } from '@/lib/content';
import { publishFiles } from '@/lib/github';

export const dynamic = 'force-dynamic';
const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const datePattern = /^\d{4}-\d{2}-\d{2}$/;
const maxImageSize = 2 * 1024 * 1024;
const text = (form, key) => String(form.get(key) || '').trim();

export async function POST(request) {
  try {
    const settings = config();
    if (request.headers.get('origin') !== settings.origin) return Response.json({ error: 'Invalid request origin.' }, { status: 403 });
    const current = await session();
    if (!current) return Response.json({ error: 'Please sign in again.' }, { status: 401 });
    const form = await request.formData();
    const type = text(form, 'type');
    const title = text(form, 'title');
    const slug = text(form, 'slug');
    const date = text(form, 'date');
    const legacyRelated = text(form, 'related');
    const relatedPosts = parseRelatedSlugs(form.has('relatedPost') ? text(form, 'relatedPost') : type === 'photo' ? legacyRelated : '');
    const relatedPhotos = parseRelatedSlugs(form.has('relatedPhoto') ? text(form, 'relatedPhoto') : type === 'post' ? legacyRelated : '');
    if (!relatedPosts || !relatedPhotos) {
      return Response.json({ error: 'Related slugs must use lowercase letters, numbers, and hyphens, with a comma between each slug and at most 100 characters per slug.' }, { status: 400 });
    }
    if (!['post', 'photo'].includes(type) || !title || title.length > 150 || !slugPattern.test(slug) || slug.length > 100 || !datePattern.test(date)) {
      return Response.json({ error: 'Check the title, date, and slugs. Slugs use lowercase letters, numbers, and hyphens.' }, { status: 400 });
    }
    const related = { ...(relatedPosts.length && { relatedPost: relatedPosts }), ...(relatedPhotos.length && { relatedPhoto: relatedPhotos }) };
    let files;
    if (type === 'post') {
      const description = text(form, 'description');
      const body = text(form, 'body');
      if (!description || description.length > 500 || !body || body.length > 200000) return Response.json({ error: 'Add a description and a post under 200,000 characters.' }, { status: 400 });
      const frontmatter = { title, date, description, ...related };
      files = [{ path: `content/posts/${slug}.md`, content: matter.stringify(body, frontmatter), encoding: 'utf-8' }];
    } else {
      const image = form.get('image');
      const caption = text(form, 'caption');
      const alt = text(form, 'alt');
      if (!(image instanceof File) || !image.size || image.size > maxImageSize || !alt || alt.length > 500 || caption.length > 500) return Response.json({ error: 'Add alt text and a JPEG, PNG, or WebP image under 2 MB.' }, { status: 400 });
      const bytes = Buffer.from(await image.arrayBuffer());
      let extension;
      if (bytes.subarray(0, 3).equals(Buffer.from([0xff, 0xd8, 0xff]))) extension = 'jpg';
      else if (bytes.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) extension = 'png';
      else if (bytes.subarray(0, 4).toString() === 'RIFF' && bytes.subarray(8, 12).toString() === 'WEBP') extension = 'webp';
      else return Response.json({ error: 'The image must be a JPEG, PNG, or WebP file.' }, { status: 400 });
      const imagePath = `/photos/${slug}.${extension}`;
      const metadata = { title, date, caption, alt, image: imagePath, ...related };
      files = [
        { path: `public${imagePath}`, content: bytes.toString('base64'), encoding: 'base64' },
        { path: `content/photos/${slug}.json`, content: JSON.stringify(metadata, null, 2) + '\n', encoding: 'utf-8' },
      ];
    }
    await publishFiles(current.token, settings, files, `Publish ${type}: ${title}`);
    return Response.json({ ok: true });
  } catch (error) {
    console.error('Publishing failed:', error);
    const unavailable = error.message?.includes('Publishing is not configured') || error.message?.includes('SESSION_SECRET') || error.message?.includes('SITE_URL') || error.message?.includes('GITHUB_REPOSITORY');
    return Response.json({ error: error.message || 'Publishing failed. Check the server logs and try again.' }, { status: unavailable ? 503 : 500 });
  }
}
