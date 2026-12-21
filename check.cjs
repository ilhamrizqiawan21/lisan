const assert = require('node:assert/strict')
const fs = require('node:fs')
const vm = require('node:vm')
const read = name => fs.readFileSync(name,'utf8')
const {roles,examples,forms,roots,lessons,intro,exampleFor} = vm.runInNewContext(
  ['data.js','nahwu.js','shorof.js','study.js'].map(read).join('\n') +
  '\n'+read('app.js').match(/const intro = \[[\s\S]*?\n\]/)[0] +
  '\n;({roles,examples,forms,roots,lessons,intro,exampleFor})',{document:{addEventListener(){}}}
)
for(const [, ...words] of examples) {
  assert(words.length>=2)
  for(const [w,r,m] of words) assert(w && roles[r] && m)
}
for(const [, ...rows] of roots){
  assert.equal(rows.length, forms.length)
  for(const [word,meaning] of rows) assert(word && meaning)
}
assert.equal(lessons.length,100)
assert.equal(new Set(lessons.map(l=>l.title)).size,100)
for(const lesson of lessons){
  assert(Object.values(lesson).every(Boolean))
  assert.equal(lesson.choices.length,3)
  assert.equal(new Set(lesson.choices).size,3)
  assert(lesson.choices.every(Boolean))
  assert(/[\u064b-\u0652]/.test(lesson.example))
}
for(const [,source,key,reason] of intro){
  const words=Array.isArray(source)?source:examples[source].slice(1)
  assert(words[key] && reason)
}
for(const asset of ['icon.svg','city.svg','siang.webp','malam.webp','fonts/dm.ttf','fonts/f.ttf','fonts/arab.ttf'])assert(fs.statSync(asset).size>100)

for(const title of ['Jenis kata','Fi‘il dan fa‘il','Maf‘ul bih','Mubtada dan khabar','Inna dan saudaranya','Jazm dan lam','I‘rab dan bina’']){
  const lesson=lessons.find(l=>l.title===title)
  assert.equal(examples[exampleFor(lesson)]?.slice(1).map(([text])=>text).join(' '),lesson.example,title)
}
assert(fs.statSync('kota.webp').size>100)

const context={examples,roots,forms,roles,assert,window:{addEventListener(){}}}
vm.runInNewContext(read('explore.js')+`
let index=0, word=0, form=0, temporary=false, notifications=0
function notify(){notifications++}
for(;index<examples.length;index++){
  startActivity(1)
  assert(Number.isInteger(target))
  startActivity(2)
  assert.equal(new Set(order).size,examples[index].length-1)
  assert(order.some((id,i)=>id!==i))
  assert.equal(pickWord(1),'pick')
  assert.equal(picked.length,0)
  for(let i=0;i<order.length;i++){
    assert.equal(pickWord(i),i===order.length-1?'more':'pick')
  }
}
assert.equal(notifications,1)
assert.equal(earned.size,examples.length)
assert(temporary)
for(let i=0;i<18;i++){
  const before=form
  predictForm()
  assert.notEqual(form,before)
  assert(choices.includes(form))
  assert.equal(new Set(choices).size,3)
}
`,context)

const clips=require('./audio-list.cjs')
assert.equal(read('audio/clips.js'),'const audioClips='+JSON.stringify(clips,null,2)+'\n')
for(const id of Object.values(clips))assert(fs.statSync('audio/'+id+'.mp3').size>1000,id)

const city=vm.runInNewContext(read('city.js')+'\n;({drillQuestions,points})',{
  examples,roots,forms,intro,completed:new Set([0,1]),earned:new Set(['a','b','c'])
})
assert.equal(city.points(),40)
for(const [mode,size] of Object.entries({harakat:3,arti:5,dengar:12,bangun:12,harian:3})){
  const bank=city.drillQuestions(mode)
  assert.equal(bank.length,size)
  for(const [prompt,source,key,reason] of bank){
    const options=Array.isArray(source)?source:examples[source].slice(1).map(([w])=>w)
    assert(prompt && options[key] && reason)
    assert.equal(new Set(options).size,options.length)
    if(mode==='dengar')assert(clips[options[key]])
  }
}
assert(fs.statSync('hudhud.svg').size>100)
console.log('100 materi, latihan Kota Ilmu, aset dan',Object.keys(clips).length,'klip audio valid.')


const navigateSource=read('app.js')
vm.runInNewContext(navigateSource.match(/let activeQuizRoute=.*\n/)[0]+
  navigateSource.match(/function navigate\(\)\{[\s\S]*?\n\}/)[0]+
  `
  function choosePractice(){resets++;step=0;score=0;answer=-1;questions=[]}
  location.hash='#latihan/1'
  navigate()
  assert.equal(resets,1)
  step=3; score=2; answer=1
  const originalQuestions=questions
  location.hash='#materi/12'
  navigate()
  location.hash='#latihan/1'
  navigate()
  assert.equal(resets,1)
  assert.equal(step,3)
  assert.equal(score,2)
  assert.equal(answer,1)
  assert.equal(questions,originalQuestions)
  location.hash='#latihan/dengar'
  navigate()
  assert.equal(resets,2)
  assert.equal(step,0)
  assert.equal(drill,'dengar')
  `,{assert,location:{hash:''},drills:{dengar:[]},drill:'',resets:0,step:0,score:0,answer:-1,attempt:-1,
    main:{focus(){}},window:{scrollTo(){}},startActivity(){},render(){},enter(){}})
