// Use a public destination even on a private game URL or a local preview.
const strings={
 ja:['共有','リンクをコピー','コピーしました','リンクを選択してコピーしてください','その他のアプリ','呪積（じゅせき）｜13個の呪物を台座に置いて封印する、和風ホラーの3Dパズル。18歳以上向け。','15秒の特報'],
 en:['Share','Copy link','Copied','Select and copy the link','More apps','JUSEKI · Balance 13 cursed objects and seal them in this 3D horror puzzle. 18+','15-second trailer'],
 ko:['공유','링크 복사','복사했습니다','링크를 선택해 복사하세요','다른 앱','주세키 JUSEKI · 저주받은 물건 13개를 봉인하는 3D 공포 퍼즐. 18+','15초 예고편'],
 'zh-TW':['分享','複製連結','已複製','請選取並複製連結','其他應用程式','呪積 JUSEKI · 封印13件呪物的3D恐怖平衡解謎遊戲。18+','15秒預告片'],
 es:['Compartir','Copiar enlace','Copiado','Selecciona y copia el enlace','Otras apps','JUSEKI · Coloca y sella 13 objetos malditos en este puzle de terror en 3D. 18+','Tráiler de 15 segundos'],
 'pt-BR':['Compartilhar','Copiar link','Copiado','Selecione e copie o link','Outros apps','JUSEKI · Equilibre e sele 13 objetos amaldiçoados neste quebra-cabeça de terror em 3D. 18+','Trailer de 15 segundos']
}
export const shareTitle=lang=>strings[lang][0]
export function mountShare(box,lang,kind='game',score=''){
 const [label,copy,done,manual,more,summary,trailer]=strings[lang]
 const url='https://juseki.kokokikaku.com/'+(kind==='trailer'?'trailer/':kind==='guide'||lang!=='ja'?lang+'/':'')
 const text=(score?score+' · ':'')+summary+(kind==='trailer'?' '+trailer:'')
 box.className='share-box'
 box.setAttribute('role','group')
 box.setAttribute('aria-label',label)
 const row=document.createElement('div')
 const status=document.createElement('span')
 status.setAttribute('role','status')
 const fallback=document.createElement('input')
 fallback.readOnly=true
 fallback.hidden=true
 fallback.value=url
 fallback.setAttribute('aria-label',manual)
 function manualCopy(){
   status.textContent=manual
   fallback.hidden=false
   fallback.focus()
   fallback.select()
 }
 function add(caption,action){
   const link=typeof action==='string'
   const el=document.createElement(link?'a':'button')
   el.textContent=caption
   if(link){el.href=action;el.target='_blank';el.rel='noopener noreferrer'}
   else{el.type='button';el.onclick=action}
   row.append(el)
 }
 add('X','https://twitter.com/intent/tweet?text='+encodeURIComponent(text)+'&url='+encodeURIComponent(url))
 add('LINE','https://line.me/R/share?text='+encodeURIComponent(text+'\n'+url))
 add(copy,async()=>{
   try{await navigator.clipboard.writeText(url);fallback.hidden=true;status.textContent=done}
   catch{manualCopy()}
 })
 if(typeof navigator.share==='function')add(more,async()=>{
   try{await navigator.share({title:'呪積 JUSEKI',text,url})}
   catch(e){if(e?.name!=='AbortError')manualCopy()}
 })
 box.replaceChildren(row,status,fallback)
}
