import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildCvPlainText,
  filterProjects,
  filterStreams,
  filterTracks,
  formatDuration,
  formatRouteHash,
  getNextTrackIndex,
  isDarkPage,
  parseRouteFromHash,
  safeClampVolume,
} from './portfolio';
import {
  CV_DATA,
  ENGINEERING_PROJECTS,
  INITIAL_TRACKS,
  STREAM_REPLAYS,
} from '../data/portfolioData';

test('parseRouteFromHash and formatRouteHash handle valid and unknown hashes', () => {
  assert.equal(parseRouteFromHash(''), 'home');
  assert.equal(parseRouteFromHash('#/'), 'home');
  assert.equal(parseRouteFromHash('#work'), 'work');
  assert.equal(parseRouteFromHash('#/CV'), 'cv');
  assert.equal(parseRouteFromHash('#/icons'), 'home');
  assert.equal(parseRouteFromHash('#/streams'), 'streams');
  assert.equal(parseRouteFromHash('#/music'), 'music');
  assert.equal(parseRouteFromHash('#/nonexistent'), 'home');
  assert.equal(formatRouteHash('home'), '#/');
  assert.equal(formatRouteHash('work'), '#/work');
  assert.equal(isDarkPage('home'), true);
  assert.equal(isDarkPage('music'), true);
  assert.equal(isDarkPage('work'), false);
  assert.equal(isDarkPage('cv'), false);
});

test('formatDuration handles seconds, minutes, hours, and invalid inputs', () => {
  assert.equal(formatDuration(0), '0:00');
  assert.equal(formatDuration(9), '0:09');
  assert.equal(formatDuration(184), '3:04');
  assert.equal(formatDuration(3665), '1:01:05');
  assert.equal(formatDuration(-10), '0:00');
  assert.equal(formatDuration(Number.NaN), '0:00');
});

test('safeClampVolume clamps cleanly to [0, 1]', () => {
  assert.equal(safeClampVolume(-0.5), 0);
  assert.equal(safeClampVolume(1.8), 1);
  assert.equal(safeClampVolume(0.456), 0.46);
  assert.equal(safeClampVolume(Number.NaN), 0.7);
});

test('filterProjects narrows by category and preserves all on All', () => {
  assert.equal(filterProjects(ENGINEERING_PROJECTS, 'All').length, 2);
  const gis = filterProjects(ENGINEERING_PROJECTS, 'GIS & Research');
  assert.equal(gis.length, 1);
  assert.equal(gis[0].id, 'landfill-fahp-gis-mrf');
  const survey = filterProjects(ENGINEERING_PROJECTS, 'Surveying & CAD');
  assert.equal(survey.length, 1);
  assert.equal(survey[0].id, 'topographic-survey-site-analysis');
});

test('filterStreams filters by stream topic', () => {
  assert.equal(filterStreams(STREAM_REPLAYS, 'All').length, STREAM_REPLAYS.length);
  const football = filterStreams(STREAM_REPLAYS, 'Football');
  assert.ok(football.length >= 3);
  assert.ok(football.every((s) => s.category === 'Football'));
  const chess = filterStreams(STREAM_REPLAYS, 'Chess');
  assert.ok(chess.length >= 2);
  assert.ok(chess.every((s) => s.category === 'Chess'));
});

test('filterTracks filters by mood', () => {
  const ye = filterTracks(INITIAL_TRACKS, 'Ye Vibes');
  assert.equal(ye.length, 4);
  const stadium = filterTracks(INITIAL_TRACKS, 'Stadium');
  assert.equal(stadium.length, 1);
  const uploads = filterTracks(INITIAL_TRACKS, 'My Uploads');
  assert.equal(uploads.length, 0);
});

test('getNextTrackIndex handles wrap-around and shuffle without repeating current track', () => {
  assert.equal(getNextTrackIndex(0, 6, false, 1), 1);
  assert.equal(getNextTrackIndex(5, 6, false, 1), 0);
  assert.equal(getNextTrackIndex(0, 6, false, -1), 5);
  assert.equal(getNextTrackIndex(0, 1, true, 1, 0.5), 0);
  const shuffled = getNextTrackIndex(2, 6, true, 1, 0);
  assert.notEqual(shuffled, 2);
  assert.equal(shuffled, 3);
});

test('buildCvPlainText includes core identity, registration, projects, education, skills, and recommendation without languages', () => {
  const txt = buildCvPlainText(CV_DATA);
  assert.ok(txt.includes('ER. NISHAN SHRESTHA'));
  assert.ok(txt.includes('heynishanshrestha@gmail.com'));
  assert.ok(txt.includes('93177'));
  assert.ok(txt.includes('10.3126/jhcoe.v2i1.91509'));
  assert.ok(txt.includes('Himalaya College of Engineering'));
  assert.ok(txt.includes('Dr. Shanti Kala Subedhi'));
  assert.ok(!txt.toUpperCase().includes('LANGUAGE SKILLS'));
});
