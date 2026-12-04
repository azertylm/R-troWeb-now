import test from 'node:test';
import assert from 'node:assert/strict';
import { KNOWLEDGE_BASE, SITES_CATALOG } from '../data/sites';
import {
  calculateTransferComparison,
  computeBilanStats,
  parseYouTubeVideoId,
  searchKnowledgeBase,
  translateTextOffline,
  validateSiteCatalog,
} from './retrowebLogic';

test('site catalog has exact 24 ordered sites all implemented in phase 2', () => {
  const result = validateSiteCatalog(SITES_CATALOG);
  assert.equal(result.valid, true);
  assert.equal(result.total, 24);
  assert.equal(result.implementedCount, 24);
  assert.equal(result.pendingCount, 0);
  assert.equal(SITES_CATALOG[0].id, 'google');
  assert.equal(SITES_CATALOG[12].id, 'icq');
  assert.equal(SITES_CATALOG[23].id, 'minitel');
});

test('bilan stats compute exact 24-site distribution', () => {
  const stats = computeBilanStats(SITES_CATALOG);
  assert.equal(stats.total, 24);
  assert.equal(stats.active + stats.transformed + stats.closed, 24);
  assert.ok(stats.active > 0 && stats.transformed > 0 && stats.closed > 0);
});

test('YouTube URL and ID parser handles standard, short, shorts, embed and raw IDs', () => {
  assert.equal(parseYouTubeVideoId('https://www.youtube.com/watch?v=jNQXAC9IVRw'), 'jNQXAC9IVRw');
  assert.equal(parseYouTubeVideoId('https://youtu.be/dQw4w9WgXcQ?t=42'), 'dQw4w9WgXcQ');
  assert.equal(parseYouTubeVideoId('https://www.youtube.com/shorts/aqz-KE-bpKQ'), 'aqz-KE-bpKQ');
  assert.equal(parseYouTubeVideoId('jNQXAC9IVRw'), 'jNQXAC9IVRw');
  assert.equal(parseYouTubeVideoId('not-a-valid-video'), null);
});

test('56k vs Fibre 2 Gbit/s calculator computes accurate transfer durations', () => {
  const film4K = calculateTransferComparison(15 * 1024); // 15 Go
  assert.equal(film4K.speedupFactor, 35714);
  assert.ok(film4K.dialupSeconds > 20 * 86400); // > 20 days on 56k
  assert.ok(film4K.fiberSeconds < 120); // ~64 seconds on 2 Gbit/s
  assert.ok(film4K.forfait50hPercent > 1000);
});

test('knowledge base search ranks relevant RétroWeb+now sites first', () => {
  const results = searchKnowledgeBase('Skyblog BnF', KNOWLEDGE_BASE);
  assert.ok(results.length >= 1);
  assert.equal(results[0].siteId, 'skyblog');

  const msnResults = searchKnowledgeBase('Wizz Teams', KNOWLEDGE_BASE);
  assert.equal(msnResults[0].siteId, 'msn');
});

test('Babel Fish vs Modern AI translator returns exact comparison for idiomatic phrases', () => {
  const res = translateTextOffline(
    "It's raining cats and dogs outside, don't forget your umbrella.",
    'en',
    'fr'
  );
  assert.match(res.babel1999, /chats et des chiens/i);
  assert.match(res.modern, /pleut des cordes/i);
});
