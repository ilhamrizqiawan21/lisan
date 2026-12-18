const levels=['Dasar','Menengah','Mahir']
const subjects=['Nahwu','Shorof']
const lessons=levels.flatMap((level,i)=>[nahwu,shorof].flatMap((course,s)=>
  course[i].split('\n').map(line=>{
    const [title,rule,example,translation,notes,prompt,...choices]=line.split('|')
    return {title,rule,example,translation,notes,prompt,choices,level,subject:subjects[s]}
  })
))
let temporary=false,filterLevel='',filterSubject='',search='',attempt=-1,completed=new Set()
try{
  const saved=JSON.parse(localStorage.getItem('lisan.progress.1')||'[]')
  completed=new Set(saved.filter(id=>Number.isInteger(id)&&lessons[id]))
}catch{temporary=true}
function studyNotice(){
  return temporary?'<p class="notice">Browser menolak penyimpanan. Kemajuan hanya tersedia selama halaman ini terbuka.</p>':''
}
function nextLesson(){
  const id=lessons.findIndex((l,i)=>!completed.has(i))
  return id<0?0:id
}
function tally(level,subject){
  const ids=lessons.map((l,i)=>i).filter(i=>lessons[i].level===level&&lessons[i].subject===subject)
  return {ids,done:ids.filter(i=>completed.has(i)).length}
}
function meter(done,total,label){
  return `<div class="meter" role="progressbar" aria-label="${label}" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${done}"><span style="width:${total?done/total*100:0}%"></span></div>`
}
function visible(){
  const q=search.trim().toLowerCase()
  return lessons.map((l,i)=>i).filter(i=>{
    const {title,subject,level}=lessons[i]
    return (!filterLevel||level===filterLevel)&&(!filterSubject||subject===filterSubject)&&title.toLowerCase().includes(q)
  })
}
function catalog(){
  const shown=visible()
  if(!shown.length)return `<div class="empty"><p>Tidak ada judul yang cocok dengan “${search.trim().replace(/[<&"]/g,'')}”. Coba kata lain atau ubah pilihan bidang dan tingkat.</p><button class="outline" data-action="clear">Hapus filter</button></div>`
  return levels.flatMap(level=>subjects.map(subject=>{
    const ids=shown.filter(i=>lessons[i].level===level&&lessons[i].subject===subject)
    if(!ids.length)return ''
    const {ids:all,done}=tally(level,subject)
    return `<section class="group"><div class="group-head"><h2>${subject} <span>· ${level}</span></h2><small>${done} / ${all.length} selesai</small>${meter(done,all.length,`Kemajuan ${subject} ${level}`)}</div>
    <div class="catalog">${ids.map(id=>`<a class="row${completed.has(id)?' done':''}" href="#materi/${id+1}"><span class="num">${completed.has(id)?icon('check'):id+1}</span><span class="title">${lessons[id].title}${completed.has(id)?'<small class="sr">, selesai</small>':''}</span>${icon('next')}</a>`).join('')}</div></section>`
  })).join('')
}
function countText(){
  const n=visible().length
  return n===lessons.length?`Menampilkan semua ${n} materi`:`Menampilkan ${n} dari ${lessons.length} materi`
}
function chips(action,items,current,label){
  return `<div class="chips" role="group" aria-label="${label}">${['Semua',...items].map((s,i)=>`<button data-action="${action}" data-id="${i}" aria-pressed="${(i?s:'')===current}">${s}</button>`).join('')}</div>`
}
function materials(){
  const next=nextLesson()
  return `<div class="page-head"><div><h1>${trail?'Jalur belajar':'Daftar materi'}</h1>
  <p>Pilih topik mana saja. Jawab soal di akhir materi untuk menandainya selesai.</p></div>
  <div class="resume"><div class="progress"><strong>${completed.size}</strong> / ${lessons.length} selesai</div>${meter(completed.size,lessons.length,'Kemajuan belajar')}
  <a class="primary" href="#materi/${next+1}">${completed.size?'Lanjutkan':'Mulai'}: ${lessons[next].title} ${icon('arrow')}</a></div></div>
  ${studyNotice()}
  <div class="chips views">${['Jalur','Daftar'].map((label,i)=>`<button data-action="view" data-id="${i}" aria-pressed="${trail===(i===0)}">${label}</button>`).join('')}</div>
  <details class="filter-panel" ${!trail||search||filterSubject||filterLevel?'open':''}><summary>Cari dan filter materi</summary>
  <div class="filters"><div><span class="label">Bidang</span>${chips('subject',subjects,filterSubject,'Bidang')}</div>
  <div><span class="label">Tingkat</span>${chips('level',levels,filterLevel,'Tingkat')}</div>
  <label class="search">Cari judul<input type="search" id="search" placeholder="Misalnya, mubtada" autocomplete="off"></label></div></details>
  <p class="count" role="status">${countText()}</p>
  <div id="catalog" class="${trail?'trail':''}">${catalog()}</div>`
}
function studyText(t){
  return t.replace(/[؀-ۿ]+(?: [؀-ۿ]+)*/g,arab)
}
function lessonView(){
  const {title,subject,level,rule,example,translation,notes,prompt,choices}=lessons[chapter]
  const source=subject==='Shorof'?'Syadza al-‘Arf':level==='Mahir'?'Alfiyah dan Syarah Ibnu ‘Aqil':'Al-Ajurumiyah dan Alfiyah'
  const order=[[1,0,2],[2,1,0],[0,2,1],[1,2,0],[2,0,1],[0,1,2]][(chapter*5+Math.floor(chapter/4))%6]
  const related=exampleFor(lessons[chapter])
  const done=completed.has(chapter)
  return `<article class="reader">
  <a class="back" href="#materi">${icon('next')} Daftar materi</a>
  <div class="bar"><span class="crumbs"><span class="tag">${subject}</span><span class="tag">${level}</span><small>Materi ${chapter+1} dari ${lessons.length}</small></span>${reference}</div>
  ${meter(chapter+1,lessons.length,'Posisi materi')}
  <h1>${title}${done?`<span class="badge">${icon('check')} Selesai</span>`:''}</h1><p class="lead">${studyText(rule)}</p>
  <figure>${chapter===0?lessonScene(example):arab(example)}<figcaption>${translation}</figcaption>${listen(example)}</figure>
  <h2>Bedah contoh</h2><p>${studyText(notes)}</p>
  <small>Rujukan bidang ini · ${source}</small>
  ${subject==='Shorof'?`<a class="extra" href="#tasrif">${icon('lens')} Bandingkan dengan tabel tasrif</a>`:related>=0?`<button class="extra" data-action="open" data-id="${related}">${icon('lens')} Coba bedah per kata</button>`:''}
  <section class="panel practice"><h2>Cek pemahaman</h2><p>${studyText(prompt)}</p>
  <div class="options">${order.map((i,n)=>`<button data-action="try" data-id="${i}" ${attempt===0?'disabled':''} class="${attempt===i?(i===0?'correct':'wrong'):''}"><span class="key" aria-hidden="true">${'ABC'[n]}</span><span>${studyText(choices[i])}</span></button>`).join('')}</div>
  <div role="status" class="${attempt===0?'feedback ok':attempt>0?'feedback bad':''}">${attempt===0?`${icon('check')}<span><strong>Benar.</strong> Materi ini sudah ditandai selesai.</span>`:attempt>0?`${icon('cross')}<span><strong>Belum tepat.</strong> ${lessonHint()}</span>`:''}</div>
  ${studyNotice()}</section>
  <nav class="pager" aria-label="Materi lain">
  ${chapter>0?`<a class="outline" href="#materi/${chapter}"><span class="flip">${icon('arrow')}</span> Sebelumnya</a>`:'<span></span>'}
  ${chapter+1<lessons.length?`<a class="primary" href="#materi/${chapter+2}">Selanjutnya ${icon('arrow')}</a>`:'<a class="primary" href="#latihan">Latihan dasar</a>'}</nav></article>`
}
document.addEventListener('input',e=>{
  if(e.target.id!=='search')return
  search=e.target.value
  document.getElementById('catalog').innerHTML=catalog()
  document.querySelector('.count').textContent=countText()
})
function personalForms(){
  const [first,middle,last]=roots[root][0].split(' ')
  const past=first+'َ'+middle+'َ'+last
  const present=first+'ْ'+middle+(root===1?'َ':'ُ')+last
  const imperative=(root===1?'اِ':'اُ')+present
  const pronouns=['هُوَ','هُمَا','هُمْ','هِيَ','هُمَا','هُنَّ','أَنْتَ','أَنْتُمَا','أَنْتُمْ','أَنْتِ','أَنْتُمَا','أَنْتُنَّ','أَنَا','نَحْنُ']
  const gloss=['dia (lk.)','mereka berdua (lk.)','mereka (lk.)','dia (pr.)','mereka berdua (pr.)','mereka (pr.)','kamu (lk.)','kalian berdua (lk.)','kalian (lk.)','kamu (pr.)','kalian berdua (pr.)','kalian (pr.)','saya','kami / kita']
  const endings=['َ','َا','ُوا','َتْ','َتَا','ْنَ','ْتَ','ْتُمَا','ْتُمْ','ْتِ','ْتُمَا','ْتُنَّ','ْتُ','ْنَا']
  const now=['ُ','َانِ','ُونَ','ُ','َانِ','ْنَ','ُ','َانِ','ُونَ','ِينَ','َانِ','ْنَ','ُ','ُ']
  const command=['ْ','َا','ُوا','ِي','َا','ْنَ']
  const row=i=>`<tr><th scope="row">${arab(pronouns[i])}<small>${gloss[i]}</small></th>
  <td>${arab(past+endings[i])}</td><td>${arab('يييتتيتتتتتتأن'[i]+'َ'+present+now[i])}</td>
  <td>${i>=6&&i<12?arab(imperative+command[i-6]):'<span class="none">–</span>'}</td></tr>`
  const groups=[['Orang ketiga',0,6],['Orang kedua',6,12],['Orang pertama',12,14]]
  return `<section class="personal"><h2>Tasrif lughawi ${arab(roots[root][1][0])}</h2>
  <p>Bandingkan 14 posisi kata ganti. Perintah langsung hanya ditujukan kepada lawan bicara. Singkatan lk. berarti laki-laki dan pr. berarti perempuan.</p>
  <div class="table"><table><thead><tr><th scope="col">Dhamir</th><th scope="col">Madhi</th><th scope="col">Mudhari‘</th><th scope="col">Amr</th></tr></thead>
  ${groups.map(([name,a,b])=>`<tbody><tr class="sep"><th colspan="4" scope="colgroup">${name}</th></tr>${pronouns.slice(a,b).map((p,k)=>row(a+k)).join('')}</tbody>`).join('')}</table></div></section>`
}
