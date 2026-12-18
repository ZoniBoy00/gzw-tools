import { decodeLoadout } from './loadoutShare';
import type { SharedLoadout } from './loadoutShare';

export interface Loadout extends SharedLoadout {
  id: string;
  createdAt: string;
}

// Prepare render state without writing storage or consuming the URL. React may
// evaluate a lazy initializer more than once in StrictMode.
export function prepareLoadouts(saved: Loadout[], search: string, id: string, createdAt: string) {
  const encoded = new URLSearchParams(search).get('loadout');
  const shared = encoded === null ? null : decodeLoadout(encoded);
  return {
    encoded,
    shared,
    loadouts: shared ? [...saved, { ...shared, id, createdAt }] : saved,
  };
}
