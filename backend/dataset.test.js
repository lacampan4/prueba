// node dataset.test.js — verifica que la venta y los asesores del dataset cuadren con las líneas de SAP.
const assert = require('assert');
const build = require('./dataset.js');
const rows = [
  { cliente: 'C1', asesor: 'BOG - ANA', fecha_factura: '2026-10-02', codigo_articulo: 'A1', kilos: 100, valor_total_articulo: 500000, numero_factura: '1' },
  { cliente: 'C1', asesor: 'BOG - ANA', fecha_factura: '2026-10-02', codigo_articulo: null, kilos: 0, valor_total_articulo: 80000, numero_factura: '1' },
  { cliente: 'C1', asesor: 'BOG - LUIS', fecha_factura: '2026-11-05', codigo_articulo: 'A1', kilos: 50, valor_total_articulo: 250000, numero_factura: '2' },
  { cliente: null, asesor: 'BOG - LUIS', fecha_factura: '2026-11-05', codigo_articulo: 'A1', kilos: 10, valor_total_articulo: 40000, numero_factura: '3' }
];
const out = build(rows);
const D = out.DATA || out;
const c = D.clients.C1;
assert.strictEqual(c.rev, 830000);        // incluye la línea sin código de artículo
assert.strictEqual(D.revTotal, 870000);   // incluye la línea sin cliente
assert.strictEqual(c.ase, 'BOG - LUIS');  // cartera = asesor de la factura más reciente
assert.deepStrictEqual(c.ases.sort(), ['BOG - ANA', 'BOG - LUIS']);
assert.strictEqual(D.aseRev['BOG - ANA'], 580000);
console.log('dataset.test.js ok');
