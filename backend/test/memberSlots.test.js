import test from 'node:test';
import assert from 'node:assert/strict';
import { aggregateMemberRows } from '../utils/memberSlots.js';

test('repeated identical person rows become multiple slots',()=>{
  const rows=Array.from({length:15},(_,i)=>({"Member Name":`Member ${i+1}`,"Phone Number":String(9000000000+i)}));
  rows[10]={"Member Name":"Member 3","Phone Number":"9000000002"};
  rows[14]={"Member Name":"Member 5","Phone Number":"9000000004"};
  const result=aggregateMemberRows(rows);
  assert.equal(result.valid,true);assert.equal(result.slotCount,15);assert.equal(result.members.length,13);
  assert.equal(result.members.find(m=>m.name==='Member 3').slots,2);
  assert.equal(result.members.find(m=>m.name==='Member 5').slots,2);
});

test('different people may share the same phone number',()=>{
  const rows=[{"Member Name":"Person One","Phone Number":"9000000001"},{"Member Name":"Person Two","Phone Number":"9000000001"},...Array.from({length:13},(_,i)=>({"Member Name":`Other ${i+1}`,"Phone Number":String(9000000010+i)}))];
  const result=aggregateMemberRows(rows);
  assert.equal(result.slotCount,15);assert.equal(result.members.length,15);assert.equal(result.valid,true);
});
