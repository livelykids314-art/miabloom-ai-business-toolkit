const $=id=>document.getElementById(id);
let token=localStorage.getItem('mb_token'), currentTool='caption';
const tools={
caption:['Caption Promosi Generator','Buat caption promosi yang sesuai dengan target pelanggan.','Platform'],
description:['Deskripsi Produk Generator','Ubah detail produk menjadi deskripsi yang jelas dan meyakinkan.','Jenis kanal penjualan'],
tiktok:['Ide Konten TikTok Generator','Dapatkan ide konten, hook, dan arahan video.','Target durasi'],
script:['Script Video Promosi Generator','Susun naskah video promosi lengkap dengan adegan dan CTA.','Durasi video'],
design:['Desain Iklan Generator','Buat konsep visual, headline, dan prompt desain iklan.','Format desain']
};
function show(id){['auth','pending','app'].forEach(x=>$(x).hidden=x!==id);$('logoutBtn').hidden=id==='auth'}
function msg(el,t){$(el).textContent=t}
function tab(which){document.querySelectorAll('.tab').forEach(b=>b.classList.toggle('active',b.dataset.tab===which));$('loginForm').hidden=which!=='login';$('registerForm').hidden=which!=='register';msg('authMsg','')}
document.querySelectorAll('.tab').forEach(b=>b.onclick=()=>tab(b.dataset.tab));
async function api(path,data={},auth=false){let r=await fetch('/.netlify/functions/'+path,{method:'POST',headers:{'Content-Type':'application/json',...(auth&&token?{Authorization:'Bearer '+token}:{})},body:JSON.stringify(data)});let j=await r.json();if(!r.ok)throw Error(j.error||'Terjadi kesalahan');return j}
$('registerForm').onsubmit=async e=>{e.preventDefault();try{let j=await api('register',{name:$('regName').value,email:$('regEmail').value,password:$('regPassword').value});msg('authMsg',j.message)}catch(e){msg('authMsg',e.message)}};
$('loginForm').onsubmit=async e=>{e.preventDefault();try{let j=await api('login',{email:$('loginEmail').value,password:$('loginPassword').value});token=j.token;localStorage.setItem('mb_token',token);await boot()}catch(e){msg('authMsg',e.message)}};
async function boot(){if(!token){show('auth');return}try{let j=await api('me',{},true);if(j.status==='pending'){show('pending');return}if(j.status!=='approved')throw Error('Akun tidak aktif');$('memberName').textContent=j.name;show('app')}catch(e){token=null;localStorage.removeItem('mb_token');show('auth');msg('authMsg',e.message)}}
function logout(){token=null;localStorage.removeItem('mb_token');show('auth')} $('logoutBtn').onclick=logout;$('pendingLogout').onclick=logout;
function chooseTool(t){currentTool=t;document.querySelectorAll('.tool-card').forEach(b=>b.classList.toggle('selected',b.dataset.tool===t));$('toolTitle').textContent=tools[t][0];$('toolDesc').textContent=tools[t][1];$('extraLabel').firstChild.textContent=tools[t][2]+' ';let sel=$('platform');sel.innerHTML=(t==='description'?['Toko online','Marketplace','Website','Katalog WhatsApp']:t==='tiktok'?['15–30 detik','30–60 detik','60–90 detik']:t==='script'?['15 detik','30 detik','60 detik','90 detik']:t==='design'?['Feed Instagram','Story 9:16','Banner website','Poster']:['Instagram','TikTok','WhatsApp','Facebook','Marketplace']).map(x=>`<option>${x}</option>`).join('');$('resultWrap').hidden=true;msg('toolMsg','')}
document.querySelectorAll('.tool-card').forEach(b=>b.onclick=()=>chooseTool(b.dataset.tool));
$('generateForm').onsubmit=async e=>{e.preventDefault();$('generateBtn').disabled=true;$('generateBtn').textContent='Sedang membuat...';msg('toolMsg','AI sedang menyusun hasil untuk Anda.');try{let j=await api('generate',{tool:currentTool,product:$('product').value,audience:$('audience').value,details:$('details').value,tone:$('tone').value,platform:$('platform').value},true);$('result').textContent=j.result;$('resultWrap').hidden=false;msg('toolMsg','Selesai. Periksa dan sesuaikan hasil sebelum dipublikasikan.')}catch(e){msg('toolMsg',e.message)}finally{$('generateBtn').disabled=false;$('generateBtn').textContent='✦ Buat dengan AI'}};
$('copyBtn').onclick=async()=>{await navigator.clipboard.writeText($('result').textContent);$('copyBtn').textContent='Tersalin ✓';setTimeout(()=>$('copyBtn').textContent='Salin hasil',1600)};
boot();