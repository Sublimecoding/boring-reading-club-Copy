const $=s=>document.querySelector(s),app=$("#app");
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}};
const save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
const esc=t=>String(t).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const sec=(title,body,c="")=>`<section class="${c}"><h2>${title}</h2>${body}</section>`;
const grid=a=>`<div class="grid">${a.join("")}</div>`;
const bookCard=(b,i)=>`<article class="card"><div class="cover">${b.title}</div><p><b>${b.author}</b><br>${b.level} · ${b.genre} · ${b.status} · ${b.time}</p><p>${b.text}</p><a class="btn" href="#book-${i}">Discover book</a></article>`;
const sessionCard=(s,i)=>`<article class="card"><h3>${s.title}</h3><p>${s.date}<br>${s.book} · ${s.status}</p><a class="btn" href="#session-${i}">View session</a></article>`;
const pages={
home:()=>`<section class="purple hero"><div><h1>Welcome to The Boring Reading Club.</h1><p>A little reading. A lot of thinking. We are Chaarane School learners who read, argue kindly and grow our English.</p><a class="btn main" href="#books">Explore our books</a><a class="btn" href="#about">Join the club</a></div><img src="logo.jpg" alt="The Boring Reading Club logo"></section>`
+sec("Book of the month",grid([bookCard(books[0],0)]))
+sec("What we do",grid([["Read","Stories and ideas, at your level."],["Discuss","Share a view and listen to another."],["Discover","New words, new questions."]].map(x=>`<div class="card"><h3>${x[0]}</h3>${x[1]}</div>`)))
+sec("Latest reading sessions",grid(sessions.map(sessionCard)))
+sec("Thought of the week",`<p>Should we judge people by their books?</p><a class="btn main" href="#discuss">Go to the discussion room</a>`,"purple")
+sec("Our home: Chaarane School","<p>The club is part of Chaarane School, where curious learners are always welcome.</p>"),
books:()=>sec("Our books",`<input id="find" placeholder="Search title or author" aria-label="Search books">${[["level","All levels","Beginner","Intermediate","Advanced"],["genre","All genres","Fiction","History","Mystery","Philosophy","Biography","Science"],["status","Any status","Current","Completed","Upcoming"]].map(a=>`<select id="${a[0]}" aria-label="${a[0]}">${a.slice(1).map((o,i)=>`<option value="${i?o:""}">${o}</option>`).join("")}</select>`).join("")}<div id="list" class="grid"></div><p>Levels and times are rough guides. For lower levels, choose a simplified edition.</p>`),
book:i=>{const b=books[i],p=load("progress",{})[b.title]||0;return sec(b.title,`<p>${b.author} · ${b.level} · ${b.genre} · ${b.time}</p><p>${b.text}</p><label>My progress: <output>${p}</output>%<input type="range" max="100" value="${p}" data-book="${i}"></label>`)},
sessions:()=>sec("Reading sessions",grid(sessions.map(sessionCard))),
session:i=>{const s=sessions[i];return sec(s.title,`<p>${s.date} · ${s.status}</p><p><b>Reading:</b> ${s.book}<br><b>Question:</b> ${s.topic}<br><b>Vocabulary:</b> ${s.words}<br><b>Activity:</b> ${s.activity}</p>`)},
discuss:()=>sec("The discussion room",`<p>Votes and opinions are saved on this device only. Other members can’t see them.</p>`+grid(debates.map((d,i)=>{const v=load("d"+i,{});return `<article class="card"><h3>${d.q}</h3><p>${d.intro}</p><p><b>Yes:</b> ${d.yes}<br><b>No:</b> ${d.no}</p>${["Yes","No"].map(x=>`<button class="${v.vote==x?"main":""}" data-vote="${i}" data-v="${x}">${x}</button>`).join("")}<textarea id="t${i}" placeholder="I think… because…" aria-label="Your opinion">${esc(v.text||"")}</textarea><button data-op="${i}">Save my opinion</button></article>`}))),
vocab:()=>{const n=Math.floor(Date.now()/864e5)%words.length,w=words[n],mine=load("words",[]);return sec("Word of the day",`<h3>${w.w}</h3><p>Say: ${w.say}<br>${w.def}<br><i>${w.ex}</i><br>Synonyms: ${w.syn}</p><button data-word="${w.w}">Add to my words</button><p><b>My words:</b> ${mine.join(", ")||"none yet"}</p>`)+sec("Flashcards",grid(words.map(x=>`<button data-flip="${x.def}" data-front="${x.w}">${x.w}</button>`)),"purple")+sec("Quick quiz",words.map(x=>`<p>Which word means “${x.def}”?<br>${words.map(y=>`<button data-ans="${y.w==x.w}">${y.w}</button>`).join("")}</p>`).join(""))},
members:()=>sec("Member corner",grid(members.map(m=>`<div class="card"><h3>${m.name}</h3><p>Likes ${m.likes}<br>${m.done} of ${m.goal} books</p><progress value="${m.done}" max="${m.goal}"></progress><p>Badge: ${m.badge}</p></div>`))),
about:()=>sec("About the club",`<h3>We don’t read just to finish books. We read to question, understand, imagine, and grow.</h3><ul>${["Develop English reading skills","Expand vocabulary","Think critically","Read independently","Share opinions with confidence","Love literature"].map(x=>`<li>${x}</li>`).join("")}</ul><p><b>Join:</b> speak to your English teacher at Chaarane School.</p>`)};
function filter(){const q=$("#find").value.toLowerCase(),[l,g,s]=["level","genre","status"].map(x=>$("#"+x).value),band={A1:"Beginner",A2:"Beginner",B1:"Intermediate",B2:"Intermediate",C1:"Advanced"};
$("#list").innerHTML=books.map((b,i)=>(b.title+b.author).toLowerCase().includes(q)&&(!l||band[b.level]==l)&&(!g||b.genre==g)&&(!s||b.status==s)?bookCard(b,i):"").join("")||"<p>No books match. Try another filter.</p>"}
function render(){const [n,i]=location.hash.slice(1).split("-");app.innerHTML=(pages[n]||pages.home)(i);if(n=="books")filter();scrollTo(0,0)}
addEventListener("hashchange",render);
app.addEventListener("input",e=>{const t=e.target;if(t.dataset.book){const p=load("progress",{});p[books[t.dataset.book].title]=+t.value;save("progress",p);t.parentNode.querySelector("output").textContent=t.value}else if($("#find"))filter()});
app.addEventListener("click",e=>{const t=e.target.closest("button");if(!t)return;const d=t.dataset;
if(d.vote||d.op){const i=d.vote??d.op,v=load("d"+i,{});v.text=$("#t"+i).value;if(d.v)v.vote=d.v;save("d"+i,v);if(d.v)t.parentNode.querySelectorAll("[data-vote]").forEach(b=>b.classList.toggle("main",b==t));else t.textContent="Saved"}
if(d.word){save("words",[...new Set([...load("words",[]),d.word])]);const y=scrollY;render();scrollTo(0,y)}
if(d.flip)t.textContent=t.textContent==d.front?d.flip:d.front;
if(d.ans)t.textContent=(d.ans=="true"?"✓ ":"✗ ")+t.textContent.replace(/^[✓✗] /,"")});
render();
