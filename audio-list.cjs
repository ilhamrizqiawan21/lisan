const fs=require('node:fs')
const vm=require('node:vm')
const {createHash}=require('node:crypto')

const files=['data.js','nahwu.js','shorof.js','study.js']
const texts=vm.runInNewContext(files.map(f=>fs.readFileSync(f,'utf8')).join('\n')+`
;[
  ...lessons.map(l=>l.example),
  ...examples.flatMap(([, ...rows])=>{
    const words=rows.map(([w])=>w)
    return [words.join(' '),...words]
  }),
  ...roots.flatMap(([, ...rows])=>rows.map(([w])=>w))
]`,{document:{addEventListener(){}}})
const clips=Object.fromEntries(texts.map(t=>[t,createHash('sha256').update(t).digest('hex').slice(0,16)]))
module.exports=clips
if(require.main===module)console.log(JSON.stringify(clips,null,2))
