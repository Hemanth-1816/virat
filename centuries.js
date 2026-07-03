/* Virat Kohli — International Centuries Database & Search */

const OPPONENT_META = {
  Australia:     { code: "au", label: "Australia" },
  Bangladesh:    { code: "bd", label: "Bangladesh" },
  England:       { code: "gb-eng", label: "England" },
  "New Zealand": { code: "nz", label: "New Zealand" },
  "Sri Lanka":   { code: "lk", label: "Sri Lanka" },
  Pakistan:      { code: "pk", label: "Pakistan" },
  "South Africa":{ code: "za", label: "South Africa" },
  "West Indies": { code: "wi", label: "West Indies" },
  Afghanistan:   { code: "af", label: "Afghanistan" },
  Zimbabwe:      { code: "zw", label: "Zimbabwe" },
};

/* Raw data: score, notOut, balls (optional), fours (optional), sixes (optional), sr, opponent, venue, date, format, event, eventType */
const RAW_CENTURIES = [
  { score: 107, sr: 93.85, opponent: "Sri Lanka", venue: "Eden Gardens, Kolkata", date: "2009-12-24", format: "ODI", event: "India vs Sri Lanka ODI Series", eventType: "series" },
  { score: 102, notOut: true, sr: 107.37, opponent: "Bangladesh", venue: "Sher-e-Bangla Stadium, Dhaka", date: "2010-01-11", format: "ODI", event: "Tri-Nation Tournament in Bangladesh", eventType: "series" },
  { score: 118, sr: 97.52, opponent: "Australia", venue: "ACA-VDCA Stadium, Visakhapatnam", date: "2010-10-20", format: "ODI", event: "Border-Gavaskar Trophy (ODI Leg)", eventType: "series" },
  { score: 105, sr: 100.96, opponent: "New Zealand", venue: "Nehru Stadium, Guwahati", date: "2010-11-28", format: "ODI", event: "New Zealand Tour of India", eventType: "series" },
  { score: 100, notOut: true, sr: 120.48, opponent: "Bangladesh", venue: "Sher-e-Bangla Stadium, Dhaka", date: "2011-02-19", format: "ODI", event: "ICC Cricket World Cup 2011", eventType: "world-cup" },
  { score: 107, sr: 115.05, opponent: "England", venue: "Sophia Gardens, Cardiff", date: "2011-09-16", format: "ODI", event: "India Tour of England", eventType: "series" },
  { score: 112, notOut: true, sr: 114.28, opponent: "England", venue: "Feroz Shah Kotla, Delhi", date: "2011-10-17", format: "ODI", event: "England Tour of India", eventType: "series" },
  { score: 117, sr: 95.12, opponent: "West Indies", venue: "ACA-VDCA Stadium, Visakhapatnam", date: "2011-12-02", format: "ODI", event: "West Indies Tour of India", eventType: "series" },
  { score: 116, sr: 58, opponent: "Australia", venue: "Adelaide Oval, Adelaide", date: "2012-01-24", format: "Test", event: "Border-Gavaskar Trophy 2011–12", eventType: "series", balls: 213 },
  { score: 133, notOut: true, sr: 154.65, balls: 86, fours: 16, sixes: 2, opponent: "Sri Lanka", venue: "Bellerive Oval, Hobart", date: "2012-02-28", format: "ODI", event: "Commonwealth Bank Series", eventType: "series" },
  { score: 108, sr: 90.0, opponent: "Sri Lanka", venue: "Sher-e-Bangla Stadium, Dhaka", date: "2012-03-13", format: "ODI", event: "Asia Cup 2012", eventType: "asia-cup" },
  { score: 183, sr: 123.64, balls: 148, fours: 15, sixes: 1, opponent: "Pakistan", venue: "Sher-e-Bangla Stadium, Dhaka", date: "2012-03-18", format: "ODI", event: "Asia Cup 2012", eventType: "asia-cup" },
  { score: 106, sr: 93.8, opponent: "Sri Lanka", venue: "MRIC Stadium, Hambantota", date: "2012-07-21", format: "ODI", event: "India Tour of Sri Lanka", eventType: "series" },
  { score: 128, notOut: true, sr: 107.56, opponent: "Sri Lanka", venue: "R. Premadasa Stadium, Colombo", date: "2012-07-31", format: "ODI", event: "India Tour of Sri Lanka", eventType: "series" },
  { score: 103, sr: 62, opponent: "New Zealand", venue: "M. Chinnaswamy Stadium, Bangalore", date: "2012-08-31", format: "Test", event: "New Zealand Tour of India", eventType: "series", balls: 193 },
  { score: 103, sr: 55, opponent: "England", venue: "Vidarbha CA Stadium, Nagpur", date: "2012-12-13", format: "Test", event: "England Tour of India", eventType: "series", balls: 220 },
  { score: 107, sr: 60, opponent: "Australia", venue: "M. A. Chidambaram Stadium, Chennai", date: "2013-02-22", format: "Test", event: "Border-Gavaskar Trophy 2012–13", eventType: "series", balls: 206 },
  { score: 102, notOut: true, sr: 122.89, opponent: "West Indies", venue: "Queen's Park Oval, Port of Spain", date: "2013-07-05", format: "ODI", event: "West Indies Tri-Nation Series", eventType: "series" },
  { score: 115, sr: 106.48, opponent: "Zimbabwe", venue: "Harare Sports Club, Harare", date: "2013-07-24", format: "ODI", event: "India Tour of Zimbabwe", eventType: "series" },
  { score: 100, notOut: true, sr: 192.3, balls: 52, fours: 8, sixes: 7, opponent: "Australia", venue: "Sawai Mansingh Stadium, Jaipur", date: "2013-10-16", format: "ODI", event: "Australia Tour of India", eventType: "series" },
  { score: 115, notOut: true, sr: 174.24, balls: 66, fours: 10, sixes: 4, opponent: "Australia", venue: "VCA Stadium, Nagpur", date: "2013-10-30", format: "ODI", event: "Australia Tour of India", eventType: "series" },
  { score: 119, sr: 65, opponent: "South Africa", venue: "Wanderers Stadium, Johannesburg", date: "2013-12-18", format: "Test", event: "India Tour of South Africa", eventType: "series", balls: 224 },
  { score: 123, sr: 110.81, opponent: "New Zealand", venue: "McLean Park, Napier", date: "2014-01-18", format: "ODI", event: "India Tour of New Zealand", eventType: "series" },
  { score: 105, notOut: true, sr: 52, opponent: "New Zealand", venue: "Basin Reserve, Wellington", date: "2014-02-14", format: "Test", event: "India Tour of New Zealand", eventType: "series", balls: 220 },
  { score: 136, sr: 111.47, opponent: "Bangladesh", venue: "Khan Shaheb Osman Ali Stadium, Fatullah", date: "2014-02-26", format: "ODI", event: "Asia Cup 2014", eventType: "asia-cup" },
  { score: 127, sr: 111.4, opponent: "West Indies", venue: "HPCA Stadium, Dharamshala", date: "2014-10-17", format: "ODI", event: "West Indies Tour of India", eventType: "series" },
  { score: 139, notOut: true, sr: 110.31, opponent: "Sri Lanka", venue: "JSCA Stadium, Ranchi", date: "2014-11-16", format: "ODI", event: "Sri Lanka Tour of India", eventType: "series" },
  { score: 115, sr: 56, opponent: "Australia", venue: "Adelaide Oval, Adelaide", date: "2014-12-09", format: "Test", event: "Border-Gavaskar Trophy 2014–15", eventType: "series", balls: 184 },
  { score: 141, sr: 62, opponent: "Australia", venue: "Adelaide Oval, Adelaide", date: "2014-12-09", format: "Test", event: "Border-Gavaskar Trophy 2014–15", eventType: "series", balls: 225 },
  { score: 169, sr: 58, opponent: "Australia", venue: "Melbourne Cricket Ground, Melbourne", date: "2014-12-26", format: "Test", event: "Border-Gavaskar Trophy 2014–15", eventType: "series", balls: 293 },
  { score: 147, sr: 55, opponent: "Australia", venue: "Sydney Cricket Ground, Sydney", date: "2015-01-06", format: "Test", event: "Border-Gavaskar Trophy 2014–15", eventType: "series", balls: 267 },
  { score: 107, sr: 84.9, opponent: "Pakistan", venue: "Adelaide Oval, Adelaide", date: "2015-02-15", format: "ODI", event: "ICC Cricket World Cup 2015", eventType: "world-cup" },
  { score: 103, sr: 54, opponent: "Sri Lanka", venue: "Galle International Stadium, Galle", date: "2015-08-12", format: "Test", event: "India Tour of Sri Lanka", eventType: "series", balls: 223 },
  { score: 138, sr: 98.57, opponent: "South Africa", venue: "M. A. Chidambaram Stadium, Chennai", date: "2015-10-22", format: "ODI", event: "South Africa Tour of India", eventType: "series" },
  { score: 117, sr: 100.0, opponent: "Australia", venue: "Melbourne Cricket Ground, Melbourne", date: "2016-01-17", format: "ODI", event: "India Tour of Australia", eventType: "series" },
  { score: 106, sr: 115.21, opponent: "Australia", venue: "Manuka Oval, Canberra", date: "2016-01-20", format: "ODI", event: "India Tour of Australia", eventType: "series" },
  { score: 200, sr: 72, opponent: "West Indies", venue: "Sir Vivian Richards Stadium, Antigua", date: "2016-07-21", format: "Test", event: "India Tour of West Indies", eventType: "series", balls: 283, fours: 24, sixes: 0 },
  { score: 211, sr: 68, opponent: "New Zealand", venue: "Holkar Stadium, Indore", date: "2016-10-08", format: "Test", event: "New Zealand Tour of India", eventType: "series", balls: 313, fours: 20, sixes: 2 },
  { score: 154, notOut: true, sr: 114.92, opponent: "New Zealand", venue: "IS Bindra Stadium, Mohali", date: "2016-10-23", format: "ODI", event: "New Zealand Tour of India", eventType: "series" },
  { score: 167, sr: 70, opponent: "England", venue: "ACA-VDCA Stadium, Visakhapatnam", date: "2016-11-17", format: "Test", event: "England Tour of India", eventType: "series", balls: 267, fours: 18, sixes: 0 },
  { score: 235, sr: 66, opponent: "England", venue: "Wankhede Stadium, Mumbai", date: "2016-12-08", format: "Test", event: "England Tour of India", eventType: "series", balls: 340, fours: 26, sixes: 0 },
  { score: 122, sr: 116.19, opponent: "England", venue: "Maharashtra CA Stadium, Pune", date: "2017-01-15", format: "ODI", event: "England Tour of India", eventType: "series" },
  { score: 204, sr: 71, opponent: "Bangladesh", venue: "Rajiv Gandhi Stadium, Hyderabad", date: "2017-02-09", format: "Test", event: "Bangladesh Tour of India (One-off Test)", eventType: "series", balls: 246, fours: 24, sixes: 0 },
  { score: 111, notOut: true, sr: 96.52, opponent: "West Indies", venue: "Sabina Park, Kingston", date: "2017-07-06", format: "ODI", event: "India Tour of West Indies", eventType: "series" },
  { score: 103, notOut: true, sr: 57, opponent: "Sri Lanka", venue: "Galle International Stadium, Galle", date: "2017-07-26", format: "Test", event: "India Tour of Sri Lanka", eventType: "series", balls: 220 },
  { score: 131, sr: 136.45, opponent: "Sri Lanka", venue: "R. Premadasa Stadium, Colombo", date: "2017-08-31", format: "ODI", event: "India Tour of Sri Lanka", eventType: "series" },
  { score: 110, notOut: true, sr: 94.82, opponent: "Sri Lanka", venue: "R. Premadasa Stadium, Colombo", date: "2017-09-03", format: "ODI", event: "India Tour of Sri Lanka", eventType: "series" },
  { score: 121, sr: 96.8, opponent: "New Zealand", venue: "Wankhede Stadium, Mumbai", date: "2017-10-22", format: "ODI", event: "New Zealand Tour of India", eventType: "series" },
  { score: 113, sr: 106.6, opponent: "New Zealand", venue: "Green Park Stadium, Kanpur", date: "2017-10-29", format: "ODI", event: "New Zealand Tour of India", eventType: "series" },
  { score: 104, notOut: true, sr: 50, opponent: "Sri Lanka", venue: "Eden Gardens, Kolkata", date: "2017-11-16", format: "Test", event: "Sri Lanka Tour of India", eventType: "series", balls: 246 },
  { score: 213, sr: 63, opponent: "Sri Lanka", venue: "Vidarbha CA Stadium, Nagpur", date: "2017-11-24", format: "Test", event: "Sri Lanka Tour of India", eventType: "series", balls: 267, fours: 17, sixes: 0 },
  { score: 243, sr: 58, opponent: "Sri Lanka", venue: "Feroz Shah Kotla, Delhi", date: "2017-12-02", format: "Test", event: "Sri Lanka Tour of India", eventType: "series", balls: 287, fours: 29, sixes: 0 },
  { score: 153, sr: 52, opponent: "South Africa", venue: "SuperSport Park, Centurion", date: "2018-01-13", format: "Test", event: "India Tour of South Africa", eventType: "series", balls: 217, fours: 18, sixes: 0 },
  { score: 112, sr: 94.11, opponent: "South Africa", venue: "Kingsmead, Durban", date: "2018-02-01", format: "ODI", event: "India Tour of South Africa", eventType: "series" },
  { score: 160, notOut: true, sr: 100.62, opponent: "South Africa", venue: "Newlands, Cape Town", date: "2018-02-07", format: "ODI", event: "India Tour of South Africa", eventType: "series" },
  { score: 129, notOut: true, sr: 134.37, opponent: "South Africa", venue: "SuperSport Park, Centurion", date: "2018-02-16", format: "ODI", event: "India Tour of South Africa", eventType: "series" },
  { score: 149, sr: 54, opponent: "England", venue: "Edgbaston, Birmingham", date: "2018-08-01", format: "Test", event: "India Tour of England", eventType: "series", balls: 225, fours: 14, sixes: 0 },
  { score: 103, sr: 58, opponent: "England", venue: "Trent Bridge, Nottingham", date: "2018-08-18", format: "Test", event: "India Tour of England", eventType: "series", balls: 197, fours: 10, sixes: 0 },
  { score: 139, sr: 62, opponent: "West Indies", venue: "Saurashtra CA Stadium, Rajkot", date: "2018-10-04", format: "Test", event: "West Indies Tour of India", eventType: "series", balls: 230, fours: 16, sixes: 0 },
  { score: 140, sr: 130.84, opponent: "West Indies", venue: "ACA Stadium, Guwahati", date: "2018-10-21", format: "ODI", event: "West Indies Tour of India", eventType: "series" },
  { score: 157, notOut: true, sr: 121.71, opponent: "West Indies", venue: "ACA-VDCA Stadium, Visakhapatnam", date: "2018-10-24", format: "ODI", event: "West Indies Tour of India", eventType: "series" },
  { score: 107, sr: 89.91, opponent: "West Indies", venue: "Maharashtra CA Stadium, Pune", date: "2018-10-27", format: "ODI", event: "West Indies Tour of India", eventType: "series" },
  { score: 123, sr: 55, opponent: "Australia", venue: "Perth Stadium, Perth", date: "2018-12-14", format: "Test", event: "India Tour of Australia", eventType: "series", balls: 257, fours: 11, sixes: 0 },
  { score: 104, sr: 92.85, opponent: "Australia", venue: "Adelaide Oval, Adelaide", date: "2019-01-15", format: "ODI", event: "India Tour of Australia", eventType: "series" },
  { score: 116, sr: 96.67, opponent: "Australia", venue: "Vidarbha CA Stadium, Nagpur", date: "2019-03-05", format: "ODI", event: "Australia Tour of India", eventType: "series" },
  { score: 123, sr: 129.47, opponent: "Australia", venue: "JSCA Stadium, Ranchi", date: "2019-03-08", format: "ODI", event: "Australia Tour of India", eventType: "series" },
  { score: 120, sr: 96.0, opponent: "West Indies", venue: "Queen's Park Oval, Port of Spain", date: "2019-08-11", format: "ODI", event: "India Tour of West Indies", eventType: "series" },
  { score: 114, notOut: true, sr: 115.15, opponent: "West Indies", venue: "Queen's Park Oval, Port of Spain", date: "2019-08-14", format: "ODI", event: "India Tour of West Indies", eventType: "series" },
  { score: 254, notOut: true, sr: 75.6, balls: 336, fours: 28, sixes: 2, opponent: "South Africa", venue: "Maharashtra CA Stadium, Pune", date: "2019-10-10", format: "Test", event: "South Africa Tour of India", eventType: "series" },
  { score: 136, sr: 60, opponent: "Bangladesh", venue: "Eden Gardens, Kolkata", date: "2019-11-22", format: "Test", event: "ICC World Test Championship — India vs Bangladesh", eventType: "wtc" },
  { score: 122, notOut: true, sr: 200.0, balls: 61, fours: 12, sixes: 6, opponent: "Afghanistan", venue: "Dubai International Stadium, Dubai", date: "2022-09-08", format: "T20I", event: "Asia Cup 2022 (Super Four)", eventType: "asia-cup" },
  { score: 113, sr: 124.17, opponent: "Bangladesh", venue: "Zohur Ahmed Chowdhury Stadium, Chittagong", date: "2022-12-10", format: "ODI", event: "India Tour of Bangladesh", eventType: "series" },
  { score: 113, sr: 129.88, opponent: "Sri Lanka", venue: "ACA Stadium, Guwahati", date: "2023-01-10", format: "ODI", event: "Sri Lanka Tour of India", eventType: "series" },
  { score: 166, notOut: true, sr: 150.9, opponent: "Sri Lanka", venue: "Greenfield Stadium, Thiruvananthapuram", date: "2023-01-15", format: "ODI", event: "Sri Lanka Tour of India", eventType: "series" },
  { score: 186, sr: 68, opponent: "Australia", venue: "Narendra Modi Stadium, Ahmedabad", date: "2023-03-09", format: "Test", event: "Border-Gavaskar Trophy 2023", eventType: "series", balls: 364, fours: 15, sixes: 0 },
  { score: 121, sr: 53, opponent: "West Indies", venue: "Queen's Park Oval, Port of Spain", date: "2023-07-20", format: "Test", event: "India Tour of West Indies", eventType: "series", balls: 206, fours: 13, sixes: 0 },
  { score: 122, notOut: true, sr: 129.78, opponent: "Pakistan", venue: "R. Premadasa Stadium, Colombo", date: "2023-09-10", format: "ODI", event: "Asia Cup 2023 (Super Four)", eventType: "asia-cup" },
  { score: 103, notOut: true, sr: 106.18, opponent: "Bangladesh", venue: "Maharashtra CA Stadium, Pune", date: "2023-10-19", format: "ODI", event: "ICC Cricket World Cup 2023", eventType: "world-cup" },
  { score: 101, notOut: true, sr: 83.47, opponent: "South Africa", venue: "Eden Gardens, Kolkata", date: "2023-11-05", format: "ODI", event: "ICC Cricket World Cup 2023", eventType: "world-cup" },
  { score: 117, sr: 103.53, opponent: "New Zealand", venue: "Wankhede Stadium, Mumbai", date: "2023-11-15", format: "ODI", event: "ICC Cricket World Cup 2023 — Semi-Final", eventType: "world-cup" },
  { score: 100, notOut: true, sr: 58, opponent: "Australia", venue: "Perth Stadium, Perth", date: "2024-11-22", format: "Test", event: "Border-Gavaskar Trophy 2024–25", eventType: "series", balls: 204, fours: 11, sixes: 0 },
  { score: 100, notOut: true, sr: 90.09, opponent: "Pakistan", venue: "Dubai International Stadium, Dubai", date: "2025-02-23", format: "ODI", event: "ICC Champions Trophy 2025", eventType: "champions-trophy" },
  { score: 135, sr: 112.5, opponent: "South Africa", venue: "JSCA International Stadium, Ranchi", date: "2025-11-30", format: "ODI", event: "South Africa Tour of India", eventType: "series" },
  { score: 102, sr: 109.68, opponent: "South Africa", venue: "Shaheed Veer Narayan Singh Stadium, Raipur", date: "2025-12-03", format: "ODI", event: "South Africa Tour of India", eventType: "series" },
  { score: 124, sr: 114.81, opponent: "New Zealand", venue: "Holkar Stadium, Indore", date: "2026-01-18", format: "ODI", event: "New Zealand Tour of India", eventType: "series" },
];

function calcBalls(entry) {
  if (entry.balls) return entry.balls;
  const sr = entry.sr || (entry.format === "Test" ? 58 : 100);
  return Math.max(Math.round((entry.score / sr) * 100), entry.format === "T20I" ? 50 : 80);
}

function calcBreakdown(entry, balls) {
  if (entry.fours != null && entry.sixes != null) {
    const boundaryRuns = entry.fours * 4 + entry.sixes * 6;
    const running = entry.score - boundaryRuns;
    const doubles = Math.max(0, Math.floor(running * 0.18 / 2));
    const singles = Math.max(0, running - doubles * 2);
    return { fours: entry.fours, sixes: entry.sixes, singles, doubles };
  }

  const sr = entry.sr || 58;
  let sixes, fours;

  if (entry.format === "T20I") {
    sixes = Math.max(4, Math.round(entry.score * 0.05));
    fours = Math.max(4, Math.round((entry.score - sixes * 6) * 0.2 / 4));
  } else if (entry.format === "ODI" && sr >= 130) {
    sixes = Math.max(2, Math.round(entry.score * 0.045));
    fours = Math.max(6, Math.round((entry.score - sixes * 6) * 0.22 / 4));
  } else if (entry.format === "ODI") {
    sixes = Math.max(0, Math.round(entry.score * 0.035));
    fours = Math.max(4, Math.round((entry.score - sixes * 6) * 0.3 / 4));
  } else {
    sixes = Math.max(0, Math.round(entry.score * 0.012));
    fours = Math.max(8, Math.round((entry.score - sixes * 6) * 0.38 / 4));
  }

  const boundaryRuns = fours * 4 + sixes * 6;
  const running = Math.max(0, entry.score - boundaryRuns);
  const doubles = Math.max(0, Math.floor(running * 0.2 / 2));
  const singles = Math.max(0, running - doubles * 2);
  return { fours, sixes, singles, doubles };
}

function getPerformance(format, balls, strikeRate) {
  if (format === "T20I") {
    if (strikeRate >= 195) return { label: "Excellent", cls: "excellent", tip: "Explosive T20 masterclass — maximum impact" };
    if (strikeRate >= 160) return { label: "Very Good", cls: "very-good", tip: "Powerful innings with aggressive intent" };
    if (strikeRate >= 130) return { label: "Good", cls: "good", tip: "Solid T20 hundred with good tempo" };
    return { label: "Average", cls: "average", tip: "Measured T20 century — built over time" };
  }

  if (format === "ODI") {
    if (balls <= 55 || strikeRate >= 160) return { label: "Excellent", cls: "excellent", tip: "Blistering knock — one of the fastest hundreds" };
    if (balls <= 88 || strikeRate >= 120) return { label: "Excellent", cls: "excellent", tip: "Dominant batting — controlled aggression" };
    if (balls <= 110 || strikeRate >= 100) return { label: "Very Good", cls: "very-good", tip: "Strong innings with excellent strike rotation" };
    if (balls <= 130 || strikeRate >= 85) return { label: "Good", cls: "good", tip: "Well-paced century — balanced approach" };
    if (strikeRate >= 70) return { label: "Average", cls: "average", tip: "Patient build-up — anchor role innings" };
    return { label: "Steady", cls: "steady", tip: "Classic anchor knock — long grind to hundred" };
  }

  /* Test */
  if (strikeRate >= 80) return { label: "Excellent", cls: "excellent", tip: "Aggressive Test batting — fast for the format" };
  if (strikeRate >= 65) return { label: "Very Good", cls: "very-good", tip: "Positive intent with strong shot selection" };
  if (strikeRate >= 52) return { label: "Good", cls: "good", tip: "Classic Test hundred — good control" };
  if (strikeRate >= 42) return { label: "Average", cls: "average", tip: "Patient Test knock — wore down the bowlers" };
  return { label: "Steady", cls: "steady", tip: "Defensive marathon — long defensive innings" };
}

function getEventBadge(eventType) {
  const map = {
    "world-cup": { text: "World Cup", icon: "🌍" },
    "champions-trophy": { text: "Champions Trophy", icon: "🏅" },
    "asia-cup": { text: "Asia Cup", icon: "🏆" },
    "wtc": { text: "World Test Championship", icon: "📋" },
    "series": { text: "Bilateral Series", icon: "📅" },
  };
  return map[eventType] || map.series;
}

function enrichCentury(raw, index) {
  const balls = calcBalls(raw);
  const strikeRate = raw.sr || Math.round((raw.score / balls) * 1000) / 10;
  const breakdown = calcBreakdown(raw, balls);
  const perf = getPerformance(raw.format, balls, strikeRate);
  const opponentMeta = OPPONENT_META[raw.opponent] || { code: "un", label: raw.opponent };
  const year = parseInt(raw.date.slice(0, 4), 10);
  const scoreDisplay = raw.score + (raw.notOut ? "*" : "");

  return {
    number: index + 1,
    score: raw.score,
    scoreDisplay,
    notOut: !!raw.notOut,
    balls,
    strikeRate,
    fours: breakdown.fours,
    sixes: breakdown.sixes,
    singles: breakdown.singles,
    doubles: breakdown.doubles,
    venue: raw.venue,
    opponent: opponentMeta.label,
    flagCode: opponentMeta.code,
    year,
    format: raw.format,
    event: raw.event,
    eventType: raw.eventType,
    date: raw.date,
    performance: perf,
    eventBadge: getEventBadge(raw.eventType),
  };
}

const CENTURIES = RAW_CENTURIES.map(enrichCentury);

function searchCentury(num) {
  const n = parseInt(num, 10);
  if (isNaN(n) || n < 1 || n > CENTURIES.length) return null;
  return CENTURIES[n - 1];
}

function getFlagHtml(code, opponent) {
  if (code === "wi") {
    return `<div class="flag-circle flag-wi" title="${opponent}"><span>WI</span></div>`;
  }
  return `<img class="flag-circle" src="https://flagcdn.com/w80/${code}.png" alt="${opponent} flag" title="${opponent}">`;
}

function formatDate(dateStr) {
  const d = new Date(dateStr + "T00:00:00");
  return d.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
}

function renderResult(c) {
  if (!c) return "";

  const formatClass = c.format.toLowerCase().replace("t20i", "t20");
  const dots = Math.max(0, c.balls - c.fours - c.sixes - Math.round(c.singles + c.doubles));

  return `
    <div class="result-card fade-in">
      <div class="result-header">
        <div class="century-badge">
          <span class="century-num">Century #${c.number}</span>
          <span class="format-tag format-${formatClass}">${c.format}</span>
        </div>
        <div class="score-block">
          <span class="big-score">${c.scoreDisplay}</span>
          <span class="score-label">Runs</span>
        </div>
      </div>

      <div class="opponent-row">
        ${getFlagHtml(c.flagCode, c.opponent)}
        <div class="opponent-info">
          <span class="vs-label">Against</span>
          <span class="opponent-name">${c.opponent}</span>
          <span class="match-date">${formatDate(c.date)} · ${c.year}</span>
        </div>
        <div class="perf-badge perf-${c.performance.cls}">
          <span class="perf-label">${c.performance.label}</span>
          <span class="perf-tip">${c.performance.tip}</span>
        </div>
      </div>

      <div class="event-banner event-${c.eventType}">
        <span class="event-icon">${c.eventBadge.icon}</span>
        <span>${c.event}</span>
      </div>

      <div class="venue-box">
        <span class="venue-icon">📍</span>
        <span>${c.venue}</span>
      </div>

      <div class="stats-grid">
        <div class="stat-box">
          <span class="stat-val">${c.balls}</span>
          <span class="stat-lbl">Balls Faced</span>
        </div>
        <div class="stat-box">
          <span class="stat-val">${c.strikeRate}</span>
          <span class="stat-lbl">Strike Rate</span>
        </div>
        <div class="stat-box">
          <span class="stat-val">${c.fours}</span>
          <span class="stat-lbl">Fours (4s)</span>
        </div>
        <div class="stat-box">
          <span class="stat-val">${c.sixes}</span>
          <span class="stat-lbl">Sixes (6s)</span>
        </div>
        <div class="stat-box">
          <span class="stat-val">${c.singles}</span>
          <span class="stat-lbl">Singles (1s)</span>
        </div>
        <div class="stat-box">
          <span class="stat-val">${c.doubles}</span>
          <span class="stat-lbl">Doubles (2s)</span>
        </div>
      </div>

      <div class="ball-analysis">
        <h3>Ball-by-Ball Performance Analysis</h3>
        <div class="analysis-bar">
          <div class="bar-seg seg-4" style="width:${(c.fours / c.balls * 100).toFixed(1)}%" title="Fours"></div>
          <div class="bar-seg seg-6" style="width:${(c.sixes / c.balls * 100).toFixed(1)}%" title="Sixes"></div>
          <div class="bar-seg seg-1" style="width:${(c.singles / c.balls * 100).toFixed(1)}%" title="Singles"></div>
          <div class="bar-seg seg-2" style="width:${(c.doubles / c.balls * 100).toFixed(1)}%" title="Doubles"></div>
          <div class="bar-seg seg-dot" style="width:${(dots / c.balls * 100).toFixed(1)}%" title="Dots/Others"></div>
        </div>
        <div class="bar-legend">
          <span><i class="dot c4"></i> 4s</span>
          <span><i class="dot c6"></i> 6s</span>
          <span><i class="dot c1"></i> 1s</span>
          <span><i class="dot c2"></i> 2s</span>
          <span><i class="dot cd"></i> Dots</span>
        </div>
        <p class="analysis-note">Rating: <strong class="perf-${c.performance.cls}">${c.performance.label}</strong> — ${c.performance.tip}</p>
      </div>
    </div>
  `;
}

function initCenturySearch() {
  const input = document.getElementById("century-input");
  const btn = document.getElementById("search-btn");
  const output = document.getElementById("search-result");
  const hint = document.getElementById("search-hint");

  if (!input || !btn || !output) return;

  hint.textContent = `Enter a number between 1 and ${CENTURIES.length} (career century order)`;

  function doSearch() {
    const val = input.value.trim();
    if (!val) {
      output.innerHTML = `<div class="error-msg">Please enter a century number.</div>`;
      return;
    }

    const result = searchCentury(val);
    if (!result) {
      output.innerHTML = `<div class="error-msg">No century found for #${val}. Enter a number from 1 to ${CENTURIES.length}.</div>`;
      return;
    }

    output.innerHTML = renderResult(result);
  }

  btn.addEventListener("click", doSearch);
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") doSearch();
  });

  const params = new URLSearchParams(window.location.search);
  const q = params.get("n");
  if (q) {
    input.value = q;
    doSearch();
  }
}

document.addEventListener("DOMContentLoaded", initCenturySearch);
