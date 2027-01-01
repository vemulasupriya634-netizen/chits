export function balanceFor(expected, priorPending=0, priorAdvance=0, paid=0) { const netDue=expected+priorPending-priorAdvance; return { due:Math.max(0,netDue), pending:Math.max(0,netDue-paid), advance:Math.max(0,paid-netDue) }; }
export function defaultSchedule(monthlyContribution) { return Array.from({length:15},(_,i)=>({month:i+1,paymentAmount:monthlyContribution*15,profit:0,commission:0})); }
