import assert from 'node:assert/strict';
import * as api from './src/index.mjs';
const view=api.chart('Sales',[{label:'Tea & <coffee>',value:3}]);
assert.ok(view.includes('Tea &amp; &lt;coffee&gt;'));
assert.ok(view.includes('max="3"'));
assert.throws(()=>api.chart('Bad',[{value:-1}]));
