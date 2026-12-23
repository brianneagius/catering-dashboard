const fs=require('fs'),assert=require('node:assert/strict');
const code=fs.readFileSync('checks.js','utf8');
const {permit,intake,stage,due,order,tasks}=Function(code+';return {permit,intake,stage,due,order,tasks}')();
let checks=[];
function test(name,ok){assert.ok(ok,name);checks.push('PASS  '+name)}
test('Fictional order and 13 matching task IDs',!permit(order,tasks).length);
for(const k of ['id','scope','owner','due','paymentVerified','agreement','accessApproved','fictional','connected','outbound'])test('Reject invalid '+k,permit({...order,[k]:!order[k]},tasks).length);
test('Reject missing audit step',permit(order,tasks.slice(1)).length);
test('Reject a task belonging to another order',permit(order,tasks.map((t,i)=>i?t:{...t,order:'OTHER'})).length);
test('Reject open handoff',permit(order,tasks.map((t,i)=>i?t:{...t,state:'Pending'})).length);
let a=[],e={id:'1',sourceId:'form-1',order:order.id,fictional:true,guests:45,owner:'Alex',location:'Hall',follow:-1};
test('Missing date needs review',intake(a,e)&&stage(e)==='Needs details');
test('Repeat submission is ignored',!intake(a,e)&&a.length===1);
test('Reply linked to same event is held for review',!intake(a,{...e,sourceId:'reply',guests:55})&&a[0].guests===45);
test('Second event accepted',intake(a,{...e,id:'2',sourceId:'form-2'}));
Object.assign(e,{date:15,sent:true});
test('Overdue quote visible',due(e)===-1&&stage(e)==='Quote sent');
Object.assign(e,{deposit:500,depositDay:1,booked:true,available:true,customerSaysPaid:true});
test('Claim of payment insufficient',stage(e)==='Deposit due'&&due(e)===1);
test('Verified deposit still requires availability',stage({...e,verified:true,available:false})==='Confirm booking');
test('Verified booking removes reminder',due({...e,verified:true})===null);
test('Closed inquiry excluded',due({...e,closed:true})===null);
test('Failed intake leaves no partial record',(()=>{try{intake(a,{...e,sourceId:''})}catch{return a.length===2}})());

const yes={...e,verified:true};
test('Text No blocks deposit confirmation',stage({...yes,verified:'No'})==='Deposit due');
test('Text Unpaid blocks handoff',permit({...order,paymentVerified:'Unpaid'},tasks).includes('clearance'));
test('Agreement No blocks handoff',permit({...order,agreement:'No'},tasks).includes('clearance'));
test('Access No blocks handoff',permit({...order,accessApproved:'No'},tasks).includes('clearance'));
test('Cannot skip every step',permit(order,tasks.map(t=>({...t,state:'Out of scope'}))).includes('handoff'));
test('Today is valid',stage({...yes,date:0})==='Booked');
test('Missing deposit deadline needs attention today',due({...e,depositDay:null})===0);
test('Missing follow-up needs attention today',due({...e,deposit:0,booked:false,follow:null})===0);
test('Guests must be positive',stage({...yes,guests:-2})==='Needs details');
test('String availability cannot book',stage({...yes,available:'No'})!=='Booked');
test('Unsent quote cannot book',stage({...yes,sent:false})!=='Booked');
test('String booked cannot book',stage({...yes,booked:'No'})!=='Booked');
test('Reject missing isolation status',permit({...order,connected:undefined},tasks).includes('isolation'));
test('Tests match dashboard code',fs.readFileSync('Catering desk.html','utf8').includes(code.slice(code.indexOf('function permit')).trim()));
fs.writeFileSync('Test results.txt','Offline QA copy only. No external calls or live records.\n'+checks.join('\n')+'\n');
console.log(checks.length+' passed')
const vm=require('node:vm'),s=fs.readFileSync('Catering desk.html','utf8').split('<script>')[1].split('</script>')[0],els={},document={getElementById:k=>els[k]??={showModal(){},close(){}}};
vm.runInNewContext(s,{document});
function act(i,a){els.list.onclick({target:{dataset:{event:'EV-10'+i}}});assert.ok(els.panel.innerHTML.includes('data-act="'+a+'"'));els.panel.onclick({target:{dataset:{act:a}}})}
function metrics(name,expected){test(name,JSON.stringify([...els.metrics.innerHTML.matchAll(/<b>([^<]+)<\/b>/g)].map(x=>x[1]))===JSON.stringify(expected))}
const start=['3','$13,450','$1,550','1'];
metrics('Starting totals',start);
act(1,'verify');metrics('Deposit cleared without booking',['3','$13,450','$950','1']);
act(1,'book');metrics('Booking reduces open value',['2','$12,250','$950','2']);
act(2,'date');act(2,'quote');metrics('Quote entered',['1','$13,600','$950','2']);
act(0,'archive');metrics('Cancellation clears overdue task',['0','$9,100','$950','2']);
els.reset.onclick();metrics('Reset restores totals',start);
fs.writeFileSync('Test results.txt','Offline QA copy only. No external calls or live records.\n'+checks.join('\n')+'\n');
console.log(checks.length+' total passed')
