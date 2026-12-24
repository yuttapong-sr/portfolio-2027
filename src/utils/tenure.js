function parseIsoDate(dateStr) {
  const [y, m, d] = dateStr.split('-').map(Number);
  return { year: y, month: m, day: d };
}

export function diffInMonths(startStr, endStr = null, now = new Date()) {
  const start = parseIsoDate(startStr);
  const end = endStr
    ? parseIsoDate(endStr)
    : { year: now.getFullYear(), month: now.getMonth() + 1, day: now.getDate() };

  let months = (end.year - start.year) * 12 + (end.month - start.month);

  if (end.day + 1 < start.day) {
    months -= 1;
  }

  return Math.max(0, months);
}

export function formatYearMonth(totalMonths) {
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;

  if (years > 0 && months > 0) return `${years} ปี ${months} เดือน`;
  if (years > 0) return `${years} ปี`;
  return `${months} เดือน`;
}

export function formatThaiMonthYear(date = new Date()) {
  const thaiMonths = [
    'ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.',
    'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'
  ];
  return `${thaiMonths[date.getMonth()]} ${date.getFullYear() + 543}`;
}

export function calculateExperienceSummary(experienceList = [], now = new Date()) {
  const enriched = experienceList.map((exp) => {
    const months = diffInMonths(exp.startDate, exp.endDate, now);
    return {
      ...exp,
      months,
      durationText: formatYearMonth(months)
    };
  });

  const currentExp = enriched.find((e) => e.current) || enriched[0];
  const totalMonths = enriched.reduce((sum, e) => sum + e.months, 0);

  return {
    items: enriched,
    currentRoleTenure: currentExp ? currentExp.durationText : '-',
    totalTenure: formatYearMonth(totalMonths),
    asOfLabel: formatThaiMonthYear(now)
  };
}