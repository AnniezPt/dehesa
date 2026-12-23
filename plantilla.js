const escapeField=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#39;")
const js=v=>JSON.stringify(v).replaceAll('<','\\u003c')
function book(template,u,f,m){
return template.replace(/{% if (not )?user.owner %}([\s\S]*?){% endif %}/g,(_,n,t)=>t.split('{% else %}')[Boolean(u.owner)!==Boolean(n)?0:1]||'').replace(/{{ (.*?) }}/g,(_,v)=>{
if(v==='animals|tojson')return js(JSON.parse(f.herd))
if(v.startsWith('members|'))return js(m)
if(v.includes(' if user.owner'))return u.owner?'Administrador':'Miembro'
if(v.includes('[0]'))return escapeField(u.name[0].toUpperCase())
const [expr,otherwise]=v.split(' or '),[obj,key]=expr.split('|')[0].split('.')
let value=(obj==='farm'?f:u)[key]||otherwise?.slice(1,-1)||''
if(v.includes('|tojson'))return js((obj==='farm'?f:u)[key])
return escapeField(value)
})
}
