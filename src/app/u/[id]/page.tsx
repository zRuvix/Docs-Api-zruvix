import { apiBaseUrl } from '@/lib/shared';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';

interface NowPlaying {
  source: string;
  song: string;
  artist: string;
  album?: string;
  album_art_url?: string;
  track_url?: string;
}

interface Presence {
  discord_user: { username?: string; global_name?: string; id: string };
  discord_status: string;
  now_playing?: NowPlaying;
  custom_status?: { text?: string };
  banner_url?: string;
  activities?: any[];
}

async function fetchPresence(id: string): Promise<Presence | null> {
  const res = await fetch(`${apiBaseUrl}/v1/users/${id}`, { next: { revalidate: 15 } });
  if (!res.ok) return null;
  const json = await res.json();
  return json?.data ?? null;
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const p = await fetchPresence(id);
  const name = p?.discord_user?.global_name ?? p?.discord_user?.username ?? id;
  return {
    title: `${name} — zRuvix`,
    description: `Live Discord presence for ${name}`,
    openGraph: {
      images: [`${apiBaseUrl}/${id}.png`],
    },
  };
}

const statusColors: Record<string, string> = {
  online: 'bg-green-500',
  idle: 'bg-yellow-500',
  dnd: 'bg-red-500',
  offline: 'bg-gray-500',
};

export default async function ProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const p = await fetchPresence(id);
  if (!p) notFound();

  const name = p.discord_user?.global_name ?? p.discord_user?.username ?? id;
  const avatarUrl = `${apiBaseUrl}/${id}.png`;
  const status = p.discord_status ?? 'offline';

  return (
    <main className="flex flex-1 flex-col items-center px-6 py-16">
      {/* Banner */}
      {p.banner_url && (
        <div className="w-full max-w-2xl h-36 rounded-t-xl overflow-hidden mb-0">
          <img src={p.banner_url} alt="banner" className="w-full h-full object-cover" />
        </div>
      )}

      {/* Avatar + Name */}
      <div className={`flex flex-col items-center ${p.banner_url ? '-mt-12' : ''}`}>
        <div className="relative">
          <img
            src={avatarUrl}
            alt={name}
            className="w-24 h-24 rounded-full border-4 border-fd-background"
          />
          <span
            className={`absolute bottom-1 right-1 w-4 h-4 rounded-full border-2 border-fd-background ${statusColors[status] ?? statusColors.offline}`}
          />
        </div>
        <h1 className="mt-3 text-2xl font-bold">{name}</h1>
        <span className="text-sm text-fd-muted-foreground capitalize">{status}</span>
      </div>

      {/* Custom Status */}
      {p.custom_status?.text && (
        <p className="mt-3 text-sm text-fd-muted-foreground italic">
          &ldquo;{p.custom_status.text}&rdquo;
        </p>
      )}

      {/* Now Playing */}
      {p.now_playing && (
        <div className="mt-8 w-full max-w-md rounded-xl border border-fd-border bg-fd-card p-4">
          <div className="text-xs text-fd-muted-foreground uppercase tracking-wide mb-2">
            Listening on {p.now_playing.source === 'spotify' ? 'Spotify' : 'YouTube Music'}
          </div>
          <div className="flex items-center gap-3">
            {p.now_playing.album_art_url && (
              <img
                src={p.now_playing.album_art_url}
                alt="album"
                className="w-14 h-14 rounded-md"
              />
            )}
            <div className="min-w-0">
              <p className="font-semibold truncate">
                {p.now_playing.track_url ? (
                  <a href={p.now_playing.track_url} target="_blank" rel="noreferrer" className="hover:underline">
                    {p.now_playing.song}
                  </a>
                ) : p.now_playing.song}
              </p>
              <p className="text-sm text-fd-muted-foreground truncate">{p.now_playing.artist}</p>
              {p.now_playing.album && (
                <p className="text-xs text-fd-muted-foreground truncate">{p.now_playing.album}</p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* API link */}
      <div className="mt-8 text-xs text-fd-muted-foreground">
        <a href={`${apiBaseUrl}/v1/users/${id}`} target="_blank" rel="noreferrer" className="hover:underline">
          View raw API response →
        </a>
      </div>
    </main>
  );
}
