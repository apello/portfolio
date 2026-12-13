export async function github(token, endpoint, options = {}) {
  const response = await fetch(`https://api.github.com${endpoint}`, {
    ...options,
    headers: { Authorization: `Bearer ${token}`, Accept: 'application/vnd.github+json', 'Content-Type': 'application/json', 'User-Agent': 'portfolio-publisher', ...options.headers },
    cache: 'no-store',
  });
  const data = await response.json();
  if (!response.ok) throw new Error(`GitHub request failed (${response.status}): ${data.message || 'Unknown error'}`);
  return data;
}

export async function publishFiles(token, { repo, branch }, files, message) {
  const base = `/repos/${repo}`;
  const ref = await github(token, `${base}/git/ref/heads/${encodeURIComponent(branch)}`);
  const parent = await github(token, `${base}/git/commits/${ref.object.sha}`);
  const existing = await github(token, `${base}/git/trees/${parent.tree.sha}?recursive=1`);
  if (existing.truncated) throw new Error('Repository tree is too large to safely check for existing content.');
  const paths = new Set(existing.tree.map(item => item.path));
  if (files.some(file => paths.has(file.path))) throw new Error('A file with this slug already exists. Choose a different slug.');
  const tree = [];
  for (const file of files) {
    const blob = await github(token, `${base}/git/blobs`, { method: 'POST', body: JSON.stringify({ content: file.content, encoding: file.encoding }) });
    tree.push({ path: file.path, mode: '100644', type: 'blob', sha: blob.sha });
  }
  const newTree = await github(token, `${base}/git/trees`, { method: 'POST', body: JSON.stringify({ base_tree: parent.tree.sha, tree }) });
  const commit = await github(token, `${base}/git/commits`, { method: 'POST', body: JSON.stringify({ message, tree: newTree.sha, parents: [parent.sha] }) });
  await github(token, `${base}/git/refs/heads/${encodeURIComponent(branch)}`, { method: 'PATCH', body: JSON.stringify({ sha: commit.sha, force: false }) });
}
