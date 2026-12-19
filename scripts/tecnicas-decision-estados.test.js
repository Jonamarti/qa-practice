'use strict';
const assert = require('node:assert/strict');
const { test } = require('node:test');
const fs = require('node:fs');
const path = require('node:path');
const casos = require('./fixtures/decision-estados.json');
const dir = path.join(__dirname,'..','tema','ctfl','banco');
for (const archivo of fs.readdirSync(dir).filter(f => f.endsWith('.js')).sort()) require(path.join(dir,archivo));
const preguntas = new Map(globalThis.PREGUNTAS.map(q => [q.id,q]));

// Enumerar las combinaciones factibles, asignando cada combinación a su única
// columna de la tabla (el guion representa una condición irrelevante).
function asignar(f) {
  const tabla = new Map();
  for (let n=0; n<2**f.conds.length; n++) {
    const v=n.toString(2).padStart(f.conds.length,'0').replace(/0/g,'F').replace(/1/g,'V');
    const reglas=f.rows.flatMap(([p],i)=>[...p].every((c,j)=>c==='-'||c===v[j])?[i]:[]);
    assert.ok(reglas.length<=1,'Reglas solapadas: '+v);
    if (reglas.length) tabla.set(v,reglas[0]);
  }
  assert.equal(new Set(tabla.values()).size,f.rows.length,'Regla no factible');
  return tabla;
}

function decisiones(f) {
  const tabla=asignar(f), usadas=new Set();
  for (const v of f.tests||[]) { assert.ok(tabla.has(v)); usadas.add(tabla.get(v)); }
  if(f.mode==='min') return c=>Number(c)===f.rows.length;
  if(f.mode==='coverage') return c=>c===usadas.size+'/'+f.rows.length;
  if(f.mode==='action') { assert.ok(tabla.has(f.input)); return c=>c===f.rows[tabla.get(f.input)][1]; }
  if(f.mode==='new') return c=>tabla.has(c)&&!usadas.has(tabla.get(c));
  throw Error('Modo '+f.mode);
}

// Recorrer el modelo de estados sin contar dos veces una misma transición.
function recorrer(f,eventos) {
  const visitados=new Set([f.initial]), practicadas=new Set();
  let actual=f.initial;
  for (const evento of eventos) {
    const siguiente=f.edges.filter(([origen,e])=>origen===actual&&e===evento);
    assert.ok(siguiente.length<=1,'Modelo no determinista');
    if(!siguiente.length) return null;
    const arista=siguiente[0];
    practicadas.add(JSON.stringify(arista));
    actual=arista[2]; visitados.add(actual);
  }
  return {actual,visitados,practicadas};
}
function contarTodaLaTabla(f) {
  const tabla = new Map(), validas = new Set(), invalidas = new Set();
  const clave = (estado, evento) => JSON.stringify([estado,evento]);
  const estados = new Set(f.states), alfabeto = new Set(f.alphabet);
  assert.equal(estados.size,f.states.length);
  assert.equal(alfabeto.size,f.alphabet.length);
  assert.ok(estados.has(f.initial));
  for (const [origen,evento,destino] of f.edges) {
    const k=clave(origen,evento);
    assert.ok(estados.has(origen)&&estados.has(destino)&&alfabeto.has(evento));
    assert.ok(!tabla.has(k),'Modelo no determinista');
    tabla.set(k,destino);
  }
  for (const caso of f.runs) {
    let estado=f.initial;
    for (const [i,evento] of caso.entries()) {
      assert.ok(alfabeto.has(evento),'Evento fuera de la tabla');
      const k=clave(estado,evento);
      if (!tabla.has(k)) {
        assert.equal(i,caso.length-1,'No continuar después del rechazo');
        invalidas.add(k);
        break;
      }
      validas.add(k);
      estado=tabla.get(k);
    }
  }
  return {validas:validas.size, invalidas:invalidas.size, totalValidas:tabla.size, total:estados.size*alfabeto.size};
}
function estados(f,opciones) {
  if (f.mode==='allTransitions') {
    const r=contarTodaLaTabla(f);
    return c=>c===r.validas+'/'+r.totalValidas+' válidas; '+(r.validas+r.invalidas)+'/'+r.total+' en total';
  }
  const base=recorrer(f,f.events||[]);
  assert.ok(base,'Caso inicial no válido');
  const n=f.edges.length;
  if(f.mode==='coverage') return c=>c===base.practicadas.size+'/'+n;
  if(f.mode==='both') return c=>c===base.visitados.size+'/'+f.states.length+' estados; '+base.practicadas.size+'/'+n+' transiciones';
  const mapas=new Map(opciones.map(c=>[c,recorrer(f,c.split(', '))]));
  if(f.mode==='validEnd') return c=>mapas.get(c)?.actual===f.target;
  if(f.mode==='new') return c=>Boolean(mapas.get(c)&&[...mapas.get(c).practicadas].some(a=>!base.practicadas.has(a)));
  if(f.mode==='best') {
    const max=Math.max(...[...mapas.values()].filter(Boolean).map(r=>r.practicadas.size));
    return c=>mapas.get(c)?.practicadas.size===max;
  }
  throw Error('Modo '+f.mode);
}

for(const f of casos) test(f.id+' — modelo explícito y única clave válida',()=>{
  const q=preguntas.get(f.id); assert.ok(q);
  assert.equal(q.enunciado,f.stem,'Enunciado y modelo de referencia deben revisarse juntos');
  assert.equal(q.facetas.nivel,'K3');
  assert.match(q.fuente,f.kind==='decision'?/FL-4\.2\.3/:/FL-4\.2\.4/);
  const valida=f.kind==='decision'?decisiones(f):estados(f,q.opciones.map(o=>o.texto));
  assert.equal(q.opciones.filter(o=>valida(o.texto)).length,1,'Respuesta única');
  for(const o of q.opciones) assert.equal(Boolean(o.correcta),valida(o.texto),o.texto);
});
test('Las reglas minimizadas cubren más de una combinación sin contarse varias veces',()=>{
  const f={conds:['A','B'],rows:[['V-','ok'],['FV','ok'],['FF','no']],mode:'coverage',tests:['VV','VF']};
  assert.ok(decisiones(f)('1/3'));
  assert.ok(!decisiones(f)('2/3'));
});
test('Los eventos repetidos en una misma transición no inflan cobertura',()=>{
  const f={initial:'S',edges:[['S','tick','S'],['S','fin','F']]};
  const r=recorrer(f,['tick','tick','fin']);
  assert.equal(r.practicadas.size,2);
  assert.equal(r.visitados.size,2);
  assert.equal(recorrer(f,['fin','tick']),null);
});
test('Los intentos inválidos se cuentan por estado y evento; cada caso reinicia',()=>{
  const f={initial:'S',states:['S','T'],alphabet:['ir','salir'],edges:[['S','ir','T']],
    runs:[['ir','salir'],['ir','salir'],['salir']]};
  assert.deepEqual(contarTodaLaTabla(f),{validas:1,invalidas:2,totalValidas:1,total:4});
  assert.throws(()=>contarTodaLaTabla({...f,runs:[['salir','ir']]}),/después del rechazo/);
});
const cajaBlanca = [["ctfl-e01-q24","FL-4.3.2"],["ctfl-e02-q24","FL-4.3.2"],["ctfl-e03-q19","FL-4.1.1"],["ctfl-e03-q24","FL-4.3.2"],["ctfl-e04-q25","FL-4.3.2"],["ctfl-e04-q26","FL-4.3.1"],["ctfl-e05-q25","FL-4.3.1"],["ctfl-e05-q26","FL-4.3.2"],["ctfl-e06-q25","FL-4.3.1"],["ctfl-e06-q26","FL-4.3.2"],["ctfl-e07-q25","FL-4.3.2"],["ctfl-e08-q25","FL-4.3.1"],["ctfl-e09-q25","FL-4.3.2"],["ctfl-e10-q19","FL-4.1.1"],["ctfl-e10-q25","FL-4.3.2"],["ctfl-e10-q28","FL-4.3.1"]];
for(const [id,lo] of cajaBlanca) test(id+' — trazabilidad y nivel cognitivo de caja blanca',()=>{
  const q=preguntas.get(id); assert.ok(q);
  assert.equal(q.facetas.nivel,'K2');
  assert.ok(q.fuente.includes(lo+' (K2)'));
  assert.equal(q.opciones.filter(o=>o.correcta).length,1);
});
