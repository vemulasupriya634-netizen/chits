import test from 'node:test';
import assert from 'node:assert/strict';
import { balanceFor } from '../utils/finance.js';

test('partial payment carries a pending balance to next month',()=>{
  const m1=balanceFor(3500,0,0,3300);
  assert.deepEqual(m1,{due:3500,pending:200,advance:0});
  assert.deepEqual(balanceFor(3500,m1.pending,m1.advance,3700),{due:3700,pending:0,advance:0});
});
test('overpayment becomes advance and reduces next month due',()=>{
  const m2=balanceFor(3500,0,0,3800);
  assert.deepEqual(m2,{due:3500,pending:0,advance:300});
  assert.deepEqual(balanceFor(3500,0,m2.advance,3400),{due:3200,pending:0,advance:200});
});
test('advance larger than contribution remains as credit',()=>{
  const m2=balanceFor(1000,0,0,1400);
  assert.equal(m2.advance,400);
  assert.deepEqual(balanceFor(250,0,m2.advance,0),{due:0,pending:0,advance:150});
});
test('partial payment may use advance and still leave pending',()=>{
  assert.deepEqual(balanceFor(3250,0,500,2600),{due:2750,pending:150,advance:0});
});
test('two slots double monthly due while retaining one balance',()=>{
  const m1=balanceFor(3250*2,0,0,6500);
  assert.deepEqual(m1,{due:6500,pending:0,advance:0});
  assert.deepEqual(balanceFor(3250*2,m1.pending,m1.advance,6000),{due:6500,pending:500,advance:0});
});
