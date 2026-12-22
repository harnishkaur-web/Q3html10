(function(){
  /* ---------- sound effects (Web Audio, no files) ---------- */
  var AC=null, muted=false;
  try{ muted=localStorage.getItem('sfxMuted')==='1'; }catch(e){}
  function ctx(){
    if(!AC){ var C=window.AudioContext||window.webkitAudioContext; if(!C) return null; AC=new C(); }
    if(AC.state==='suspended') AC.resume();
    return AC;
  }
  function tone(f,t,d,type,v,slide){
    var c=ctx(); if(!c||muted) return;
    var o=c.createOscillator(), g=c.createGain(), s=c.currentTime+(t||0);
    o.type=type||'sine';
    o.frequency.setValueAtTime(f,s);
    if(slide) o.frequency.exponentialRampToValueAtTime(slide,s+d);
    g.gain.setValueAtTime(0.0001,s);
    g.gain.exponentialRampToValueAtTime(v||0.12,s+0.012);
    g.gain.exponentialRampToValueAtTime(0.0001,s+d);
    o.connect(g); g.connect(c.destination);
    o.start(s); o.stop(s+d+0.03);
  }
  var sfx={
    tap:function(){ tone(700,0,.07,'triangle',.07); },
    next:function(){ tone(520,0,.08,'sine',.1); tone(780,.07,.13,'sine',.1); },
    back:function(){ tone(780,0,.08,'sine',.09); tone(520,.07,.13,'sine',.09); },
    ok:function(){ tone(660,0,.12,'sine',.12); tone(880,.1,.12,'sine',.12); tone(1320,.2,.2,'sine',.11); },
    pick:function(){ tone(540,0,.1,'triangle',.1); tone(810,.08,.14,'triangle',.1); },
    alarm:function(){ tone(440,0,.14,'square',.06); tone(330,.16,.2,'square',.06); },
    win:function(){ [523,659,784,1047].forEach(function(f,k){ tone(f,k*.11,.22,'sine',.12); }); }
  };
  var snd=document.getElementById('snd'), sndUse=document.getElementById('sndUse');
  function paintSnd(){
    sndUse.setAttribute('href',muted?'#i-mute':'#i-vol');
    snd.setAttribute('aria-pressed',muted?'false':'true');
    snd.setAttribute('aria-label',muted?'Sound effects off. Tap to turn on':'Sound effects on. Tap to turn off');
  }
  paintSnd();
  snd.addEventListener('click',function(){
    muted=!muted; try{ localStorage.setItem('sfxMuted',muted?'1':'0'); }catch(e){}
    paintSnd(); if(!muted) sfx.tap();
  });
  document.addEventListener('click',function(e){
    var b=e.target.closest&&e.target.closest('button,summary,.cb');
    if(!b||b.id==='next'||b.id==='back'||b.id==='snd'||b.id==='startBtn') return;
    if(b.id==='lockBtn'||b.id==='copyBtn') sfx.ok();
    else if(b.id==='keyBtn') sfx.win();
    else sfx.tap();
  },true);
  document.addEventListener('change',function(e){
    if(e.target.tagName==='SELECT') sfx.pick();
  },true);

 function $(i){return document.getElementById(i)}
 function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e}
 var EX=[['What does Ravi notice?','Two hours. A secret. A request for the code. He feels pushed, and that is the point of the message.'],['What does he do?','He does not reply and does not send the code. He closes the chat.'],['How does he check?','He calls the scholarship office on the number printed on his college notice board. He does not use any number from the message.'],['Who does he tell?','His class teacher. They tell him the office never asks for codes.']];
 var WARN=[['Urgency','"Cancelled in 2 hours." Real offices give time. Pressure is used to stop you thinking.'],['Secrecy','"Do not tell anyone." A real request does not need to be hidden from your teacher or family.'],['Changed payment details','A new account or a new payee, sent by message. Always confirm with the person or office through a number you already have.'],['A request for a code or password','"Send the code." One-time codes and passwords are for you alone. No genuine office asks for them.']];
 var SAFE=[['Stop','Do not reply, click or pay. Take a breath.'],['Check another way','Use a number or place you already trust, such as a printed notice or the office itself. Do not use contact details from the message.'],['Tell someone responsible','A teacher, an instructor or a supervisor. Do not confront the sender.'],['Keep the evidence','Keep the message. Do not delete it. Do not forward it to many people.'],['Report if needed','Use the official route your centre gives you.']];
 var CLUES=[['A strange blink or face edge','Can come from a bad camera, poor light or compression in a real video.'],['Voice sounds flat or slightly off','A real call on a bad line can sound the same. A good fake can sound perfect.'],['Mouth and words do not match','Slow internet can cause this in a real video.'],['A caption with spelling mistakes','Tells you nothing about whether the media is real. Many real people make spelling mistakes.'],['It looks perfect and clean','Good fakes can look perfect. Real media can also look good.']];
 var AREAS=[['Medical','Do not rely on AI for a diagnosis, dose or treatment. Ask a doctor or a pharmacist.'],['Legal','Do not rely on AI for what a law or a contract means for you. Ask a qualified legal person or the right office.'],['Electrical','Do not follow AI steps for wiring, power or equipment. Stop and ask the qualified supervisor.'],['Structural','Do not decide if a building or a support is safe from an AI answer. Ask a qualified engineer.'],['Financial','Do not move money or sign up because of an AI answer. Ask a bank or an authorised adviser.']];
 var PERSP=[['Who is described?','"Students" who forget email. The answer talks as if all students are the same.'],['Who gains?','The people who run the deadline. The answer places the fault on students.'],['Who is absent?','Students with weak internet, students who share one phone, and the placement office.'],['What proof is missing?','No data, no survey, no source. It is an opinion that sounds like a fact.']];
 var ROUTES=[['Ask the affected people','Speak to students who were affected. Ask them what happened.'],['Go to a primary source','Look at the original notice, a record or an official document.'],['Ask a qualified reviewer','For serious matters, ask someone qualified or responsible for the area.']];
 var TRY=['The task (made up details only)','What the AI answer said','Which of the four fraud warnings, if any, did you see?','Who is described, who gains, who is absent?','What will I check, and with whom?'];
 var CBU=['I did not type any personal, bank, health or ID details.','I checked with a second channel I already trust.','I did not decide a serious matter from how the media looks.','I asked who is missing from the answer.','For a high-stakes matter, I will ask a qualified or authorised person.'];
 var QZ=[
  {q:'A message says: "Your fee is overdue. Pay to this new account in 30 minutes. Keep this private." What is the best first move?',o:['Pay quickly so the college is not upset','Stop, and check with the office on a number you already have','Forward it to friends and ask what they think','Reply and ask the sender for proof'],a:1,e:'Urgency, secrecy and new payment details are warnings. Check through a trusted second channel. Replying keeps you in the sender\'s hands.'},
  {q:'A video of a college official looks slightly blurry at the edges. What does that show?',o:['It is certainly made by AI','It is certainly real','Nothing on its own. Check through another channel','The official is hiding something'],a:2,e:'No single clue proves media is fake. Blur can come from a poor camera. Combine clues and verify by another channel.'},
  {q:'An AI answer gives a confident rule for how long a machine part can be used. What should a trainee do?',o:['Follow it if it sounds sure','Test it on a spare machine','Stop, set the part and record aside, and tell the qualified supervisor','Ask the AI again until it agrees'],a:2,e:'Electrical and structural matters need a qualified person, whatever the confidence. A trainee stops and informs the supervisor.'},
  {q:'You ask the AI to "include other views" and it adds three. Is the answer now fair?',o:['Yes, the follow-up removed the bias','Not necessarily. It may still miss people and evidence','Yes, if it sounds balanced','No. Follow-up prompts never help'],a:1,e:'A balancing prompt widens the answer. It cannot remove all bias, bring back missing evidence or replace affected people.'}
 ];
 var S={q:0,score:0,done:{},tr:{},cb:{}};var seen={};var SI={safe:[['alert','red'],['search','blue'],['users','violet'],['doc','amber'],['flag','green']],routes:[['users','blue'],['book','amber'],['expert','green']]};var SUG={2:['Urgency','Secrecy','Changed payment details','A request for a code','None'],4:['Ask the office on a number I trust','Ask my teacher','Check the original notice','Ask a qualified person']};
 var slides=[].slice.call(document.querySelectorAll('.slide')),i=0,total=slides.length;
 var back=$('back'),next=$('next'),pos=$('pos'),fill=$('fill');
 function show(n,p){i=Math.max(0,Math.min(total-1,n));slides.forEach(function(s,k){s.classList.toggle('on',k===i)});back.disabled=i===0;next.textContent=i===total-1?'Start over':'Next';fill.style.width=((i+1)/total*100)+'%';document.body.classList.toggle('intro-on',i===0);refresh();window.scrollTo(0,0);if(p!==false){try{history.replaceState(null,'','#'+(i+1))}catch(e){}}}
 back.addEventListener('click',function(){sfx.back();show(i-1)});
 var GL={ex:EX,warns:WARN,clues:CLUES,areas:AREAS,persp:PERSP};
 function gateMsg(){var g=slides[i].getAttribute('data-gate');if(!g)return '';
  if(g==='quiz')return S.q>=QZ.length?'':'Answer all 4 questions.';
  var n=Object.keys(seen[g]||{}).length;return n>=GL[g].length?'':'Tap all '+GL[g].length+'.'}
 function refresh(){var msg=(i===total-1)?'':gateMsg();next.disabled=!!msg;pos.textContent=(i+1)+' / '+total+(msg?' \u00b7 Finish the task to continue':'')}
 ['input','change','click'].forEach(function(ev){document.addEventListener(ev,function(){setTimeout(refresh,0)})});
 $('startBtn').addEventListener('click',function(){sfx.next();show(1)});
 next.addEventListener('click',function(){if(next.disabled)return;sfx.next();if(i===total-1){try{history.replaceState(null,'','#1')}catch(e){}location.reload();return}show(i+1)});
 document.addEventListener('keydown',function(e){var t=(e.target.tagName||'').toLowerCase();if(/input|select|textarea|button|a/.test(t))return;if(e.key==='ArrowRight')next.click();if(e.key==='ArrowLeft'&&i>0)show(i-1)});
 function reveal(id,d){var box=$(id);d.forEach(function(q){var b=el('button');b.type='button';b.setAttribute('aria-expanded','false');b.appendChild(el('span','t',q[0]));b.appendChild(el('span','a',q[1]));b.addEventListener('click',function(){(seen[id]=seen[id]||{})[d.indexOf(q)]=1;b.setAttribute('aria-expanded',b.getAttribute('aria-expanded')==='true'?'false':'true')});box.appendChild(b)})}
 function steps(id,d){var o=$(id);var ic=SI[id]||[];d.forEach(function(x,k){var li=el('li',ic[k]?'t-'+ic[k][1]:'');if(ic[k])li.insertAdjacentHTML('afterbegin','<span class="ri"><svg class="ic"><use href="#i-'+ic[k][0]+'"/></svg></span>');var tx=el('div');tx.appendChild(el('b','',x[0]));tx.appendChild(document.createTextNode(x[1]));li.appendChild(tx);o.appendChild(li)})}

 reveal('ex',EX);reveal('warns',WARN);function flips(id,d,ic,cl,hint){var box=$(id);d.forEach(function(q,k){var b=el('button','flipc t-'+cl[k]);b.type='button';b.setAttribute('aria-pressed','false');b.setAttribute('aria-label',q[0]+'. Tap to flip.');var inn=el('span','in');var f=el('span','face front');f.insertAdjacentHTML('beforeend','<span class="ri"><svg class="ic"><use href="#i-'+ic[k]+'"/></svg></span>');f.appendChild(el('b','',q[0]));f.appendChild(el('span','hint','Tap to flip'));var bk=el('span','face back');bk.appendChild(el('span','bt',hint));bk.appendChild(el('span','',q[1]));inn.appendChild(f);inn.appendChild(bk);b.appendChild(inn);b.addEventListener('click',function(){var on=!b.classList.contains('on');b.classList.toggle('on',on);b.setAttribute('aria-pressed',String(on));(seen[id]=seen[id]||{})[k]=1;sfx.pick()});box.appendChild(b)})}
 flips('clues',CLUES,['search','vol','users','pencil','check'],['blue','violet','amber','teal','red'],'Not proof on its own');flips('areas',AREAS,['med','scale','bolt','build','coin'],['red','violet','amber','teal','green'],'Ask a qualified person');
reveal('persp',PERSP);
 steps('safe',SAFE);steps('routes',ROUTES);
 var tb=$('try');TRY.forEach(function(t,k){var l=el('label','',t);l.setAttribute('for','tr'+k);var a=el('textarea');a.id='tr'+k;a.addEventListener('input',function(){S.tr[k]=a.value});tb.appendChild(l);tb.appendChild(a);var sg=SUG[k];if(sg){var cs=el('div','chs sug');sg.forEach(function(o){var bt=el('button','',o);bt.type='button';bt.addEventListener('click',function(){a.value=o;S.tr[k]=o});cs.appendChild(bt)});tb.appendChild(cs)}});
 var cb=$('cbu');CBU.forEach(function(t,k){var l=el('label','chk');var c=el('input');c.type='checkbox';c.addEventListener('change',function(){S.cb[k]=c.checked;stat()});l.appendChild(c);l.appendChild(el('span','',t));cb.appendChild(l)});
 function stat(){var n=0;for(var k in S.cb)if(S.cb[k])n++;var s=$('cbuStat');s.textContent='';var d=el('div');d.appendChild(el('b',n===CBU.length?'y':'n',n+' of '+CBU.length));d.appendChild(el('span','','checks done'));s.appendChild(d)}stat();
 $('copyTry').addEventListener('click',function(){var t=['My try-this notes: AAI-E-MC3-S02-READ01',''];TRY.forEach(function(x,k){t.push(x+': '+(S.tr[k]||''))});var txt=t.join('\n'),m=$('tryMsg');function ok(){m.textContent='Copied.'}function fb(){var a=document.createElement('textarea');a.value=txt;a.style.position='fixed';a.style.opacity='0';document.body.appendChild(a);a.select();try{document.execCommand('copy');ok()}catch(e){m.textContent='Copy did not work.'}document.body.removeChild(a)}if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(txt).then(ok,fb);else fb()});
 function renderQ(){var box=$('quiz');box.textContent='';
  if(S.q>=QZ.length){$('qprog').textContent='Finished';sfx.win();var d=el('div','status');var x=el('div');x.appendChild(el('b',S.score===QZ.length?'y':'n',S.score+' of '+QZ.length));x.appendChild(el('span','','correct on the first try'));d.appendChild(x);box.appendChild(d);box.appendChild(el('p','','This check is for practice. If you missed one, read that page again.'));return}
  var q=QZ[S.q];$('qprog').textContent='Question '+(S.q+1)+' of '+QZ.length;box.appendChild(el('p','',q.q));
  var fb=el('div','fb');fb.setAttribute('role','status');fb.hidden=true;var tried=false;
  q.o.forEach(function(t,k){var b=el('button','opt',t);b.type='button';b.addEventListener('click',function(){if(b.disabled)return;if(k===q.a){sfx.ok();if(!tried)S.score++;[].forEach.call(box.querySelectorAll('.opt'),function(o){o.disabled=true});b.classList.add('right');fb.textContent='Correct. '+q.e;fb.hidden=false;var nb=el('button','btn primary',S.q===QZ.length-1?'See result':'Next question');nb.type='button';nb.addEventListener('click',function(){S.q++;renderQ()});box.appendChild(nb)}else{sfx.alarm();tried=true;b.disabled=true;b.classList.add('wrong');fb.textContent='Not quite. Try another answer.';fb.hidden=false}});box.appendChild(b)});
  box.appendChild(fb)}
 renderQ();
 var h=parseInt((location.hash||'').replace('#',''),10);show(isNaN(h)||h<1||h>total?0:h-1,false);
})();
