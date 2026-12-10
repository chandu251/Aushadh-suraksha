import test from 'node:test';
import assert from 'node:assert/strict';
import { searchMedicine } from './medicineSearch';
import { buildQueryFromPhotoExtraction } from './photoSearch';

test('Photo extraction rejects non-medicine images cleanly', () => {
  const outcome = buildQueryFromPhotoExtraction({
    isMedicineLabel: false,
    detectedBrandName: '',
    detectedIngredients: [],
    dosageForm: '',
    confidence: 'low',
  });
  assert.deepEqual(outcome, { ok: false, reason: 'not_medicine' });
});

test('Photo extraction rejects unreadable medicine labels cleanly', () => {
  const outcome = buildQueryFromPhotoExtraction({
    isMedicineLabel: true,
    detectedBrandName: '',
    detectedIngredients: [],
    dosageForm: 'Tablet',
    confidence: 'low',
  });
  assert.deepEqual(outcome, { ok: false, reason: 'unreadable' });
});

test('Photo extraction prefers verified printed active ingredients for combination strips', () => {
  const outcome = buildQueryFromPhotoExtraction({
    isMedicineLabel: true,
    detectedBrandName: 'Ultracet',
    detectedIngredients: ['Tramadol Hydrochloride', 'Paracetamol'],
    dosageForm: 'Tablet',
    confidence: 'high',
  });
  assert.equal(outcome.ok, true);
  if (outcome.ok) {
    assert.equal(outcome.searchQuery, 'Tramadol Hydrochloride + Paracetamol');
    const result = searchMedicine(outcome.searchQuery);
    assert.equal(result.category, 'annexure_d');
    assert.deepEqual(result.matchedAnnexureDIngredients, ['Tramadol']);
  }
});

test('Photo extraction falls back to brand name when only brand is visible and verifies safely', () => {
  const doloOutcome = buildQueryFromPhotoExtraction({
    isMedicineLabel: true,
    detectedBrandName: 'Dolo 650',
    detectedIngredients: [],
    dosageForm: 'Tablet',
    confidence: 'high',
  });
  assert.equal(doloOutcome.ok, true);
  if (doloOutcome.ok) {
    const result = searchMedicine(doloOutcome.searchQuery);
    assert.equal(result.category, 'not_annexure_d');
  }

  const unknownOutcome = buildQueryFromPhotoExtraction({
    isMedicineLabel: true,
    detectedBrandName: 'UnknownHerbalMix',
    detectedIngredients: [],
    dosageForm: 'Capsule',
    confidence: 'medium',
  });
  assert.equal(unknownOutcome.ok, true);
  if (unknownOutcome.ok) {
    const result = searchMedicine(unknownOutcome.searchQuery);
    assert.equal(result.category, 'requires_verification');
  }
});
