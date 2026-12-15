const roles = {
  past: ["Fi‘il madhi", "Kata kerja lampau", "Perbuatannya sudah terjadi. Bunyi akhir -a pada bentuk ini tetap. Dalam nahwu, ini disebut mabni atas fathah."],
  actor: ["Fa‘il", "Pelaku", "Siapa yang melakukan perbuatan itu? Kata ini jawabannya. Fa‘il berstatus marfu‘, ditandai di sini dengan dhammah (bunyi -u)."],
  object: ["Maf‘ul bih", "Objek", "Apa atau siapa yang dikenai tindakan? Objek berstatus manshub, ditandai di sini dengan fathah (bunyi -a)."],
  prep: ["Huruf jar", "Kata depan", "Huruf ini membuat isim sesudahnya berstatus majrur."],
  after: ["Isim majrur", "Setelah huruf jar", "Karena didahului huruf jar, isim tunggal ini dibaca dengan kasrah di akhir."],
  topic: ["Mubtada", "Pokok kalimat", "Isim yang sedang dibicarakan. Di sini mubtada marfu‘ dengan tanda dhammah."],
  pred: ["Khabar", "Keterangan pokok", "Informasi tentang mubtada. Khabar satu kata ini marfu‘ dengan tanda dhammah disertai tanwin."],
  present: ["Fi‘il mudhari‘", "Kata kerja kini atau nanti", "Di sini tidak ada amil nashab atau jazm. Kata kerja ini marfu‘ dengan tanda dhammah."],
  neg: ["Huruf jazm", "Penyangkal", "Lam meniadakan perbuatan di masa lalu dan membuat fi‘il mudhari‘ setelahnya majzum."],
  jazm: ["Fi‘il mudhari‘", "Kata kerja setelah lam", "Lam membuat kata kerja ini majzum. Karena akhirnya berupa huruf shahih, tandanya sukun."],
  inna: ["Inna", "Penegas", "Inna membuat isimnya manshub dan khabarnya marfu‘."],
  ism: ["Isim inna", "Pokok setelah inna", "Semula mubtada. Setelah inna, isim ini menjadi manshub dengan tanda fathah."],
  news: ["Khabar inna", "Keterangan setelah inna", "Khabar inna tetap marfu‘. Di sini tandanya dhammah disertai tanwin."]
}
const examples = [
  ["Murid itu telah menulis pelajaran.",["كَتَبَ","past","telah menulis"],["الطَّالِبُ","actor","murid itu"],["الدَّرْسَ","object","pelajaran itu"]],
  ["Guru itu telah melihat murid itu.",["رَأَى","past","telah melihat","Mabni atas fathah yang diperkirakan pada alif maqshurah. Fathah tidak tampak pada huruf ini."],["الْمُعَلِّمُ","actor","guru itu"],["الطَّالِبَ","object","murid itu"]],
  ["Saya memberi salam kepada murid itu.",["سَلَّمْتُ","past","saya memberi salam","Fi‘il madhi ini mabni atas sukun karena bersambung dengan تُ. Kata ganti تُ berperan sebagai fa‘il."],["عَلَى","prep","kepada"],["الطَّالِبِ","after","murid itu"]],
  ["Murid itu rajin.",["الطَّالِبُ","topic","murid itu"],["مُجْتَهِدٌ","pred","rajin"]],
  ["Sungguh, murid itu rajin.",["إِنَّ","inna","sungguh"],["الطَّالِبَ","ism","murid itu"],["مُجْتَهِدٌ","news","rajin"]],
  ["Murid itu sedang menulis.",["يَكْتُبُ","present","sedang menulis"],["الطَّالِبُ","actor","murid itu"]],
  ["Murid itu tidak menulis.",["لَمْ","neg","tidak"],["يَكْتُبْ","jazm","menulis"],["الطَّالِبُ","actor","murid itu"]],
  ["Anak itu membuka pintu.",["فَتَحَ","past","telah membuka"],["الْوَلَدُ","actor","anak itu"],["الْبَابَ","object","pintu itu"]]
]
const forms = [
 ["Fi‘il madhi","فَعَلَ","Tindakan yang sudah terjadi."],
 ["Fi‘il mudhari‘","يَفْعُلُ","Tindakan yang sedang atau akan terjadi."],
 ["Mashdar","فَعْلٌ","Nama perbuatan tanpa keterangan waktu."],
 ["Isim fa‘il","فَاعِلٌ","Sebutan untuk pelaku."],
 ["Isim maf‘ul","مَفْعُولٌ","Sesuatu yang dikenai tindakan."],
 ["Fi‘il amr","اُفْعُلْ","Perintah kepada satu laki-laki."]
]
const roots = [
 ["ك ت ب",["كَتَبَ","ia telah menulis"],["يَكْتُبُ","ia sedang menulis"],["كِتَابَةٌ","kegiatan menulis","فِعَالَةٌ"],["كَاتِبٌ","penulis"],["مَكْتُوبٌ","yang ditulis"],["اُكْتُبْ","tulislah"]],
 ["ف ت ح",["فَتَحَ","ia telah membuka"],["يَفْتَحُ","ia sedang membuka","يَفْعَلُ"],["فَتْحٌ","pembukaan"],["فَاتِحٌ","pembuka"],["مَفْتُوحٌ","yang dibuka"],["اِفْتَحْ","bukalah","اِفْعَلْ"]],
 ["ن ص ر",["نَصَرَ","ia telah menolong"],["يَنْصُرُ","ia sedang menolong"],["نَصْرٌ","pertolongan"],["نَاصِرٌ","penolong"],["مَنْصُورٌ","yang ditolong"],["اُنْصُرْ","tolonglah"]]
]
examples.push(
  ['Zaid pergi ke masjid.', ['ذَهَبَ','past','telah pergi'], ['زَيْدٌ','actor','Zaid','Zaid adalah isim yang menjadi pelaku. Tanda rafa‘nya dhammah dengan tanwin.'], ['إِلَى','prep','ke'], ['الْمَسْجِدِ','after','masjid']],
  ['Kereta itu tiba.', ['وَصَلَ','past','telah tiba'], ['الْقِطَارُ','actor','kereta itu']],
  ['Zaid tidak menulis.', ['لَمْ','neg','tidak'], ['يَكْتُبْ','jazm','menulis'], ['زَيْدٌ','actor','Zaid','Zaid menjadi pelaku. Tanda rafa‘nya dhammah dengan tanwin.']],
  ['Zaid datang, saya melihat Zaid, dan saya melewati Zaid.',
    ['جَاءَ','past','telah datang'], ['زَيْدٌ','actor','Zaid','Sebagai pelaku, Zaid dibaca dengan akhiran -un.'],
    ['وَرَأَيْتُ','past','dan saya melihat','Wawu menghubungkan dua bagian kalimat. Akhiran تُ menunjukkan pelaku, yaitu saya.'],
    ['زَيْدًا','object','Zaid','Sebagai objek, Zaid dibaca dengan akhiran -an.'],
    ['وَمَرَرْتُ','past','dan saya lewat','Wawu menghubungkan dua bagian kalimat. Akhiran تُ menunjukkan pelaku, yaitu saya.'],
    ['بِزَيْدٍ','after','melewati Zaid','Ba adalah huruf jar. Zaid setelahnya dibaca dengan akhiran -in.']]
)
function exampleFor(lesson){
  return examples.findIndex(([, ...words])=>words.map(([text])=>text).join(' ')===lesson.example)
}
