const $=id=>document.getElementById(id), modal=$('modal'), esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const paths={today:'M4 4h16v16H4z M8 2v4m8-4v4M4 9h16 M8 14l3 3 5-5',chart:'M4 20V12m7 8V4m7 16V8',gear:'M10 2h4l1 3 3 1 3 0 1 4-3 2 2 4-2 3-4-1-1 4h-4l-1-4-4 1-2-3 2-4-3-2 1-4 4 0 2-1z M15 12a3 3 0 1 0-6 0 3 3 0 1 0 6 0',target:'M21 12a9 9 0 1 1-9-9M17 12a5 5 0 1 1-5-5M12 12l9-9m-4 0v4h4',play:'M6 4l13 8-13 8z',plus:'M5 12h14M12 5v14',code:'M7 7l-5 5 5 5m10-10 5 5-5 5M14 4l-4 16',mic:'M9 5a3 3 0 0 1 6 0v7a3 3 0 0 1-6 0zM5 10v2a7 7 0 0 0 14 0v-2M12 19v3',book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5Q17 3 12 6v14',more:'M5 12h.3M12 12h.3M19 12h.3',check:'M4 12l5 5 11-11',close:'M6 6l12 12M6 18L18 6',sun:'M2 18h20M6 15a6 6 0 0 1 12 0M12 3v3M4 7l2 2m12 0 2-2M5 21h14',timer:'M20 14a8 8 0 1 1-16 0 8 8 0 1 1 16 0M10 2h4m-2 8v4l3 1M18 8l2-2'}
function icon(k){return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="'+(k==='play'?'currentColor':'none')+'" stroke="currentColor" stroke-width="'+(k==='more'?3:1.8)+'" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[k]+'"/></svg>'}
const button=(label,action,c='',name='')=>'<button type=button class="'+c+'" onclick="'+action+'" '+(name?'aria-label="'+esc(name)+'" title="'+esc(name)+'"':'')+'>'+label+'</button>'
const seeds=[
[['Explain two pointers','Walk through a sorted two-sum example aloud. Explain why moving each pointer works.','Draw [1, 3, 5, 8] and find a pair that sums to 9.'],['Trace a sliding window','Explain the longest substring without repeats. Trace each change to the window.','Write abba and mark the first repeat.'],['Test binary search','Trace lower bound and test two edge cases.','Write down one case with duplicate values.'],['Explain BFS','Trace a queue and explain why BFS finds shortest paths in an unweighted graph.','Draw four nodes and pick a starting node.'],['Review one old solution','Revisit one accepted solution and explain its time and space costs.','Open a recent submission and identify its main loop.']],
[['Practice your introduction','Speak for 60 seconds about yourself and a project. Repeat once with a clearer ending.','Say your name and one thing you built.'],['Tell a project story','Explain one difficult bug, what you tried and what worked.','Say one sentence about the bug.'],['Describe your day aloud','Use yesterday, today and tomorrow in three short answers.','Say what you did yesterday in the simple past.'],['Practice a listening recap','Listen to one minute of English and summarize it without notes.','Play 20 seconds and repeat one idea.']],
[['Review processes and threads','Compare what two threads share with what stays private. Write one example.','Name one thing threads share.'],['Test a booking conflict','Sketch a test with two requests for the last seat. Write the expected database state.','Write what should happen to the second request.'],['Trace a login request','Explain the path from the controller to a successful authenticated request in an app.','Open your login controller.'],['Explain deadlocks','Draw two threads competing for locks and show how ordering prevents a deadlock.','Draw two locks and two threads.']]]
const key='daystep.v1', day=(offset=0)=>{let d=new Date();d.setDate(d.getDate()+offset);return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}
let s={tasks:[],log:[],cue:'After breakfast',index:[0,0,0],suggest:true},progress=false
try{Object.assign(s,JSON.parse(localStorage.getItem(key)))}catch{}
function save(){try{localStorage.setItem(key,JSON.stringify(s))}catch{$('warn').textContent='Storage unavailable. Changes only last while this tab stays open.'}}
function rollover(){
 if(s.date===day())return
 s.back=s.date&&s.date<day(-1)
 s.date=day()
 s.tasks=s.tasks.filter(t=>!t.done)
 if(s.suggest)seeds.forEach((list,i)=>{
 if(s.tasks.some(t=>t.i===i))return
 let [title,note,tiny]=list[s.index[i]++%list.length]
 s.tasks.push({title,note,tiny,i,min:[15,10,20][i],tag:['DSA','English','Core CS & backend'][i]})
 })
 save()
}
function render(){
 rollover()
 $('nav').innerHTML=button(icon('today')+'Today','page(false)',progress?'':'active')+button(icon('chart')+'Progress','page(true)',progress?'active':'')
 $('settings').innerHTML=icon('gear')
 let d=new Date(),offset=(d.getDay()+6)%7,week=Array.from({length:7},(_,i)=>day(i-offset)),log=s.log.filter(l=>week.includes(l.date)),hits=new Set(log.map(l=>l.date)),mins=Math.round(log.reduce((a,b)=>a+(b.sec||0),0)/60)
 let summary='<section class=card><div class=row><h3>This week</h3><small>'+hits.size+' active day'+(hits.size===1?'':'s')+'</small></div><div class=days>'+week.map((v,i)=>'<div class=day title="'+v+'">'+'MTWTFSS'[i]+'<b class="'+(hits.has(v)?'hit ': '')+(v===day()?'now':'')+'">'+(hits.has(v)?icon('check'):+v.slice(-2))+'</b></div>').join('')+'</div><div class=stats><div><strong>'+log.filter(l=>l.done).length+'</strong><small>Tasks done</small></div><div><strong>'+mins+' min</strong><small>Focus time</small></div></div>'+button(icon('sun')+'<span>'+esc(s.cue)+', I’ll start one task.</span>','prefs()','cue')+'</section>'
 let t=s.tasks.find(x=>!x.done),i=s.tasks.indexOf(t),hour=d.getHours(),greet=s.back?'Welcome back':hour<12?'Good morning':hour<17?'Good afternoon':'Good evening'
 const parts=(s.displayName||'').split(/\s+/),first=parts[0]
 const initials=(parts.length>1?[first,parts.at(-1)]:[first]).map(word=>Array.from(word)[0]||'').join('').toUpperCase()
 if($('avatar'))$('avatar').textContent=initials||'D'
 let head='<div class="heading row"><h1>'+(progress?'Your progress':greet+(first?', '+esc(first):''))+'</h1><div class=date>'+icon('today')+d.toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric'})+'</div></div>'
 let hero='<section class=hero><div class=label>'+icon('target')+(s.run?'In progress':s.back?'Start again':'Current focus')+'</div><h2>'+esc(t?.title||(s.tasks.length?'All done for today':'Choose one small task'))+'</h2><p>'+esc(t?(s.run?.tiny?t.tiny:t.note)||'Start with the smallest part you can finish.':s.tasks.length?'You can stop here. Your work is saved.':'Pick something you can finish in a few minutes.')+'</p><div class=actions>'+(s.run?button(icon('play')+'Resume session','focusBox()','primary'):t?button(icon('play')+'Start focus · '+t.min+' min','start(false)','primary')+button('Just 2 minutes','start(true)','secondary'):button('+ Add task','edit(-1)','primary'))+'</div></section>'
 let plan='<section class=card><div class=row><h3>Today’s plan</h3>'+button(icon('plus')+'Add task','edit(-1)','add')+'</div>'+s.tasks.map((a,j)=>'<article class=task>'+button('<span>'+(a.done?icon('check'):'')+'</span>','toggle('+j+')','check '+(a.done?'done':''),(a.done?'Undo ':'Complete ')+a.title)+button('<span class="icon i'+a.i+'">'+icon(['code','mic','book','target'][a.i])+'</span><span><strong>'+esc(a.title)+'</strong><small>'+esc(a.tag)+' · '+a.min+' min</small></span>','selectTask('+j+')','title')+button(icon('more'),'edit('+j+')','more','Edit '+a.title)+'</article>').join('')+'</section>'
 let history='<section class=card><h3>Activity history</h3>'+(s.log.slice().reverse().map(l=>'<div class=log><small>'+l.date+' · '+(l.done?'Completed':duration(l.sec)+' focused')+'</small><div>'+esc(l.title)+'</div></div>').join('')||'<p class=muted style="margin-top:15px">Finish a task or save a focus session to see it here. A missed day never erases your work.</p>')+'</section>'
 $('app').innerHTML=head+(progress?'':hero)+'<div class=grid>'+(progress?history:plan)+summary+'</div><footer>Saved in this browser'+button('How it works','info()')+'</footer>'
}
function page(p){progress=p;render()}
function box(title,html){modal.innerHTML='<div class=row><h3>'+esc(title)+'</h3>'+button(icon('close'),'modal.close()','','Close')+'</div>'+html;if(!modal.open)modal.showModal()}
function info(){box('How Daystep works','<p>Pick a task by tapping its name. Choose two minutes when you feel stuck. Leave your phone out of reach and do just the first step.</p><p>When the timer ends, your time is saved. Tick the circle only when the task is done. A saved session or completed task counts as an active day.</p><p>Unfinished tasks stay put. Each morning, completed suggestions are replaced with another exercise from a rotating set. You can turn suggestions off in Settings.</p><p>Progress stays in this browser. Clearing site data removes it.</p>')}
function nameField(){
 return '<label>Display name (optional)<input id=visitorName maxlength=48 autocomplete="nickname" placeholder="Your name" value="'+esc(s.displayName)+'"></label>'
}
function rememberName(value){
 s.displayName=value.trim().replace(/\s+/g,' ')
 commit()
}
function welcome(){
 if(s.displayName!==undefined||s.run||modal.open)return
 box('Welcome to Daystep','<form><p>What should we call you?</p>'+nameField()+'<p class=muted>Your name and progress stay in this browser profile. You can change your name in Settings.</p><div class=actions><button class=primary>Continue</button>'+button('Skip','rememberName(String())','secondary')+'</div></form>')
 modal.querySelector('form').onsubmit=e=>{e.preventDefault();rememberName($('visitorName').value)}
 modal.onclose=()=>{modal.onclose=null;if(s.displayName===undefined){s.displayName='';save()}}
 $('visitorName').focus()
}
function prefs(){box('Settings','<form>'+nameField()+'<label>When will you start?<input id=cue maxlength=70 required value="'+esc(s.cue)+'"></label><p class=muted>Choose a reliable cue, like “After breakfast”.</p><label><input type=checkbox style="display:inline;width:auto" id=sug '+(s.suggest?'checked':'')+'> Refill placement exercises each day</label><button class=primary>Save settings</button></form>');modal.querySelector('form').onsubmit=e=>{e.preventDefault();s.cue=$('cue').value.trim()||'After breakfast';s.suggest=$('sug').checked;rememberName($('visitorName').value)}}
$('settings').onclick=prefs
function commit(){save();modal.close();render()}
function selectTask(i){if(s.run)return focusBox();if(s.tasks[i].done)return edit(i);s.tasks.unshift(...s.tasks.splice(i,1));progress=false;commit();window.scrollTo(0,0)}
function edit(i){
 let t=s.tasks[i]||{min:10,tag:'Personal',i:3}
 if(s.run&&(t?.done||t===s.tasks.find(x=>!x.done)))return focusBox()
 box(i<0?'Add task':'Edit task','<form><label>Task<input id=title required maxlength=75 value="'+esc(t.title)+'"></label><label>What counts as finished?<textarea id=note maxlength=200>'+esc(t.note)+'</textarea></label><label>First two minutes<input id=tiny maxlength=150 value="'+esc(t.tiny)+'"></label><div class=row><label>Category<input id=tag maxlength=30 value="'+esc(t.tag)+'"></label><label>Minutes<input id=min type=number min=1 max=180 required value="'+t.min+'"></label></div><div class=actions><button class=primary>Save task</button>'+(i<0?'':button('Remove','removeTask('+i+')','danger'))+'</div></form>')
 modal.querySelector('form').onsubmit=e=>{e.preventDefault();if(!$('title').value.trim())return $('title').focus();for(let f of ['title','note','tiny','tag'])t[f]=$(f).value.trim();t.min=+$('min').value;t.tag||='Personal';if(i<0)s.tasks.push(t);commit()}
}
function removeTask(i){box('Remove this task?','<p>'+esc(s.tasks[i].title)+'</p>'+button('Remove task','s.tasks.splice('+i+',1);commit()','danger'))}
function toggle(i){let t=s.tasks[i];if(s.run&&(t?.done||t===s.tasks.find(x=>!x.done)))return focusBox()
 if(t.done){s.log=s.log.filter(l=>l.id!==t.done);delete t.done}else{t.done=Date.now();s.log.push({id:t.done,title:t.title,done:true,date:day()})}commit()}
function start(tiny){let t=s.tasks.find(x=>!x.done),total=tiny?120:t.min*60;s.run={tiny,total,end:Date.now()+total*1000};save();render();focusBox()}
function left(){return s.run.end?Math.max(0,Math.ceil((s.run.end-Date.now())/1000)):s.run.left}
function duration(n){return String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0')}
function focusBox(){let t=s.tasks.find(x=>!x.done),r=s.run;if(!r)return
 box(r.tiny?'Two-minute start':'Focus session','<div class=center><p><strong>'+esc(t.title)+'</strong></p><p>'+esc(r.tiny?t.tiny||'Open what you need and do the first small step.':t.note)+'</p><div id=clock>'+duration(left())+'</div><div class=actions>'+button(r.end?'Pause':'Resume','pause()','secondary')+button('Task done','finish(true)','primary')+'</div><div class=actions>'+button('End session','finish(false)')+button('Discard','s.run=null;commit()','danger')+'</div></div>')}
function pause(){let r=s.run;if(r.end){r.left=left();r.end=null}else r.end=Date.now()+r.left*1000;save();focusBox()}
function finish(done,auto=false){
 let i=s.tasks.findIndex(x=>!x.done),t=s.tasks[i],sec=s.run.total-left()
 if(sec)s.log.push({title:t.title,sec,date:auto?new Date(s.run.end).toLocaleDateString("sv-SE"):day()})
 s.run=null;document.title='Daystep';if(done)return toggle(i);commit()
 if(auto){i=s.tasks.indexOf(t)};if(auto)box('Time saved','<p>'+duration(sec)+' focused on '+esc(t.title)+'. Did you finish the task?</p><div class=actions>'+button('Task done','toggle('+i+')','primary')+button('Keep for later','modal.close()','secondary')+button('Another session','start(false)')+'</div>')
}
function tick(){
 if(s.run){let n=left();document.title=duration(n)+' · Daystep';if(modal.open&&$('clock'))$('clock').textContent=duration(n);if(!n&&(!modal.open||$('clock')))finish(false,true)}
 else if(day()!==s.date&&!modal.open)render()
}
window.addEventListener('storage',e=>{if(e.key===key&&e.newValue){s=JSON.parse(e.newValue);modal.close();render()}})
render();tick();welcome();setInterval(tick,500)