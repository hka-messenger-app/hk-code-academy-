
const B=[
{n:'HTML',c:'#e4572e',run:'html',ch:[
['HTML কী','HTML দিয়ে ওয়েবপেজের কাঠামো বানানো হয়। ট্যাগ সাধারণত জোড়ায় থাকে: শুরু ও শেষ।','<h1>আমার প্রথম পেজ</h1>\n<p>আমি কোডিং শিখছি।</p>'],
['লিংক ও তালিকা','a ট্যাগে লিংক হয়। ul হলো তালিকা, আর li তালিকার একেকটি আইটেম।','<ul>\n  <li>HTML</li>\n  <li>CSS</li>\n</ul>\n<a href="#">একটি লিংক</a>'],
['বাটন ও ইনপুট','input দিয়ে ব্যবহারকারীর লেখা নেওয়া হয়, button দিয়ে ক্লিক।','<input placeholder="আপনার নাম">\n<button>জমা দিন</button>']]},
{n:'CSS',c:'#1d6fd8',run:'html',ch:[
['রং ও লেখা','CSS পেজ সাজায়। color লেখার রং, font-size লেখার আকার ঠিক করে।','<style>\n  h1 { color: blue; font-size: 30px; }\n</style>\n<h1>রঙিন লেখা</h1>'],
['বক্স','padding ভেতরের ফাঁকা জায়গা, margin বাইরের ফাঁকা জায়গা, border হলো সীমারেখা।','<style>\n  div { padding: 20px; margin: 10px; border: 3px solid green; border-radius: 12px; }\n</style>\n<div>একটি বক্স</div>']]},
{n:'JavaScript',c:'#d99a00',run:'js',ch:[
['ভ্যারিয়েবল','ভ্যারিয়েবল হলো তথ্য রাখার নামওয়ালা বাক্স। let দিয়ে বানানো যায়।','let name = "রাফি";\nlet age = 20;\nconsole.log(name, age);'],
['শর্ত (if)','শর্ত সত্য হলে এক কাজ, না হলে অন্য কাজ।','let mark = 45;\nif (mark >= 33) {\n  console.log("পাস");\n} else {\n  console.log("আবার চেষ্টা করো");\n}'],
['লুপ ও ফাংশন','লুপ একই কাজ বারবার করে। ফাংশন হলো নাম দেওয়া কিছু কোড।','function hello(i) {\n  console.log("হ্যালো " + i);\n}\nfor (let i = 1; i <= 3; i++) hello(i);']]},
{n:'Python',c:'#2a9d6f',ch:[
['প্রথম প্রোগ্রাম','Python সহজে পড়া যায়। print() দিয়ে কিছু দেখানো হয়।','print("Hello, World!")\nname = "রাফি"\nprint(name)'],
['শর্ত ও লুপ','Python-এ কোডের আগের ফাঁকা জায়গা (indent) খুব গুরুত্বপূর্ণ।','for i in range(1, 6):\n    if i % 2 == 0:\n        print(i, "জোড়")']]}];

const J=(n,c,code)=>({n,c,ch:[['প্রথম প্রোগ্রাম','স্ক্রিনে লেখা দেখানোর সবচেয়ে সহজ প্রোগ্রাম।',code]]});
B.push(J('Java','#b0413e','public class Main {\n  public static void main(String[] args) {\n    System.out.println("Hello, HK!");\n  }\n}'),J('C++','#2456a6','#include <iostream>\nint main() {\n  std::cout << "Hello, HK!";\n}'));
const L=['<>','#','JS','Py','Jv','C++'];
let S={d:{},p:0,m:[]};try{S=Object.assign(S,JSON.parse(localStorage.getItem('hkca')))}catch(e){}
const save=()=>{try{localStorage.setItem('hkca',JSON.stringify(S))}catch(e){}};
const logo='logo.jpg';
const app=document.getElementById('app'),nav=document.getElementById('nav'),$=s=>app.querySelector(s);
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
const total=()=>B.reduce((a,b)=>a+b.ch.length,0),count=()=>Object.keys(S.d).length,pct=()=>Math.round(count()/total()*100);
const icon=i=>`<span class="ic" style="--c:${B[i].c}">${L[i].replace('<','&lt;')}</span>`;
function show(title,html,tab){scrollTo(0,0);app.innerHTML=(title?`<header><button data-go="home()">←</button>${title}</header>`:'')+html;
nav.hidden=tab===false;nav.innerHTML=[['🏠','Home','home'],['📚','Library','lib'],['❓','Quiz','quiz'],['📊','Progress','prog'],['☰','More','prof']].map(x=>`<button class="${tab===x[2]?'on':''}" data-go="${x[2]}()">${x[0]}<br>${x[1]}</button>`).join('')}
document.onclick=e=>{const t=e.target.closest('[data-go]');if(t)Function(t.dataset.go)()};
const stat=(i,v,l)=>`<button>${i}<b>${v}</b>${l}</button>`;
function splash(){show('',`<div class="mid"><img src="${logo}" alt="HK Code Academy"><p><i>Learn Coding, Build Your Future.</i></p><div class="spin"></div>Loading...</div>`,false);setTimeout(home,1800)}
function home(){show('',`<header>👨‍💻 <span>Hello, Developer! 👋<br><small>Keep learning, keep growing...</small></span></header><div class="g">${stat('📖',B.length,'Courses')+stat('🏆',pct()+'%','Progress')+stat('⭐',S.p,'Points')}</div><div class="hero">Learn Coding<br>From Beginner<br>to Advanced<br><button class="cta" data-go="course(0)">Start Learning →</button></div><h3>Our Courses</h3><div class="g">${B.map((b,i)=>`<button data-go="course(${i})">${icon(i)}${b.n}</button>`).join('')}</div><button class="w" data-go="editor()">💻 Code Editor</button>`,'home')}
function course(i){show(B[i].n+' Course',`<div class="hero mid">${icon(i)}<br>Learn ${B[i].n} Step by Step</div>`+B[i].ch.map((c,j)=>`<button class="w" data-go="lesson(${i},${j})">${S.d[i+'-'+j]?'✅':'▶️'} ${j+1}. ${c[0]}</button>`).join(''))}
function lesson(i,j){const c=B[i].ch[j];show(c[0],`<p>${c[1]}</p><pre>${esc(c[2])}</pre>${B[i].run?`<button class="w run" data-go="editor(B[${i}].ch[${j}][2],'${B[i].run}')">Code Editor-এ চালান ▶</button>`:''}<button class="w cta" data-go="finish(${i},${j})">পড়া শেষ</button>`)}
function finish(i,j){const k=i+'-'+j;if(!S.d[k]){S.d[k]=1;S.p+=20;save()}course(i)}
function editor(code='<h1>Hello, HK!</h1>\n<p>Welcome to HK Code Academy.</p>',mode='html'){show('Code Editor',`<textarea spellcheck="false">${esc(code)}</textarea><div class="g two"><button class="run" id="r">Run ▶</button><button id="x">Clear</button></div><h4>Preview</h4><iframe sandbox="allow-scripts" title="Preview"></iframe><small>HTML-এর ভেতরে &lt;style&gt; ও &lt;script&gt; দিয়ে CSS ও JS লিখুন।</small>`);
$('#r').onclick=()=>{let v=$('textarea').value;if(mode==='js')v='<pre></pre><script>console.log=(...a)=>document.querySelector("pre").textContent+=a.join(" ")+"\\n";<\/script><script>'+v+'<\/script>';$('iframe').srcdoc='<meta charset="utf-8">'+v};
$('#x').onclick=()=>$('textarea').value=''}
function lib(){show('Books Library',B.map((b,i)=>`<button class="w" data-go="course(${i})">${icon(i)}${b.n} Book</button>`).join(''),'lib')}
const Q=[['HTML-এ লিংকের ট্যাগ কোনটি?','a','link','href'],['লেখার রং বদলায় কোনটি?','color','font','paint'],['JavaScript-এ ভ্যারিয়েবল বানায় কোনটি?','let','var_new','make'],['Python-এ কিছু দেখায় কোনটি?','print()','echo()','show()'],['তালিকার আইটেমের ট্যাগ কোনটি?','li','ul','item'],['বক্সের ভেতরের ফাঁকা জায়গা কোনটি?','padding','margin','border']];
function quiz(){show('Quiz',`<div class="mid"><h1>🏆<br>Coding Quiz</h1><p>Test Your Knowledge</p><p>Total Questions: ${Q.length}</p></div><button class="w cta" data-go="ask(0,0)">Start Quiz ▶</button>`,'quiz')}
function ask(n,s){if(n===Q.length){S.p+=s*10;save();return show('Quiz',`<div class="mid"><h1>🎉 ${s}/${Q.length}</h1></div><button class="w cta" data-go="quiz()">আবার দিন</button>`,'quiz')}
const q=Q[n];show('Question '+(n+1),`<h3>${q[0]}</h3>`+q.slice(1).map((o,k)=>`<button class="w" data-go="ask(${n+1},${s+(k?0:1)})">${o}</button>`).sort(()=>Math.random()-.5).join(''),'quiz')}
function prog(){const p=pct();show('My Progress',`<div class="ring" style="background:conic-gradient(#00f0a8 ${p}%,#14214a 0)"><span>${p}%</span></div><p class="mid">Overall Progress</p><div class="g two">${stat('📖',total(),'Lessons')+stat('✅',count(),'Completed')+stat('⭐',S.p,'Points')+stat('📚',B.length,'Courses')}</div>`,'prog')}
function prof(){show('Profile',`<div class="mid"><h1>👨‍💻</h1><h2>HK Ahmmed</h2>Code Learner<br>⭐ Beginner</div>`+[['📊 My Progress','prog()'],['📚 Books','lib()'],['💻 Code Editor','editor()'],['ℹ️ About App','about()']].map(x=>`<button class="w" data-go="${x[1]}">${x[0]}</button>`).join('')+'<button class="w out" data-go="splash()">Logout</button>','prof')}
function about(){show('About App','<p>HK Code Academy: Learn Coding, Build Your Future.</p>','prof')}
const more=(n,a)=>B.find(b=>b.n===n).ch.push(...a);
more('Java',[['ভ্যারিয়েবল','Java-তে ভ্যারিয়েবলের ধরন লিখতে হয়, যেমন int ও String।','int age = 20;\nString name = "HK";\nSystem.out.println(name + " " + age);'],['লুপ','for লুপ একই কাজ বারবার করে।','for (int i = 1; i <= 3; i++) {\n  System.out.println(i);\n}']]);
more('C++',[['ভ্যারিয়েবল','int দিয়ে পূর্ণ সংখ্যা রাখা হয়।','int age = 20;\nstd::cout << age;'],['লুপ','for লুপ দিয়ে বারবার কাজ করানো যায়।','for (int i = 1; i <= 3; i++) {\n  std::cout << i;\n}']]);
S=Object.assign({b:[],dl:[],name:'',lang:'en',big:false,days:{}},S);
const BN={'Home':'হোম','Library':'লাইব্রেরি','Quiz':'কুইজ','Progress':'অগ্রগতি','More':'আরও','Our Courses':'আমাদের কোর্স','Courses':'কোর্স','Points':'পয়েন্ট','Lessons':'অধ্যায়','Completed':'শেষ','Day Streak':'টানা দিন','Profile':'প্রোফাইল','My Progress':'আমার অগ্রগতি','Bookmarks':'বুকমার্ক','Downloads':'ডাউনলোড','Settings':'সেটিংস','Change Language':'ভাষা পরিবর্তন','About App':'অ্যাপ সম্পর্কে','Logout':'লগআউট','Books Library':'বই লাইব্রেরি','Start Quiz ▶':'কুইজ শুরু ▶','Start Learning →':'শেখা শুরু →','Overall Progress':'মোট অগ্রগতি','Your Learning Journey':'আপনার শেখার যাত্রা','Code Editor':'কোড এডিটর','Code Learner':'কোড শিক্ষার্থী'};
const raw=show;
show=(t,h,tab)=>{raw(t,h,tab);document.body.style.zoom=S.big?1.15:1;if(S.lang==='bn')for(const root of [app,nav]){const w=document.createTreeWalker(root,4);let n;while(n=w.nextNode()){const k=n.textContent.trim();if(BN[k])n.textContent=n.textContent.replace(k,BN[k])}}};
const day=d=>d.toLocaleDateString('en-CA');
const last7=()=>[6,5,4,3,2,1,0].map(k=>{const d=new Date();d.setDate(d.getDate()-k);return d});
const streak=()=>{let n=0,d=new Date();if(!S.days[day(d)])d.setDate(d.getDate()-1);while(S.days[day(d)]){n++;d.setDate(d.getDate()-1)}return n};
finish=(i,j)=>{const k=i+'-'+j;if(!S.d[k]){S.d[k]=1;S.p+=20;const t=day(new Date());S.days[t]=(S.days[t]||0)+1;save()}course(i)};
const flip=(a,k)=>{const x=S[a].indexOf(k);x<0?S[a].push(k):S[a].splice(x,1);save()};
const les=lesson;
lesson=(i,j)=>{les(i,j);const k=i+'-'+j;app.querySelector('header').insertAdjacentHTML('beforeend',`<button data-go="flip('b','${k}');lesson(${i},${j})" aria-label="Bookmark">${S.b.includes(k)?'🔖':'📑'}</button>`)};
let cat='All';
lib=()=>{const C={All:[0,1,2,3,4,5],Web:[0,1,2],Programming:[2,3,4,5]};show('Books Library',`<input id="q" placeholder="🔍 Search" style="width:100%;padding:10px;border-radius:10px"><p>${Object.keys(C).map(c=>`<button class="${c===cat?'cta':''}" data-go="cat='${c}';lib()">${c}</button> `).join('')}</p>`+C[cat].map(i=>`<div class="bk" style="display:flex;gap:6px"><button class="w" data-go="course(${i})">${icon(i)}${B[i].n} Book</button><button style="margin:8px 0" data-go="flip('dl',${i});lib()" aria-label="Download">${S.dl.includes(i)?'✅':'⬇️'}</button></div>`).join(''),'lib');$('#q').oninput=e=>app.querySelectorAll('.bk').forEach(x=>x.hidden=!x.textContent.toLowerCase().includes(e.target.value.toLowerCase()))};
prog=()=>{const p=pct(),m=Math.max(1,...last7().map(d=>S.days[day(d)]||0));show('My Progress',`<div class="ring" style="background:conic-gradient(#00f0a8 ${p}%,#14214a 0)"><span>${p}%</span></div><p class="mid">Overall Progress</p><div class="g two">${stat('📖',total(),'Lessons')+stat('✅',count(),'Completed')+stat('⭐',S.p,'Points')+stat('🔥',streak(),'Day Streak')}</div><h4>Your Learning Journey</h4><div style="display:flex;gap:8px;align-items:flex-end;height:120px">${last7().map(d=>`<div style="flex:1;text-align:center;font-size:11px"><div style="height:${4+(S.days[day(d)]||0)/m*85}px;background:#00f0a8;border-radius:4px"></div>${d.toLocaleDateString('en',{weekday:'short'})}</div>`).join('')}</div>`,'prog')};
const list=(t,items)=>show(t,items.join('')||'<p class="mid">এখনো কিছু নেই।</p>','prof');
function marks(){list('Bookmarks',S.b.map(k=>{const[i,j]=k.split('-');return`<button class="w" data-go="lesson(${i},${j})">🔖 ${B[i].n}: ${B[i].ch[j][0]}</button>`}))}
function downs(){list('Downloads',S.dl.map(i=>`<button class="w" data-go="course(${i})">${icon(i)}${B[i].n} Book</button>`))}
function settings(){show('Settings',`<button class="w" data-go="S.big=!S.big;save();settings()">🔠 বড় লেখা: ${S.big?'চালু':'বন্ধ'}</button><button class="w" id="z">🗑️ অগ্রগতি মুছুন</button>`,'prof');$('#z').onclick=e=>{if(e.target.dataset.sure){Object.assign(S,{d:{},p:0,days:{},b:[],dl:[]});save();home()}else{e.target.dataset.sure=1;e.target.textContent='নিশ্চিত? আবার চাপুন'}}}
function login(){show('',`<div class="mid"><h1>HK Code Academy</h1><p>আপনার নাম লিখুন</p><input id="n" value="HK Ahmmed" style="width:100%;padding:12px;border-radius:10px"></div><button class="w cta" id="go">Login</button>`,false);$('#go').onclick=()=>{S.name=$('#n').value.trim()||'Developer';save();home()}}
splash=()=>{show('',`<div class="mid"><img src="${logo}" alt="HK Code Academy"><p><i>Learn Coding, Build Your Future.</i></p><div class="spin"></div>Loading...</div>`,false);setTimeout(()=>S.name?home():login(),1800)};
prof=()=>show('Profile',`<div class="mid"><h1>👨‍💻</h1><h2>${esc(S.name)}</h2>Code Learner<br>⭐ Beginner</div>`+[['📊','My Progress','prog()'],['🔖','Bookmarks','marks()'],['⬇️','Downloads','downs()'],['⚙️','Settings','settings()'],['🌐','Change Language',"S.lang=S.lang==='en'?'bn':'en';save();prof()"],['ℹ️','About App','about()']].map(x=>`<button class="w" data-go="${x[2]}">${x[0]} <span>${x[1]}</span></button>`).join('')+'<button class="w out" data-go="S.name=\'\';save();login()">Logout</button>','prof');
const oldLib=lib;
lib=()=>{oldLib();app.insertAdjacentHTML('beforeend','<h3>ফ্রি বাংলা বই (অনলাইনে পড়ুন)</h3>'+[['কম্পিউটার প্রোগ্রামিং','তামিম শাহরিয়ার সুবিন','http://cpbook.subeen.com/2011/08/blog-post.html'],['হুকুশ পাকুশের প্রোগ্রামিং শিক্ষা','ইকরাম মাহমুদ','https://hukush-pakush.com/chap1'],['বাংলা প্রোগ্রামিং রিসোর্স','ওপেন সোর্স তালিকা','https://github.com/me-shaon/bangla-programming-resources']].map(x=>`<a href="${x[2]}" target="_blank" rel="noopener" style="display:block;color:#fff;background:#101a38;border:1px solid #24335f;border-radius:12px;padding:10px;margin:8px 0;text-decoration:none">📘 ${x[0]}<br><small>${x[1]}</small></a>`).join(''))};
({index:splash,login:login,home:home,course:()=>course(0),editor:()=>editor(),library:()=>lib(),quiz:()=>quiz(),progress:()=>prog(),profile:()=>prof()})[window.PAGE||"index"]();
