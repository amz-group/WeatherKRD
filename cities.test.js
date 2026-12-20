import test from 'node:test';
import assert from 'node:assert/strict';
import { CITIES, REGIONS, REGION_LABELS, filterCities, buildBatchUrl } from './public/cities-data.js';

const ORIGINAL_CITIES = [
  'هەولێر', 'سلێمانی', 'دهۆک', 'کەرکوک', 'زاخۆ', 'ڕانیە', 'حەلەبجە',
  'شقلاوە', 'سۆران', 'موسڵ', 'مەریوان', 'بانە', 'سەنە', 'پیرانشار',
  'ئاکرێ', 'خانەقین',
];

test('preserves all 16 original cities and adds Greater Kurdistan cities across all 4 regions', () => {
  const names = new Set(CITIES.map((c) => c.n));
  const enNames = new Set(CITIES.map((c) => c.e.toLowerCase()));

  assert.equal(names.size, CITIES.length, 'Every city must have a unique Kurdish name');
  assert.equal(enNames.size, CITIES.length, 'Every city must have a unique English name');
  assert.ok(CITIES.length >= 70, `Expected >= 70 cities, got ${CITIES.length}`);

  for (const original of ORIGINAL_CITIES) {
    assert.ok(names.has(original), `Original city missing: ${original}`);
  }

  const mainCities = CITIES.filter((c) => c.main);
  assert.equal(mainCities.length, 1);
  assert.equal(mainCities[0].n, 'هەولێر');

  const counts = { bashur: 0, bakur: 0, rojhelat: 0, rojava: 0 };
  for (const city of CITIES) {
    assert.ok(city.r in counts, `Invalid region ${city.r} for ${city.n}`);
    assert.ok(REGION_LABELS[city.r], `Missing region label for ${city.r}`);
    assert.ok(city.lat >= 33.0 && city.lat <= 41.0, `Latitude out of Kurdistan bounds for ${city.n}: ${city.lat}`);
    assert.ok(city.lon >= 36.5 && city.lon <= 49.0, `Longitude out of Kurdistan bounds for ${city.n}: ${city.lon}`);
    counts[city.r]++;
  }

  assert.ok(counts.bashur >= 20, 'Bashur should have >= 20 cities');
  assert.ok(counts.bakur >= 18, 'Bakur should have >= 18 cities');
  assert.ok(counts.rojhelat >= 20, 'Rojhelat should have >= 20 cities');
  assert.ok(counts.rojava >= 10, 'Rojava should have >= 10 cities');
  assert.equal(REGIONS.length, 5);
});

test('filterCities filters cleanly by region, Kurdish name, English name, and excludes main city', () => {
  const wrapped = CITIES.map((city) => ({ city, data: null }));

  const allNonMain = filterCities(wrapped, '', 'all');
  assert.equal(allNonMain.length, CITIES.length - 1);

  const bakur = filterCities(wrapped, '', 'bakur');
  assert.ok(bakur.length >= 18);
  assert.ok(bakur.every((item) => item.city.r === 'bakur'));
  assert.ok(bakur.some((item) => item.city.n === 'ئامەد'));

  const rojava = filterCities(wrapped, '', 'rojava');
  assert.ok(rojava.length >= 10);
  assert.ok(rojava.some((item) => item.city.n === 'قامیشلۆ'));

  const byKurdish = filterCities(wrapped, 'کۆبانێ', 'all');
  assert.equal(byKurdish.length, 1);
  assert.equal(byKurdish[0].city.e, 'Kobani');

  const byEnglish = filterCities(wrapped, 'mahabad', 'all');
  assert.equal(byEnglish.length, 1);
  assert.equal(byEnglish[0].city.n, 'مەهاباد');

  const byRegionMismatch = filterCities(wrapped, 'ئامەد', 'rojava');
  assert.equal(byRegionMismatch.length, 0);
});

test('buildBatchUrl builds compact auto-timezone Open-Meteo URLs', () => {
  const sample = CITIES.slice(0, 3);
  const currentOnly = buildBatchUrl(sample, { includeHourly: false });
  assert.match(currentOnly, /timezone=auto/);
  assert.match(currentOnly, /latitude=36\.19,35\.56,36\.87/);
  assert.doesNotMatch(currentOnly, /&hourly=/);

  const withHourly = buildBatchUrl([CITIES[0]], { includeHourly: true });
  assert.match(withHourly, /&hourly=temperature_2m,weather_code/);
});
