export function aggregateMemberRows(rows){
  const errors=[],grouped=new Map();
  rows.forEach((row,i)=>{
    const name=String(row['Member Name']??row['member name']??row.Name??row.name??'').trim();
    const phone=String(row['Phone Number']??row['phone number']??row.Phone??row.phone??'').replace(/\D/g,'');
    const rawSlots=row.Slots??row.slots??1,slots=Number(rawSlots);
    if(!name)errors.push(`Row ${i+2}: member name is required.`);
    if(!/^\d{10}$/.test(phone))errors.push(`Row ${i+2}: phone number must contain 10 digits.`);
    if(!Number.isInteger(slots)||slots<1)errors.push(`Row ${i+2}: Slots must be a positive whole number.`);
    const key=`${phone}|${name.toLocaleLowerCase().replace(/\s+/g,' ')}`;
    const current=grouped.get(key);
    if(current)current.slots+=slots;else grouped.set(key,{name,phone,slots});
  });
  const members=[...grouped.values()],slotCount=members.reduce((n,m)=>n+m.slots,0);
  if(slotCount!==15)errors.push(`Found ${slotCount} chit slots; exactly 15 are required.`);
  return {members,slotCount,errors,valid:errors.length===0};
}
