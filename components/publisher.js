'use client';

import { useState } from 'react';

export default function Publisher() {
  const [type, setType] = useState('post');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  async function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    setBusy(true);
    setMessage('');
    try {
      const response = await fetch('/api/publish', { method: 'POST', body: new FormData(form) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Publishing failed.');
      form.reset();
      setMessage('Published to GitHub. Your site will update after the deployment completes.');
    } catch (error) {
      setMessage(error.message || 'Publishing failed. Please try again.');
    } finally {
      setBusy(false);
    }
  }
  return <form className="admin-form" onSubmit={submit}>
    <label>What are you publishing?<select name="type" value={type} onChange={event => setType(event.target.value)}><option value="post">Blog post</option><option value="photo">Photograph</option></select></label>
    <label>Title<input name="title" required maxLength={150} /></label>
    <label>URL slug<small>Lowercase letters, numbers, and hyphens only. This becomes part of the link.</small><input name="slug" required maxLength={100} pattern="[a-z0-9]+(-[a-z0-9]+)*" placeholder="a-day-in-detroit" /></label>
    <label>Date<input name="date" type="date" required defaultValue={new Date().toISOString().slice(0, 10)} /></label>
    {type === 'post' ? <>
      <label>Short description<input name="description" required maxLength={500} /></label>
      <label>Post<small>Write or paste Markdown. Images can be included with Markdown image links.</small><textarea name="body" required maxLength={200000} /></label>
    </> : <>
      <label>Photograph<small>JPEG, PNG, or WebP; maximum 2 MB.</small><input name="image" type="file" accept="image/jpeg,image/png,image/webp" required /></label>
      <label>Image description<small>Describe the image for someone who cannot see it.</small><input name="alt" required maxLength={500} /></label>
      <label>Caption <small>Optional.</small><input name="caption" maxLength={500} /></label>
    </>}
    <label>Related writing slugs <small>Optional. Separate multiple slugs with commas; links appear in both directions once published.</small><input name="relatedPost" placeholder="first-post, another-post" /></label>
    <label>Related photo slugs <small>Optional. Separate multiple slugs with commas; links appear in both directions once published.</small><input name="relatedPhoto" placeholder="first-photo, another-photo" /></label>
    <button className="button" disabled={busy}>{busy ? 'Publishing…' : 'Publish to GitHub'}</button>
    {message && <p className="form-message" role="status">{message}</p>}
  </form>;
}
