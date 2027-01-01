// Transcribed from new.xlsx, Sheet1 rows 3–17, 21–35, and 39–53.
// The workbook's formulas calculate Profit as total monthly collection minus Payment Amount.
const schedules={
  '100000':{monthlyContribution:6500,months:[
    [80000,17500],[81000,16500],[82000,15500],[83000,14500],[84000,13500],
    [85000,12500],[87000,10500],[89000,8500],[91000,6500],[93000,4500],
    [96000,1500],[99000,-1500],[103000,-5500],[106000,-8500],[109000,-11500]
  ]},
  '75000':{monthlyContribution:4875,months:[
    [60000,13125],[60750,12375],[61500,11625],[62250,10875],[63000,10125],
    [63750,9375],[65250,7875],[66750,6375],[68250,4875],[69750,3375],
    [72000,1125],[74250,-1125],[77250,-4125],[79500,-6375],[81750,-8625]
  ]},
  '50000':{monthlyContribution:3250,months:[
    [40000,8750],[40500,8250],[41000,7750],[41500,7250],[42000,6750],
    [42500,6250],[43500,5250],[44500,4250],[45500,3250],[46500,2250],
    [48000,750],[49500,-750],[51500,-2750],[53000,-4250],[54500,-5750]
  ]}
};
export const scheduleTemplate=(type)=>{const base=schedules[String(type)];if(!base)return null;const totalCollection=base.monthlyContribution*15;return base.months.map(([paymentAmount,profit],i)=>({month:i+1,amountPerMember:base.monthlyContribution,totalCollection,paymentAmount,profit,commission:0}))};
export const allScheduleTemplates=()=>Object.entries(schedules).map(([type,s])=>({type,monthlyContribution:s.monthlyContribution,months:scheduleTemplate(type)}));
