const main = document.querySelector('main')
const dialog = document.querySelector('dialog')
const toast = document.querySelector('.toast')
dialog.querySelector('button').onclick = () => dialog.close()
document.querySelector('footer [data-action=books]').onclick = () => dialog.showModal()
const icon = id => `<svg class="i" aria-hidden="true"><use href="#${id}"/></svg>`
const arab = word => `<span lang="ar" dir="rtl">${word}</span>`
const reference = `<button class="ref" data-action="books">${icon('library')} Rujukan kitab</button>`
function tone(role){
  if(['actor','topic','ism','after'].includes(role)) return 1
  if(['object','pred','news','prep','neg','inna'].includes(role)) return 2
  return 0
}
let index = 0, word = 0, root = 0, form = 0, chapter = 0
let bookmarks = []
try {
  const data = JSON.parse(localStorage.getItem('lisan.v1') || '[]')
  bookmarks = data.filter(i => Number.isInteger(i) && examples[i])
} catch { temporary = true }

function breakdown(){
  const [sentence,...words] = examples[index]
  const [text,role,meaning,exception] = words[word]
  const [name,job,rule] = roles[role]
  const saved = bookmarks.includes(index)
  const body=activity?challenge(words):`  <div class="words" dir="rtl">${words.map(([w,r],i)=>`<button class="tone${tone(r)}" data-action="word" data-id="${i}" aria-pressed="${i===word}">${arab(w)}<b dir="ltr">${roles[r][0]}</b></button>`).join('')}</div>
  <div class="meaning">${sentence} ${listen(words.map(w=>w[0]).join(" "))}</div>
  <div class="explain tone${tone(role)}" aria-live="polite"><div>${arab(text)}<div>${meaning}</div>${listen(text)}</div>
  <div><strong>${name} · ${job}</strong><p>${exception||rule}</p></div></div>
  <div class="foot"><div class="dots" role="group" aria-label="Pilih contoh">${examples.map((e,i)=>`<button data-action="goto" data-id="${i}" aria-label="Contoh ${i+1}" aria-pressed="${i===index}"></button>`).join('')}</div>
  <div class="hint">Pilih kata Arab untuk melihat perannya. Panah kiri dan kanan berpindah kata.</div></div>`
  return `<section class="panel" id="bedah" aria-labelledby="bedah-title">
  <div class="bar"><h2 id="bedah-title">${icon('lens')}Bedah kalimat</h2>
  <div class="controls"><button class="prev" data-action="prev" aria-label="Contoh sebelumnya">${icon('next')}</button>
  <span><span class="example-label">Contoh </span>${index+1} / ${examples.length}</span>
  <button data-action="next" aria-label="Contoh berikutnya">${icon('next')}</button>
  <button class="save" aria-label="Simpan contoh" aria-pressed="${saved}" data-action="save">${icon('mark')}</button></div></div>
  ${temporary?'<small class="notice">Penyimpanan browser tidak tersedia. Simpanan hanya berlaku selama halaman ini terbuka.</small>':''}
  ${challengeBar()}${body}</section>`
}
const pathTopics = [
  ['Jenis kata dan i‘rab', 'Huruf akar dan wazan'],
  ['Kana, inna, dan naibul fa‘il', 'Enam bab dan fi‘il mazid'],
  ['Bilangan, isytighal, dan tanazu‘', 'I‘lal, idgham, dan ibdal']
]
function pathMap(){
  return `<section class="path" aria-labelledby="path-title"><div class="bar"><h2 id="path-title">${icon('book')}Peta belajar</h2><a class="link" href="#materi">Lihat semua materi ${icon('arrow')}</a></div>
  <ol class="levels">${levels.map((level,l)=>`<li><h3>${level}</h3>${subjects.map((subject,s)=>{
    const {ids,done}=tally(level,subject)
    return `<button class="track" data-action="track" data-id="${l*2+s}"><span><strong>${subject}</strong><small class="track-topic">${pathTopics[l][s]}</small><small>${done?`${done} dari ${ids.length} selesai`:`${ids.length} materi`}</small></span>${icon('next')}</button>`
  }).join('')}</li>`).join('')}</ol></section>`
}
function conjugate(){
  const [letters,...rows] = roots[root]
  const [w,meaning,pattern] = rows[form]
  return `<h1>Lab Tasrif</h1><p>Pilih akar kata, lalu pilih bentuk untuk melihat wazan dan maknanya.</p>
  <div class="roots" role="group" aria-label="Akar kata">${roots.map(([r,[,m]],i)=>`<button data-action="root" data-id="${i}" aria-pressed="${root===i}">${arab(r)}<small>${m.replace(/^ia telah /,'')}</small></button>`).join('')}</div>
  <div class="study ${prediction&&predictionId!==form?'testing':''}"><div class="list" role="group" aria-label="Bentuk kata">${rows.map(([v],i)=>`<button data-action="form" data-id="${i}" aria-pressed="${form===i}"><span>${forms[i][0]}</span> ${arab(v)}</button>`).join('')}</div>
  <article class="panel center" aria-live="polite"><small class="tag">${form+1} / ${forms.length}</small><div class="steps"><button class="outline" data-action="form" data-id="${(form+forms.length-1)%forms.length}" aria-label="Bentuk sebelumnya"><span class="flip">${icon('arrow')}</span></button><h2>${forms[form][0]}</h2><button class="outline" data-action="form" data-id="${(form+1)%forms.length}" aria-label="Bentuk berikutnya">${icon('arrow')}</button></div>
  ${workshop(w,letters,meaning)}
  ${prediction?'':`<input class="form-range" type="range" min="0" max="${forms.length-1}" value="${form}" aria-label="Bentuk tasrif" aria-valuetext="${forms[form][0]}">`}
  <dl class="facts"><div><dt>Wazan</dt><dd>${arab(pattern||forms[form][1])}</dd></div><div><dt>Akar</dt><dd>${arab(letters)}</dd></div></dl>
</article></div>${personalForms()}`
}
const intro = [
 ['Mana kata yang menjadi pelaku dalam kalimat ini?',0,1,'Murid yang melakukan kegiatan menulis. Dhammah di akhir kata menandai fa‘il di sini.'],
 ['Mana objek yang dilihat oleh guru?',1,2,'Murid menjadi objek sehingga akhir katanya berbunyi -a.'],
 ['Kata mana yang menyebabkan kata berikutnya majrur?',2,1,'‘Ala adalah huruf jar. Karena itu, akhir kata murid berbunyi -i.'],
 ['Mana khabar yang memberi informasi tentang murid?',3,1,'Rajin menerangkan keadaan murid.'],
 ['Mana isim yang menjadi manshub karena inna?',4,1,'Inna membuat akhir kata murid berubah dari -u menjadi -a.'],
 ['Mana kata kerja yang menjadi majzum?',6,1,'Setelah lam, yaktubu menjadi yaktub dengan sukun.'],
 ['Apa bentuk isim fa‘il dari akar ك ت ب?', ['مَكْتُوبٌ','كَتَبَ','كَاتِبٌ'],2,'Pola faa‘il menunjukkan pelaku, yaitu penulis.'],
 ['Apa bentuk perintah untuk membuka?', ['اِفْتَحْ','فَتَحَ','مَفْتُوحٌ'],0,'Iftah adalah perintah untuk satu laki-laki.']
]
let drill=""
let activeQuizRoute=""
let step=0, answer=-1, score=0, questions=intro, group=0, results=[], picks=[]
function choosePractice(id){
  group=id
  step=score=0
  answer=-1
  results=[]
  picks=[]
  questions=drill?drillQuestions(drill):intro
  if(!id)return
  const pool=lessons.filter(l=>l.level===levels[id-1])
  for(let i=pool.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1))
    ;[pool[i],pool[j]]=[pool[j],pool[i]]
  }
  questions=pool.slice(0,10).map(l=>{
    const choices=l.choices.slice()
    const k=Math.floor(Math.random()*3)
    ;[choices[0],choices[k]]=[choices[k],choices[0]]
    return [l.prompt,choices,k,l.notes,l]
  })
}
function track(){
  return `<div class="track-bar"><ol class="segments" aria-label="Jawaban: ${results.filter(Boolean).length} benar dari ${results.length}">${questions.map((q,i)=>`<li class="${i<results.length?(results[i]?'ok':'bad'):i===step?'now':''}"></li>`).join('')}</ol>
  <span class="score">${icon('check')} ${score} benar</span></div>`
}
function verdict(ok,text,why){
  return `<p role="status" class="feedback ${ok?'ok':'bad'}">${icon(ok?'check':'cross')}<span><strong>${ok?'Benar.':'Jawaban yang tepat adalah '+text+'.'}</strong> ${why}</span></p>`
}
function quiz(){
  const back='<a class="back" href="#latihan">← Balai Latihan</a>'
  const menu=drill?back:back+`<div class="chips modes" role="group" aria-label="Jenis latihan">${['Pemanasan',...levels].map((s,i)=>`<button data-action="mode" data-id="${i}" aria-pressed="${group===i}">${s}</button>`).join('')}</div>`
  if(step===questions.length){
    const missed=step-score
    return `<h1>Pembahasan</h1>${menu}<section class="panel result">
    <h2>${score} dari ${step} soal benar</h2>
    <div class="actions">${missed?`<button class="primary" data-action="retry">Ulangi ${missed} soal yang salah</button>`:''}<button class="${missed?'outline':'primary'}" data-action="reset">Ulangi latihan</button>${!drill&&group<levels.length?`<button class="outline" data-action="mode" data-id="${group+1}">Coba tingkat ${levels[group]} ${icon('arrow')}</button>`:''}<a class="link" href="#materi">Baca materi</a></div></section>${review()}`
  }
  const done=answer!==-1
  if(group){
    const [q,opts,key,why,l]=questions[step]
    return `<h1>Latihan</h1>${menu}<section class="panel practice">${track()}
    <small>Soal ${step+1} dari ${questions.length} · ${l.subject} · ${l.title}</small>
    <p class="prompt" dir="rtl">${arab(l.example)}</p><h2>${studyText(q)}</h2>
    <div class="options">${opts.map((s,i)=>`<button data-id="${i}" data-action="answer" ${done?'disabled':''} class="${!done?'':i===key?'correct':i===answer?'wrong':''}"><span class="key" aria-hidden="true">${i+1}</span><span>${studyText(s)}</span></button>`).join('')}</div>
    ${done?`${verdict(answer===key,studyText(opts[key]),studyText(why))}
    <div class="actions"><a class="link" href="#materi/${lessons.indexOf(l)+1}">Baca materi</a><button class="primary" data-action="advance">${step===questions.length-1?'Lihat hasil':'Soal berikutnya'} ${icon('arrow')}</button></div>`:'<p class="hint">Tekan angka 1 sampai 3 untuk menjawab lebih cepat.</p>'}</section>`
  }
  const [question,source,key,why]=questions[step]
  const words=Array.isArray(source)?source:examples[source].slice(1).map(item=>item[0])
  return `<h1>${drill?drills[drill][0]:"Latihan"}</h1>${menu}<section class="panel center practice ${drill?'drill':''}">${track()}<small>Soal ${step+1} dari ${questions.length}</small><h2>${studyText(question)}</h2>
  ${drill==="dengar"?`<div class="recording">${listen(words[key])}</div>`:""}
  ${Array.isArray(source)?'':`<p class="prompt">${arab(words.join(' '))}</p>`}
  <div class="roots" dir="${drill==="arti"?"ltr":"rtl"}">${words.map((w,i)=>`<button data-action="answer" data-id="${i}" ${done?'disabled':''} class="${done&&i===key?'correct':i===answer?'wrong':''}"><span class="key" aria-hidden="true">${i+1}</span>${studyText(w)}</button>`).join('')}</div>
  ${done?`${verdict(answer===key,studyText(words[key]),studyText(why))}<button class="primary" data-action="advance">${step===questions.length-1?'Lihat hasil':'Soal berikutnya'} ${icon('arrow')}</button>`:`<div class="coach">${hudhud}<p>Pilih satu jawaban atau tekan angka 1 sampai ${words.length}.</p></div>`}</section>`
}
function savedList(){
  return `<h1>Ruang Koleksi</h1><p>Contoh kalimat yang kamu tandai di Bedah kalimat. Simpanan hanya ada di browser ini.</p><section class="panel saved">`+(bookmarks.length?bookmarks.map(i=>`<div class="item"><button class="row" data-action="open" data-id="${i}"><span>${arab(examples[i].slice(1).map(w=>w[0]).join(' '))}<small>${examples[i][0]}</small></span>${icon('next')}</button><button class="remove" data-action="unsave" data-id="${i}" aria-label="Hapus contoh ${i+1} dari Tersimpan">${icon('cross')}</button></div>`).join(''):
  `<div class="empty"><span class="badge-icon">${icon('mark')}</span><h2>Belum ada contoh tersimpan</h2><p>Tekan ikon penanda di Bedah kalimat untuk menyimpan contoh yang ingin kamu ulang.</p><a class="primary" href="#bedah">${icon('lens')} Buka bedah kalimat</a></div>`)+'</section>'
}
function setBookmarks(list){
  bookmarks=list
  try { localStorage.setItem('lisan.v1',JSON.stringify(bookmarks)) } catch { temporary=true }
}
let toastTimer
function notify(text){
  toast.textContent=text
  toast.classList.add('show')
  clearTimeout(toastTimer)
  toastTimer=setTimeout(()=>toast.classList.remove('show'),2600)
}
function render(){
  stopVoice()
  goalOpen=!!main.querySelector(".goal[open]")
  const [page,number]=location.hash.slice(1).split('/')
  const reader=page==='materi' && lessons[Number(number)-1]
  if(reader)chapter=Number(number)-1
  today()
  const pages={materi:reader?lessonView:materials,tasrif:conjugate,latihan:number?quiz:hall,tersimpan:savedList,taman:garden,bedah:breakdown}
  const active=Object.hasOwn(pages,page)
  const route=active?page:'beranda'
  document.querySelectorAll('.rail nav a').forEach(a=>{
    if(a.hash==='#'+route)a.setAttribute('aria-current','page')
    else a.removeAttribute('aria-current')
  })
  document.querySelector('.location').textContent='Kota Ilmu   /   '+(active?document.querySelector('.rail [aria-current]').textContent:'Beranda')
  document.querySelector('.points span').textContent=points()+' poin'
  document.querySelector('.journey span').textContent=completed.size+' dari 100 materi'
  document.querySelector('.journey progress').value=completed.size
  main.innerHTML=active?`<div class="wrap sub">${pages[page]()}</div>`:hero()
  if(document.getElementById('search'))document.getElementById('search').value=search
}
function enter(el){
  if(!el)return
  el.classList.remove('enter')
  void el.offsetWidth
  el.classList.add('enter')
}
function navigate(){
  attempt=-1
  const lab=location.hash.match(/^#tasrif\/(\d+)\/(\d+)$/)
  if(lab && roots[+lab[1]] && forms[+lab[2]]){
    root=+lab[1]
    form=+lab[2]
    prediction=false
  }
  const [page,kind]=location.hash.slice(1).split('/')
  drill=page==='latihan' && Object.hasOwn(drills,kind)?kind:''
  if(page==='latihan' && kind && activeQuizRoute!==kind){
    choosePractice(/^[0-3]$/.test(kind)?Number(kind):0)
    activeQuizRoute=kind
  }
  startActivity(location.hash==='#bedah/susun'?2:0)
  render()
  enter(main.firstElementChild)
  main.focus({preventScroll:true})
  window.scrollTo(0,0)
}
window.addEventListener('hashchange',navigate)
main.addEventListener('click',e=>{
  const button=e.target.closest('button[data-action]')
  if(!button)return
  const action=button.dataset.action, id=Number(button.dataset.id)
  let focus=action
  switch(action){
    case 'place':
      place=id
      main.querySelectorAll('.pin').forEach((pin,i)=>pin.setAttribute('aria-pressed',i===id))
      main.querySelector('.preview').innerHTML=preview()
      enter(main.querySelector('.preview'))
      return
    case 'scene':sceneWord=id;break
    case 'view':trail=id===0;break
    case 'books': return dialog.showModal()
    case 'speed': return toggleSpeed()
    case 'listen': return playVoice(button)
    case 'experiment':
      startActivity(id)
      if(id===3){guess=0;index=0}
      break
    case 'inflect': index=guess=id;break
    case 'pick': focus=pickWord(id);break
    case 'more': case 'prev': case 'next':
      index=(index+examples.length+(action==='prev'?-1:1))%examples.length
      startActivity(activity===3?0:activity)
      if(action==='more')focus='pick'
      break
    case 'goto': index=id;startActivity(0);break
    case 'save':
      setBookmarks(bookmarks.includes(index)?bookmarks.filter(i=>i!==index):[...bookmarks,index])
      notify(!bookmarks.includes(index)?'Contoh dihapus dari Tersimpan.':temporary?'Contoh disimpan sementara, hanya selama halaman ini terbuka.':'Contoh disimpan. Buka lagi kapan saja di Tersimpan.')
      break
    case 'unsave':
      setBookmarks(bookmarks.filter(i=>i!==id))
      notify('Contoh dihapus dari Tersimpan.')
      focus=bookmarks.length?'open':'none'
      break
    case 'word': word=id;break
    case 'replay':break
    case 'slow':slow=!slow;break
    case 'testform':
      if(prediction && predictionId!==form)prediction=false
      else{predictForm();focus='predict'}
      break
    case 'predict':
      predictionId=id
      if(id===form){credit('lab-'+root+'-'+form);focus='testform'}
      break
    case 'root': root=id;prediction=false;break
    case 'form': form=id;prediction=false;break
    case 'subject': filterSubject=id?subjects[id-1]:'';break
    case 'level': filterLevel=id?levels[id-1]:'';break
    case 'clear': filterSubject=filterLevel=search='';focus='none';break
    case 'track':
      filterLevel=levels[Math.floor(id/2)];filterSubject=subjects[id%2];search=''
      location.hash='materi'
      return
    case 'try':
      attempt=id
      if(id===0){
        credit('lesson-'+chapter)
        completed.add(chapter)
        try{localStorage.setItem('lisan.progress.1',JSON.stringify([...completed]))}catch{temporary=true}
      }
      break
    case 'open':
      index=id
      word=0;location.hash='bedah'
      return
    case 'answer':
      picks.push(id)
      if(id===questions[step][2])credit('quiz-'+questions[step][0]+(drill==='dengar'?questions[step][1][id]:''))
      answer=id
      results.push(id===questions[step][2])
      if(id===questions[step][2])score++
      focus='advance'
      break
    case 'advance':
      step++
      answer=-1
      focus=step<questions.length?'answer':results.includes(false)?'retry':'reset'
      break
    case 'mode': location.hash='latihan/'+id;return
    case 'retry':
      questions=questions.filter((_,i)=>!results[i])
      step=score=0
      results=[];picks=[];answer=-1;focus='answer'
      break
    case 'reset': choosePractice(group);focus='answer';break
  }
  render()
  const suffix=focus===action && Number.isInteger(id)?`[data-id="${id}"]`:''
  ;(main.querySelector(`[data-action="${focus}"]`+suffix)||(action==='clear'?main.querySelector('#search'):null))?.focus({preventScroll:true})
  if(action==='form' && button.closest('.steps'))main.querySelector('.steps [aria-label="'+button.getAttribute('aria-label')+'"]').focus({preventScroll:true})
  if(action==='pick' && focus==='pick' && document.activeElement===document.body)main.querySelector('[data-action="pick"]:enabled')?.focus({preventScroll:true})
  if(['word','prev','next','goto'].includes(action)) enter(main.querySelector('.explain'))
  if(['root','form'].includes(action)) enter(main.querySelector('article'))
  if(['answer','try'].includes(action)) enter(main.querySelector('.feedback'))
  if(['advance','reset','mode'].includes(action)) enter(main.querySelector('.panel'))
  if(['pick','experiment','more','inflect'].includes(action))main.querySelector('#bedah').scrollIntoView({block:'nearest'})
  if(['form','testform','predict','root'].includes(action)){
    const article=main.querySelector('article')
    if(action==='form' && button.closest('.list'))article.querySelector('[data-action=testform]').focus({preventScroll:true})
    article.scrollIntoView({block:'start'})
  }
  if(['answer','advance','reset','retry'].includes(action) && location.hash.startsWith('#latihan')) document.activeElement.scrollIntoView({block:'nearest'})
  if(action==='advance' && step===questions.length){
    window.scrollTo(0,0)
    document.activeElement.scrollIntoView({block:'nearest'})
  }
  if(action==='try'){
    main.querySelector('.practice').scrollIntoView({block:'nearest'})
    if(id===0)main.querySelector('.reader .primary').focus({preventScroll:true})
  }
})
main.addEventListener('change',e=>{
  if(!e.target.matches('.form-range'))return
  form=Number(e.target.value)
  render()
  main.querySelector('.form-range').focus({preventScroll:true})
})
main.addEventListener('keydown',e=>{
  const current=e.target.closest('[data-action=word]')
  if(!current||!['ArrowLeft','ArrowRight'].includes(e.key))return
  const buttons=[...main.querySelectorAll('.words button')]
  const next=buttons[(buttons.indexOf(current)+(e.key==='ArrowLeft'?1:-1)+buttons.length)%buttons.length]
  e.preventDefault()
  next.click()
  main.querySelector(`.words [data-id="${next.dataset.id}"]`).focus()
})
document.addEventListener('keydown',e=>{
  if(!location.hash.startsWith('#latihan')||e.ctrlKey||e.metaKey||e.altKey||dialog.open||e.target.closest('input,select,textarea'))return
  const options=main.querySelectorAll('[data-action="answer"]:enabled')
  const n=Number(e.key)
  if(n>=1&&n<=options.length){e.preventDefault();options[n-1].click()}
})
const themeButton=document.querySelector('.theme')
function showTheme(){
  const dark=document.documentElement.dataset.theme?document.documentElement.dataset.theme==='dark':matchMedia('(prefers-color-scheme: dark)').matches
  themeButton.setAttribute('aria-pressed',dark)
  themeButton.querySelector('use').setAttribute('href',dark?'#sun':'#moon')
}
themeButton.onclick=()=>{
  const dark=themeButton.getAttribute('aria-pressed')!=='true'
  document.documentElement.dataset.theme=dark?'dark':'light'
  try{localStorage.setItem('lisan.theme',dark?'dark':'light')}catch{}
  showTheme()
}
matchMedia('(prefers-color-scheme: dark)').addEventListener('change',showTheme)
showTheme()
document.querySelector('.skip').onclick=e=>{e.preventDefault();main.focus()}
navigate()
