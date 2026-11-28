// Indonesia in Numbers — Data Store (Single Source of Truth)
// Sources: BPS (Badan Pusat Statistik) & World Bank only.
// Conflict policy: Single chosen source and value applied consistently.
// - Life Expectancy: BPS 2024 (74.39 years)
// - Unemployment Rate: BPS 2024 (4.85%)

export const SITE_METADATA = {
  title: 'Indonesia in Numbers',
  subtitle: 'Official National Statistics of Indonesia',
  country: 'Indonesia',
  lastUpdated: '2024',
  sourcesNotice: 'Baked static data from BPS and World Bank. 100% offline.',
};

export const OVERVIEW_METRICS = [
  {
    id: 'population',
    name: 'Total Population',
    value: '281.60',
    unit: 'Million',
    change: '+1.04% YoY',
    period: '2024',
    source: 'BPS, 2024',
    description: 'Mid-year national population projection based on SP2020.',
  },
  {
    id: 'gdp_nominal',
    name: 'Gross Domestic Product (Nominal)',
    value: '21,980.6',
    unit: 'Trillion IDR',
    approxUsd: '≈ $1.37 Trillion USD',
    change: '+5.03% YoY real growth',
    period: '2024',
    source: 'BPS, 2024',
    description: 'Current market price nominal GDP based on national accounts.',
  },
  {
    id: 'gdp_per_capita',
    name: 'GDP per Capita',
    value: '78.10',
    unit: 'Million IDR',
    approxUsd: '≈ $4,920 USD',
    change: '+3.9% real YoY',
    period: '2024',
    source: 'BPS, 2024',
    description: 'Nominal GDP divided by mid-year population.',
  },
  {
    id: 'unemployment',
    name: 'Open Unemployment Rate',
    value: '4.85%',
    unit: 'of Labor Force',
    change: '-0.47% YoY',
    period: '2024',
    source: 'BPS, 2024',
    description: 'National Labor Force Survey (Sakernas) August 2024.',
  },
  {
    id: 'poverty_rate',
    name: 'National Poverty Rate',
    value: '9.03%',
    unit: 'of Population',
    change: '-0.33% YoY',
    period: '2024',
    source: 'BPS, 2024',
    description: 'National socio-economic survey (Susenas) March 2024.',
  },
  {
    id: 'life_expectancy',
    name: 'Life Expectancy at Birth',
    value: '74.39',
    unit: 'Years',
    change: '+0.24 years YoY',
    period: '2024',
    source: 'BPS, 2024',
    description: 'National life expectancy at birth (UHH) from HDI calculation.',
  },
  {
    id: 'inflation',
    name: 'Headline Inflation (CPI YoY)',
    value: '1.57%',
    unit: 'Annual CPI',
    change: '-1.04% vs 2023',
    period: '2024',
    source: 'BPS, 2024',
    description: 'December 2024 year-on-year consumer price index.',
  },
  {
    id: 'hdi',
    name: 'Human Development Index',
    value: '75.02',
    unit: 'Index (High)',
    change: '+0.63 pts YoY',
    period: '2024',
    source: 'BPS, 2024',
    description: 'Composite HDI index score based on standard BPS methodology.',
  },
];

export const POPULATION_TRENDS = [
  { year: 2019, value: 268.07, growth: 1.15, source: 'BPS, 2019' },
  { year: 2020, value: 270.20, growth: 0.79, source: 'BPS, 2020' },
  { year: 2021, value: 272.68, growth: 0.92, source: 'BPS, 2021' },
  { year: 2022, value: 275.77, growth: 1.13, source: 'BPS, 2022' },
  { year: 2023, value: 278.69, growth: 1.06, source: 'BPS, 2023' },
  { year: 2024, value: 281.60, growth: 1.04, source: 'BPS, 2024' },
];

export const AGE_STRUCTURE = [
  { group: '0–14 years (Children)', share: 23.4, source: 'BPS, 2024' },
  { group: '15–64 years (Working Age)', share: 69.3, source: 'BPS, 2024' },
  { group: '65+ years (Elderly)', share: 7.3, source: 'BPS, 2024' },
];

export const PROVINCES_DATA = [
  { name: 'Jawa Barat', population: 49.86, urbanShare: 77.2, region: 'Java', source: 'BPS, 2024' },
  { name: 'Jawa Timur', population: 41.53, urbanShare: 59.8, region: 'Java', source: 'BPS, 2024' },
  { name: 'Jawa Tengah', population: 37.89, urbanShare: 53.6, region: 'Java', source: 'BPS, 2024' },
  { name: 'Sumatera Utara', population: 15.48, urbanShare: 56.4, region: 'Sumatra', source: 'BPS, 2024' },
  { name: 'Banten', population: 12.31, urbanShare: 73.5, region: 'Java', source: 'BPS, 2024' },
  { name: 'DKI Jakarta', population: 10.67, urbanShare: 100.0, region: 'Java', source: 'BPS, 2024' },
  { name: 'Sulawesi Selatan', population: 9.39, urbanShare: 47.3, region: 'Sulawesi', source: 'BPS, 2024' },
  { name: 'Lampung', population: 9.31, urbanShare: 32.8, region: 'Sumatra', source: 'BPS, 2024' },
  { name: 'Sumatera Selatan', population: 8.74, urbanShare: 43.1, region: 'Sumatra', source: 'BPS, 2024' },
  { name: 'Riau', population: 6.84, urbanShare: 45.7, region: 'Sumatra', source: 'BPS, 2024' },
];

export const GDP_GROWTH_TRENDS = [
  { year: 2019, growth: 5.02, source: 'BPS, 2019' },
  { year: 2020, growth: -2.07, source: 'BPS, 2020' },
  { year: 2021, growth: 3.69, source: 'BPS, 2021' },
  { year: 2022, growth: 5.31, source: 'BPS, 2022' },
  { year: 2023, growth: 5.05, source: 'BPS, 2023' },
  { year: 2024, growth: 5.03, source: 'BPS, 2024' },
];

export const GDP_SECTOR_SHARES = [
  { sector: 'Manufacturing Industry', share: 18.67, source: 'BPS, 2024' },
  { sector: 'Wholesale & Retail Trade', share: 12.94, source: 'BPS, 2024' },
  { sector: 'Agriculture, Forestry & Fishing', share: 12.53, source: 'BPS, 2024' },
  { sector: 'Construction', share: 9.92, source: 'BPS, 2024' },
  { sector: 'Mining & Quarrying', share: 9.38, source: 'BPS, 2024' },
  { sector: 'Transportation & Storage', share: 6.05, source: 'BPS, 2024' },
  { sector: 'Other Services & Activities', share: 30.51, source: 'BPS, 2024' },
];

export const INFLATION_TRENDS = [
  { year: 2019, rate: 2.72, source: 'BPS, 2019' },
  { year: 2020, rate: 1.68, source: 'BPS, 2020' },
  { year: 2021, rate: 1.87, source: 'BPS, 2021' },
  { year: 2022, rate: 5.51, source: 'BPS, 2022' },
  { year: 2023, rate: 2.61, source: 'BPS, 2023' },
  { year: 2024, rate: 1.57, source: 'BPS, 2024' },
];

export const JOBS_METRICS = [
  {
    name: 'Unemployment Rate',
    value: '4.85%',
    note: 'Sakernas August 2024 survey benchmark',
    source: 'BPS, 2024',
  },
  {
    name: 'Total Labor Force',
    value: '152.11 M',
    note: 'Active working-age participants',
    source: 'BPS, 2024',
  },
  {
    name: 'Labor Force Participation (TPAK)',
    value: '70.08%',
    note: 'Ratio of labor force to working age population',
    source: 'BPS, 2024',
  },
  {
    name: 'Employed Workforce',
    value: '144.64 M',
    note: 'Persons working at least 1 hour/week',
    source: 'BPS, 2024',
  },
  {
    name: 'Formal Employment Share',
    value: '42.06%',
    note: 'Salaried and structured employment',
    source: 'BPS, 2024',
  },
  {
    name: 'Informal Employment Share',
    value: '57.94%',
    note: 'Self-employed, family and casual workers',
    source: 'BPS, 2024',
  },
  {
    name: 'Headline CPI Inflation (YoY)',
    value: '1.57%',
    note: 'December 2024 consumer price change',
    source: 'BPS, 2024',
  },
  {
    name: 'Provincial Minimum Wage Benchmark',
    value: 'Rp 3.11 M',
    note: 'National weighted average UMP',
    source: 'BPS, 2024',
  },
];

export const HEALTH_EDUCATION_METRICS = [
  {
    name: 'Life Expectancy at Birth',
    value: '74.39 Years',
    note: 'National calculated index metric (UHH)',
    source: 'BPS, 2024',
  },
  {
    name: 'Adult Literacy Rate (15+)',
    value: '96.53%',
    note: 'Can read and write Latin or other scripts',
    source: 'BPS, 2024',
  },
  {
    name: 'Expected Years of Schooling (HLS)',
    value: '13.21 Years',
    note: 'Equivalent to first year of university',
    source: 'BPS, 2024',
  },
  {
    name: 'Mean Years of Schooling (RLS)',
    value: '8.85 Years',
    note: 'Average completed schooling for age 25+',
    source: 'BPS, 2024',
  },
  {
    name: 'National Health Coverage (BPJS)',
    value: '98.19%',
    note: 'Registered participants in national healthcare',
    source: 'BPS, 2024',
  },
  {
    name: 'Infant Mortality Rate',
    value: '16.9 per 1k',
    note: 'Deaths under 1 year per 1,000 live births',
    source: 'World Bank, 2024',
  },
  {
    name: 'Child Stunting Prevalence',
    value: '21.5%',
    note: 'Children under 5 years experiencing stunting',
    source: 'BPS, 2024',
  },
  {
    name: 'Urban Population Share',
    value: '58.6%',
    note: 'Percentage of population in urban agglomerations',
    source: 'World Bank, 2024',
  },
];

export const SOURCES_INFO = [
  {
    agency: 'Badan Pusat Statistik (BPS / Statistics Indonesia)',
    urlDescription: 'bps.go.id (National Statistical Office)',
    scope: 'Population Census, Sakernas (Labor), Susenas (Socio-Economic), National Accounts (GDP), CPI Inflation, HDI.',
    yearRange: '2019–2024',
    status: 'Primary National Authority',
  },
  {
    agency: 'The World Bank (World Development Indicators)',
    urlDescription: 'data.worldbank.org/country/indonesia',
    scope: 'Urbanization shares, international infant mortality ratios, cross-country comparative indicators.',
    yearRange: '2024',
    status: 'International Multilateral Benchmark',
  },
];
