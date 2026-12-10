import test from 'node:test';
import assert from 'node:assert/strict';
import { simulateLocationLookup } from './collectionLookup';

test('Simulates authorised medicine collection centers for any city or PIN code', () => {
  const hyderabad = simulateLocationLookup('Hyderabad');
  assert.equal(hyderabad.isPreset, true);
  assert.equal(hyderabad.centers.length, 3);
  assert.ok(hyderabad.centers[0].name.en.includes('Hyderabad'));

  const customPin = simulateLocationLookup('500081 Madhapur');
  assert.equal(customPin.isPreset, false);
  assert.equal(customPin.centers.length, 3);
  assert.ok(customPin.centers.every((c) => c.address.en.includes('500081 Madhapur')));
  assert.ok(customPin.centers.every((c) => c.mapX > 0 && c.mapY > 0));
});
