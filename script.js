'use strict';
/* ---------- topology model ---------- */
const N={},E=[];
function node(id,type,x,y,loc){N[id]={id,type,x,y,loc,up:true,last:'No events yet'}}
function link(a,b,kind=''){E.push({id:a+' — '+b,a,b,kind,up:true})}
node('CopyCloud0','WAN',750,40,'External');node('Cloud2','WAN',1050,40,'External');
node('ASA0','Firewall',900,130,'Network edge');
node('Multilayer Switch1','Core',600,230,'Core distribution');node('Multilayer Switch2','Core',1200,230,'Core distribution');
link('CopyCloud0','ASA0');link('Cloud2','ASA0');link('ASA0','Multilayer Switch1');link('ASA0','Multilayer Switch2');link('Multilayer Switch1','Multilayer Switch2');
[['1/2',0,6,'PC0',6,0],['3/4',1,7,'PC2',8,1],['5/6',2,8,'CopyCopyPC1(1)',9,2],['7/8',3,9,'PC4',10,3],['9/10 (Office)',4,10,'PC1',11,4],['11/12 (Office)',5,11,'PC3',7,5]].forEach(([f,a,b,pc,tb,ta],i)=>{
 const x=150+i*300,s='Floor-'+f;node(s,'Floor switch',x,390,s);link('Multilayer Switch1',s,'red');link('Multilayer Switch2',s,'red');
 [[a,-80,ta],[b,80,tb]].forEach(([p,dx,t])=>{const ap='Access Point'+p,c='Tablet PC'+t;node(ap,'Access point',x+dx,530,s);node(c,'Tablet',x+dx,660,s);link(s,ap);link(ap,c,'w')});
 node(pc,'PC',x,590,s);link(s,pc)});
const IDS=Object.keys(N),CORE=['Multilayer Switch1','Multilayer Switch2'],CATS=[...new Set(IDS.map(i=>N[i].type))];
// Display the supplied device identifiers exactly as written.
const label=id=>id;
const GLYPHS={
 Overview:'<rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="5" rx="2"/><rect x="3" y="13" width="8" height="8" rx="2"/><rect x="13" y="10" width="8" height="11" rx="2"/>',
 'Live Topology':'<rect x="9" y="2" width="6" height="5" rx="1.5"/><rect x="2" y="17" width="6" height="5" rx="1.5"/><rect x="16" y="17" width="6" height="5" rx="1.5"/><path d="M12 7v5M5 17v-5h14v5"/>',
 'Network Traffic':'<path d="M2 12h4l3-7 5 14 3-7h5"/>',
 'Packet Simulator':'<path d="m12 2 9 5-9 5-9-5 9-5zM3 7v10l9 5 9-5V7M12 12v10"/>',
 'Connectivity Testing':'<path d="m8 12 3 3 6-7"/><circle cx="12" cy="12" r="9"/>',
 'VLAN Manager':'<path d="M3 6h18M3 12h18M3 18h18"/><circle cx="8" cy="6" r="2" fill="currentColor"/><circle cx="15" cy="12" r="2" fill="currentColor"/><circle cx="9" cy="18" r="2" fill="currentColor"/>',
 'Device Monitor':'<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4"/>',
 'Troubleshooting Lab':'<path d="m9 3 6 0M10 3v7l-6 9q-1 2 2 2h12q3 0 2-2l-6-9V3M7 15h10"/>',
 'Incident Response':'<path d="M12 3 3 20h18L12 3zM12 9v5M12 17h.01"/>',
 Redundancy:'<path d="M4 7h15l-3-3M20 17H5l3 3M19 7l-3 3M5 17l3-3"/>',
 'Network Reports':'<path d="M5 2h10l4 4v16H5zM14 2v5h5M8 16h2M8 12h8M8 19h8"/>',
 Settings:'<circle cx="12" cy="12" r="4"/><path d="m10 2-1 3-3 1-3-1-2 4 3 2v3l-2 2 2 4 3-1 3 1 1 3h4l1-3 3-1 3 1 2-4-3-2v-3l2-2-2-4-3 1-3-1-1-3z"/>',
 WAN:'<path d="M6 18a4 4 0 0 1-1-8 6 6 0 0 1 11-3 5.5 5.5 0 0 1 2 11z"/>',
 Firewall:'<path d="M12 2 4 5v6c0 5 4 8 8 11 4-3 8-6 8-11V5zM8 12l3 3 5-6"/>',
 Core:'<rect x="2" y="7" width="20" height="10" rx="2"/><path d="M6 12h2m3 0h2m3 0h2M7 4v3m10-3v3"/>',
 'Floor switch':'<rect x="2" y="7" width="20" height="10" rx="2"/><path d="M6 12h2m3 0h2m3 0h2"/>',
 'Access point':'<path d="M3 8q9-8 18 0M6 12q6-5 12 0M9 15q3-3 6 0"/><circle cx="12" cy="19" r="1"/>',
 PC:'<rect x="3" y="3" width="18" height="14" rx="2"/><path d="M8 21h8m-4-4v4"/>',
 Tablet:'<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M11 19h2"/>',
 links:'<path d="m10 14 4-4M8 16l-2 2a4 4 0 0 1-6-6l5-5a4 4 0 0 1 6 0m5 1 2-2a4 4 0 0 1 6 6l-5 5a4 4 0 0 1-6 0"/>',
 health:'<path d="M2 12h5l3-7 4 14 3-7h5"/>'
};
function glyph(key){return `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${GLYPHS[key]||GLYPHS.Overview}</svg>`}
const ROLE={WAN:'External cloud connection',Firewall:'Security boundary',Core:'Core distribution','Floor switch':'Floor access layer','Access point':'Wireless access',PC:'Wired endpoint',Tablet:'Wireless client'};
const VLANS=[[10,'Guest Wi-Fi','Guest internet access','192.0.2.0/27','Deny access to VLAN 20 and 50'],[20,'PMS / POS','Bookings and payments','192.0.2.32/27','Deny from guests'],[30,'VoIP','Room and staff phones','192.0.2.64/27','Deny from guests'],[40,'CCTV / IoT','Cameras and sensors','192.0.2.96/27','Deny from guests'],[50,'Management','Network administration','192.0.2.128/27','Deny from guests']];
const vlan=id=>({Tablet:10,PC:20,'Access point':50})[N[id].type];
const denied=(a,b)=>(a===10&&[20,30,40,50].includes(b))||(b===10&&[20,30,40,50].includes(a));
/* ---------- state ---------- */
let S;const fresh=()=>({page:'Overview',sel:null,policy:false,load:false,speed:1,anim:true,log:[],inc:[],tests:[],tx:null,sent:0,recv:0,drop:0,sessions:0,fails:{},low:100,scn:null,answer:'',compare:''});
const F={src:'Tablet PC0',dst:'PC0',proto:'ICMP',count:4,size:512,q:'',cat:'All',st:'All',link:E[2].id,va:10,vb:20,ap:'Access Point0'};
const $=s=>document.querySelector(s),now=()=>new Date().toLocaleTimeString();
function log(m,ids=[]){S.log.unshift({t:now(),m});ids.forEach(i=>N[i]&&(N[i].last=now()+' '+m))}
function toast(m){const t=$('#toast');t.textContent=m;t.style.display='block';clearTimeout(toast.h);toast.h=setTimeout(()=>t.style.display='none',3500)}
const linkOK=e=>e.up&&N[e.a].up&&N[e.b].up;
const adj=id=>E.filter(e=>e.a===id||e.b===id).map(e=>({e,o:e.a===id?e.b:e.a}));
function path(a,b){if(!N[a].up||!N[b].up)return null;const q=[[a]],seen=new Set([a]);
 while(q.length){const p=q.shift(),c=p[p.length-1];if(c===b)return p;if(c!==a&&['WAN','PC','Tablet'].includes(N[c].type))continue;
  for(const{e,o}of adj(c))if(linkOK(e)&&!seen.has(o)){seen.add(o);q.push([...p,o])}}return null}
const service=id=>N[id].type==='WAN'?!!path(id,'ASA0'):!!(path(id,'CopyCloud0')||path(id,'Cloud2'));
const served=()=>IDS.filter(service);
const health=()=>Math.max(0,Math.round(served().length/IDS.length*100)-(S.load?10:0));
const state=id=>!N[id].up?'off':!service(id)||(S.load&&['Core','Firewall'].includes(N[id].type))?'warn':'ok';
const word={ok:'Online',warn:'Degraded',off:'Offline'};
/* ---------- faults and incidents ---------- */
function incident(target,kind,cat,sev,affected,cause){S.inc.unshift({id:'INC-'+String(S.inc.length+1).padStart(3,'0'),target,kind,cat,sev,affected,cause,time:now(),step:0,line:[now()+' Detected']});log('Security and operations alert: '+cat+' ('+target+')');toast(sev+' incident: '+target)}
function setUp(kind,id,up){const o=kind==='node'?N[id]:E.find(e=>e.id===id);if(!o||o.up===up)return;const before=served();o.up=up;
 log((up?'Device restored: ':'Network failure detected: ')+id,kind==='node'?[id]:[o.a,o.b]);
 if(!up){const after=new Set(served()),lost=before.filter(i=>!after.has(i));if(kind==='node'){S.fails[id]=(S.fails[id]||0)+1;if(!lost.includes(id))lost.push(id)}
  const t=kind==='node'?o.type:'Cable';
  const sev=t==='Firewall'||t==='Floor switch'||CORE.every(c=>!N[c].up)||lost.length>3?'CRITICAL':t==='PC'||t==='Tablet'||(t==='Cable'&&!lost.length)?'LOW':'MEDIUM';
  incident(id,kind,t+' failure',sev,lost,kind==='node'?'Simulated loss of power or hardware at '+id:'Disconnected cable '+id)}
 S.low=Math.min(S.low,health());render()}
function congest(on){if(S.load===on)return;S.load=on;log(on?'Network warning: traffic surge':'Traffic returned to normal');if(on)incident('Traffic load','load','Congestion','MEDIUM',CORE.concat('ASA0'),'Simulated traffic surge');S.low=Math.min(S.low,health());render()}
const restore=i=>i.kind==='load'?congest(false):setUp(i.kind,i.target,true);
const STEPS=['Detect','Investigate','Diagnose','Respond','Restore','Verify','Close incident'];
function advance(id){const i=S.inc.find(x=>x.id===id),next=i.step+1;if(next>6)return;
 if(next===4)restore(i);
 if(next===5){const bad=i.affected.filter(d=>!service(d)),cause=i.kind==='load'?S.load:!(i.kind==='node'?N[i.target]:E.find(e=>e.id===i.target)).up;
  const ok=!cause&&!bad.length;S.tests.push({t:now(),type:'Verification '+id,res:ok?'Pass':'Fail'});
  if(!ok){i.line.push(now()+' Verification failed: '+(cause?'fault still present':bad.join(', ')+' without service'));toast('Verification failed. Clear remaining faults and retry.');return render()}}
 i.step=next;i.line.push(now()+' '+STEPS[next]+' complete');log(id+': '+STEPS[next]);render()}
/* ---------- packets ---------- */
const latency=p=>p.slice(1).reduce((s,c,i)=>s+(N[c].type==='Tablet'||N[p[i]].type==='Tablet'?3:1)+F.size/15000,0)*(S.load?5:1);
const blocked=(a,b)=>S.policy&&denied(vlan(a),vlan(b));
function send(){if(F.src===F.dst)return toast('Choose two different devices.');const p=path(F.src,F.dst),count=Math.min(50,Math.max(1,+F.count||1));S.sessions++;
 S.tx={src:F.src,dst:F.dst,proto:F.proto,count,path:p,i:0,n:0,hop:0,t:0,ok:0,drop:0,paused:false,done:false,status:'Sending',why:'',events:[]};const x=S.tx;
 if(blocked(F.src,F.dst)){finish('BLOCKED','The example VLAN policy denies VLAN '+vlan(F.src)+' to VLAN '+vlan(F.dst)+'.',count)}
 else if(!p){finish('FAILED','No path: a device or cable between source and destination is down.',count)}render()}
function finish(status,why,lost=0){const x=S.tx;x.done=true;x.status=status;x.why=why;x.drop+=lost;S.sent+=lost;S.drop+=lost;x.events.push(status+': '+why);log('Packet transmission '+status+': '+x.src+' to '+x.dst,[x.src,x.dst]);S.tests.push({t:now(),type:x.proto+' '+x.src+' → '+x.dst,res:status+` (${x.ok}/${x.count})`})}
function nextPacket(ok){const x=S.tx;S.sent++;if(ok){x.ok++;S.recv++}else{x.drop++;S.drop++}x.events.push(`Packet ${x.n+1} ${ok?'delivered':'dropped (congestion)'}`);x.n++;x.hop=0;x.t=0;
 if(x.n>=x.count)finish('SUCCESS',x.drop?'Destination reached, with simulated congestion drops.':'Every hop and link on the path was available.');showTx()}
let prev=0;function tick(ts){const dt=Math.min(100,ts-prev);prev=ts;const x=S.tx;
 if(x&&!x.done&&!x.paused){const a=x.path[x.hop],b=x.path[x.hop+1],e=adj(a).find(n=>n.o===b).e;
  if(!linkOK(e)){finish('FAILED','Transmission interrupted on '+e.id+'.',x.count-x.n);render()}
  else{x.t+=dt*S.speed/(S.load?900:450);if(x.t>=1){x.t=0;x.hop++;if(x.hop===x.path.length-1){if(x.trace){x.done=true;x.status="SUCCESS";render()}else nextPacket(!(S.load&&x.n%4===3));if(x.done)render()}}}}
 draw();requestAnimationFrame(tick)}
function draw(){const m=$('#map'),d=$('#dot');if(!m||!d)return;const x=S.tx;m.querySelectorAll('.lit,.live').forEach(el=>el.classList.remove('lit','live'));d.style.display='none';
 if(!x||!x.path||x.status==='BLOCKED')return;const lit=id=>m.querySelector(`[data-n="${id}"]`).classList.add('lit');lit(x.src);lit(x.dst);
 if(x.done||x.hop>=x.path.length-1)return;const a=N[x.path[x.hop]],b=N[x.path[x.hop+1]];lit(a.id);m.querySelector(`[data-l="${adj(a.id).find(n=>n.o===b.id).e.id}"]`).classList.add('live');
 if(S.anim){d.style.display='';d.setAttribute('cx',a.x+(b.x-a.x)*x.t);d.setAttribute('cy',a.y+(b.y-a.y)*x.t)}}
function txHTML(){const x=S.tx;if(!x)return'<p>No transmission yet. Choose devices and select Start.</p>';
 return`<p><b class="${x.status==='SUCCESS'?'ok':x.done?'bad':'warn'}">${x.status}${x.paused?' (paused)':''}</b> ${x.why}</p><p>${x.src} → ${x.dst}, ${x.proto}<br>Packets ${x.count}, successful ${x.ok}, dropped ${x.drop}<br>Simulated latency: ${x.path&&x.status!=='BLOCKED'?latency(x.path).toFixed(1)+' ms':'n/a'}</p><p>Journey: ${x.path?x.path.join(' → '):'no available path'}</p><b>Packet event log</b><br>${x.events.slice().reverse().join('<br>')}`}
function showTx(){const t=$('#tx');if(t)t.innerHTML=txHTML()}
/* ---------- views ---------- */
let view=[0,0,1800,720];
const mapSvg=(mini)=>`<svg id="map" class="${mini?'mini':''}" viewBox="${mini?'0 0 1800 720':view.join(' ')}" ${mini?'data-a="page" data-v="Live Topology"':''} role="group" aria-label="Hotel network topology">${E.map(e=>`<line class="e ${e.kind} ${linkOK(e)?'':'down'}" data-l="${e.id}" x1="${N[e.a].x}" y1="${N[e.a].y}" x2="${N[e.b].x}" y2="${N[e.b].y}"/>${mini?'':`<line class="hit" data-a="cable" data-v="${e.id}" x1="${N[e.a].x}" y1="${N[e.a].y}" x2="${N[e.b].x}" y2="${N[e.b].y}"><title>${label(e.a)} — ${label(e.b)}</title></line>`}`).join('')}${IDS.map(i=>{const n=N[i],w=n.type==='Floor switch'||n.type==='Core'?150:n.type==='PC'?120:112;return`<g class="n ${state(i)}" data-n="${i}" ${mini?'':`data-a="sel" data-v="${i}" tabindex="0" role="button" aria-label="${label(i)}"`}><title>${label(i)}: ${word[state(i)]}</title><rect x="${n.x-w/2}" y="${n.y-25}" width="${w}" height="52" rx="10"/><g transform="translate(${n.x-12} ${n.y-23})" stroke="#397660" fill="none" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${GLYPHS[n.type]}</g><text x="${n.x}" y="${n.y+19}">${label(i)}</text></g>`}).join('')}<circle id="dot" r="10" fill="#d56d45" style="display:none"/></svg>`;
const map=mini=>`<div class="map-frame" ${mini?'':'tabindex="0" aria-label="Scrollable topology map"'}>${mapSvg(mini)}</div>`;
const opt=(list,v)=>list.map(o=>`<option value="${o}" ${String(o)===String(v)?'selected':''}>${typeof o==='string'?label(o):o}</option>`).join('');
const pick=(k,label,list)=>`<label>${label} <select data-k="${k}">${opt(list,F[k])}</select></label>`;
const btn=(t,a,v='')=>`<button data-a="${a}" data-v="${v}">${t}</button>`;
const card=(h,b)=>`<section class="card"><h3>${h}</h3>${b}</section>`;
const table=(h,rows)=>rows.length?`<div class="table-scroll"><table><thead><tr>${h.map(x=>`<th scope="col">${x}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(c=>`<td>${typeof c==='string'?label(c):c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`:'<p>Nothing recorded yet.</p>';
const events=n=>table(['Time','Event'],S.log.slice(0,n).map(l=>[l.t,l.m]));
const pair=()=>pick('src','Source',IDS)+pick('dst','Destination',IDS);
function info(){const id=S.sel;if(!id)return card('Device details','<p>Select a device or cable on the map.</p>');const n=N[id];
 return card(label(id),`<p class="${state(id)}">${word[state(id)]}</p><p>Category: ${n.type}<br>Location: ${label(n.loc)}<br>Role: ${ROLE[n.type]}<br>IP address: ${vlan(id)?`192.0.2.${vlan(id)===10?2:vlan(id)===20?34:130} (illustrative only)`:'not configured'}<br>Connected: ${adj(id).map(a=>label(a.o)).join(', ')}<br>Last event: ${n.last}</p>${btn(n.up?'Simulate failure':'Restore device','toggle',id)}${btn('Test connection to cloud','probe',id)}`)}
function heroArt(){
 const planes=[145,105,65].map((y,i)=>`<g>
  <path d="M70 ${y+30} L218 ${y-9} L378 ${y+25} L230 ${y+66} Z" fill="url(#planeFill)" stroke="${i===2?'#55dbff':'#3788ef'}" stroke-width="1.4"/>
  <path d="M108 ${y+20} L268 ${y+55} M146 ${y+10} L307 ${y+45} M184 ${y} L345 ${y+34} M112 ${y+41} L260 ${y+1} M154 ${y+51} L302 ${y+10} M194 ${y+59} L344 ${y+19}" stroke="#62bbff" stroke-opacity=".32" fill="none"/>
  <g fill="${i===2?'#9ceeff':'#4797f6'}" stroke="#174776" stroke-width="1.5">
   <circle cx="70" cy="${y+30}" r="4"/><circle cx="218" cy="${y-9}" r="4"/>
   <circle cx="378" cy="${y+25}" r="4"/><circle cx="230" cy="${y+66}" r="4"/>
  </g></g>`).join('');
 return `<svg class="hero-art" viewBox="0 0 430 250" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
 <defs><linearGradient id="planeFill" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#55dbff" stop-opacity=".26"/><stop offset="1" stop-color="#368aff" stop-opacity=".06"/></linearGradient></defs>
 <g stroke="#55dbff" stroke-width="1.3" stroke-dasharray="3 5" opacity=".7"><path d="M70 95v80M218 56v80M378 90v80M230 131v80"/></g>
 ${planes}<circle cx="230" cy="131" r="7" fill="#55dbff"/><circle cx="230" cy="131" r="12" fill="none" stroke="#55dbff" opacity=".5"/>
 </svg>`;
}
function overview(){
 const on=IDS.filter(i=>N[i].up).length,h=health();
 const metrics=[['Total devices',IDS.length,'Across all layers','PC'],['Online devices',on,'Currently available','Overview'],['Active links',E.filter(linkOK).length,'Available connections','links'],['Network health',h+'%','Simulation score','health']];
 return `<section class="hero"><div class="hero-copy"><div class="eyebrow">NIA network workspace</div>
 <h3>Connected hospitality.</h3><p>A unified view of the hotel network, from the core to every guest floor.</p></div>${heroArt()}</section>
 <div class="metric-grid">${metrics.map(([t,v,n,ic])=>`<section class="metric"><div class="metric-top"><span>${t}</span><span class="metric-icon">${glyph(ic)}</span></div><div class="metric-value">${v}</div><div class="metric-note">${n}</div></section>`).join('')}</div>
 <div class="dashboard-grid"><section class="card"><div class="card-head"><div><h3>Network topology</h3><p>Logical view of the hotel network</p></div><button class="text-button" data-a="page" data-v="Live Topology">Open map →</button></div>
 <button class="preview-button" data-a="page" data-v="Live Topology" aria-label="Open live topology">${mapSvg(true)}</button>
 <div class="preview-caption"><span class="summary-dot"></span> Logical layers <span class="caption-separator">·</span> 6 floor groups</div></section>
 <section class="card"><div class="card-head"><div><h3>Device inventory</h3><p>Online by category</p></div></div>
 ${CATS.map(c=>{const l=IDS.filter(i=>N[i].type===c);return `<div class="summary-row"><span><i class="summary-dot"></i>${c}</span><strong>${l.filter(i=>N[i].up).length} / ${l.length}</strong></div>`}).join('')}</section></div>
 <section class="card"><div class="card-head"><div><h3>Recent activity</h3><p>Latest events in this simulation</p></div></div>
 ${S.log.length?events(8):'<p>No events yet. Activity will appear here as you use the workspace.</p>'}</section>`;
}
const PAGES={
Overview:overview,
'Live Topology':()=>`<p class="subtle map-instructions">Use the controls to zoom. Drag the map to pan, or swipe across it on a small screen. Dashed lines indicate wireless links.</p>${btn('Zoom in','zoom',.8)}${btn('Zoom out','zoom',1.25)}${btn('Fit','zoom',0)}${map()}${info()}`,
'Network Traffic':()=>`${pair()}${pick('proto','Protocol',['ICMP','TCP','UDP'])}${btn('Start','send')}${btn('Pause','pause')}${btn('Resume','resume')}${btn('Stop','stop')}${btn('Reset','clearTx')}${map()}<div class="card" id="tx">${txHTML()}</div>`,
'Packet Simulator':()=>`${pair()}${pick('proto','Protocol',['ICMP','TCP','UDP'])}<label>Packets <input type="number" min="1" max="50" data-k="count" value="${F.count}"></label><label>Size (bytes) <input type="number" min="64" max="1500" data-k="size" value="${F.size}"></label><label>Speed <select data-k="speed">${opt([0.5,1,2,4],S.speed)}</select></label>${btn('Send packets','send')}<div class="card" id="tx">${txHTML()}</div>${map()}`,
'Connectivity Testing':()=>card('Ping, traceroute and connection test',pair()+btn('Ping','test','Ping')+btn('Traceroute','test','Traceroute')+btn('Connection test','test','Connection'))+card('Wireless association',pick('ap','Access point',IDS.filter(i=>N[i].type==='Access point'))+`<p>Associated tablet: ${adj(F.ap).find(a=>a.e.kind).o}</p>`+btn('Test wireless link','wifi'))+card('Results',table(['Time','Test','Result'],S.tests.slice(-8).reverse().map(t=>[t.t,t.type,t.res])))+map(),
'VLAN Manager':()=>`<p>These VLANs, subnets and policies are proposed teaching examples. They are not confirmed settings of the hotel network.</p>${btn(S.policy?'Turn example policy off':'Turn example policy on','policy')}<div class="grid wide">${VLANS.map(v=>card(`VLAN ${v[0]}: ${v[1]}`,`<p>${v[2]}<br>Example subnet: ${v[3]}<br>Policy: ${v[4]}<br>Status: ${S.policy?'enforced in simulation':'proposed, not enforced'}<br>Example members: ${IDS.filter(i=>vlan(i)===v[0]).join(', ')||'none in this topology'}</p>`)).join('')}</div>${card('Check communication',pick('va','From VLAN',VLANS.map(v=>v[0]))+pick('vb','To VLAN',VLANS.map(v=>v[0]))+`<p>${S.policy&&denied(+F.va,+F.vb)?'<b class="bad">Denied</b> by the example policy.':'<b class="ok">Permitted</b> by the policy now in effect.'}</p>`)}`,
'Device Monitor':()=>{const l=IDS.filter(i=>i.toLowerCase().includes(F.q.toLowerCase())&&(F.cat==='All'||N[i].type===F.cat)&&(F.st==='All'||word[state(i)]===F.st));return`<label>Search <input data-k="q" value="${F.q.replace(/"/g,'&quot;')}"></label>${pick('cat','Category',['All',...CATS])}${pick('st','Status',['All','Online','Degraded','Offline'])}${info()}<div class="card">${table(['Device','Category','Location','Status','Parent','Links up','Last event','Actions'],l.map(i=>[i,N[i].type,N[i].loc,`<span class="${state(i)}">${word[state(i)]}</span>`,N[i].type==='WAN'?'ASA0':N[i].type==='Firewall'?'Cloud links':N[i].type==='Core'?'ASA0':N[i].type==='Floor switch'?'Both core switches':adj(i)[0].o,adj(i).filter(a=>linkOK(a.e)).length,N[i].last,btn('Inspect','sel',i)+btn(N[i].up?'Fail':'Restore','toggle',i)+btn('Test','probe',i)]))}</div>`},
'Troubleshooting Lab':()=>`<div class="grid wide">${SCN.map((s,i)=>card(s[0],`<p>${s[1]}</p>${i===4?pick('link','Cable',E.filter(e=>!e.kind.includes('w')).map(e=>e.id)):''}${btn('Start scenario','scn',i)}`)).join('')}</div>${S.scn===null?'':card('Investigate: '+SCN[S.scn][0],`<p>Check: ${SCN[S.scn][2]}</p><label>Which component is at fault? <select data-k="guess">${opt(['Choose',...IDS,...E.map(e=>e.id),'Traffic load'],F.guess)}</select></label>${btn('Check diagnosis','guess')}<p>${S.answer}</p>${btn('Open incident response','page','Incident Response')}`)}${map()}`,
'Incident Response':()=>S.inc.length?S.inc.map(i=>card(`${i.id}: ${i.cat} at ${i.target}`,`<p><b class="${i.sev==='CRITICAL'?'bad':i.sev==='MEDIUM'?'warn':''}">${i.sev}</b>, detected ${i.time}, status: ${i.step===6?'Closed':'Open, '+STEPS[i.step]+' complete'}</p><p>Affected: ${i.affected.join(', ')||'no loss of service (an alternative path remains)'}<br>Possible cause: ${i.cause}<br>Recommended: ${i.kind==='load'?'Identify the traffic source and reduce load.':i.kind==='link'?'Inspect and reseat or replace the cable, then verify.':'Check power, ports and uplinks of '+i.target+', restore it, then verify.'}</p>${i.step===6?`<p>Summary: ${i.target} restored and verified.</p>`:btn('Next: '+STEPS[i.step+1],'adv',i.id)}<p>${i.line.join('<br>')}</p>`)).join(''):card('No incidents','<p>Fail a device or start a lab scenario to create one.</p>'),
Redundancy:()=>`<p>This shows logical path redundancy only. No routing, spanning tree or hardware failover protocol is modelled, so real switchover is not guaranteed.</p>${CORE.map(c=>btn((N[c].up?'Disable ':'Restore ')+c,'toggle',c)).join('')}${card('Before and after',table(['Floor switch','Both cores up','Now','Core uplinks available'],IDS.filter(i=>N[i].type==='Floor switch').map(f=>{const u=CORE.filter(c=>linkOK(adj(f).find(a=>a.o===c).e));return[f,'2 uplinks',service(f)?'<span class="ok">Path available</span>':'<span class="bad">Isolated</span>',u.join(', ')||'none']}))+`<p>Devices with service: ${IDS.length} of ${IDS.length} at baseline, ${served().length} now.</p>`)}${map()}`,
'Network Reports':()=>{const top=Object.entries(S.fails).sort((a,b)=>b[1]-a[1]).slice(0,5);return`${btn('Export CSV','export','csv')}${btn('Export printable HTML','export','html')}${card('Summary',table(['Measure','Value'],summary()))}${card('Most affected devices',table(['Device','Failures'],top))}${card('Test and packet results',table(['Time','Test','Result'],S.tests.map(t=>[t.t,t.type,t.res])))}${card('Event history',events(500))}`},
Settings:()=>card('Simulation',`<label>Speed <select data-k="speed">${opt([0.5,1,2,4],S.speed)}</select></label>${btn(S.anim?'Turn packet animation off':'Turn packet animation on','anim')}`)+card('Reset',btn('Reset network','reset','net')+btn('Reset all incidents','reset','inc')+btn('Clear event history','reset','log')+btn('Restore default state','reset','all'))};
const SCN=[['Access point failure','A guest on floors 1/2 reports no Wi-Fi.','AP status, its wired uplink, the floor switch, the tablet association.','node','Access Point0'],['Floor switch failure','Several devices on one floor group are offline.','What the affected PCs and APs have in common.','node','Floor-5/6'],['Core switch failure','A core switch stops responding.','Whether each floor still has its second uplink (see Redundancy).','node','Multilayer Switch1'],['Firewall failure','The hotel loses its external connection.','Cloud reachability and the device both clouds share.','node','ASA0'],['Cable disconnection','Pick a cable to disconnect.','Which devices changed status and which links are red.','link'],['Network congestion','Traffic surges and the network slows.','Latency and dropped packets on a test transmission.','load','Traffic load']];
const summary=()=>[['Simulation sessions (transmissions)',S.sessions],['Connectivity and packet results',S.tests.length],['Packets sent / received / dropped',[S.sent,S.recv,S.drop].join(' / ')],['Device failures',Object.values(S.fails).reduce((a,b)=>a+b,0)],['Resolved incidents',S.inc.filter(i=>i.step===6).length],['Unresolved incidents',S.inc.filter(i=>i.step<6).length],['Network health now / lowest',health()+'% / '+S.low+'%']];
const NAV=['Overview','Live Topology','Network Traffic','Packet Simulator','Connectivity Testing','VLAN Manager','Device Monitor','Troubleshooting Lab','Incident Response','Redundancy','Network Reports','Settings'];
const GROUPS=[['Workspace',['Overview','Live Topology','Device Monitor']],['Simulation',['Network Traffic','Packet Simulator','Connectivity Testing','VLAN Manager']],['Operations',['Troubleshooting Lab','Incident Response','Redundancy','Network Reports']],['Preferences',['Settings']]];
const DESCRIPTIONS={
 Overview:'Your hotel network at a glance.',
 'Live Topology':'Explore the full device map and its connections.',
 'Network Traffic':'Follow a simulated transmission across the map.',
 'Packet Simulator':'Configure and review a simulated packet journey.',
 'Connectivity Testing':'Review simulated connection test results.',
 'VLAN Manager':'Explore the proposed example network groups.',
 'Device Monitor':'Browse devices and their current simulation status.',
 'Troubleshooting Lab':'Work through guided simulation scenarios.',
 'Incident Response':'Review and resolve simulated incidents.',
 Redundancy:'Compare available paths across the network.',
 'Network Reports':'Review and export simulation results.',
 Settings:'Manage the workspace simulation.'
};
function render(){
 $('#nav').innerHTML=GROUPS.map(([title,pages])=>`<div class="nav-section"><div class="nav-group">${title}</div>${pages.map(p=>`<button class="${p===S.page?'on':''}" ${p===S.page?'aria-current="page"':''} data-a="page" data-v="${p}"><span class="nav-icon">${glyph(p)}</span>${p}</button>`).join('')}</div>`).join('');
 $('#crumb').textContent=S.page;
 $('#chip').textContent=`Simulation · ${health()}% health`;$('#chip').className='status-chip '+(health()>89?'ok':health()>59?'warn':'bad');
 $('#main').innerHTML=`<div class="page-heading"><h2>${S.page==='Overview'?'Network overview':S.page}</h2><p>${DESCRIPTIONS[S.page]}</p></div>`+PAGES[S.page]();draw();
}
function closeMenu(){document.body.classList.remove('nav-open');$('.menu-toggle').setAttribute('aria-expanded','false')}
/* ---------- actions ---------- */
function record(type,res,ids){S.tests.push({t:now(),type,res});log('Connectivity test completed: '+type+': '+res,ids);toast(res)}
function test(kind,a=F.src,b=F.dst){const p=path(a,b),ok=p&&!blocked(a,b),why=p?'Blocked by example policy':'Request timed out: no path';let res;
 if(kind==='Ping'){const got=ok?(S.load?3:4):0;S.sent+=4;S.recv+=got;S.drop+=4-got;res=`Sent 4, received ${got}, lost ${4-got}. ${ok?'Simulated '+latency(p).toFixed(1)+' ms':why}`}
 else if(kind==='Traceroute')res=ok?p.map((h,i)=>i+'. '+h).join(', '):why;
 else res=ok?'Connected via '+p.join(' → '):why+'. Down: '+([...IDS.filter(i=>!N[i].up),...E.filter(e=>!e.up).map(e=>e.id)].join(', ')||'nothing');
 S.tx=p?{src:a,dst:b,path:p,hop:0,t:0,n:0,count:1,ok:0,drop:0,done:kind!=='Traceroute'||!ok,paused:false,status:ok?'SUCCESS':'BLOCKED',proto:'ICMP',why:'',events:[],trace:true}:null;
 if(S.tx&&!S.tx.done){S.tx.status='Sending'}record(`${kind} ${a} → ${b}`,res,[a,b]);render()}
function download(name,text,type){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;a.click()}
/* Presentation-only welcome slides. These timers do not change simulation data. */
const Welcome=(()=>{
 const intro=$('#intro'),shell=$('.app-shell'),copy=$('#slide-copy');
 const title=$('#intro-title'),description=$('#intro-description'),launch=$('.explore-button');
 const loading=$('#intro-loading'),bar=$('#load-bar'),status=$('#load');
 const messages=['Initializing network infrastructure...','Establishing secure connections...',
  'Synchronizing network devices...','Verifying connectivity...','Network simulation ready.'];
 let timer=null,phase=0,closing=false,previous=null;
 function slide(n){
  phase=n;
  intro.dataset.phase=['welcome','connecting','ready'][n];
  $('#art-caption').textContent=['NETWORK VISUALIZATION','CONNECTION SEQUENCE','LAYERED NETWORK CONCEPT'][n];
  const titles=['WELCOME TO NIA<br><em>HOTEL DESIGN</em>','Connecting the<br><em>network layers</em>','Workspace<br><em>ready</em>'];
  const descriptions=['Intelligent connectivity. Seamless hospitality. One unified network.',
   'Watch the visual sequence bring the hotel network into view.',
   'Continue to the NIA Hotel Network Operations Center.'];
  title.innerHTML=titles[n];description.textContent=descriptions[n];
  launch.hidden=n!==0;loading.hidden=n===0;
  $('#slide-count').textContent='0'+(n+1)+' / 03';
  intro.querySelectorAll('.slide-segment').forEach((s,i)=>{
   s.classList.toggle('current',i===n);s.classList.toggle('complete',i<n);
  });
  intro.classList.remove('is-sliding');void copy.offsetWidth;intro.classList.add('is-sliding');
 }
 function open(initial=false){
  clearTimeout(timer);closing=false;previous=initial?null:document.activeElement;
  intro.hidden=false;intro.classList.remove('leaving');shell.inert=true;
  document.body.classList.add('intro-active');status.textContent='';bar.style.width='0%';slide(0);
  requestAnimationFrame(()=>intro.focus({preventScroll:true}));
 }
 function close(){
  if(closing||intro.hidden)return;
  closing=true;clearTimeout(timer);intro.classList.add('leaving');
  const finish=()=>{
   intro.hidden=true;shell.inert=false;document.body.classList.remove('intro-active');
   intro.classList.remove('leaving');closing=false;
   (previous&&previous.isConnected?previous:$('#main')).focus({preventScroll:true});
  };
  timer=setTimeout(finish,matchMedia('(prefers-reduced-motion: reduce)').matches?0:450);
 }
 function start(){
  if(phase!==0||closing)return;
  slide(1);intro.querySelector('.skip-intro').focus({preventScroll:true});
  let index=0;
  const next=()=>{
   status.textContent=messages[index];bar.style.width=((index+1)/messages.length*100)+'%';
   if(index===messages.length-1){slide(2);timer=setTimeout(close,1500);return}
   index++;timer=setTimeout(next,780);
  };
  next();
 }
 intro.addEventListener('keydown',e=>{
  if(e.key!=='Tab')return;
  const buttons=[...intro.querySelectorAll('button')].filter(b=>!b.hidden);
  if(!buttons.length)return;
  if(e.shiftKey&&(document.activeElement===buttons[0]||document.activeElement===intro)){e.preventDefault();buttons.at(-1).focus()}
  else if(!e.shiftKey&&document.activeElement===buttons.at(-1)){e.preventDefault();buttons[0].focus()}
 });
 return {open,start,close};
})();
const A={page:v=>{S.page=v;closeMenu();render();window.scrollTo(0,0)},sel:v=>{S.sel=v;render()},toggle:v=>setUp('node',v,!N[v].up),
 menu:()=>{const open=document.body.classList.toggle('nav-open');$('.menu-toggle').setAttribute('aria-expanded',String(open))},
 intro:()=>Welcome.open(),
 cable:v=>{const e=E.find(x=>x.id===v);if(confirm((e.up?'Disconnect ':'Reconnect ')+v+'?'))setUp('link',v,!e.up)},
 probe:v=>test('Connection',v,v==='CopyCloud0'?'ASA0':'CopyCloud0'),test:v=>test(v),
 wifi:()=>{const c=adj(F.ap).find(a=>a.e.kind);record(`Wireless ${F.ap} ↔ ${c.o}`,linkOK(c.e)?(path(c.o,'CopyCloud0')?'Associated, upstream path available':'Associated, but no upstream path'):'Not associated',[F.ap,c.o]);render()},
 send,pause:()=>{if(S.tx)S.tx.paused=true;showTx()},resume:()=>{if(S.tx)S.tx.paused=false;showTx()},
 stop:()=>{if(S.tx&&!S.tx.done){finish('STOPPED','Stopped by user.');render()}},clearTx:()=>{S.tx=null;render()},
 zoom:v=>{const f=+v,[x,y,w,h]=view;view=f?[x+w*(1-f)/2,y+h*(1-f)/2,w*f,h*f]:[0,0,1800,720];$('#map').setAttribute('viewBox',view.join(' '))},
 policy:()=>{S.policy=!S.policy;log('Example VLAN policy '+(S.policy?'enabled':'disabled'));render()},anim:()=>{S.anim=!S.anim;render()},adv:advance,
 scn:v=>{const s=SCN[v],kind=s[3],t=kind==='link'?F.link:s[4];if(kind==='load'?S.load:!(kind==='node'?N[t]:E.find(e=>e.id===t)).up)return toast('That fault is already active.');S.scn=+v;S.answer='';F.guess='Choose';kind==='load'?congest(true):setUp(kind,t,false)},
 guess:()=>{const s=SCN[S.scn],t=s[3]==='link'?F.link:s[4],ok=F.guess===t;S.answer=ok?'Correct. Work through the incident to restore and verify.':'Not this one. Compare the red and amber devices on the map.';record('Lab diagnosis: '+F.guess,ok?'Correct':'Incorrect',[]);render()},
 export:v=>{const rows=[['Section','Item','Value'],...summary().map(r=>['Summary',...r]),...Object.entries(S.fails).map(r=>['Failures',...r]),...S.inc.map(i=>['Incident',i.id+' '+i.target,i.sev+' '+(i.step===6?'closed':'open')]),...S.tests.map(t=>['Test',t.t+' '+t.type,t.res]),...S.log.map(l=>['Event',l.t,l.m])];
  if(v==='csv')download('nia-report.csv',rows.map(r=>r.map(c=>`"${String(c).replace(/"/g,'""')}"`).join(',')).join('\n'),'text/csv');
  else download('nia-report.html',`<meta charset="utf-8"><title>NIA report</title><h1>NIA Hotel Design simulation report</h1><table border="1" cellpadding="4">${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</table>`,'text/html')},
 reset:v=>{if(!confirm('This clears simulation data. Continue?'))return;
  if(v==='net'||v==='all'){IDS.forEach(i=>N[i].up=true);E.forEach(e=>e.up=true);S.load=false;S.tx=null;S.scn=null}
  if(v==='inc')S.inc=[];if(v==='log'){S.log=[];IDS.forEach(i=>N[i].last='No events yet')}
  if(v==='all'){S=fresh();IDS.forEach(i=>N[i].last='No events yet');view=[0,0,1800,720]}
  toast('Reset complete');render()},
 boot:()=>Welcome.start(),skip:()=>Welcome.close()};
document.addEventListener('click',e=>{if(drag&&drag.moved){drag=null;return}const t=e.target.closest('[data-a]');if(t)A[t.dataset.a](t.dataset.v);else if(document.body.classList.contains('nav-open')&&!e.target.closest('.sidebar'))closeMenu()});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){if(!$('#intro').hidden)A.skip();closeMenu()}
 const t=e.target.closest('svg [role="button"][data-a]');
 if(t&&(e.key==='Enter'||e.key===' ')){e.preventDefault();A[t.dataset.a](t.dataset.v)}
});
document.addEventListener('change',e=>{const k=e.target.dataset.k;if(!k)return;if(k==='speed')S.speed=+e.target.value;else F[k]=e.target.value;render()});
let drag=null;
document.addEventListener('pointerdown',e=>{const m=e.target.closest('#map');drag=m&&!m.classList.contains('mini')&&!(e.pointerType==='touch'&&matchMedia('(max-width: 800px)').matches)?{x:e.clientX,y:e.clientY,v:[...view],m,moved:false}:null});
document.addEventListener('pointermove',e=>{if(!drag||!e.buttons)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(Math.hypot(dx,dy)<6)return;drag.moved=true;const s=drag.v[2]/drag.m.clientWidth;view=[drag.v[0]-dx*s,drag.v[1]-dy*s,drag.v[2],drag.v[3]];drag.m.setAttribute('viewBox',view.join(' '))});
document.addEventListener('wheel',e=>{const m=e.target.closest('#map');if(m&&!m.classList.contains('mini')){e.preventDefault();A.zoom(e.deltaY<0?.9:1.1)}},{passive:false});
S=fresh();render();requestAnimationFrame(tick);Welcome.open(true);
