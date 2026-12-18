const hudhud='<img class="hudhud" src="hudhud.svg" width="86" height="68" alt="">'
let place=0, sceneWord=2, trail=true
const locations=['Madrasah','Perpustakaan','Balai Latihan','Taman Ilmu','Koleksi']
function shortcut(url,image,label,detail){
  return `<a class="shortcut" href="#${url}">${icon(image)}<span>${label}<small>${detail}</small></span>${icon('arrow')}</a>`
}
function preview(){
  const subject=subjects[place]
  const ids=lessons.map((l,i)=>i).filter(i=>lessons[i].subject===subject)
  const id=ids.find(i=>!completed.has(i))??ids[0]
  const lesson=lessons[id]
  const [heading,title,detail,url,label]=lesson?
    [locations[place]+' '+subject,lesson.title,`${lesson.level} · Materi ${id+1}`,'materi/'+(id+1),completed.size?'Lanjut belajar':'Mulai belajar']:
    [
      ['Balai Latihan','Pilih tantangan','Susun kata, dengarkan, atau uji harakat.','latihan','Buka latihan'],
      ['Taman Ilmu','Kemajuanmu',completed.size+' dari 100 materi selesai','taman','Lihat pencapaian'],
      ['Ruang Koleksi','Contoh tersimpan',bookmarks.length+' kalimat pilihan','tersimpan','Buka koleksi']
    ][place-2]
  return `${hudhud}<strong>${heading}</strong><h2>${title}</h2><p>${detail}</p>
  <a class="primary" href="#${url}">${label} ${icon('arrow')}</a>`
}
function hero(){
  return `<div class="wrap city"><section class="panorama">
    <div class="welcome"><b>Jelajahi Lisan</b><h1>Kota Ilmu</h1>
    <p>Belajar bahasa Arab dari satu kata.</p>
    <a class="primary" href="#materi/${nextLesson()+1}">${completed.size?'Lanjut belajar':'Mulai belajar'} ${icon('arrow')}</a></div>
    <div role="group" aria-label="Jelajahi kota">${locations.map((label,i)=>`<button class="pin" data-action="place" data-id="${i}" aria-pressed="${i===place}">${label}</button>`).join('')}</div>
    </section><div class="city-grid"><section class="preview" aria-live="polite">${preview()}</section>
    <div class="routes">${shortcut('bedah','pen','Bedah kalimat','Kenali pelaku dan objek')}
    ${shortcut('latihan/harian','star','Tantangan harian',Math.min(3,earned.size)+' dari 3 tantangan')}
    ${shortcut('tasrif','sliders','Lab Tasrif','Coba akar kata baru')}</div></div></div>`
}
function garden(){
  return `<h1>Taman Ilmu</h1><p>Kemajuan belajar di perangkat ini.</p>
    <div class="city-grid"><section class="preview emerald">${hudhud}<strong>Pencapaian</strong>
    <h2>${points()} poin</h2><p>${completed.size} dari 100 materi selesai</p>
    ${meter(completed.size,100,'Materi selesai')}</section>
    <div class="routes">${shortcut('materi','book','Langkah pertama',completed.size?'Tercapai':'Tuntaskan satu materi')}
    ${shortcut('tersimpan','mark','Kolektor',bookmarks.length+' contoh tersimpan')}
    ${shortcut('latihan/harian','star','Tekun belajar',Math.min(3,earned.size)+' dari 3 tantangan hari ini')}</div></div>
    <p>Setiap materi selesai bernilai 10 poin. Tiga tantangan berbeda hari ini memberi 20 poin tambahan untuk hari ini.</p>${daily()}${pathMap()}`
}
function points(){
  return completed.size*10+(earned.size>=3?20:0)
}
function lessonScene(example){
  return `<div class="scene" data-word="${sceneWord}" aria-hidden="true"><i></i><b>⟶</b></div>
  <div class="tokens" dir="rtl">${example.split(' ').map((w,i)=>`<button data-action="scene" data-id="${i}" aria-pressed="${sceneWord===i}">${arab(w)}</button>`).join('')}</div>
  <p role="status">${['Fi‘il · telah pergi','Isim · Zaid','Huruf jar · ke','Isim majrur · masjid'][sceneWord]}</p>`
}

const drills={
  harakat:['Tebak harakat','Tentukan bunyi akhir'],
  arti:['Pasangkan kata','Temukan padanan arti'],
  dengar:['Dengar dan pilih','Kenali kata dari audio'],
  bangun:['Bangun kata','Susun akar dan pola'],
  harian:['Tantangan harian','Tiga soal hari ini']
}
function hall(){
  return `<h1>Balai Latihan</h1><p>Pilih cara berlatih atau tuntaskan tantangan hari ini.</p>
    <div class="city-grid"><div class="routes">
    ${shortcut('bedah/susun','library','Susun kalimat','Urutkan kata dari kanan')}
    ${Object.entries(drills).slice(0,4).map(([key,[label,detail]],i)=>shortcut('latihan/'+key,['pen','book','sound','sliders'][i],label,detail)).join('')}
    </div><section class="preview emerald">${hudhud}<strong>Hari ini</strong><h2>${Math.min(3,earned.size)} dari 3 soal</h2>
    <p>Raih 20 poin untuk tiga jawaban benar yang berbeda.</p>
    <a class="primary" href="#latihan/harian">Tantangan harian ${icon('arrow')}</a></section></div>
    <h2>Latihan per tingkat</h2><div class="actions">${['Pemanasan',...levels].map((name,i)=>`<a class="outline" href="#latihan/${i}">${name}</a>`).join('')}</div>`
}
function drillQuestions(kind){
  if(kind==='harian')return intro.slice(0,3)
  if(kind==='harakat')return ['pelaku','objek','isim setelah huruf jar'].map((role,i)=>[
    'Mana bentuk yang tepat sebagai '+role+'?', ['الطَّالِبُ','الطَّالِبَ','الطَّالِبِ'], i,examples[i][0]])
  if(kind==='arti')return examples.slice(0,5).map((row,i)=>{
    const key=i%3
    const options=['telah menulis','telah melihat','saya memberi salam','murid itu','sedang menulis'].filter(value=>value!==row[1][2]).slice(-2)
    options.splice(key,0,row[1][2])
    return ['Apa arti '+row[1][0]+'?',options,key,row[0]]
  })
  return roots.flatMap(([letters,...rows],r)=>[0,1,3,4].map((n,i)=>{
    const [w,meaning,pattern]=rows[n]
    const key=(i+r)%3
    const audio=kind==='dengar'
    const choices=rows.filter((_,j)=>j!==n).slice(0,2).map(row=>row[0])
    choices.splice(key,0,w)
    return [audio?'Kata mana yang kamu dengar?':`Akar ${letters} · Bentuk mana berarti “${meaning}”?`,choices,key,
      `${w} · ${meaning}. Wazan ${pattern||forms[n][1]}.`]
  }))
}
