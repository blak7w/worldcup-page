const titleStats = [
  { team: 'البرازيل', titles: 5 },
  { team: 'ألمانيا', titles: 4 },
  { team: 'إيطاليا', titles: 4 },
  { team: 'الأرجنتين', titles: 3 },
  { team: 'فرنسا', titles: 2 },
  { team: 'أوروجواي', titles: 2 },
  { team: 'إنجلترا', titles: 1 },
  { team: 'إسبانيا', titles: 1 }
];

const winners = [
  { year: 1930, host: 'أوروجواي', champion: 'أوروجواي', runner: 'الأرجنتين', score: '4-2' },
  { year: 1934, host: 'إيطاليا', champion: 'إيطاليا', runner: 'تشيكوسلوفاكيا', score: '2-1' },
  { year: 1938, host: 'فرنسا', champion: 'إيطاليا', runner: 'المجر', score: '4-2' },
  { year: 1950, host: 'البرازيل', champion: 'أوروجواي', runner: 'البرازيل', score: '2-1' },
  { year: 1954, host: 'سويسرا', champion: 'ألمانيا الغربية', runner: 'المجر', score: '3-2' },
  { year: 1958, host: 'السويد', champion: 'البرازيل', runner: 'السويد', score: '5-2' },
  { year: 1962, host: 'تشيلي', champion: 'البرازيل', runner: 'تشيكوسلوفاكيا', score: '3-1' },
  { year: 1966, host: 'إنجلترا', champion: 'إنجلترا', runner: 'ألمانيا الغربية', score: '4-2' },
  { year: 1970, host: 'المكسيك', champion: 'البرازيل', runner: 'إيطاليا', score: '4-1' },
  { year: 1974, host: 'ألمانيا الغربية', champion: 'ألمانيا الغربية', runner: 'هولندا', score: '2-1' },
  { year: 1978, host: 'الأرجنتين', champion: 'الأرجنتين', runner: 'هولندا', score: '3-1' },
  { year: 1982, host: 'إسبانيا', champion: 'إيطاليا', runner: 'ألمانيا الغربية', score: '3-1' },
  { year: 1986, host: 'المكسيك', champion: 'الأرجنتين', runner: 'ألمانيا الغربية', score: '3-2' },
  { year: 1990, host: 'إيطاليا', champion: 'ألمانيا الغربية', runner: 'الأرجنتين', score: '1-0' },
  { year: 1994, host: 'الولايات المتحدة', champion: 'البرازيل', runner: 'إيطاليا', score: '0-0 / ركلات الترجيح 3-2' },
  { year: 1998, host: 'فرنسا', champion: 'فرنسا', runner: 'البرازيل', score: '3-0' },
  { year: 2002, host: 'كوريا الجنوبية واليابان', champion: 'البرازيل', runner: 'ألمانيا', score: '2-0' },
  { year: 2006, host: 'ألمانيا', champion: 'إيطاليا', runner: 'فرنسا', score: '1-1 / ركلات الترجيح 5-3' },
  { year: 2010, host: 'جنوب أفريقيا', champion: 'إسبانيا', runner: 'هولندا', score: '1-0' },
  { year: 2014, host: 'البرازيل', champion: 'ألمانيا', runner: 'الأرجنتين', score: '1-0' },
  { year: 2018, host: 'روسيا', champion: 'فرنسا', runner: 'كرواتيا', score: '4-2' },
  { year: 2022, host: 'قطر', champion: 'الأرجنتين', runner: 'فرنسا', score: '3-3 / ركلات الترجيح 4-2' }
];

function scrollToSection(id) { document.getElementById(id).scrollIntoView(); }

function animateNumber(id, end) {
  const el = document.getElementById(id);
  let value = 0;
  const step = Math.max(1, Math.ceil(end / 45));
  const timer = setInterval(() => {
    value += step;
    if (value >= end) { value = end; clearInterval(timer); }
    el.textContent = value;
  }, 25);
}

function renderChart(filter = '') {
  const chart = document.getElementById('titlesChart');
  const data = titleStats.filter(item => item.team.includes(filter.trim()));
  const max = Math.max(...titleStats.map(item => item.titles));
  chart.innerHTML = data.map(item => `
    <div class="bar-row">
      <strong>${item.team}</strong>
      <div class="bar-track"><div class="bar-fill" style="width:${(item.titles / max) * 100}%"></div></div>
      <span>${item.titles}</span>
    </div>
  `).join('') || '<p class="note">لا توجد نتائج مطابقة.</p>';
}

function renderTable() {
  document.getElementById('winnersTable').innerHTML = winners.map(row => `
    <tr>
      <td>${row.year}</td>
      <td>${row.host}</td>
      <td>${row.champion}</td>
      <td>${row.runner}</td>
      <td>${row.score}</td>
    </tr>
  `).join('');
}

document.addEventListener('DOMContentLoaded', () => {
  animateNumber('editions', 22);
  animateNumber('winnersCount', 8);
  animateNumber('brazilTitles', 5);
  animateNumber('currentEdition', 23);
  renderChart();
  renderTable();
  document.getElementById('searchInput').addEventListener('input', e => renderChart(e.target.value));
});
