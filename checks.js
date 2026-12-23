const day=86400000;
function permit(o,tasks){
 const errors=[];
 for(const k of ['id','owner','due','scope'])if(!o[k])errors.push(k);
 if(o.agreement!==true||o.paymentVerified!==true||o.accessApproved!==true)errors.push('clearance');
 if(o.fictional!==true||o.connected!==false||o.outbound!==false)errors.push('isolation');
 if(tasks.length!==13||new Set(tasks.map(t=>t.step)).size!==13||tasks.some(t=>t.order!==o.id||!Number.isInteger(t.step)||t.step<1||t.step>13||!t.owner||!t.due||(t.state!=='Done'&&!(t.step===5&&t.state==='Out of scope'))))errors.push('handoff');
 return errors;
}
function intake(list,e){
 if(!e.id||!e.order||!e.sourceId||e.fictional!==true)throw Error('invalid intake');
 if(list.some(x=>x.order===e.order&&(x.id===e.id||x.sourceId===e.sourceId)))return false;
 list.push({...e});return true;
}
function stage(e){
 if(e.closed===true)return 'Closed';
 if(!Number.isInteger(e.date)||!Number.isInteger(e.guests)||e.guests<1||!e.owner?.trim()||!e.location?.trim())return 'Needs details';
 if(e.booked===true&&e.available===true&&e.sent===true&&(!e.deposit||e.verified===true))return 'Booked';
 if(e.deposit&&e.verified!==true)return 'Deposit due';
 if(e.verified===true)return 'Confirm booking';
 if(e.sent===true)return 'Quote sent';
 return 'New';
}
function due(e){
 const s=stage(e);
 if(['Closed','Booked'].includes(s))return null;
 const dayDue=s==='Deposit due'?e.depositDay:e.follow;
 return Number.isInteger(dayDue)?dayDue:0;
}
const order={id:'DEMO-001',owner:'Alex',due:'2026-12-19',scope:'Fictional catering review',agreement:true,paymentVerified:true,accessApproved:true,fictional:true,connected:false,outbound:false};
const steps=['Confirm client and channels','Agree on audit limits','Confirm access and priorities','Review simulated inbox','Review Instagram DMs','Choose statuses and check duplicates','Search the event list','Log missing requests','Assign next actions','Verify the event list','Reconcile totals','Review priorities','Confirm handoff'];
const tasks=steps.map((name,i)=>({order:order.id,step:i+1,name,owner:order.owner,due:order.due,state:i===4?'Out of scope':'Done'}));
