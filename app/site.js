// Page wiring for the Kalandra statistics site.
//
// Reads the figures from data.js, draws the charts with charts.js, and
// wires every control on the page: the mobile menu, chart tabs, year-range
// buttons, the province table sort, and the province search box.
//
// Each page carries data-page="home|population|economy|health|education|
// regions|sources" on <body>; this file renders only that page's charts.

(function () {
  "use strict";

  var D = window.KNSO_DATA;
  var C = window.KNSO_CHARTS;

  function $(id) { return document.getElementById(id); }
  function put(id, html) { var el = $(id); if (el) { el.innerHTML = html; } }

  function last(arr) { return arr[arr.length - 1]; }

  function gdpPerCapita(yearIndex) {
    return (D.gdpUsdBn[yearIndex] * 1000) / D.population[yearIndex];
  }

  // ---- shared chrome -------------------------------------------------------

  function wireMenu() {
    var btn = $("menuBtn"), nav = $("siteNav");
    if (!btn || !nav) { return; }
    btn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  function markActiveNav() {
    var page = document.body.getAttribute("data-page") || "home";
    var links = document.querySelectorAll("#siteNav a");
    links.forEach(function (a) {
      if (a.getAttribute("data-nav") === page) { a.classList.add("active"); }
    });
  }

  // ---- home ----------------------------------------------------------------

  function renderHome() {
    var cards = D.headline.map(function (h) {
      return '<article class="kpi"><p class="kpi-label">' + h.label + "</p>" +
        '<p class="kpi-value">' + h.value + "</p>" +
        '<p class="kpi-note">' + h.note + "</p>" +
        '<p class="kpi-source">Source: ' + h.source + "</p></article>";
    }).join("");
    put("kpiGrid", cards);

    put("homePopChart", C.lineChart({
      values: D.population, years: D.years, unit: "m",
      label: "Population of Kalandra, 2015 to 2025, in millions",
      highlightLast: true,
    }));
    put("homeGdpChart", C.barChart({
      values: D.gdpUsdBn, years: D.years, unit: "",
      label: "Gross domestic product of Kalandra, 2015 to 2025, billion US dollars",
    }));

    var rel = D.releases.map(function (r) {
      return '<li><time>' + r.date + "</time><strong>" + r.title + "</strong><span>" +
        r.detail + "</span></li>";
    }).join("");
    put("releaseList", rel);

    var prov = D.provinces.slice(0, 5).map(function (p) {
      return "<tr><td>" + p.name + "</td><td>" + p.population.toFixed(2) +
        "</td><td>" + p.gdpShare.toFixed(1) + "%</td></tr>";
    }).join("");
    put("homeProvBody", prov);
  }

  // ---- population ----------------------------------------------------------

  function renderPopulation() {
    put("popTrend", C.lineChart({
      values: D.population, years: D.years, unit: "m",
      label: "Population of Kalandra, 2015 to 2025, in millions",
      highlightLast: true,
    }));
    put("popGrowth", C.barChart({
      values: D.populationGrowth, years: D.years, unit: "%",
      label: "Annual population growth of Kalandra, 2015 to 2025, percent",
    }));
    put("ageChart", C.hbarChart({
      rows: D.ageGroups.map(function (g) { return { label: g.group + " yrs", value: g.share }; }),
      unit: "%", max: 30,
      label: "Population by age group, 2025, percent",
    }));
    put("urbanChart", C.donutChart({
      parts: [
        { label: "Urban", value: D.urbanShare, color: "#1d7a6e" },
        { label: "Rural", value: D.ruralShare, color: "#e8a33d" },
      ],
      label: "Urban and rural share of the population, 2025",
    }));
    renderProvTable("provBody", D.provinces);
  }

  // ---- economy -------------------------------------------------------------

  var econState = { metric: "gdp", range: "all" };

  function econSeries() {
    var n = econState.range === "5y" ? 6 : D.years.length;
    var start = D.years.length - n;
    return {
      years: D.years.slice(start),
      gdp: D.gdpUsdBn.slice(start),
      growth: D.gdpGrowth.slice(start),
      inflation: D.inflation.slice(start),
      unemployment: D.unemployment.slice(start),
    };
  }

  function renderEconomy() {
    var s = econSeries();
    var target = $("econChart");
    if (!target) { return; }
    if (econState.metric === "gdp") {
      target.innerHTML = C.barChart({
        values: s.gdp, years: s.years, unit: "",
        label: "Gross domestic product, billion US dollars",
      });
    } else if (econState.metric === "growth") {
      target.innerHTML = C.barChart({
        values: s.growth, years: s.years, unit: "%", highlightDip: true,
        label: "Real GDP growth, percent per year",
      });
    } else if (econState.metric === "inflation") {
      target.innerHTML = C.lineChart({
        values: s.inflation, years: s.years, unit: "%",
        label: "Consumer price inflation, percent per year", highlightLast: true,
      });
    } else {
      target.innerHTML = C.lineChart({
        values: s.unemployment, years: s.years, unit: "%",
        label: "Unemployment rate, percent of the labour force", highlightLast: true,
      });
    }
    document.querySelectorAll("[data-econ]").forEach(function (b) {
      b.classList.toggle("on", b.getAttribute("data-econ") === econState.metric);
      b.setAttribute("aria-pressed", b.getAttribute("data-econ") === econState.metric ? "true" : "false");
    });
    document.querySelectorAll("[data-range]").forEach(function (b) {
      b.classList.toggle("on", b.getAttribute("data-range") === econState.range);
      b.setAttribute("aria-pressed", b.getAttribute("data-range") === econState.range ? "true" : "false");
    });
    put("sectorChart", C.hbarChart({
      rows: D.sectors.map(function (s2) { return { label: s2.sector, value: s2.share }; }),
      unit: "%", max: 50,
      label: "Employment by sector, 2025, percent",
    }));
    put("tradeChart", C.hbarChart({
      rows: D.tradePartners.map(function (t) { return { label: t.partner, value: t.share }; }),
      unit: "%", max: 35,
      label: "Exports by destination, 2025, percent",
    }));
  }

  function wireEconomy() {
    document.querySelectorAll("[data-econ]").forEach(function (b) {
      b.addEventListener("click", function () {
        econState.metric = b.getAttribute("data-econ");
        renderEconomy();
      });
    });
    document.querySelectorAll("[data-range]").forEach(function (b) {
      b.addEventListener("click", function () {
        econState.range = b.getAttribute("data-range");
        renderEconomy();
      });
    });
  }

  // ---- health --------------------------------------------------------------

  var healthState = { metric: "life" };

  function renderHealth() {
    var target = $("healthChart");
    if (!target) { return; }
    if (healthState.metric === "life") {
      target.innerHTML = C.lineChart({
        values: D.lifeExpectancy, years: D.years, unit: " yrs", decimals: 1,
        label: "Life expectancy at birth, 2015 to 2025, years", highlightLast: true,
      });
    } else {
      target.innerHTML = C.lineChart({
        values: D.infantMortality, years: D.years, unit: "", decimals: 1,
        label: "Infant mortality, 2015 to 2025, deaths per 1,000 live births", highlightLast: true,
      });
    }
    document.querySelectorAll("[data-health]").forEach(function (b) {
      var on = b.getAttribute("data-health") === healthState.metric;
      b.classList.toggle("on", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
  }

  function wireHealth() {
    document.querySelectorAll("[data-health]").forEach(function (b) {
      b.addEventListener("click", function () {
        healthState.metric = b.getAttribute("data-health");
        renderHealth();
      });
    });
  }

  // ---- education -----------------------------------------------------------

  function renderEducation() {
    put("literacyChart", C.lineChart({
      values: D.literacy, years: D.years, unit: "%", decimals: 1,
      label: "Adult literacy rate, 2015 to 2025, percent", highlightLast: true,
    }));
    put("enrolChart", C.barChart({
      values: D.primaryEnrolment, years: D.years, unit: "%", decimals: 1,
      label: "Net primary enrolment, 2015 to 2025, percent",
    }));
  }

  // ---- provinces -----------------------------------------------------------

  function density(p) { return (p.population * 1000000) / p.area; }

  function renderProvTable(bodyId, rows) {
    var html = rows.map(function (p) {
      return "<tr><td>" + p.name + "</td><td>" + p.capital + "</td><td>" +
        p.population.toFixed(2) + "</td><td>" + p.area.toLocaleString("en-US") +
        "</td><td>" + density(p).toFixed(1) + "</td><td>" + p.gdpShare.toFixed(1) + "%</td></tr>";
    }).join("");
    put(bodyId, html);
  }

  var regionState = { key: "population", dir: -1, query: "" };

  function renderRegions() {
    var rows = D.provinces.filter(function (p) {
      return p.name.toLowerCase().indexOf(regionState.query) !== -1 ||
        p.capital.toLowerCase().indexOf(regionState.query) !== -1;
    });
    rows.sort(function (a, b) {
      var av = regionState.key === "density" ? density(a) : a[regionState.key];
      var bv = regionState.key === "density" ? density(b) : b[regionState.key];
      if (typeof av === "string") { return regionState.dir * av.localeCompare(bv); }
      return regionState.dir * (av - bv);
    });
    renderProvTable("regionBody", rows);
    put("regionChart", C.hbarChart({
      rows: D.provinces.slice().sort(function (a, b) { return b.population - a.population; })
        .map(function (p) { return { label: p.name, value: p.population }; }),
      unit: "m", decimals: 2, max: 3,
      label: "Population by province, 2025, millions",
    }));
    var count = $("regionCount");
    if (count) {
      count.textContent = rows.length + " of 9 provinces shown";
    }
    document.querySelectorAll("#regionTable th[data-sort]").forEach(function (th) {
      th.classList.toggle("sorted", th.getAttribute("data-sort") === regionState.key);
      th.setAttribute("aria-sort",
        th.getAttribute("data-sort") === regionState.key
          ? (regionState.dir === -1 ? "descending" : "ascending") : "none");
    });
  }

  function wireRegions() {
    document.querySelectorAll("#regionTable th[data-sort]").forEach(function (th) {
      th.addEventListener("click", function () {
        var key = th.getAttribute("data-sort");
        if (regionState.key === key) { regionState.dir = -regionState.dir; }
        else { regionState.key = key; regionState.dir = key === "name" ? 1 : -1; }
        renderRegions();
      });
    });
    var q = $("regionSearch");
    if (q) {
      q.addEventListener("input", function () {
        regionState.query = q.value.trim().toLowerCase();
        renderRegions();
      });
    }
  }

  // ---- sources -------------------------------------------------------------

  function renderSources() {
    var cal = D.calendar.map(function (c) {
      return "<tr><td>" + c.date + "</td><td>" + c.release + "</td></tr>";
    }).join("");
    put("calendarBody", cal);
  }

  // ---- boot ----------------------------------------------------------------

  function boot() {
    wireMenu();
    markActiveNav();
    var page = document.body.getAttribute("data-page") || "home";
    if (page === "home") { renderHome(); }
    else if (page === "population") { renderPopulation(); }
    else if (page === "economy") { renderEconomy(); wireEconomy(); }
    else if (page === "health") { renderHealth(); wireHealth(); }
    else if (page === "education") { renderEducation(); }
    else if (page === "regions") { renderRegions(); wireRegions(); }
    else if (page === "sources") { renderSources(); }
    var stamp = $("updatedStamp");
    if (stamp) { stamp.textContent = "Updated " + D.country.updated; }
    var gdp = $("gdpCapitaNote");
    if (gdp) {
      gdp.innerHTML = "$" + Math.round(gdpPerCapita(10)).toLocaleString("en-US") +
        " <small>GDP of $" + last(D.gdpUsdBn) + "bn ÷ " + last(D.population) + "m people, 2025</small>";
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
