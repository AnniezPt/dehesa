function dehesaRequest(path,options={}){
 const headers=new Headers(options.headers)
 const session=sessionStorage.getItem('dehesa-session')
 if(session)headers.set('X-Dehesa-Session',session)
 return fetch('https://dehesa-cuaderno.astral-box-9497.chatgpt.site/api/'+path,{...options,headers,credentials:'omit',cache:'no-store',redirect:'error'})
}
async function start(){
 let state=null
 if(sessionStorage.getItem('dehesa-session')){
  const result=await dehesaRequest('state')
  if(result.status===401)sessionStorage.removeItem('dehesa-session')
  else if(result.ok)state=await result.json()
  else throw Error()
 }
 const page=await fetch(state?'panel.txt':'acceso.txt')
 if(!page.ok)throw Error()
 const template=await page.text()
 const markup=state?book(template,state.user,state.farm,state.members):template
 const doc=new DOMParser().parseFromString(markup,'text/html')
 const code=doc.querySelector('script')
 code.remove()
 document.head.replaceChildren(...doc.head.childNodes)
 document.body.replaceChildren(...doc.body.childNodes)
 const script=document.createElement('script')
 script.textContent=code.textContent
 document.body.append(script)
}
start().catch(()=>{document.body.innerHTML='<p id="status">No se pudo abrir el cuaderno. <a href="cuaderno.html">Volver a intentar</a></p>'})
