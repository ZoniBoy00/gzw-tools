import { describe, expect, it } from 'vitest';
import { prepareLoadouts } from './loadoutImport';
import { encodeLoadout } from './loadoutShare';

const shared = { name: 'Night Ops', weapons: ['MP7'], vest: '', helmet: '', ammo: [], notes: '' };
const saved = [{ ...shared, name: 'Saved', id: 'existing', createdAt: '2026-01-01' }];

describe('shared loadout initialization', () => {
  it('includes the import in the first render state and preserves saved loadouts', () => {
    const encoded = encodeLoadout(shared);
    const result = prepareLoadouts(saved, `?tab=builder&loadout=${encoded}`, 'new', '2026-12-18');
    expect(result.loadouts).toEqual([...saved, { ...shared, id: 'new', createdAt: '2026-12-18' }]);
    expect(result.encoded).toBe(encoded);
    expect(saved).toHaveLength(1);
  });

  it('can prepare the same link repeatedly without accumulating imports', () => {
    const search = `?loadout=${encodeLoadout(shared)}`;
    prepareLoadouts(saved, search, 'discarded', '2026-12-18');
    expect(prepareLoadouts(saved, search, 'committed', '2026-12-18').loadouts).toHaveLength(2);
    expect(saved).toHaveLength(1);
  });

  it.each(['?loadout=broken!', '?loadout='])('keeps saved data for an invalid link: %s', (search) => {
    const result = prepareLoadouts(saved, search, 'new', '2026-12-18');
    expect(result.shared).toBeNull();
    expect(result.encoded).not.toBeNull();
    expect(result.loadouts).toBe(saved);
  });

  it('does not import when the parameter is absent', () => {
    const result = prepareLoadouts(saved, '?tab=builder', 'new', '2026-12-18');
    expect(result.encoded).toBeNull();
    expect(result.loadouts).toBe(saved);
  });
});
