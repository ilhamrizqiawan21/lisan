let goalOpen=false
let earned = new Set(), day = ''
function today(){
  const date=new Date().toDateString()
  if(day===date)return
  day=date
  earned.clear()
  try{
    const saved=JSON.parse(localStorage.getItem('lisan.daily')||'{}')
    if(saved.day===day && Array.isArray(saved.ids))earned=new Set(saved.ids)
  }catch{temporary=true}
}
function credit(id){
  today()
  if(earned.has(id))return
  earned.add(id)
  try{localStorage.setItem('lisan.daily',JSON.stringify({day,ids:[...earned]}))}catch{temporary=true}
  if(earned.size===3)notify('Target hari ini tercapai. Tiga tantangan berhasil!')
}
function daily(){
  today()
  return `<details class="goal" ${goalOpen?"open":""}><summary class="daily"><span class="ticks" aria-hidden="true">${[1,2,3].map(n=>`<i class="${earned.size>=n?'filled':''}">${earned.size>=n?icon('check'):''}</i>`).join('')}</span>
    ${earned.size>=3?'Target tercapai': 'Target hari ini'} · ${Math.min(3,earned.size)}/3 tantangan</summary>
    <p>Jawab tiga soal berbeda dengan benar. Kamu bisa memilih tebak peran, susun kalimat, lab tasrif, atau soal di materi dan latihan.</p>
    ${studyNotice()}</details>`
}
function lessonHint(){
  if(chapter===0)return studyText(attempt===1?'ذَهَبَ menyatakan tindakan pergi. Cari kata yang berarti “ke”.':'زَيْدٌ adalah nama orang. Kata mana yang menghubungkan tindakan dengan tujuan?')
  return studyText(lessons[chapter].notes)+' Coba lagi.'
}
function listen(text){
  return `<span class="speech"><button class="listen" data-action="listen" data-say="${text}" aria-label="Dengarkan ${drill==='dengar'?'soal':text}">${icon('sound')} Dengar</button><button class="speed" data-action="speed" aria-label="Pelafalan lambat" aria-pressed="${voiceSlow}">${voiceSlow?'0,7×':'1×'}</button></span>`
}
let speaking, voiceSlow=false
function stopVoice(){
  if(!speaking)return
  const {audio,button}=speaking
  speaking=null
  audio.pause()
  button.innerHTML=icon('sound')+' Dengar'
  button.setAttribute('aria-label','Dengarkan '+(drill==='dengar'?'soal':button.dataset.say))
}
function toggleSpeed(){
  voiceSlow=!voiceSlow
  if(speaking)speaking.audio.playbackRate=voiceSlow?0.7:1
  for(const button of main.querySelectorAll('[data-action=speed]')){
    button.textContent=voiceSlow?'0,7×':'1×'
    button.setAttribute('aria-pressed',voiceSlow)
  }
}
async function playVoice(button){
  const repeat=speaking?.button===button
  stopVoice()
  if(repeat)return
  const file=audioClips[button.dataset.say]
  if(!file)return notify('Contoh ini belum memiliki audio.')
  const audio=new Audio('audio/'+file+'.mp3')
  speaking={button,audio}
  audio.playbackRate=voiceSlow?0.7:1
  button.setAttribute('aria-label','Hentikan suara')
  button.textContent='Hentikan'
  audio.onended=()=>{
    if(speaking?.audio===audio)stopVoice()
  }
  function failed(){
    if(speaking?.audio!==audio)return
    stopVoice()
    notify('Audio gagal dimuat. Tekan Dengar untuk mencoba lagi.')
  }
  audio.onerror=failed
  try{await audio.play()}catch{failed()}
}
window.addEventListener('pagehide',stopVoice)

let activity=0, picked=[], guess=-1, target=1, order=[]
function startActivity(mode){
  activity=mode
  picked=[]
  guess=-1
  const words=examples[index].slice(1)
  order=words.map((_,i)=>i)
  const unique=order.filter(i=>words.filter(w=>w[1]===words[i][1]).length===1)
  target=unique[Math.floor(Math.random()*unique.length)]
  for(let i=order.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1))
    ;[order[i],order[j]]=[order[j],order[i]]
  }
  if(order.every((v,i)=>v===i))order.push(order.shift())
  word=0
}
function challengeBar(){
  return `<div class="chips experiments">${['Peran tiap kata','Tebak peran','Susun kalimat','Ubah harakat'].map((s,i)=>`<button data-action="experiment" data-id="${i}" aria-pressed="${activity===i}">${s}</button>`).join('')}</div>`
}
function challenge(words){
  if(activity===3){
    const cases=[['Pelaku','الطَّالِبُ','-u · dhammah'],['Objek','الطَّالِبَ','-a · fathah'],['Setelah huruf jar','الطَّالِبِ','-i · kasrah']]
    return `<p class="meaning">Pilih peran murid. Perhatikan bunyi akhir kata yang sama.</p>
    <div class="chips cases">${cases.map(([label],i)=>`<button data-action="inflect" data-id="${i}" aria-pressed="${guess===i}">${label}</button>`).join('')}</div>
    <div aria-live="polite" class="caseView">${examples[guess].slice(1).map(([w])=>`<span lang="ar" class="${w===cases[guess][1]?'marked':''}">${w}</span>`).join(' ')}
    </div><div class="meaning">${examples[guess][0]} <strong>${cases[guess][2]}</strong></div>`
  }
  const sort=activity===2
  const done=sort?picked.length===words.length:guess===target
  const wrong=guess>=0&&!done
  const options=sort?order:words.map((_,i)=>i)
  const prompt=sort?'Susun seperti kalimat contoh, mulai dari kanan.':`Temukan ${roles[words[target][1]][0]} · ${roles[words[target][1]][1].toLowerCase()}`
  const hint=sort?'Kata berikutnya berarti “'+words[picked.length]?.[2]+'”.':wrong?'Kata itu berarti “'+words[guess][2]+'”. Cari kata yang berarti “'+words[target][2]+'”.':''
  return `<div class="meaning"><strong>${prompt}</strong><p>${examples[index][0]}</p></div>
  ${sort?`<div class="arrange" dir="rtl">${words.map(([w],i)=>i<picked.length?arab(w):'<i></i>').join(' ')}</div>`:''}
  <div class="words game" dir="rtl">${options.map(i=>`<button data-action="pick" data-id="${i}" class="${guess===i?(done?'correct':'wrong'):''}" ${done||picked.includes(i)?'disabled':''}>${arab(words[i][0])}</button>`).join('')}</div>
  <div class="meaning" role="status">${done?'Benar! '+(sort?examples[index][0]:words[target][3]||roles[words[target][1]][2]):wrong?hint:sort?'Pilih kata satu per satu.':'Pilih satu kata.'}</div>
  ${done?`<div class="cases actions"><button class="primary" data-action="more">Contoh berikutnya ${icon('arrow')}</button></div>`:''}`
}
function pickWord(id){
  guess=id
  if(activity===2 && id===picked.length){picked.push(id);guess=-1}
  const done=activity===2?picked.length===examples[index].length-1:guess===target
  if(done)credit('bedah-'+activity+'-'+index)
  return done?'more':'pick'
}

let prediction=false, predictionId=-1, slow=false, choices=[]
function predictForm(){
  prediction=true
  predictionId=-1
  form=(form+1+Math.floor(Math.random()*(forms.length-1)))%forms.length
  choices=[form]
  while(choices.length<3){
    const id=Math.floor(Math.random()*forms.length)
    if(!choices.includes(id))choices.splice(Math.floor(Math.random()*(choices.length+1)),0,id)
  }
}
function workshop(w,letters,meaning){
  const tiles=w.match(/.[\u064b-\u0652]*/gu)
  const hidden=prediction && predictionId!==form
  return `<div class="workshop">
    <div class="tiles" style="--beat:${slow?0.9:0.45}s" aria-hidden="true" dir="rtl">${tiles.map((v,i)=>`<span style="--n:${i}" class="${letters.includes(v[0])?'':'insert'}" lang="ar">${hidden?'؟':v}</span>`).join('')}</div>
    ${hidden?`<p>Pilih bentuk yang berarti “${meaning}”.</p>
    <div class="chips cases">${choices.map(i=>`<button data-action="predict" data-id="${i}" class="${predictionId===i?'wrong':''}">${arab(roots[root][i+1][0])}</button>`).join('')}</div>
    ${predictionId>=0?`<p>Itu berarti “${roots[root][predictionId+1][1]}”. Coba lagi.</p>`:''}`:
    `<div class="formed"><div class="joined">${arab(w)}</div><strong class="gloss">${prediction?'Benar! ':''}${meaning}</strong>${listen(w)}</div>
    <p>${forms[form][2]}</p><small>Hijau untuk huruf akar, emas untuk tambahan.</small>`}
    <div class="cases actions"><button class="outline" data-action="testform">${hidden?'Lihat bentuk':'Tebak bentuk lain'}</button>
    ${hidden?'':`<button class="link" data-action="replay">Putar ulang</button><button class="link" data-action="slow" aria-label="Animasi lambat" aria-pressed="${slow}">${slow?'0,5×':'1×'}</button>`}</div>
  </div>`
}

function review(){
  if(!results.includes(false))return ''
  return `<section class="review"><h2>Pembahasan soal yang salah</h2>${questions.map(([q,source,key,why,lesson],i)=>{
    if(results[i])return ''
    const opts=Array.isArray(source)?source:examples[source].slice(1).map(([w])=>w)
    const example=lesson?.example || (!Array.isArray(source)?opts.join(' '):'')
    const url=lesson?'#materi/'+(lessons.indexOf(lesson)+1):'#tasrif'
    const lab=roots.flatMap(([, ...rows],r)=>rows.map(([w],f)=>({w,r,f}))).find(item=>item.w===opts[key])
    return `<article><h3>${i+1}. ${studyText(q)}</h3>${example?arab(example):''}
    <p>Pilihanmu <s>${studyText(opts[picks[i]])}</s> · Jawaban tepat <strong>${studyText(opts[key])}</strong></p>
    <p>${studyText(why)}</p>${!lesson&&example?`<button class="link" data-action="open" data-id="${source}">Bedah kalimat ${icon('arrow')}</button>`:`<a class="link" href="${lesson||!lab?url:'#tasrif/'+lab.r+'/'+lab.f}">${lesson?.title||'Lab tasrif'} ${icon('arrow')}</a>`}</article>`
  }).join('')}</section>`
}
