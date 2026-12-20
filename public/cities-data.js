export const REGIONS = [
  { id: 'all', label: 'هەموویان' },
  { id: 'bashur', label: 'باشوور' },
  { id: 'bakur', label: 'باکوور' },
  { id: 'rojhelat', label: 'ڕۆژهەڵات' },
  { id: 'rojava', label: 'ڕۆژئاوا' },
];

export const REGION_LABELS = Object.fromEntries(
  REGIONS.map((region) => [region.id, region.label])
);

// Complete Greater Kurdistan cities catalog with verified WGS84 coordinates
export const CITIES = [
  // Existing 16 cities (preserved in original order)
  { n: 'هەولێر', e: 'Erbil', lat: 36.19, lon: 44.01, r: 'bashur', main: true },
  { n: 'سلێمانی', e: 'Sulaymaniyah', lat: 35.56, lon: 45.43, r: 'bashur' },
  { n: 'دهۆک', e: 'Duhok', lat: 36.87, lon: 42.99, r: 'bashur' },
  { n: 'کەرکوک', e: 'Kirkuk', lat: 35.47, lon: 44.39, r: 'bashur' },
  { n: 'زاخۆ', e: 'Zakho', lat: 37.14, lon: 42.68, r: 'bashur' },
  { n: 'ڕانیە', e: 'Rania', lat: 36.26, lon: 44.89, r: 'bashur' },
  { n: 'حەلەبجە', e: 'Halabja', lat: 35.18, lon: 45.98, r: 'bashur' },
  { n: 'شقلاوە', e: 'Shaqlawa', lat: 36.41, lon: 44.32, r: 'bashur' },
  { n: 'سۆران', e: 'Soran', lat: 36.65, lon: 44.54, r: 'bashur' },
  { n: 'موسڵ', e: 'Mosul', lat: 36.34, lon: 43.13, r: 'bashur' },
  { n: 'مەریوان', e: 'Marivan', lat: 35.52, lon: 46.18, r: 'rojhelat' },
  { n: 'بانە', e: 'Baneh', lat: 35.99, lon: 45.89, r: 'rojhelat' },
  { n: 'سەنە', e: 'Sanandaj', lat: 35.31, lon: 46.99, r: 'rojhelat' },
  { n: 'پیرانشار', e: 'Piranshahr', lat: 36.70, lon: 45.14, r: 'rojhelat' },
  { n: 'ئاکرێ', e: 'Akre', lat: 36.74, lon: 43.89, r: 'bashur' },
  { n: 'خانەقین', e: 'Khanaqin', lat: 34.35, lon: 45.37, r: 'bashur' },

  // Additional Southern Kurdistan (باشووری کوردستان)
  { n: 'کەلار', e: 'Kalar', lat: 34.63, lon: 45.32, r: 'bashur' },
  { n: 'کۆیە', e: 'Koya', lat: 36.08, lon: 44.63, r: 'bashur' },
  { n: 'چەمچەماڵ', e: 'Chamchamal', lat: 35.53, lon: 44.83, r: 'bashur' },
  { n: 'قەڵادزێ', e: 'Qaladiza', lat: 36.18, lon: 45.12, r: 'bashur' },
  { n: 'ئامێدی', e: 'Amedi', lat: 37.09, lon: 43.49, r: 'bashur' },
  { n: 'شنگال', e: 'Sinjar', lat: 36.32, lon: 41.88, r: 'bashur' },
  { n: 'دووزخورماتوو', e: 'Tuz Khurmatu', lat: 34.89, lon: 44.63, r: 'bashur' },
  { n: 'کفری', e: 'Kifri', lat: 34.69, lon: 44.96, r: 'bashur' },
  { n: 'دەربەندیخان', e: 'Darbandikhan', lat: 35.11, lon: 45.69, r: 'bashur' },
  { n: 'پێنجوێن', e: 'Penjwen', lat: 35.62, lon: 45.95, r: 'bashur' },
  { n: 'ڕەواندز', e: 'Rawanduz', lat: 36.61, lon: 44.52, r: 'bashur' },

  // Northern Kurdistan (باکووری کوردستان)
  { n: 'ئامەد', e: 'Diyarbakır (Amed)', lat: 37.91, lon: 40.24, r: 'bakur' },
  { n: 'وان', e: 'Van', lat: 38.50, lon: 43.38, r: 'bakur' },
  { n: 'ڕوحا', e: 'Şanlıurfa (Riha)', lat: 37.16, lon: 38.80, r: 'bakur' },
  { n: 'مێردین', e: 'Mardin', lat: 37.31, lon: 40.73, r: 'bakur' },
  { n: 'ئێلیهـ', e: 'Batman', lat: 37.89, lon: 41.13, r: 'bakur' },
  { n: 'جۆلەمێرگ', e: 'Hakkâri', lat: 37.57, lon: 43.74, r: 'bakur' },
  { n: 'شرناخ', e: 'Şırnak', lat: 37.52, lon: 42.46, r: 'bakur' },
  { n: 'سێرت', e: 'Siirt', lat: 37.93, lon: 41.94, r: 'bakur' },
  { n: 'بدلیس', e: 'Bitlis', lat: 38.40, lon: 42.11, r: 'bakur' },
  { n: 'مووش', e: 'Muş', lat: 38.74, lon: 41.49, r: 'bakur' },
  { n: 'ئاگری', e: 'Ağrı', lat: 39.72, lon: 43.05, r: 'bakur' },
  { n: 'قەرس', e: 'Kars', lat: 40.61, lon: 43.10, r: 'bakur' },
  { n: 'دێرسیم', e: 'Dersim (Tunceli)', lat: 39.11, lon: 39.55, r: 'bakur' },
  { n: 'خارپێت', e: 'Elazığ', lat: 38.67, lon: 39.22, r: 'bakur' },
  { n: 'چەولیک', e: 'Bingöl', lat: 38.88, lon: 40.50, r: 'bakur' },
  { n: 'ئەرزڕۆم', e: 'Erzurum', lat: 39.90, lon: 41.27, r: 'bakur' },
  { n: 'مەلەتی', e: 'Malatya', lat: 38.35, lon: 38.31, r: 'bakur' },
  { n: 'دیلۆک', e: 'Gaziantep (Dîlok)', lat: 37.07, lon: 37.38, r: 'bakur' },
  { n: 'جزیرێ', e: 'Cizre', lat: 37.33, lon: 42.19, r: 'bakur' },
  { n: 'ئیدر', e: 'Iğdır', lat: 39.92, lon: 44.04, r: 'bakur' },

  // Eastern Kurdistan (ڕۆژهەڵاتی کوردستان)
  { n: 'کرماشان', e: 'Kermanshah', lat: 34.31, lon: 47.06, r: 'rojhelat' },
  { n: 'ورمێ', e: 'Urmia', lat: 37.55, lon: 45.08, r: 'rojhelat' },
  { n: 'مەهاباد', e: 'Mahabad', lat: 36.76, lon: 45.72, r: 'rojhelat' },
  { n: 'بۆکان', e: 'Bukan', lat: 36.52, lon: 46.21, r: 'rojhelat' },
  { n: 'سەقز', e: 'Saqqez', lat: 36.25, lon: 46.27, r: 'rojhelat' },
  { n: 'ئیلام', e: 'Ilam', lat: 33.64, lon: 46.42, r: 'rojhelat' },
  { n: 'سەردەشت', e: 'Sardasht', lat: 36.15, lon: 45.48, r: 'rojhelat' },
  { n: 'شنۆ', e: 'Oshnavieh', lat: 37.04, lon: 45.10, r: 'rojhelat' },
  { n: 'نەغەدە', e: 'Naqadeh', lat: 36.96, lon: 45.39, r: 'rojhelat' },
  { n: 'پاوە', e: 'Paveh', lat: 35.04, lon: 46.36, r: 'rojhelat' },
  { n: 'جوانڕۆ', e: 'Javanrud', lat: 34.81, lon: 46.49, r: 'rojhelat' },
  { n: 'کامیاران', e: 'Kamyaran', lat: 34.80, lon: 46.94, r: 'rojhelat' },
  { n: 'قوڕوە', e: 'Qorveh', lat: 35.17, lon: 47.80, r: 'rojhelat' },
  { n: 'بیجاڕ', e: 'Bijar', lat: 35.87, lon: 47.60, r: 'rojhelat' },
  { n: 'دیواندەرە', e: 'Divandarreh', lat: 35.91, lon: 47.02, r: 'rojhelat' },
  { n: 'خوڕەماوا', e: 'Khorramabad', lat: 33.49, lon: 48.36, r: 'rojhelat' },
  { n: 'سەرپێڵی زەهاو', e: 'Sarpol-e Zahab', lat: 34.46, lon: 45.86, r: 'rojhelat' },
  { n: 'ماکۆ', e: 'Maku', lat: 39.29, lon: 44.50, r: 'rojhelat' },

  // Western Kurdistan (ڕۆژئاوای کوردستان)
  { n: 'قامیشلۆ', e: 'Qamishli', lat: 37.05, lon: 41.22, r: 'rojava' },
  { n: 'حەسەکە', e: 'Hasakah', lat: 36.50, lon: 40.75, r: 'rojava' },
  { n: 'کۆبانێ', e: 'Kobani', lat: 36.89, lon: 38.35, r: 'rojava' },
  { n: 'عەفرین', e: 'Afrin', lat: 36.51, lon: 36.87, r: 'rojava' },
  { n: 'عاموودێ', e: 'Amuda', lat: 37.10, lon: 40.93, r: 'rojava' },
  { n: 'دێریک', e: 'Derik (Al-Malikiyah)', lat: 37.18, lon: 42.14, r: 'rojava' },
  { n: 'سەرێکانی', e: 'Ras al-Ayn (Serê Kaniyê)', lat: 36.85, lon: 40.07, r: 'rojava' },
  { n: 'گرێ سپی', e: 'Tell Abyad (Girê Spî)', lat: 36.70, lon: 38.96, r: 'rojava' },
  { n: 'دربێسی', e: 'Al-Darbasiyah', lat: 37.07, lon: 40.65, r: 'rojava' },
  { n: 'تربەسپی', e: 'Al-Qahtaniyah (Tirbespiyê)', lat: 37.02, lon: 41.54, r: 'rojava' },
];

export function filterCities(items, query = '', region = 'all') {
  const q = (query || '').trim();
  const lq = q.toLowerCase();
  return items.filter((item) => {
    const city = item.city || item;
    if (city.main) return false;
    if (region && region !== 'all' && city.r !== region) return false;
    if (!q) return true;
    const regionLabel = REGION_LABELS[city.r] || '';
    return (
      city.n.includes(q) ||
      city.e.toLowerCase().includes(lq) ||
      regionLabel.includes(q)
    );
  });
}

export const KURDISH_DAYS = [
  'یەکشەممە',
  'دووشەممە',
  'سێشەممە',
  'چوارشەممە',
  'پێنجشەممە',
  'هەینی',
  'شەممە',
];

export function buildBatchUrl(
  cities,
  { includeHourly = false, includeDaily = false, forecastDays = 1 } = {}
) {
  const lats = cities.map((c) => c.lat).join(',');
  const lons = cities.map((c) => c.lon).join(',');
  const days = includeDaily ? Math.max(forecastDays, 7) : forecastDays;
  let url =
    'https://api.open-meteo.com/v1/forecast?latitude=' +
    lats +
    '&longitude=' +
    lons +
    '&current=temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m' +
    '&wind_speed_unit=kmh&timezone=auto&forecast_days=' +
    days;
  if (includeHourly) {
    url += '&hourly=temperature_2m,weather_code';
  }
  if (includeDaily) {
    url +=
      '&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,wind_speed_10m_max';
  }
  return url;
}

export function formatWeeklyForecast(daily) {
  if (!daily || !Array.isArray(daily.time) || !daily.time.length) return [];
  const count = Math.min(daily.time.length, 7);
  const raw = [];
  for (let i = 0; i < count; i++) {
    const dateStr = daily.time[i];
    const [y, m, d] = dateStr.split('-').map(Number);
    const utcDay = new Date(Date.UTC(y, m - 1, d)).getUTCDay();
    const dayLabel =
      i === 0 ? 'ئەمڕۆ' : i === 1 ? 'سبەینێ' : KURDISH_DAYS[utcDay] || dateStr;
    const min = Math.round(Number(daily.temperature_2m_min?.[i] ?? 0));
    const max = Math.round(Number(daily.temperature_2m_max?.[i] ?? min));
    raw.push({
      date: dateStr,
      shortDate: `${String(d).padStart(2, '0')}/${String(m).padStart(2, '0')}`,
      dayLabel,
      isToday: i === 0,
      weatherCode: Number(daily.weather_code?.[i] ?? 0),
      min,
      max,
      precipProb: Math.round(Number(daily.precipitation_probability_max?.[i] ?? 0)),
      windMax: Math.round(Number(daily.wind_speed_10m_max?.[i] ?? 0)),
    });
  }

  const weekMin = Math.min(...raw.map((r) => r.min));
  const weekMax = Math.max(...raw.map((r) => r.max));
  const span = weekMax - weekMin;

  return raw.map((item) => {
    const rangeLeftPct = span > 0 ? Math.round(((item.min - weekMin) / span) * 100) : 15;
    const rawWidth = span > 0 ? Math.round(((item.max - item.min) / span) * 100) : 70;
    const rangeWidthPct = Math.max(12, Math.min(100 - rangeLeftPct, rawWidth));
    return { ...item, rangeLeftPct, rangeWidthPct };
  });
}
