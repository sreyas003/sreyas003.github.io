(function () {
  // Thesis Table 4-1 (actual) and Table 4-2 (LSTM forecast), annual residential gas, PJ.
  var actual = [[2014,2.26018],[2015,2.54327],[2016,2.48803],[2017,2.59525],[2018,2.50178],[2019,2.69367],[2020,2.76589],[2021,2.81398],[2022,2.77182],[2023,2.43725],[2024,2.32778]];
  var fc = [[2020,2.7659],[2021,2.6894],[2022,2.7246],[2023,2.7357],[2024,2.7109],[2025,2.5368],[2026,2.6001],[2027,2.6363],[2028,2.6716],[2029,2.6955],[2030,2.7116],[2031,2.7229],[2032,2.7304],[2033,2.7351],[2034,2.738],[2035,2.7396]];

  var W = 720, H = 360, L = 58, R = 24, T = 28, B = 44;
  var x0 = 2014, x1 = 2035, y0 = 2.2, y1 = 2.9;
  function X(v) { return L + (v - x0) / (x1 - x0) * (W - L - R); }
  function Y(v) { return T + (y1 - v) / (y1 - y0) * (H - T - B); }
  function path(a) { return a.map(function (p, i) { return (i ? 'L' : 'M') + X(p[0]).toFixed(1) + ' ' + Y(p[1]).toFixed(1); }).join(' '); }

  var s = '';
  // measured band 2018-2020
  s += '<rect class="band" x="' + X(2018) + '" y="' + T + '" width="' + (X(2020) - X(2018)) + '" height="' + (H - T - B) + '"/>';
  // grid + y labels
  [2.2, 2.4, 2.6, 2.8].forEach(function (v) {
    s += '<line class="grid" x1="' + L + '" x2="' + (W - R) + '" y1="' + Y(v) + '" y2="' + Y(v) + '"/>';
    s += '<text x="' + (L - 10) + '" y="' + (Y(v) + 4) + '" text-anchor="end">' + v.toFixed(1) + '</text>';
  });
  s += '<text x="' + (L - 10) + '" y="' + (T - 12) + '" text-anchor="end">PJ</text>';
  // x axis
  s += '<line class="axis" x1="' + L + '" x2="' + (W - R) + '" y1="' + (H - B) + '" y2="' + (H - B) + '"/>';
  [2015, 2020, 2025, 2030, 2035].forEach(function (v) {
    s += '<line class="axis" x1="' + X(v) + '" x2="' + X(v) + '" y1="' + (H - B) + '" y2="' + (H - B + 5) + '"/>';
    s += '<text x="' + X(v) + '" y="' + (H - B + 22) + '" text-anchor="middle">' + v + '</text>';
  });
  // series
  s += '<path class="fc" d="' + path(fc) + '"/>';
  s += '<path class="act" d="' + path(actual) + '"/>';
  // annotated points
  s += '<circle class="dot-a" cx="' + X(2024) + '" cy="' + Y(2.32778) + '" r="5"/>';
  s += '<text class="lbl-a" x="' + (X(2024) - 10) + '" y="' + (Y(2.32778) + 22) + '" text-anchor="end">2024 actual 2.33</text>';
  s += '<circle class="dot-f" cx="' + X(2030) + '" cy="' + Y(2.7116) + '" r="5"/>';
  s += '<text class="lbl-f" x="' + X(2030) + '" y="' + (Y(2.7116) - 14) + '" text-anchor="middle">2030 forecast 2.71</text>';
  document.getElementById('chart').innerHTML = s;

  // copy-email buttons
  document.querySelectorAll('[data-copy]').forEach(function (btn) {
    var label = btn.textContent;
    function flash(t) { btn.textContent = t; setTimeout(function () { btn.textContent = label; }, 2000); }
    btn.addEventListener('click', function () {
      try {
        navigator.clipboard.writeText(btn.getAttribute('data-copy')).then(function () { flash('Copied'); }, function () { flash('Copy from Contact'); });
      } catch (e) { flash('Copy from Contact'); }
    });
  });
})();
