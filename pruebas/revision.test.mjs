/* node --test pruebas/revision.test.mjs */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { antiguedad, prohibido, proponer } from '../scripts/revision.mjs';

test('robots.txt', () => {
  assert.equal(prohibido('User-agent: *\nDisallow: /', '/carta'), true);
  assert.equal(prohibido('User-agent: *\nDisallow:', '/carta'), false);
  assert.equal(prohibido('User-agent: otro\nDisallow: /\n\nUser-agent: *\nDisallow: /admin', '/'), false);
  assert.equal(prohibido('User-agent: *\nDisallow: /\nAllow: /$', '/'), false);
  assert.equal(prohibido('User-agent: a\nUser-agent: *\nDisallow: /x*.pdf$ # nota', '/x/carta.pdf'), true);
});
test('antigüedad', () => {
  const hoy = new Date(2027, 9, 2);
  assert.equal(antiguedad('diciembre de 2026', hoy), 10); assert.equal(antiguedad('octubre de 2027', hoy), 0); assert.equal(antiguedad(undefined, hoy), null);
});
test('solo se propone quitar con dos señales', () => {
  const a = (sitio, personas, que = 'cerrado') => ({ ciudad: 'pamplona', sitio, que, personas });
  const r = proponer([a('dos', 2), a('una', 1), a('las-dos', 1), a('hora', 9, 'horario'), a('no-existe', 5)], [{ id: 'pamplona/las-dos', cerrado: true }, { id: 'pamplona/web', cerrado: true }, { id: 'pamplona/una', nota: 'x' }], id => !id.includes('no-existe'));
  assert.deepEqual(Object.fromEntries(r.map(x => [x.id.split('/')[1], x.quitar])), { dos: true, una: false, 'las-dos': true, web: false });
});
