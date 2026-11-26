// SVG chart builders. Every chart is drawn from the numbers in data.js —
// no hand-drawn values, no images. Each function returns an SVG string
// that the page drops into a <figure> element.
//
// Colours come from the site palette: ink teal for the main series, amber
// for a highlight, muted teal for a second series.

(function () {
  "use strict";

  var INK = "#0f4c4c";
  var TEAL = "#1d7a6e";
  var AMBER = "#e8a33d";
  var GRID = "#d9ddd6";
  var MUTED = "#5c6f6c";

  function fmt(n, decimals) {
    return n.toFixed(decimals === undefined ? 1 : decimals);
  }

  function esc(text) {
    return String(text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  // Nice axis ticks: round the data range out to a small step.
  function axisTicks(min, max, count) {
    var span = max - min || 1;
    var raw = span / count;
    var mag = Math.pow(10, Math.floor(Math.log10(raw)));
    var step = raw / mag <= 1 ? mag : raw / mag <= 2 ? 2 * mag : raw / mag <= 5 ? 5 * mag : 10 * mag;
    var lo = Math.floor(min / step) * step;
    var hi = Math.ceil(max / step) * step;
    var ticks = [];
    var v;
    for (v = lo; v <= hi + step / 2; v += step) {
      ticks.push(Math.round(v * 100) / 100);
    }
    return { lo: lo, hi: hi, ticks: ticks };
  }

  function svgOpen(width, height, label) {
    // No xmlns: inline SVG in an HTML page inherits the SVG namespace
    // from the parser, so the markup names no URL at all.
    return '<svg viewBox="0 0 ' + width + " " + height + '" role="img" aria-label="' +
      esc(label) + '">';
  }

  // Line chart of one series over the years in data.js.
  // opts: {values, years, unit, decimals, color, highlightLast, height}
  function lineChart(opts) {
    var W = 640, H = opts.height || 260;
    var padL = 46, padR = 14, padT = 14, padB = 30;
    var vals = opts.values;
    var min = Math.min.apply(null, vals);
    var max = Math.max.apply(null, vals);
    var pad = (max - min) * 0.12 || 1;
    var ax = axisTicks(min - pad, max + pad, 4);
    var iw = W - padL - padR, ih = H - padT - padB;
    var x = function (i) { return padL + (i / (vals.length - 1)) * iw; };
    var y = function (v) { return padT + ih - ((v - ax.lo) / (ax.hi - ax.lo)) * ih; };
    var out = svgOpen(W, H, opts.label || "Line chart");
    var i, t;
    for (i = 0; i < ax.ticks.length; i++) {
      t = ax.ticks[i];
      out += '<line x1="' + padL + '" y1="' + y(t) + '" x2="' + (W - padR) + '" y2="' + y(t) +
        '" stroke="' + GRID + '" stroke-width="1"/>' +
        '<text x="' + (padL - 8) + '" y="' + (y(t) + 4) + '" text-anchor="end" font-size="11" fill="' + MUTED + '">' +
        fmt(t, opts.decimals) + (opts.unit || "") + "</text>";
    }
    for (i = 0; i < vals.length; i += 2) {
      out += '<text x="' + x(i) + '" y="' + (H - 8) + '" text-anchor="middle" font-size="11" fill="' + MUTED + '">' +
        opts.years[i] + "</text>";
    }
    var pts = vals.map(function (v, i) { return x(i).toFixed(1) + "," + y(v).toFixed(1); }).join(" ");
    out += '<polyline points="' + pts + '" fill="none" stroke="' + (opts.color || TEAL) +
      '" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>';
    for (i = 0; i < vals.length; i++) {
      var last = opts.highlightLast && i === vals.length - 1;
      out += '<circle cx="' + x(i) + '" cy="' + y(vals[i]) + '" r="' + (last ? 5 : 3) +
        '" fill="' + (last ? AMBER : "#ffffff") + '" stroke="' + (opts.color || TEAL) + '" stroke-width="2"/>';
      if (last) {
        out += '<text x="' + (x(i) - 8) + '" y="' + (y(vals[i]) - 10) + '" text-anchor="end" font-size="12" font-weight="700" fill="' + INK + '">' +
          fmt(vals[i], opts.decimals) + (opts.unit || "") + "</text>";
      }
    }
    return out + "</svg>";
  }

  // Vertical bar chart of one series over years.
  // opts: {values, years, unit, decimals, color, highlightDip}
  function barChart(opts) {
    var W = 640, H = 260;
    var padL = 46, padR = 14, padT = 22, padB = 30;
    var vals = opts.values;
    var min = Math.min(0, Math.min.apply(null, vals));
    var max = Math.max.apply(null, vals);
    var ax = axisTicks(min, max, 4);
    var iw = W - padL - padR, ih = H - padT - padB;
    var slot = iw / vals.length;
    var bw = Math.min(34, slot * 0.62);
    var y = function (v) { return padT + ih - ((v - ax.lo) / (ax.hi - ax.lo)) * ih; };
    var out = svgOpen(W, H, opts.label || "Bar chart");
    var i, t;
    for (i = 0; i < ax.ticks.length; i++) {
      t = ax.ticks[i];
      out += '<line x1="' + padL + '" y1="' + y(t) + '" x2="' + (W - padR) + '" y2="' + y(t) +
        '" stroke="' + GRID + '" stroke-width="1"/>' +
        '<text x="' + (padL - 8) + '" y="' + (y(t) + 4) + '" text-anchor="end" font-size="11" fill="' + MUTED + '">' +
        fmt(t, opts.decimals) + (opts.unit || "") + "</text>";
    }
    // Zero line, heavier, so a negative bar reads clearly.
    out += '<line x1="' + padL + '" y1="' + y(0) + '" x2="' + (W - padR) + '" y2="' + y(0) +
      '" stroke="' + MUTED + '" stroke-width="1.2"/>';
    for (i = 0; i < vals.length; i++) {
      var v = vals[i];
      var bx = padL + i * slot + (slot - bw) / 2;
      var by = v >= 0 ? y(v) : y(0);
      var bh = Math.abs(y(v) - y(0));
      var dip = opts.highlightDip && v < 0;
      out += '<rect x="' + bx.toFixed(1) + '" y="' + by.toFixed(1) + '" width="' + bw.toFixed(1) +
        '" height="' + Math.max(bh, 1).toFixed(1) + '" rx="2" fill="' + (dip ? "#b3543f" : (opts.color || TEAL)) + '"/>';
      out += '<text x="' + (padL + i * slot + slot / 2) + '" y="' + (H - 8) +
        '" text-anchor="middle" font-size="11" fill="' + MUTED + '">' + opts.years[i] + "</text>";
      if (i === vals.length - 1) {
        out += '<text x="' + (padL + i * slot + slot / 2) + '" y="' + (by - 6) +
          '" text-anchor="middle" font-size="12" font-weight="700" fill="' + INK + '">' +
          fmt(v, opts.decimals) + (opts.unit || "") + "</text>";
      }
    }
    return out + "</svg>";
  }

  // Horizontal bars for labelled categories, e.g. age groups or provinces.
  // opts: {rows: [{label, value}], unit, decimals, max, color}
  function hbarChart(opts) {
    var rows = opts.rows;
    var rowH = 34, padL = 110, padR = 56, padT = 8;
    var W = 640, H = padT + rows.length * rowH + 8;
    var max = opts.max || Math.max.apply(null, rows.map(function (r) { return r.value; }));
    var iw = W - padL - padR;
    var out = svgOpen(W, H, opts.label || "Horizontal bar chart");
    rows.forEach(function (r, i) {
      var cy = padT + i * rowH + rowH / 2;
      var w = Math.max((r.value / max) * iw, 2);
      out += '<text x="' + (padL - 10) + '" y="' + (cy + 4) + '" text-anchor="end" font-size="12" fill="' + INK + '">' +
        esc(r.label) + "</text>";
      out += '<rect x="' + padL + '" y="' + (cy - 10) + '" width="' + w.toFixed(1) + '" height="20" rx="3" fill="' +
        (i === 0 ? AMBER : TEAL) + '"/>';
      out += '<text x="' + (padL + w + 8) + '" y="' + (cy + 4) + '" font-size="12" font-weight="700" fill="' + INK + '">' +
        fmt(r.value, opts.decimals === undefined ? 1 : opts.decimals) + (opts.unit || "") + "</text>";
    });
    return out + "</svg>";
  }

  // Donut chart for a two- or three-way split, with a legend.
  // opts: {parts: [{label, value, color}], unit}
  function donutChart(opts) {
    var W = 640, H = 190;
    var cx = 110, cy = 95, r = 72, inner = 46;
    var total = opts.parts.reduce(function (s, p) { return s + p.value; }, 0);
    var out = svgOpen(W, H, opts.label || "Donut chart");
    var a0 = -Math.PI / 2;
    opts.parts.forEach(function (p) {
      var frac = p.value / total;
      var a1 = a0 + frac * Math.PI * 2;
      var large = frac > 0.5 ? 1 : 0;
      var x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
      var x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
      var xi1 = cx + inner * Math.cos(a1), yi1 = cy + inner * Math.sin(a1);
      var xi0 = cx + inner * Math.cos(a0), yi0 = cy + inner * Math.sin(a0);
      out += '<path d="M ' + x0.toFixed(1) + " " + y0.toFixed(1) + " A " + r + " " + r + " 0 " + large + " 1 " +
        x1.toFixed(1) + " " + y1.toFixed(1) + " L " + xi1.toFixed(1) + " " + yi1.toFixed(1) + " A " + inner + " " + inner +
        " 0 " + large + " 0 " + xi0.toFixed(1) + " " + yi0.toFixed(1) + ' Z" fill="' + p.color + '"/>';
      a0 = a1;
    });
    out += '<text x="' + cx + '" y="' + (cy - 4) + '" text-anchor="middle" font-size="20" font-weight="700" fill="' + INK + '">' +
      fmt(opts.parts[0].value, 1) + (opts.unit || "%") + "</text>" +
      '<text x="' + cx + '" y="' + (cy + 16) + '" text-anchor="middle" font-size="11" fill="' + MUTED + '">' +
      esc(opts.parts[0].label) + "</text>";
    var ly = 52;
    opts.parts.forEach(function (p) {
      out += '<rect x="230" y="' + (ly - 11) + '" width="14" height="14" rx="3" fill="' + p.color + '"/>' +
        '<text x="252" y="' + ly + '" font-size="13" fill="' + INK + '">' + esc(p.label) + " — " +
        fmt(p.value, 1) + (opts.unit || "%") + "</text>";
      ly += 30;
    });
    return out + "</svg>";
  }

  window.KNSO_CHARTS = {
    lineChart: lineChart,
    barChart: barChart,
    hbarChart: hbarChart,
    donutChart: donutChart,
  };
})();
