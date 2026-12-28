// The main screen: one icon per dashboard. An icon is shown only when the signed-in person can open that dashboard's data file.
// This is display only: the permission itself is the one on the file in Microsoft 365, and every dashboard checks it again.
const C=window.CFG,$=id=>document.getElementById(id);
function say(text,label,fn){
  const p=document.createElement('p');p.textContent=text;$('msg').replaceChildren(p);
  if(label){const b=document.createElement('button');b.className='btn';b.textContent=label;b.onclick=fn;$('msg').append(b)}
}
/* true = has access, false = no access (403, 404), null = could not be checked */
async function canOpen(app,token){
  try{
    const r=await fetch(`https://graph.microsoft.com/v1.0/drives/${app.driveId}/items/${app.itemId}?$select=id`,
      {headers:{Authorization:'Bearer '+token},cache:'no-store',signal:AbortSignal.timeout(15000)});
    return r.ok?true:[403,404].includes(r.status)?false:null;
  }catch(e){return null}
}
function tile(app){
  const li=document.createElement('li'),a=document.createElement('a'),img=document.createElement('img'),b=document.createElement('b'),s=document.createElement('span');
  a.href=app.url;img.src=`icons/${app.id}.svg`;img.alt='';b.textContent=app.name;s.textContent=app.sub;a.append(img,b,s);li.append(a);return li;
}
async function show(getToken){
  $('apps').replaceChildren();say('בודק אילו דשבורדים פתוחים לך…');
  const token=await getToken(),ok=await Promise.all(C.apps.map(a=>canOpen(a,token)));
  const open=C.apps.filter((a,i)=>ok[i]),unknown=C.apps.filter((a,i)=>ok[i]===null);
  $('apps').replaceChildren(...open.map(tile));$('msg').replaceChildren();
  if(unknown.length)say('לא הצלחנו לבדוק את הגישה אל: '+unknown.map(a=>a.name).join(', ')+'.','לנסות שוב',()=>run(getToken));
  else if(!open.length)say('עוד לא נפתחה לך גישה לאף דשבורד. כדי לקבל גישה אפשר לפנות למשרד.');
}
const run=getToken=>show(getToken).catch(e=>say('משהו השתבש: '+e.message,'לנסות שוב',()=>run(getToken)));
async function start(){
  const m=new msal.PublicClientApplication({auth:{clientId:C.clientId,authority:'https://login.microsoftonline.com/'+C.tenantId,redirectUri:C.redirectUri},cache:{cacheLocation:'localStorage'}});
  const login=()=>m.loginRedirect({scopes:C.scopes});
  try{await m.initialize();const r=await m.handleRedirectPromise();if(r?.account)m.setActiveAccount(r.account)}
  catch(e){return say('הכניסה לא הצליחה: '+e.message,'כניסה עם Microsoft',login)}
  const a=m.getActiveAccount()||m.getAllAccounts()[0];
  if(!a)return say('נכנסים עם חשבון ה-Microsoft של החברה.','כניסה עם Microsoft',login);
  m.setActiveAccount(a);
  const out=document.createElement('button');out.className='lnk';out.textContent='יציאה';out.onclick=()=>m.logoutRedirect();
  $('who').replaceChildren((a.name||a.username)+' ',out);
  await run(async()=>{
    try{return (await m.acquireTokenSilent({scopes:C.scopes,account:a})).accessToken}
    catch(e){if(e instanceof msal.InteractionRequiredAuthError)await m.acquireTokenRedirect({scopes:C.scopes,account:a});throw e}
  });
}
start().catch(e=>say('הדף לא נטען: '+e.message,'לנסות שוב',()=>location.reload()));
