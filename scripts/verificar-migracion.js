'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const { execFileSync } = require('node:child_process');
const path = require('node:path');
const vm = require('node:vm');
const { pathToFileURL } = require('node:url');
const { chromium } = require('playwright');

const sito = pathToFileURL(path.resolve('web/ctfl/index.html')).href;
const oldHead = '70596d807343b10a604845b3c727cb071a237839';
const revisedId = 'ctfl-e01-q03';
const fixture = {};
vm.runInNewContext(execFileSync('git', ['show', oldHead + ':tema/ctfl/banco/examen-01.js'],
  { encoding: 'utf8' }), fixture);
const oldQuestion = fixture.PREGUNTAS.find(q => q.id === revisedId);
assert.ok(oldQuestion);

async function main() {
  const b = await chromium.launch(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {});
  try {
    const page = await b.newPage({ acceptDownloads: true });
    const load = async () => {
      await page.goto(sito);
      await page.locator('#lista-examenes').waitFor();
    };
    const start = () => page.locator('#lista-examenes [data-empezar="0"]').click();
    const modal = page.locator('#modal-acciones .btn-primario');
    await load();

    const past = await page.evaluate(({ oldQuestion, revisedId }) => {
      const { examen, almacen, banco } = window.QZ;
      if (!window.TEMA.repasoPorRevision) throw Error('Debe estar activo el repaso por revisión');
      const p = window.TEMA.prefijoAlmacen;
      const actual = banco.porId(revisedId);
      const anterior = examen.revisionPregunta(oldQuestion);
      if (anterior === examen.revisionPregunta(actual)) throw Error('No hay cambio de revisión');
      const aciertos = JSON.stringify({ [revisedId]: { vistas: 3, fallos: 2, ultima: 7 } });
      const historia = JSON.stringify([{ aciertos: 1, total: 40, fecha: 1, titulo: 'Intento anterior' }]);
      const revisiones = JSON.stringify([{ id: revisedId, revision: anterior,
        datos: { vistas: 3, fallos: 2, ultima: 7 } }]);
      localStorage.setItem(p + 'aciertos', aciertos);
      localStorage.setItem(p + 'historial', historia);
      localStorage.setItem(p + 'aciertos_revision_1', revisiones);
      return { p, aciertos, historia, revisiones, vistas: almacen.idsVistas(), falladas: almacen.idsFalladas() };
    }, { oldQuestion, revisedId });
    assert.deepEqual(past.vistas, []);
    assert.deepEqual(past.falladas, []);

    const begin = async () => {
      await start();
      await page.locator('#vista-examen.activa').waitFor();
      await page.locator('#contenedor-preguntas .pregunta:first-child .opcion input').first().check();
    };
    const attempt = () => page.evaluate(p => JSON.parse(localStorage.getItem(p + 'progreso')), past.p);
    const finish = async () => {
      await page.locator('#btn-finalizar').click();
      await modal.click();
      await page.locator('#vista-resultados.activa').waitFor();
      return page.evaluate(() => {
        const { aciertos, total } = window.QZ.almacen.historial()[0];
        return { aciertos, total, fichas: [...document.querySelectorAll('.ficha')].map(e => e.textContent) };
      });
    };

    await begin();
    const unchanged = await attempt();
    assert.ok(Object.keys(unchanged.respuestas).length === 1);
    const old = { ...unchanged };
    delete old.revisiones;
    old.firmas = { ...old.firmas };
    old.firmas[revisedId] = await page.evaluate(q => window.QZ.examen.firmaPregunta(q), oldQuestion);
    const rawOld = JSON.stringify(old);
    await page.evaluate(({ p, rawOld }) => localStorage.setItem(p + 'progreso', rawOld), { p: past.p, rawOld });
    await load();
    await start();
    await modal.click();
    assert.equal(await page.locator('#vista-examen.activa').count(), 0);
    const dl = page.waitForEvent('download');
    await modal.click();
    const download = await dl;
    assert.equal(download.suggestedFilename(), 'avance-quiz.json');
    assert.deepEqual(JSON.parse(await fs.readFile(await download.path(), 'utf8')), old);
    assert.deepEqual(await page.evaluate(p => ['progreso','aciertos','historial','aciertos_revision_1']
      .map(k => localStorage.getItem(p + k)), past.p),
    [rawOld, past.aciertos, past.historia, past.revisiones]);

    // Same bank revision and option order: original scoring vs a real reload/resume.
    await page.evaluate(p => localStorage.removeItem(p + 'progreso'), past.p);
    await load();
    await begin();
    const current = await attempt();
    const control = await finish();
    await page.evaluate(({ p, current }) => localStorage.setItem(p + 'progreso', JSON.stringify(current)),
      { p: past.p, current });
    await load();
    await start();
    await modal.click();
    await page.locator('#vista-examen.activa').waitFor();
    assert.deepEqual((await attempt()).respuestas, current.respuestas);
    assert.deepEqual(await finish(), control);
    assert.equal(control.total, 40);
    console.log('CTFL: original pre-revision save retained and exportable; old statistics isolated; matching save resumes with identical scoring.');
  } finally { await b.close(); }
}

main().catch(error => { console.error(error); process.exitCode = 1; });
