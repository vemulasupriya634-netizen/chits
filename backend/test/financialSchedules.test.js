import test from 'node:test';
import assert from 'node:assert/strict';
import { scheduleTemplate } from '../config/financialSchedules.js';

const expected={
  '100000':{amount:6500,collection:97500,payments:[80000,81000,82000,83000,84000,85000,87000,89000,91000,93000,96000,99000,103000,106000,109000],profit:[17500,16500,15500,14500,13500,12500,10500,8500,6500,4500,1500,-1500,-5500,-8500,-11500]},
  '75000':{amount:4875,collection:73125,payments:[60000,60750,61500,62250,63000,63750,65250,66750,68250,69750,72000,74250,77250,79500,81750],profit:[13125,12375,11625,10875,10125,9375,7875,6375,4875,3375,1125,-1125,-4125,-6375,-8625]},
  '50000':{amount:3250,collection:48750,payments:[40000,40500,41000,41500,42000,42500,43500,44500,45500,46500,48000,49500,51500,53000,54500],profit:[8750,8250,7750,7250,6750,6250,5250,4250,3250,2250,750,-750,-2750,-4250,-5750]}
};
for(const [type,values] of Object.entries(expected))test(`${type} schedule preserves all 15 workbook rows`,()=>{
  const rows=scheduleTemplate(type);assert.equal(rows.length,15);
  for(let i=0;i<15;i++){assert.equal(rows[i].month,i+1);assert.equal(rows[i].amountPerMember,values.amount);assert.equal(rows[i].totalCollection,values.collection);assert.equal(rows[i].paymentAmount,values.payments[i]);assert.equal(rows[i].profit,values.profit[i]);}
});
