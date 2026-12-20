const SB_URL='https://mvwmactrbqfymffgdzws.supabase.co',SB_KEY='sb_publishable_aQocMnQXronlIXQ_k8KQMQ_qXpFNoDw';
const sb=supabase.createClient(SB_URL,SB_KEY);let USER=null,CT=null,PEND=null;
const setSync=t=>{const e=document.getElementById('sync');if(e)e.textContent=t};
async function push(){if(!USER||!PEND)return;const data=PEND;PEND=null;setSync('Saving…');
const{error}=await sb.from('libraries').upsert({user_id:USER.id,data,updated_at:new Date().toISOString()});
if(error){PEND=PEND||data;setSync('Offline – will retry');CT=setTimeout(push,5000)}else setSync('Saved')}
window.cloudSave=d=>{PEND=d;clearTimeout(CT);CT=setTimeout(push,1200)};
window.cloudFlush=async()=>{clearTimeout(CT);await push()};
addEventListener('beforeunload',()=>{if(PEND)push()});
function loginV(msg=''){document.body.className='hm';document.getElementById('app').innerHTML=`<div class="login"><h1>Writing Desk</h1>${msg?`<p>${msg}</p>`:''}
<input id="em" type="email" placeholder="Email" autocomplete="email"><input id="pw" type="password" placeholder="Password (at least 6 characters)" autocomplete="current-password">
<button id="li">Log in</button><button id="su">Create account</button><button id="fp" class="link">Forgot password?</button></div>`;
const v=()=>[em.value.trim(),pw.value];
li.onclick=async()=>{const[e,p]=v();const{error}=await sb.auth.signInWithPassword({email:e,password:p});error?loginV(error.message):location.reload()};
su.onclick=async()=>{const[e,p]=v();const{data,error}=await sb.auth.signUp({email:e,password:p,options:{emailRedirectTo:location.origin}});error?loginV(error.message):data.session?location.reload():loginV('Check your email and click the link to confirm your account, then log in here.')};
fp.onclick=async()=>{const[e]=v();if(!e)return loginV('Type your email first, then click "Forgot password?"');await sb.auth.resetPasswordForEmail(e,{redirectTo:location.origin});loginV('If that email has an account, a reset link is on its way.')};
pw.onkeydown=e=>{if(e.key=='Enter')li.click()}}
sb.auth.onAuthStateChange(async ev=>{if(ev=='PASSWORD_RECOVERY'){const p=prompt('Choose a new password (at least 6 characters)');if(p){const{error}=await sb.auth.updateUser({password:p});alert(error?error.message:'Password updated.')}}});
(async()=>{const{data:{session}}=await sb.auth.getSession();if(!session)return loginV();USER=session.user;let cloud=null,ok=true;
try{const{data,error}=await sb.from('libraries').select('data').eq('user_id',USER.id).maybeSingle();if(error)throw error;cloud=data&&data.data}catch(e){ok=false}
const owner=localStorage.getItem('wdesk-user');
if(cloud)localStorage.setItem('wdesk',JSON.stringify(cloud));else if(owner&&owner!==USER.id)localStorage.removeItem('wdesk');
localStorage.setItem('wdesk-user',USER.id);
const s=document.createElement('script');s.src='app.js';s.onload=()=>{setSync(ok?'Saved':'Offline – using this device');if(ok&&!cloud)cloudSave(S)};document.body.append(s)})();
