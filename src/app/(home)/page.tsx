import Link from 'next/link';
import { discordInvite } from '@/lib/shared';

export default function HomePage() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center px-6 py-24 text-center">
      <span className="mb-6 rounded-full border border-fd-border px-4 py-1.5 text-sm text-fd-muted-foreground">
        Discord presence as an API · v1.4.0
      </span>

      <h1 className="max-w-3xl text-4xl font-bold tracking-tight sm:text-6xl">
        zRuvix
      </h1>

      <p className="mt-5 max-w-2xl text-lg text-fd-muted-foreground">
        Expose your live Discord presence and activities as a REST API and
        WebSocket, with a realtime key/value store. A Go service compatible with
        the Lanyard API shape.
      </p>

      <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/docs"
          className="rounded-lg bg-fd-primary px-6 py-2.5 font-medium text-fd-primary-foreground transition-opacity hover:opacity-90"
        >
          Read the docs
        </Link>
        <Link
          href="/docs/rest-api/status-card"
          className="rounded-lg border border-fd-border px-6 py-2.5 font-medium transition-colors hover:bg-fd-accent"
        >
          Status card
        </Link>
        <a
          href={discordInvite}
          target="_blank"
          rel="noreferrer"
          className="rounded-lg border border-fd-border px-6 py-2.5 font-medium transition-colors hover:bg-fd-accent"
        >
          Join Discord
        </a>
      </div>

      <div className="mt-16 w-full max-w-2xl overflow-hidden rounded-xl border border-fd-border bg-fd-card text-left">
        <div className="border-b border-fd-border px-4 py-2 text-xs text-fd-muted-foreground">
          GET /v1/users/:user_id
        </div>
        <pre className="overflow-x-auto p-4 text-sm">
          <code>{`curl https://api.zruvix.com/v1/users/94490510688792576`}</code>
        </pre>
      </div>
    </main>
  );
}
