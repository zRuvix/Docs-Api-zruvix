'use client';

import DefaultSearchDialog from 'fumadocs-ui/components/dialog/search-default';
import type { SharedProps } from 'fumadocs-ui/components/dialog/search';

// Uses the local `/api/search` route (Orama, in-memory). No API keys needed.
export default function CustomSearchDialog(props: SharedProps) {
  return <DefaultSearchDialog {...props} />;
}
