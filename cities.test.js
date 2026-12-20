import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CITIES,
  REGIONS,
  REGION_LABELS,
  filterCities,
  buildBatchUrl,
  formatWeeklyForecast,
} from './public/cities-data.js';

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

test('buildBatchUrl builds compact auto-timezone Open-Meteo URLs including 7-day daily option', () => {
  const sample = CITIES.slice(0, 3);
  const currentOnly = buildBatchUrl(sample, { includeHourly: false });
  assert.match(currentOnly, /timezone=auto/);
  assert.match(currentOnly, /latitude=36\.19,35\.56,36\.87/);
  assert.doesNotMatch(currentOnly, /&hourly=/);
  assert.doesNotMatch(currentOnly, /&daily=/);

  const withHourlyAndDaily = buildBatchUrl([CITIES[0]], {
    includeHourly: true,
    includeDaily: true,
    forecastDays: 7,
  });
  assert.match(withHourlyAndDaily, /&hourly=temperature_2m,weather_code/);
  assert.match(withHourlyAndDaily, /&daily=weather_code,temperature_2m_max,temperature_2m_min/);
  assert.match(withHourlyAndDaily, /forecast_days=7/);
});

test('formatWeeklyForecast maps 7-day Open-Meteo daily payload with Kurdish day labels and range bars', () => {
  const daily = {
    time: [
      '2026-12-20', // Sunday
      '2026-12-21', // Monday
      '2026-12-22', // Tuesday (سێشەممە)
      '2026-12-23', // Wednesday (چوارشەممە)
      '2026-12-24', // Thursday (پێنجشەممە)
      '2026-12-25', // Friday (هەینی)
      '2026-12-26', // Saturday (شەممە)
    ],
    weather_code: [0, 2, 3, 61, 63, 1, 0],
    temperature_2m_min: [2.4, 3.1, 4.0, 1.8, 0.2, 2.0, 3.6],
    temperature_2m_max: [11.6, 12.2, 10.4, 8.9, 7.1, 9.8, 13.4],
    precipitation_probability_max: [5, 15, 25, 70, 85, 20, 10],
    wind_speed_10m_max: [8.4, 11.2, 14.7, 19.3, 21.8, 12.0, 9.5],
  };

  const rows = formatWeeklyForecast(daily);
  assert.equal(rows.length, 7);
  assert.equal(rows[0].dayLabel, 'ئەمڕۆ');
  assert.equal(rows[0].shortDate, '20/12');
  assert.equal(rows[0].isToday, true);
  assert.equal(rows[1].dayLabel, 'سبەینێ');
  assert.equal(rows[2].dayLabel, 'سێشەممە');
  assert.equal(rows[3].dayLabel, 'چوارشەممە');
  assert.equal(rows[4].dayLabel, 'پێنجشەممە');
  assert.equal(rows[5].dayLabel, 'هەینی');
  assert.equal(rows[6].dayLabel, 'شەممە');

  assert.equal(rows[4].min, 0);
  assert.equal(rows[4].rangeLeftPct, 0);
  assert.equal(rows[6].max, 13);
  assert.equal(rows[3].precipProb, 70);
  assert.equal(rows[4].windMax, 22);

  for (const r of rows) {
    assert.ok(r.rangeLeftPct >= 0 && r.rangeLeftPct <= 100);
    assert.ok(r.rangeWidthPct >= 12 && r.rangeLeftPct + r.rangeWidthPct <= 100);
  }

  assert.deepEqual(formatWeeklyForecast(null), []);
});
