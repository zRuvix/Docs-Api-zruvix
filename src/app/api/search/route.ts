import { source } from '@/lib/source';
import { createFromSource } from 'fumadocs-core/search/server';

// Local Orama search — built in-memory at request time, no API keys or
// external service required.
export const { GET } = createFromSource(source);
