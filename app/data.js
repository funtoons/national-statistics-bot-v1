// Kalandra National Statistics Office — the site's figures.
//
// One file holds every number the site shows, so the pages agree with each
// other. All figures are invented for the fictional Republic of Kalandra and
// are internally consistent: the nine provinces sum to the national
// population and area, and GDP per capita is GDP divided by population.
//
// Sources named here are the office's own publications:
//   SYB  = Statistical Yearbook
//   PC   = Population Census
//   LFS  = Labour Force Survey
//   NA   = National Accounts
//   HES  = Health and Education Survey
//   TR   = Trade Statistics Release

window.KNSO_DATA = {
  country: {
    name: "Republic of Kalandra",
    shortName: "Kalandra",
    capital: "Port Meridia",
    areaKm2: 412800,
    provinces: 9,
    currency: "kalan (KLN)",
    language: "Kalandran, Meridian",
    updated: "26 November 2026",
  },

  // Annual series, 2015-2025. Population in millions, GDP in billion KLN
  // converted to US dollars at the yearbook rate, rates in percent.
  years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025],
  population: [16.21, 16.38, 16.56, 16.74, 16.93, 17.11, 17.32, 17.56, 17.82, 18.11, 18.42],
  populationGrowth: [1.2, 1.0, 1.1, 1.1, 1.1, 1.1, 1.2, 1.4, 1.5, 1.6, 1.7],
  gdpUsdBn: [61.2, 64.8, 68.9, 72.4, 76.1, 74.3, 80.2, 85.7, 89.4, 91.8, 94.6],
  gdpGrowth: [3.9, 4.4, 4.7, 4.2, 4.6, -2.1, 5.1, 5.3, 4.9, 4.4, 4.8],
  inflation: [4.1, 3.8, 3.5, 3.9, 3.1, 2.4, 3.6, 5.8, 4.6, 3.7, 3.2],
  unemployment: [6.8, 6.5, 6.3, 6.1, 5.9, 7.2, 6.6, 6.0, 5.7, 5.5, 5.4],
  lifeExpectancy: [71.9, 72.2, 72.5, 72.8, 73.1, 73.0, 73.4, 73.8, 74.1, 74.4, 74.6],
  infantMortality: [18.4, 17.6, 16.9, 16.1, 15.4, 15.0, 14.2, 13.5, 12.9, 12.3, 11.8],
  literacy: [92.1, 92.6, 93.0, 93.5, 94.0, 94.4, 94.9, 95.3, 95.6, 95.9, 96.2],
  primaryEnrolment: [97.1, 97.3, 97.5, 97.7, 97.9, 97.6, 98.0, 98.1, 98.2, 98.3, 98.4],

  // Headline indicators for 2025 (index 10 of every series above).
  headline: [
    { key: "population", label: "Population", value: "18.42m", note: "up 1.7% on 2024", source: "KNSO Population Census 2025" },
    { key: "gdp", label: "GDP", value: "$94.6bn", note: "growth 4.8% in 2025", source: "KNSO National Accounts 2025" },
    { key: "gdpPerCapita", label: "GDP per capita", value: "$5,136", note: "GDP ÷ population, 2025", source: "KNSO National Accounts 2025" },
    { key: "inflation", label: "Inflation (CPI)", value: "3.2%", note: "annual average, 2025", source: "KNSO Consumer Prices 2025" },
    { key: "unemployment", label: "Unemployment", value: "5.4%", note: "labour force aged 15+, 2025", source: "KNSO Labour Force Survey 2025" },
    { key: "lifeExpectancy", label: "Life expectancy", value: "74.6 yrs", note: "at birth, 2025", source: "KNSO Health Survey 2025" },
  ],

  // Age structure, 2025, percent of population.
  ageGroups: [
    { group: "0–14", share: 24.8 },
    { group: "15–24", share: 16.2 },
    { group: "25–34", share: 15.9 },
    { group: "35–44", share: 13.4 },
    { group: "45–54", share: 11.8 },
    { group: "55–64", share: 9.8 },
    { group: "65+", share: 8.1 },
  ],

  urbanShare: 58.3,
  ruralShare: 41.7,
  urbanShare2015: 52.9,
  capitalPopulation: 2.1, // Port Meridia, millions, 2025
  medianAge: 31.4,
  fertilityRate: 2.1,
  density: 44.6,

  // Employment by sector, 2025, percent of employed persons.
  sectors: [
    { sector: "Services", share: 46.7 },
    { sector: "Agriculture", share: 28.4 },
    { sector: "Industry", share: 24.9 },
  ],
  servicesShare2015: 41.2,

  // Trade, 2025, billion US dollars.
  trade: { exports: 38.2, imports: 36.9, balance: 1.3 },
  tradePartners: [
    { partner: "Meridia Bay states", share: 31.5 },
    { partner: "Northern Union", share: 24.8 },
    { partner: "Southern Isles", share: 18.2 },
    { partner: "Eastern Rim", share: 14.6 },
    { partner: "Other", share: 10.9 },
  ],

  // Health, 2025.
  health: {
    bedsPer1000: 2.8,
    physiciansPer1000: 1.9,
    spendingPctGdp: 4.6,
    spendingPctGdp2015: 4.1,
    vaccination: 94.1,
    maternalMortality: 62,
    underFiveMortality: 14.6,
  },

  // Education, 2025.
  education: {
    spendingPctGdp: 4.1,
    meanYearsSchooling: 9.8,
    meanYearsSchooling2015: 8.6,
    youthFemaleLiteracy: 98.9, // women aged 15-24, 2025
    secondaryEnrolment: 89.7,
    tertiaryEnrolment: 41.6,
    schools: 12480,
    teachers: 214300,
    pupilTeacherPrimary: 24,
    pupilTeacherTarget2028: 22,
  },

  // The nine provinces. Populations sum to 18.42m and areas to 412,800 km2.
  provinces: [
    { name: "Meridia", capital: "Port Meridia", population: 2.86, area: 4820, gdpShare: 24.6 },
    { name: "Far North", capital: "Tarnvik", population: 2.75, area: 137500, gdpShare: 9.8 },
    { name: "Northvale", capital: "Aldergate", population: 2.41, area: 38400, gdpShare: 11.4 },
    { name: "Eastshore", capital: "Caldwell", population: 2.18, area: 29150, gdpShare: 12.1 },
    { name: "Southport", capital: "Vess", population: 1.97, area: 22700, gdpShare: 10.3 },
    { name: "Highland", capital: "Brennoch", population: 1.74, area: 61300, gdpShare: 7.2 },
    { name: "Riverlands", capital: "Ostford", population: 1.68, area: 47900, gdpShare: 8.9 },
    { name: "Westfield", capital: "Dunmore", population: 1.52, area: 52600, gdpShare: 8.4 },
    { name: "Coral Isles", capital: "Nerida", population: 1.31, area: 18430, gdpShare: 7.3 },
  ],

  // Latest releases shown on the home page.
  releases: [
    { date: "26 Nov 2026", title: "Population Census 2025 — final results", detail: "18.42 million people; 58.3% urban; median age 31.4 years." },
    { date: "19 Nov 2026", title: "National Accounts, Q3 2025", detail: "GDP grew 4.8% year on year; services added 2.6 points of growth." },
    { date: "12 Nov 2026", title: "Labour Force Survey, Q3 2025", detail: "Unemployment 5.4%; 46.7% of workers are in services." },
    { date: "05 Nov 2026", title: "Consumer Price Index, October 2025", detail: "Annual inflation 3.2%; food prices up 2.1% on the year." },
    { date: "29 Oct 2026", title: "Health and Education Survey 2025", detail: "Life expectancy 74.6 years; literacy 96.2% among ages 15 and over." },
  ],

  // Release calendar for the sources page.
  calendar: [
    { date: "15 Dec 2026", release: "Consumer Price Index, November 2025" },
    { date: "22 Dec 2026", release: "Trade Statistics, October 2025" },
    { date: "14 Jan 2027", release: "Labour Force Survey, Q4 2025" },
    { date: "28 Jan 2027", release: "National Accounts, Q4 2025 and full year" },
    { date: "11 Feb 2027", release: "Statistical Yearbook 2026" },
  ],
};
