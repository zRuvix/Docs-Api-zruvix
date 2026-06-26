import { apiBaseUrl } from '@/lib/shared';

interface ChangelogEntry {
  version: string;
  date: string;
  title: string;
  changes: string[];
}

async function fetchChangelog(): Promise<ChangelogEntry[]> {
  const [versionRes, dynamicRes] = await Promise.all([
    fetch(`${apiBaseUrl}/v1/version`, { next: { revalidate: 60 } }),
    fetch(`${apiBaseUrl}/v1/changelog`, { next: { revalidate: 60 } }),
  ]);

  const entries: ChangelogEntry[] = [];

  if (dynamicRes.ok) {
    const d = await dynamicRes.json();
    if (d?.data?.changelog) entries.push(...d.data.changelog);
  }

  if (versionRes.ok) {
    const v = await versionRes.json();
    if (v?.data?.changelog) entries.push(...v.data.changelog);
  }

  return entries;
}

export async function DynamicChangelog() {
  const entries = await fetchChangelog();
  const currentVersion = entries[0]?.version ?? 'unknown';

  return (
    <div>
      <p>
        Current version: <strong>v{currentVersion}</strong>. A machine-readable copy is available at{' '}
        <code>GET /v1/changelog</code>.
      </p>
      {entries.map((entry) => (
        <section key={`${entry.version}-${entry.date}`}>
          <h2>
            v{entry.version} — {entry.date}
          </h2>
          <p><strong>{entry.title}</strong></p>
          <ul>
            {entry.changes.map((change, i) => (
              <li key={i}>{change}</li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
