const $=s=>document.querySelector(s),
esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),
LS=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},
SV=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}},
P=window.PROVIDERS;
if(LS('kv')!==2){SV('keys',{});SV('kv',2)}
let uk=LS('keys')||{},keys=Object.assign({},window.DEFAULT_KEYS,uk),auth=LS('auth')||{},proxy=LS('proxy')||'',custom=LS('custom')||[],cur=null;
let customProviders=LS('customProviders')||{},providerOverrides=LS('providerOverrides')||{},selectedCategory='All',workspace=LS('workspace')||[],endpointVersions=new Map();
Object.assign(P,customProviders,providerOverrides);
const pq=s=>{const o={},v={},z={},f={},q=[];(s?s.split(','):[]).forEach(x=>{const m=x.match(/^([^=:]+)([=:])(.*)$/);let n=m?m[1]:x;const op=n.endsWith('?');if(op)n=n.slice(0,-1);const fl=n.endsWith('@');if(fl)n=n.slice(0,-1);if(m&&m[2]==='=')o[n]=m[3].split('|');else if(m)v[n]=m[3];if(op)z[n]=1;if(fl)f[n]=1;q.push(n)});return{q,o,v,z,f}};
const ACR={ai:'AI',tts:'TTS',ocr:'OCR',qr:'QR',url:'URL',ig:'IG',tt:'TikTok',yt:'YouTube',pdf:'PDF',mp3:'MP3',mp4:'MP4',gif:'GIF',png:'PNG',jpg:'JPG',api:'API',id:'ID',hd:'HD',ip:'IP',wa:'WA'};
const pretty=s=>String(s).replace(/([a-z])([A-Z])/g,'$1 $2').replace(/[-_.]+/g,' ').trim().split(/\s+/).map(w=>ACR[w.toLowerCase()]||w[0].toUpperCase()+w.slice(1).toLowerCase()).join(' ');
const G=(l,s)=>s.split(',').forEach(k=>CM[k]=l);const CM={};
G('AI & Chat','ai,chat,chatgpt');G('Downloader','downloader,download,dl,capcut,drive,pixivdl,pptiktok,soundcloud,spotify,twitter,igstory,joox');
G('Maker & Canvas','maker,canvas,ephoto1,ephoto2,ephoto3,ephoto360,photooxy1,photooxy2,photooxy3,photofunia,textprome,textprome2,creator,creator1,creator2,meme,quotes');
G('Edit Foto','filter,editor');G('Pencarian','search,pencarian');G('Stalker','stalk,stalkig,stalktiktok,stalker');
G('Game','akinator,bgmi,coc,codm,cr,freefire,genshin,heroml,higghdomino,minecraft,mobilelegend,osuname,pubg,sausageman,game,games,tebak');
G('Berita','cnnindonesia,news,berita,kumparan,liputan6');G('Islami','quran,islami,hadits,kisahnabi,niatsholat,sholat');
G('Primbon','primbon,weton,zodiak,jodoh,jadian');G('Konversi & File','convert,converter,gtts');
G('Info & Utilitas','bank,bps,callingcode,corona,countdown,cuaca,getcontact,github,ipaddress,jadwaltv,kamus,kbbi,sms,spam,tagihanlistrik,translate,visitor,im3,morse,base,tools,tool');
G('Random','random,random2');G('Anime & Manga','anime,manga');G('Sticker','sticker');G('Musik','music,audio');G('Hiburan & Teks','entertainment');
const KR=[['Downloader',/tiktok|youtube|ytmp|ytplay|ytaudio|ytvideo|instagram|^ig-|facebook|twitter|spotify|pinterest|mediafire|drive|mega|soundcloud|capcut|likee|snack|threads|telegram|terabox|download|savefrom|igdl|fbdl|ttdl|apkdl|jooxplay|smule|moddroid|mirrorcreator|pixiv|playstore/i],['Sticker',/stickerwa|telestick|linestick|sticker/i],['AI & Chat',/gpt|chat|gemini|llama|bard|copilot|blackbox|deepseek|openai|claude|mistral|qwen|luminai|simi|bing|prompt|diffusion|dall|flux|^ai/i],['Berita',/cnnindonesia|detik|kumparan|liputan6|republika|newsinfo|turnbackhoax|indbeasiswa|onecak|jalantikus/i],['Anime & Manga',/drakor|filmapik|lk21|kusonime|manga|mangatoon|neonime|otakudesu|storynime|webtoon|konachan|yugioh|superhero|wattpad|character/i],['Edit Foto',/remini|upscale|removebg|nobg|blur|enhance|colorize|ghibli|toanime|wasted|jail|triggered|affect|beautiful|filter|deepfry|zombie|facedetect|genderdetect|agedetect|imagecolor|wmit|nsfwcheck|reverseyandex/i],['Maker & Canvas',/ktpmaker|hartacustom|hartatahta|^ttp|nulis|carbon|emojimix|smoji|phcomment|tweettrump|pacarserti|welcomeimage|goodbye|welcome|brat/i],['Islami',/quran|surah|doa|hadis|sholat|asmaul|tafsir|kisah|nabi|ramadhan|idulfitri/i],['Primbon',/primbon|zodiak|artinama|artimimpi|jodoh|nomorhoki|ramal|shio|weton/i],['Game',/tebak|asahotak|siapakah|susunkata|sambungkata|caklontong|family100|akinator|bgmi|codm|growtopia|growstocks|gtapassed/i],['Konversi & File',/convert|^to[a-z]+|base64|tourl|ocr|qr|speech|urltoimg/i],['Tools',/shortlink|ouo|ssweb|domaincheck|proxysite|vccgenerator|checkapikey|rank|gsuggest|travelroute|jaraktempuh|upperlower|^wait$/i],['Info & Utilitas',/cuaca|weather|gempa|jadwal|kurs|bmkg|harga|resi|kodepos|callingcode|whois|countdown|^ip/i],['Hiburan & Teks',/alay|bucin|cerpen|cerita|quote|pantun|puisi|gombal|fakta|bijak|truth|dare|joke|meme|roast|badboy|badgirl|goodboy|goodgirl|fuckboy|fuckgirl|hilih|bahasa/i],['Pencarian',/search|cari|google|gimage|gsmarena|brainly|wiki|lirik|lyric|chord|kbbi|urdict|roboguru|resoomer|unsplash|wallpaper|shopee|groupwhatsapp|ighashtag|^yt/i]];
const isVal=s=>/^\d+$/.test(s)||/^[a-f0-9]{12,}$/.test(s)||/^(nama|name|user|id|text)\d$/i.test(s)||(s.length>=8&&/[A-Z]/.test(s)&&(s.match(/\d/g)||[]).length>=3);
const normE=a=>{
 const[p,c,n,path,q,d]=a;
 if(/\/(statistic|tos)$/.test(path))return null;
 const b=path.split('/').filter(Boolean);let pv=0;
 while(b.length>1&&isVal(b[b.length-1])){b.pop();pv=1}
 const last=b[b.length-1]||'';
 let cat=CM[String(c).toLowerCase()]||(c==='Lainnya'?null:pretty(c));
 if(!cat){cat='Lainnya';for(const[k,r]of KR)if(r.test(last)){cat=k;break}}
 return[p,cat,pretty(last),path,q,pv?'Path memuat contoh nilai. Ganti lewat Lanjutan › Path.':(d||''),pv];
};
const methodKey=m=>{const v=String(m||'GET').trim().toUpperCase().replace(/\s+/g,' ');return v==='POST'?'POST JSON':v},pathKey=a=>a[0]+'|'+String(a[3]||'').split('?')[0].toLowerCase(),endpointKey=a=>pathKey(a)+'|'+methodKey(a[7]),seenPaths=new Set(window.ENDPOINTS.map(pathKey)),seenP=new Set(window.ENDPOINTS.map(endpointKey)),GEN=(window.GENERATED||[]).map(normE).filter(a=>{if(!a)return false;const pk=pathKey(a),k=endpointKey(a);if(!a[7]&&seenPaths.has(pk))return false;if(seenP.has(k))return false;seenPaths.add(pk);seenP.add(k);return true});
GEN.sort((a,b)=>a[1].localeCompare(b[1])||a[2].localeCompare(b[2]));
const dup={};GEN.forEach(a=>{const k=a[0]+'|'+a[1]+'|'+a[2];dup[k]=(dup[k]||0)+1});
GEN.forEach(a=>{if(dup[a[0]+'|'+a[1]+'|'+a[2]]>1){const s=a[3].split('/').filter(Boolean);if(s.length>1)a[2]+=' ('+pretty(s[s.length-2])+')'}});
const ALL0=window.ENDPOINTS.concat(GEN).map(a=>({p:a[0],c:a[1],n:a[2],path:a[3],...pq(a[4]),d:a[5]||'',pv:a[6],m:a[7],ph:a[8]||{},k:a[9]}));
const all=()=>ALL0.concat(custom);
const mode=id=>auth[id]||(P[id]||{}).auth||'none';
const media=(u,t)=>{t=t||u;return /image\/|\.(png|jpe?g|gif|webp)(\?|$)/i.test(t)?`<img src="${esc(u)}" alt="hasil">`:/video\/|\.(mp4|webm)(\?|$)/i.test(t)?`<video src="${esc(u)}" controls></video>`:/audio\/|\.(mp3|m4a|ogg|wav)(\?|$)/i.test(t)?`<audio src="${esc(u)}" controls></audio>`:''};

function dlg(t,b,ok,label){
 const d=document.createElement('div');d.className='ov';
 d.innerHTML=`<div class="win" role="dialog" aria-modal="true" style="width:min(520px,94vw);max-height:90vh;overflow:auto"><div class="bar"><span>${t}</span><button class="x" aria-label="Tutup">✕</button></div><div class="bd">${b}</div><div class="ft">${ok?`<button class="ok">${label||'Simpan'}</button> `:''}<button class="x">${ok?'Batal':'Tutup'}</button></div></div>`;
 document.body.append(d);
 const prev=document.activeElement,esc=ev=>{if(ev.key==='Escape'&&[...document.querySelectorAll('.ov')].pop()===d)close()},
 close=()=>{d.remove();document.removeEventListener('keydown',esc);if(prev&&prev.focus)prev.focus()};
 document.addEventListener('keydown',esc);
 d.querySelectorAll('.x').forEach(x=>x.onclick=close);
 d.onclick=ev=>{if(ev.target===d)close()};
 if(ok)d.querySelector('.ok').onclick=()=>{if(ok(d)!==false)close()};
 return d;
}

let th=Object.assign({d:'#008080',a:'#000080',b:'#1084d0'},LS('theme')||{});
function applyTheme(d,a,b,save){th={d,a,b};const s=document.documentElement.style;s.setProperty('--desk',d);s.setProperty('--t1',a);s.setProperty('--t2',b);if(save)SV('theme',th)}
const mix=h=>'#'+[1,3,5].map(i=>{const c=parseInt(h.substr(i,2),16);return Math.round(c+(255-c)*.4).toString(16).padStart(2,'0')}).join('');
const TH=[['Klasik','#008080','#000080','#1084d0'],['Biru Laut','#1d4e89','#0b2a52','#3b7fd4'],['Hutan','#2e6b3a','#1b4d2a','#4a9a5c'],['Ungu','#6a2c91','#4b0a78','#b24bd1'],['Marun','#7a2230','#5a0f1c','#c0485a'],['Oranye','#b8601e','#8a3b0c','#e89a4b'],['Gelap','#1b1b1b','#222222','#666666']];
const CT=[['✉ Email','mailto:mzuhrulmilal@gmail.com'],['📷 Instagram','https://instagram.com/oezyabcd'],['🐙 GitHub','https://github.com/AxellAja'],['🎵 TikTok','https://www.tiktok.com/@oezyabcd'],['💬 WhatsApp','https://wa.me/6285726793717']];
applyTheme(th.d,th.a,th.b);

function renderList(){
 const f=($('#s').value||'').toLowerCase().trim(),ws=f.split(/\s+/).filter(Boolean),L=all();
 const searchMatches=[];
 L.forEach((e,i)=>{
  const provider=P[e.p]||{name:e.p,base:''};
  if(ws.length){const hay=(e.n+' '+e.c+' '+e.path+' '+e.d+' '+provider.name+' '+provider.base).toLowerCase();if(!ws.every(w=>hay.includes(w)))return}
  searchMatches.push(i);
 });
 const matches=selectedCategory==='All'?searchMatches:selectedCategory==='AI Center'?searchMatches.filter(i=>/^AI/.test(OEZY_STUDIO.categoryOf(L[i]))):searchMatches.filter(i=>OEZY_STUDIO.categoryOf(L[i])===selectedCategory);
 const cats=OEZY_STUDIO.categoryCounts(L,searchMatches),allCats=['All',...OEZY_STUDIO.CATEGORY_ORDER.filter(c=>c!=='Other'),'Request & Custom','Other'];
 const navHtml=allCats.filter(cat=>cat==='All'||(cats[cat]||0)>0).map(cat=>{
  const count=cat==='All'?matches.length:(cats[cat]||0);
  return `<button type="button" class="category-btn${selectedCategory===cat?' active':''}" data-cat="${esc(cat)}"><span>${cat==='All'?'▦':cat==='AI & Chat'?'✦':cat==='Downloader'?'⇩':cat==='Image & Design'?'▧':cat==='Search'?'⌕':cat==='Social & Profile'?'◎':cat==='Anime & Manga'?'◈':cat==='News & Weather'?'☼':cat==='Games'?'♟':cat==='Audio & Music'?'♫':cat==='Religion & Primbon'?'☾':cat==='Text & Random'?'❝':cat==='File & Converter'?'⇄':cat==='Developer Tools'?'⌘':cat==='Data & Utilities'?'▤':cat==='Request & Custom'?'＋':'◇'}</span><b>${esc(cat==='All'?'Semua':cat)}</b><small>${count.toLocaleString('id-ID')}</small></button>`;
 }).join('');
 const nav=$('#nav-cats');if(nav)nav.innerHTML=navHtml;
 const mob=$('#mobile-cats');if(mob)mob.innerHTML=navHtml;
 const providerCount=new Set(matches.map(i=>L[i].p).filter(id=>id!=='free')).size;
 const apiMatchCount=matches.filter(i=>L[i].p!=='free').length,freeMatchCount=matches.length-apiMatchCount;
 $('#cnt').textContent=`${apiMatchCount.toLocaleString('id-ID')} API endpoint · ${providerCount} provider · ${allCats.filter(c=>c!=='All'&&(cats[c]||0)>0).length} kategori${freeMatchCount?` · ${freeMatchCount} request bebas`:''}`;
 $('#stat-endpoints') && ($('#stat-endpoints').textContent=L.filter(e=>e.p!=='free').length.toLocaleString('id-ID'));
 $('#stat-providers') && ($('#stat-providers').textContent=Object.keys(P).filter(id=>id!=='free').length);
 $('#stat-categories') && ($('#stat-categories').textContent=allCats.filter(c=>c!=='All'&&(cats[c]||0)>0).length);
 $('#list-count') && ($('#list-count').textContent=providerCount+' PROVIDERS');
 const idx={};L.forEach((e,i)=>{idx[ek(e)]=i});
 const fav=lsj('fav',[]),rec=lsj('recent',[]),bad=lsj('bad',{});
 const virtual=(title,keys)=>{const is=keys.map(k=>idx[k]).filter(i=>i!==undefined&&matches.includes(i));return is.length?`<section class="quick-section"><div class="section-label">${title}</div>${is.slice(0,8).map(i=>`<button type="button" class="it quick-it" data-i="${i}">★ ${esc(L[i].n)} <small>${esc(P[L[i].p]?.name||L[i].p)}</small></button>`).join('')}</section>`:''};
 let html='';
 if(!f&&selectedCategory==='All')html+=virtual('⭐ FAVORIT',fav)+virtual('◷ TERAKHIR DIPAKAI',rec);
 const allGroups=OEZY_STUDIO.buildGroups(L,L.map((_,i)=>i),Object.keys(P));
 endpointVersions=new Map();
 allGroups.forEach(group=>group.indices.forEach((i,versionIndex)=>endpointVersions.set(ek(L[i])+'|'+methodKey(L[i].m),{version:versionIndex+1,total:group.indices.length,title:group.title})));
 const groups=allGroups.map(group=>({...group,allIndices:group.indices.slice(),total:group.indices.length,indices:group.indices.filter(i=>matches.includes(i))})).filter(group=>group.indices.length);
 const byCat=new Map();
 groups.forEach(group=>{if(!byCat.has(group.category))byCat.set(group.category,[]);byCat.get(group.category).push(group)});
 const orderedCats=selectedCategory==='All'?OEZY_STUDIO.CATEGORY_ORDER.concat(['Request & Custom']):selectedCategory==='AI Center'?['AI & Chat','AI Media']:[selectedCategory];
 orderedCats.forEach(category=>{
  const groupList=byCat.get(category)||[];if(!groupList.length)return;
  html+=`<section class="catalog-section"><div class="catalog-section-head"><h3>${esc(category)}</h3><span>${groupList.reduce((n,g)=>n+g.indices.length,0).toLocaleString('id-ID')} endpoint</span></div><div class="feature-groups">`;
  groupList.forEach(group=>{
   const multi=group.total>1;
   const versionRows=group.indices.map((i,versionIndex)=>{
    const e=L[i],provider=P[e.p]||{name:e.p},v=group.allIndices.indexOf(i)+1;
    const label=group.total>1?`<span class="version-tag">V${v}</span>`:'';
    const meta=`${provider.name} · ${e.m||'GET'} · ${e.path||'Custom URL'}`;
    return `<button type="button" class="it variant-it${bad[ek(e)]?' bd':''}" data-i="${i}">${label}<span class="variant-copy"><b>${esc(provider.name)}</b><small>${esc(meta)}</small></span><span class="variant-open">›</span></button>`;
   }).join('');
   if(multi){
    html+=`<details class="feature-group" ${f?'open':''}><summary><span class="feature-title">${esc(group.title)}</span><span class="feature-meta"><span class="variant-count">${group.indices.length===group.total?group.total:group.indices.length+'/'+group.total} versi</span><span class="chevron">⌄</span></span></summary><div class="variant-list">${versionRows}</div></details>`;
   }else{
    const e=L[group.indices[0]],provider=P[e.p]||{name:e.p};
    html+=`<button type="button" class="it feature-single${bad[ek(e)]?' bd':''}" data-i="${group.indices[0]}"><span class="single-icon">${category==='AI & Chat'?'✦':category==='Downloader'?'⇩':category==='Image & Design'?'▧':category==='Games'?'♟':'◇'}</span><span class="variant-copy"><b>${esc(group.title)}</b><small>${esc(provider.name)} · ${esc(e.path||'Custom URL')}</small></span><span class="variant-open">›</span></button>`;

   }
  });
  html+='</div></section>';
 });
 $('#list-content').innerHTML=html||'<div class="empty-state"><b>Tidak ada endpoint yang cocok.</b><p>Coba kata kunci atau kategori lain.</p><button type="button" id="ce">Bersihkan filter</button></div>';
 const heading=$('#list-heading');if(heading)heading.textContent=selectedCategory==='All'?'Semua API':selectedCategory;
 const sub=$('#list-subtitle');if(sub)sub.textContent=f?`Hasil pencarian untuk “${$('#s').value.trim()}”`:'Pilih fitur untuk melihat provider dan mencoba endpoint.';
}

const KP=['url','text','query','q','prompt','link','image','imageUrl','id','name','number','lang','username','message','title','content','nama','kota','tanggal'];
const GUESS=e=>e.c==='Downloader'?'url':/Pencarian|Stalker/.test(e.c)?'query':'text';
function addRow(n,v){const r=document.createElement('div');r.className='row';r.innerHTML=`<input class="pn" list="pl" placeholder="nama parameter" value="${esc(n||'')}" autocomplete="off"><input class="pv" placeholder="nilai" value="${esc(v||'')}" autocomplete="off">`;r.querySelector('.pv').onkeydown=ev=>{if(ev.key==='Enter')run()};$('#pb').append(r);return r}
function hintH(msg,e){
 const s=String(msg||''),have=new Set([...document.querySelectorAll('[data-q]')].map(x=>x.dataset.q).concat([...document.querySelectorAll('#pb .pn')].map(x=>x.value.trim()))),c=new Set();
 KP.forEach(k=>{if(new RegExp('(^|[^a-zA-Z])'+k+'([^a-zA-Z]|$)','i').test(s))c.add(k)});
 (s.match(/['"`]([A-Za-z_]{2,20})['"`]/g)||[]).forEach(t=>c.add(t.slice(1,-1)));
 const l=[...c].filter(k=>!have.has(k)&&!/^(status|message|error|apikey|true|false|success|result)$/i.test(k));
 return l.length&&document.querySelector('#pb')?`<p>💡 Server menyebut parameter:</p><p>${l.slice(0,6).map(k=>`<button type="button" data-addp="${esc(k)}">➕ ${esc(k)}</button>`).join(' ')}</p>`:'';
}
function show(i){
 cur=all()[i];const e=cur,pr=P[e.p]||{name:e.p,base:''},free=e.p==='free',version=endpointVersions.get(ek(e)+'|'+methodKey(e.m));
 const versionBadge=version&&version.total>1?`<span class="detail-version">V${version.version} / V${version.total}</span>`:'';
 $('#det').innerHTML=`<div class="detail-top"><p class="bkp"><button class="back" id="bk">← Kembali</button></p><span class="detail-kicker">${esc(OEZY_STUDIO.categoryOf(e))}</span><h2>${esc(e.n)} ${versionBadge} ${e.p==='free'?'':`<button type="button" class="star" id="sf" aria-label="Favorit">${lsj('fav',[]).includes(ek(e))?'★':'☆'}</button>`}</h2><p class="provider-line"><b>${esc(pr.name)}</b><span>·</span>${esc(e.c)}<span>·</span><code>${esc(e.path||'URL lengkap')}</code></p>${e.d?`<p class="detail-description">${esc(e.d)}</p>`:''}</div>`
  +`<div class="request-panel"><div class="panel-heading"><b>Request Builder</b><span class="method-chip">${esc(e.m||'GET')}</span></div>`
  +e.q.filter(q=>q!=='__q').map(q=>{const op=(e.o||{})[q];return `<label>${esc(q)}${(e.z||{})[q]?' <small>(opsional)</small>':''}${op?`<select data-q="${esc(q)}">${op.map(x=>`<option${x.endsWith('*')?' selected':''}>${esc(x.replace('*',''))}</option>`).join('')}</select>`:`<input data-q="${esc(q)}" placeholder="${esc((e.ph||{})[q]||q)}" value="${esc((e.v||{})[q]||'')}" autocomplete="off">${isF(q,e)?`<input type="file" data-f="${esc(q)}" accept="image/*,video/*,audio/*">`:''}`}</label>`}).join('')
  +(free?`<fieldset><legend>Parameter tambahan</legend><div id="pb"></div><button type="button" id="pa">＋ Tambah parameter</button><datalist id="pl">${KP.map(k=>`<option value="${k}">`).join('')}</datalist><p class="m">Masukkan parameter sesuai dokumentasi endpoint.</p></fieldset>`:'')
  +(e.p!=='free'?`<details class="advanced-panel" ${e.pv||(e.m&&e.m!=='GET')?'open':''}><summary>Pengaturan lanjutan</summary><label>Path<input id="pe" value="${esc(e.path)}"></label><label>Metode<select id="mt">${['GET','POST JSON','POST form','PUT JSON','PATCH JSON','DELETE'].map(o=>`<option${((e.m==='POST'?'POST JSON':e.m)||'GET')===o?' selected':''}>${o}</option>`).join('')}</select></label></details>`:'')
  +`<div class="devtools-actions"><button id="go" class="primary-action">▶ Jalankan request</button><button type="button" id="codegen">Generate Code</button><button type="button" id="save-request">Simpan ke Workspace</button></div></div><div id="out" class="response-panel"><div class="response-placeholder">Response akan muncul di sini setelah request dijalankan.</div></div>`;
 $('#go').onclick=run;$('#codegen').onclick=()=>window.openCodeGenerator(cur);$('#save-request').onclick=saveCurrentRequest;$('#bk').onclick=()=>{$('#app').classList.remove('vd');renderList()};
 if($('#sf'))$('#sf').onclick=()=>{const k=ek(e),f=lsj('fav',[]),j=f.indexOf(k);if(j>=0)f.splice(j,1);else f.unshift(k);SV('fav',f);$('#sf').textContent=j>=0?'☆':'★';toast(j>=0?'Dihapus dari favorit':'Ditambah ke favorit')};
 if(free){$('#pa').onclick=()=>addRow('','').querySelector('.pn').focus();addRow(GUESS(e),'')}
 document.querySelectorAll('[data-q]').forEach(x=>x.onkeydown=ev=>{if(ev.key==='Enter')run()});
 $('#app').classList.add('vd');$('#det').scrollTop=0;
}

const kind=(u,k)=>{const x=u.split(/[?#]/)[0].toLowerCase();
 if(/\.(png|jpe?g|gif|webp|avif|bmp)$/.test(x))return'img';
 if(/\.(mp4|webm|mov|m4v)$/.test(x))return'vid';
 if(/\.(mp3|m4a|ogg|wav|opus|aac|flac)$/.test(x))return'aud';
 if(/thumb|cover|image|photo|poster|avatar|pic|img/i.test(k))return'img';
 if(/video|mp4|nowm|watermark/i.test(k))return'vid';
 if(/audio|mp3|music|sound/i.test(k))return'aud';
 return'file'};
const LBL={img:'Unduh Gambar',vid:'Unduh Video',aud:'Unduh Audio',file:'Unduh File'},
ERR=` onerror="this.outerHTML='<small>Preview tidak bisa dimuat. Tombol unduh tetap bisa dipakai.</small>'"`;
function cards(j){
 const seen=new Set(),out=[];let n=0;
 const walk=(o,k)=>{
  const c={info:[],media:[]},sub=[];
  const add=(v,key)=>{
   if(typeof v==='string'&&/^https?:\/\/\S+$/i.test(v)){if(!seen.has(v)&&n<30){seen.add(v);n++;c.media.push({u:v,k:key,t:kind(v,key)})}}
   else if(v&&typeof v==='object')sub.push([v,key]);
   else if(v!==null&&v!==undefined&&v!==''&&!/^(status|success|code|creator|ok|developer)$/i.test(key)&&c.info.length<10)c.info.push([key,String(v)]);
  };
  if(Array.isArray(o))o.forEach(v=>add(v,k));else for(const key in o)add(o[key],key);
  if(c.info.length||c.media.length)out.push(c);
  sub.forEach(s=>{if(out.length<14)walk(s[0],s[1])});
 };
 walk(j,'');return out;
}
function card(c){
 const ti=c.info.find(i=>/^(title|name|judul|caption)$/i.test(i[0])),
 rows=c.info.filter(i=>i!==ti).map(i=>`<tr><td class="m">${esc(i[0])}</td><td>${esc(i[1].slice(0,140))}</td></tr>`).join(''),
 po=(c.media.find(m=>m.t==='img')||{}).u,
 pv=c.media.map(m=>m.t==='img'?`<img src="${esc(m.u)}" loading="lazy" alt="preview"${ERR}>`:m.t==='vid'?`<video src="${esc(m.u)}" controls playsinline preload="metadata"${po?` poster="${esc(po)}"`:''}${ERR}></video>`:m.t==='aud'?`<audio src="${esc(m.u)}" controls preload="none"${ERR}></audio>`:'').join(''),
 bt=c.media.map(m=>`<a class="btn" href="${esc(m.u)}" data-dl="${esc(m.u)}" data-n="${esc(m.n||'')}" target="_blank" rel="noopener" download="${esc(m.n||'')}">⬇ ${LBL[m.t]}${m.k?' · '+esc(m.k):''}</a>`).join('');
 return `<fieldset>${ti?`<legend>${esc(ti[1].slice(0,60))}</legend>`:''}${pv}${rows?`<table>${rows}</table>`:''}<div class="bts">${bt}</div></fieldset>`;
}
const HM={404:'Endpoint tidak ditemukan. Coba edit Path di Lanjutan.',405:'Endpoint ini mungkin butuh metode POST. Coba ganti Metode di Lanjutan.',400:'Parameter kurang atau salah.',422:'Parameter kurang atau salah.',500:'Error di server API.',502:'Server API sedang bermasalah.',503:'Server API sedang bermasalah.'};
const stat=r=>r.ok?`<p class="m">✔ Berhasil (${r.status}) ${CU}</p>`:`<p class="er">✖ Gagal (HTTP ${r.status})</p>`+(HM[r.status]?`<p class="m">${HM[r.status]}</p>`:'');
const FP=/^(img|image|imageurl|photo|foto|gambar|avatar|pp|file)$/i,isF=(q,e)=>(e.f&&e.f[q])||FP.test(q);
const kl=id=>String(keys[id]||'').split('|').map(s=>s.trim()).filter(Boolean),kix={};
const LW=/limit|quota|kuota|exceed|habis|expired|api ?key|unauthori[sz]ed|forbidden|credit|saldo/i,limited=(r,j)=>[429,402,401].includes(r.status)||(r.status===403&&!!j&&LW.test(JSON.stringify(j).slice(0,600)))||!!(j&&typeof j==='object'&&(j.status===false||j.success===false)&&LW.test(JSON.stringify(j).slice(0,600)));
const firstUrl=o=>{let r=null;const w=v=>{if(r)return;if(typeof v==='string'){if(/^https?:\/\/\S+$/i.test(v))r=v}else if(v&&typeof v==='object')for(const x in v)w(v[x])};w(o);return r};
async function up(file){
 const jobs=[];
 if(/^image\//.test(file.type))jobs.push(['gen',async k=>{const fd=new FormData();fd.append('image',file);return(await fetch('https://gateway.gencipta.com/v1/drive/images',{method:'POST',headers:{Accept:'application/json',Authorization:'Bearer '+k},body:fd})).json()}]);
 jobs.push(['lol',async k=>{const fd=new FormData();fd.append('file',file);return(await fetch('https://api.lolhuman.xyz/api/filetourl?apikey='+encodeURIComponent(k),{method:'POST',body:fd})).json()}]);
 for(const[id,fn]of jobs)for(const k of kl(id)){try{const u=firstUrl(await fn(k));if(u)return u}catch(_){}}
 throw new Error('upload');
}
document.addEventListener('click',async ev=>{
 const a=ev.target.closest&&ev.target.closest('a[data-dl]');if(!a)return;
 ev.preventDefault();const u=a.dataset.dl,t0=a.textContent;a.textContent='⏳ Mengunduh…';
 const get=async x=>{const r=await fetch(x,{referrerPolicy:'no-referrer'});if(!r.ok||+(r.headers.get('content-length')||0)>3e8)throw 0;return r.blob()};
 try{
  let b;try{b=await get(u)}catch(_){if(!proxy)throw 0;b=await get(proxy+encodeURIComponent(u))}
  const l=document.createElement('a'),ext=(b.type.split('/')[1]||'bin').split(/[;+]/)[0],nm=a.dataset.n||((u.split(/[?#]/)[0].split('/').pop()||'').replace(/[^\w.\-]/g,'_')||'unduhan');
  l.href=URL.createObjectURL(b);l.download=/\.\w{2,5}$/.test(nm)?nm:nm+'.'+ext;document.body.append(l);l.click();l.remove();
  a.textContent='✔ Selesai';
 }catch(_){a.textContent='↗ Ketuk lagi untuk membuka';delete a.dataset.dl}
 setTimeout(()=>{a.textContent=t0},3500);
});
const lsj=(k,d)=>LS(k)||d,ek=e=>e.p+'|'+e.path;
let lastUrl='';
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const toast=m=>{let t=$('#toast');if(!t){t=document.createElement('div');t.id='toast';t.setAttribute('role','status');document.body.append(t)}t.textContent=m;t.className='on';clearTimeout(t._t);t._t=setTimeout(()=>{t.className=''},2500)};
async function copy(s,msg){try{await navigator.clipboard.writeText(s);toast(msg||'Disalin')}catch(_){toast('Browser menolak menyalin')}}
function mark(e,st,same){
 if(e.p==='free')return;
 const rc=lsj('recent',[]).filter(k=>k!==ek(e));rc.unshift(ek(e));SV('recent',rc.slice(0,8));
 const bd=lsj('bad',{});if(st===404&&same)bd[ek(e)]=1;else if(st<400)delete bd[ek(e)];SV('bad',bd);
}
async function fetchT(u,init,ms){
 ms=ms||25000;const n=(init&&init.method==='POST')?1:3;let last;
 for(let i=0;i<n;i++){
  const c=new AbortController(),t=setTimeout(()=>c.abort(),ms);
  try{
   const r=await fetch(u,Object.assign({},init,{signal:c.signal}));clearTimeout(t);
   if(i===n-1||![500,502,503,504,529].includes(r.status))return r;
   const ra=+(r.headers.get('retry-after')||0);await sleep(Math.min(ra?ra*1000:600*2**i+Math.random()*300,8000));
  }catch(e){clearTimeout(t);last=e;if(i===n-1)throw e;await sleep(600*2**i+Math.random()*300)}
 }
 throw last;
}
const CU='<button type="button" class="cu">📋 Salin URL</button>';
let running=false;
async function run(){if(running)return;running=true;const g=$('#go');if(g)g.setAttribute('aria-busy','true');try{await run0()}finally{running=false;if(g)g.removeAttribute('aria-busy')}}
async function run0(){
 const e=cur,out=$('#out'),v={};
 document.querySelectorAll('[data-q]').forEach(x=>v[x.dataset.q]=x.value.trim());
 for(const f of document.querySelectorAll('[data-f]')){
  const file=f.files&&f.files[0];if(!file)continue;
  out.innerHTML='<p>⏳ Mengunggah file…</p><div class="prog"><i></i></div>';
  try{const u=await up(file);v[f.dataset.f]=u;const t=document.querySelector(`[data-q="${f.dataset.f}"]`);if(t)t.value=u;f.value=''}
  catch(_){out.innerHTML='<p class="er">Upload gagal. Server mungkin memblokir upload dari browser (CORS) atau semua key kena limit. Tempel URL file langsung sebagai gantinya.</p>';return}
 }
 let U;
 const pe=document.querySelector('#pe'),pth0=(pe&&pe.value.trim())||e.path,pth=pth0.replace(/\{(\w+)\}/g,(x,k)=>encodeURIComponent(v[k]||'')),mt=(document.querySelector('#mt')||{}).value||(e.m==='POST'?'POST JSON':e.m)||'GET',methodName=mt.split(/\s+/)[0].toUpperCase(),bodyMode=/JSON$/i.test(mt)?'json':/form$/i.test(mt)?'form':'none';
 try{U=new URL(e.p==='free'?v.url:P[e.p].base+(pth.startsWith('/')?pth:'/'+pth))}catch(_){out.innerHTML='<p class="er">URL tidak valid. Periksa kolom yang diisi.</p>';return}
 if(e.p!=='free'){const queryKeys=Array.isArray(e.queryKeys)?e.queryKeys:e.q;e.q.forEach(q=>{if(q!=='__q'&&queryKeys.includes(q)&&v[q]&&!pth0.includes('{'+q+'}'))U.searchParams.set(q,v[q])})}
 document.querySelectorAll('#pb .row').forEach(r=>{const n=r.querySelector('.pn').value.trim(),val=r.querySelector('.pv').value.trim();if(n&&val)U.searchParams.set(n,val)});
 const id=e.p==='free'?Object.keys(P).find(k=>P[k].base&&U.href.startsWith(P[k].base)):e.p,m=id&&e.k!==0?mode(id):'none',own=U.searchParams.has('apikey'),
 ks=m==='none'||own?[null]:kl(id);
 if(!ks.length){out.innerHTML=`<p class="er">${esc(P[id].name)} butuh apiKey. Isi dulu di Pengaturan.</p><button id="gs">⚙ Buka Pengaturan</button>`;$('#gs').onclick=settings;return}
 out.innerHTML='<p>⏳ Memuat…</p><div class="prog"><i></i></div>';{const cu=new URL(U.href);cu.searchParams.delete('apikey');lastUrl=cu.href}
 const s0=kix[id]||0;let res,used=0;
 try{
  for(;used<ks.length;used++){
   const k=ks[(s0+used)%ks.length],V=new URL(U.href),h={};
   if(k){if(m==='query')V.searchParams.set('apikey',k);if(m==='bearer')h.Authorization='Bearer '+k;if(m==='xkey')h['x-api-key']=k}
   const init={headers:h};
   if(methodName!=='GET')init.method=methodName;
   if(bodyMode!=='none'){const bo={};if(Array.isArray(e.bodyKeys)){e.bodyKeys.forEach(key=>{if(v[key]!==undefined&&v[key]!=='')bo[key]=v[key]})}else{[...V.searchParams].forEach(([x,y])=>{if(x!=='apikey'){bo[x]=y;V.searchParams.delete(x)}})}if(bodyMode==='json'){h['Content-Type']='application/json';init.body=JSON.stringify(bo)}else init.body=new URLSearchParams(bo)}
   const r=await fetchT(proxy?proxy+encodeURIComponent(V.href):V.href,init,25000),t=r.headers.get('content-type')||'';
   res={r,t};
   if(/^(image|audio|video)\//.test(t)){res.b=await r.blob();res.lim=[429,402,401].includes(r.status)}
   else{res.x=await r.text();try{res.j=JSON.parse(res.x)}catch(_){}res.lim=limited(r,res.j)}
   if(!res.lim||!k)break;
  }
  if(used>=ks.length)used=ks.length-1;
  if(ks[0])kix[id]=(s0+used)%ks.length;
  const{r,t,b,x,j}=res,note=(used>0?`<p class="m">🔁 Key dialihkan ke cadangan #${(s0+used)%ks.length+1}</p>`:'')+(res.lim&&ks[0]?'<p class="er">Semua key kena limit atau ditolak.</p>':'');
  mark(e,r.status,pth0===e.path);
  if(b){
   const ty=t.startsWith('image')?'img':t.startsWith('audio')?'aud':'vid';
   out.innerHTML=note+stat(r)+card({info:[],media:[{u:URL.createObjectURL(b),k:'',t:ty,n:'hasil.'+(t.split('/')[1]||'bin').split(/[;+]/)[0]}]});return;
  }
  if(!j||typeof j!=='object'){out.innerHTML=note+stat(r)+(r.ok?'':hintH(x,e))+`<pre>${esc(x.slice(0,5000))}</pre>`;return}
  const cs=cards(j),msg=j.message||j.msg||j.error,bad=!r.ok||j.status===false||j.success===false;
  out.innerHTML=note+(bad?`<p class="er">✖ Gagal${r.ok?'':' (HTTP '+r.status+')'}${typeof msg==='string'?': '+esc(msg.slice(0,200)):''}</p>`:`<p class="m">✔ Berhasil (${r.status}) ${CU}</p>`)
   +(!r.ok&&HM[r.status]?`<p class="m">${HM[r.status]}</p>`:'')+(bad?hintH(typeof msg==='string'?msg:x,e):'')+cs.map(c=>card(c)).join('')
   +'<p><button type="button" id="json-explorer">🔎 Buka JSON Explorer</button></p>'
   +`<details ${cs.length?'':'open'}><summary>Lihat data mentah</summary><pre>${esc(JSON.stringify(j,null,2).slice(0,20000))}</pre></details>`;
  const explorerButton=$('#json-explorer');if(explorerButton)explorerButton.onclick=()=>window.openJsonExplorer(j);
 }catch(err){
  out.innerHTML=err&&err.name==='AbortError'?'<p class="er">Waktu habis. Server API lambat atau tidak merespons. Coba lagi sebentar.</p>':'<p class="er">Gagal terhubung. Penyebab umum: situs memblokir akses dari browser (CORS) atau jaringan bermasalah. Coba isi Proxy CORS di Pengaturan.</p>';
 }
}

function settings(){
 const ops=[['query','apikey di URL'],['bearer','Header Bearer'],['xkey','Header x-api-key'],['none','Tanpa key']];
 const d=dlg('⚙ Pengaturan',
  `<fieldset><legend>Warna Tema</legend><div>${TH.map((t,i)=>`<button type="button" class="sw" data-th="${i}"><i style="background:${t[1]}"></i><i style="background:${t[2]}"></i>${t[0]}</button>`).join('')}</div><label>Warna latar<input type="color" id="c1" value="${th.d}"></label><label>Warna judul jendela<input type="color" id="c2" value="${th.a}"></label></fieldset>`
  +Object.keys(P).filter(k=>k!=='free').map(k=>`<fieldset><legend>${esc(P[k].name)}</legend><input type="password" data-k="${k}" placeholder="apiKey" value="${esc(keys[k]||'')}" autocomplete="off"><select data-a="${k}">${ops.map(o=>`<option value="${o[0]}" ${mode(k)===o[0]?'selected':''}>${o[1]}</option>`).join('')}</select></fieldset>`).join('')
  +`<fieldset><legend>Proxy CORS (opsional)</legend><input id="px" value="${esc(proxy)}" placeholder="https://proxy-kamu.workers.dev/?url="></fieldset>`
  +`<fieldset><legend>Alat</legend><button type="button" id="ck">🔎 Cek kuota Lolhuman</button> <button type="button" id="ex">📤 Salin endpoint buatanku</button> <button type="button" id="im">📥 Impor endpoint</button><pre id="ckr" hidden></pre></fieldset><fieldset><legend>Kontak Developer</legend>${CT.map(c=>`<a class="btn" href="${c[1]}"${c[1].startsWith('mailto')?'':' target="_blank" rel="noopener"'}>${c[0]}</a>`).join('')}</fieldset><p class="m">Beberapa key cadangan: pisahkan dengan tanda |. Otomatis pindah ke key berikutnya jika kena limit. Perubahan hanya disimpan di browser ini.</p>`,
  d=>{
   d.querySelectorAll('[data-k]').forEach(i=>{const k=i.dataset.k,val=i.value.trim();if(val===(window.DEFAULT_KEYS||{})[k])delete uk[k];else uk[k]=val});
   d.querySelectorAll('[data-a]').forEach(i=>{auth[i.dataset.a]=i.value});
   proxy=d.querySelector('#px').value.trim();
   keys=Object.assign({},window.DEFAULT_KEYS,uk);SV('keys',uk);SV('auth',auth);SV('proxy',proxy);toast('Pengaturan disimpan');
  });
 d.querySelectorAll('[data-th]').forEach(b=>b.onclick=()=>{const t=TH[b.dataset.th];applyTheme(t[1],t[2],t[3],true);d.querySelector('#c1').value=t[1];d.querySelector('#c2').value=t[2]});
 d.querySelector('#c1').oninput=e=>applyTheme(e.target.value,th.a,th.b,true);
 d.querySelector('#c2').oninput=e=>applyTheme(th.d,e.target.value,mix(e.target.value),true);
 d.querySelector('#ex').onclick=()=>{const s=custom.map(c=>JSON.stringify([c.p,c.c,c.n,c.path,c.q.join(','),c.d||''])+',').join('\n');if(!s)return toast('Belum ada endpoint buatanmu');copy(s,'Baris endpoint disalin ('+custom.length+')')};
 d.querySelector('#im').onclick=importEp;
 d.querySelector('#ck').onclick=async()=>{const o=d.querySelector('#ckr');o.hidden=false;o.textContent='⏳ Memeriksa…';const L=[];let n=0;for(const k of kl('lol')){n++;try{const r=await fetchT(P.lol.base+'/api/checkapikey?apikey='+encodeURIComponent(k),{},15000),x=await r.text();let j=null;try{j=JSON.parse(x)}catch(_){}L.push('#'+n+' '+k.slice(0,4)+'… HTTP '+r.status+' '+(j?JSON.stringify(j.result||j.message||j):x).slice(0,90))}catch(_){L.push('#'+n+' '+k.slice(0,4)+'… gagal terhubung')}}o.textContent=L.join('\n')};
}
function importEp(){
 dlg('📥 Impor endpoint','<label>Tempel baris endpoint (satu per baris)<textarea id="imt" rows="8" style="width:100%" placeholder="Format sama dengan baris di catalog.js"></textarea></label>',d=>{
  let n=0;d.querySelector('#imt').value.split('\n').forEach(l=>{l=l.trim().replace(/,$/,'');if(!l)return;try{const x=JSON.parse(l);if(Array.isArray(x)&&x.length>=4&&P[x[0]]&&String(x[3]).startsWith('/')){custom.push({p:x[0],c:x[1]||'Lainnya',n:x[2],path:x[3],...pq(x[4]||''),d:x[5]||''});n++}}catch(_){}});
  if(!n){toast('Tidak ada baris yang valid');return false}
  SV('custom',custom);renderList();toast(n+' endpoint diimpor');
 },'Impor');
}

function addEp(){
 dlg('➕ Tambah Endpoint',
  `<label>Provider<select id="ap">${Object.keys(P).filter(k=>k!=='free').map(k=>`<option value="${k}">${esc(P[k].name)}</option>`).join('')}</select></label><label>Kategori<input id="ac" value="Lainnya"></label><label>Nama<input id="an"></label><label>Path<input id="at" placeholder="/api/contoh"></label><label>Parameter (pisah koma)<input id="aq" placeholder="url,text"></label>`,
  d=>{
   const g=s=>d.querySelector(s).value.trim(),n=g('#an'),p=g('#at');
   if(!n||!p.startsWith('/')){alert('Isi nama dan path (diawali /).');return false}
   custom.push({p:g('#ap'),c:g('#ac')||'Lainnya',n,path:p,q:g('#aq').split(',').map(s=>s.trim()).filter(Boolean),d:''});
   SV('custom',custom);renderList();toast('Endpoint ditambahkan');
  },'Tambah');
}


function providerEndpointCounts(){
 const counts={};all().forEach(e=>{counts[e.p]=(counts[e.p]||0)+1});return counts;
}
function providerManager(){
 const counts=providerEndpointCounts();
 const rows=Object.keys(P).filter(id=>id!=='free').map(id=>{
  const p=P[id],customProvider=!!customProviders[id],count=counts[id]||0;
  return `<div class="provider-card"><div class="provider-card-top"><div><b>${esc(p.name)}</b><small>${esc(p.base||'No base URL')}</small></div><span class="provider-count">${count} API</span></div><div class="provider-card-meta"><span>${p.auth==='query'?'API key · query':p.auth==='bearer'?'Bearer token':p.auth==='xkey'?'x-api-key header':'Tanpa key'}</span><span>${customProvider?'Custom provider':'Catalog provider'}</span></div><div class="provider-card-actions"><button type="button" data-test-provider="${esc(id)}">Test koneksi</button><button type="button" data-edit-provider="${esc(id)}">Edit</button>${customProvider&&!count?`<button type="button" data-remove-provider="${esc(id)}">Hapus</button>`:''}</div><div class="provider-test-result" id="provider-test-${esc(id)}" aria-live="polite"></div></div>`;
 }).join('');
 const d=dlg('▦ Provider Manager',`<p class="m">Semua provider tetap menyimpan base URL, autentikasi, dan endpoint masing-masing. Katalog menampilkan fitur berdasarkan kategori, bukan memindahkan endpoint ke provider lain.</p><div class="provider-manager-actions"><button type="button" id="provider-add">＋ Tambah Provider</button><span>${Object.keys(P).filter(id=>id!=='free').length} provider terdaftar</span></div><div class="provider-manager-grid">${rows||'<p>Belum ada provider.</p>'}</div>`,null);
 const win=d.querySelector('.win');if(win){win.style.width='min(900px,96vw)';win.style.maxHeight='92vh'}
 d.querySelector('#provider-add').onclick=()=>providerForm();
 d.querySelectorAll('[data-edit-provider]').forEach(b=>b.onclick=()=>providerForm(b.dataset.editProvider));
 d.querySelectorAll('[data-remove-provider]').forEach(b=>b.onclick=()=>{
  const id=b.dataset.removeProvider;
  if((providerEndpointCounts()[id]||0)>0){toast('Provider masih memiliki endpoint.');return}
  delete customProviders[id];delete P[id];SV('customProviders',customProviders);d.querySelector('.x').click();providerManager();toast('Provider dihapus');
 });
 d.querySelectorAll('[data-test-provider]').forEach(b=>b.onclick=async()=>{
  const id=b.dataset.testProvider,p=P[id],o=d.querySelector('#provider-test-'+id);if(!p.base){o.textContent='Base URL belum diatur.';return}
  o.textContent='Memeriksa host…';const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),6500);
  try{const r=await fetch(p.base,{method:'GET',cache:'no-store',signal:controller.signal});o.textContent=`Host merespons HTTP ${r.status}. Respons berhasil dibaca browser.`;o.className='provider-test-result ok'}
  catch(err){o.textContent=err.name==='AbortError'?'Timeout. Host lambat atau tidak merespons.':'Tidak dapat dibaca browser: kemungkinan CORS atau masalah jaringan. Ini tidak otomatis berarti server offline.';o.className='provider-test-result warn'}finally{clearTimeout(timer)}
 });
}
function providerForm(id){
 const current=id?P[id]:{name:'',base:'https://',auth:'none'};
 const d=dlg(id?'Edit Provider':'Tambah Provider',`<label>ID unik<input id="pf-id" value="${esc(id||'')}" placeholder="mis. myapi" ${id?'readonly':''}></label><label>Nama provider<input id="pf-name" value="${esc(current.name||'')}"></label><label>Base URL<input id="pf-base" value="${esc(current.base||'')}" placeholder="https://api.example.com"></label><label>Autentikasi<select id="pf-auth">${[['none','Tanpa API key'],['query','API key di query'],['bearer','Bearer token'],['xkey','Header x-api-key']].map(([v,l])=>`<option value="${v}" ${current.auth===v?'selected':''}>${l}</option>`).join('')}</select></label><p class="m">Base URL harus HTTPS. API key disimpan terpisah dalam pengaturan browser.</p>`,form=>{
  const pid=form.querySelector('#pf-id').value.trim().toLowerCase().replace(/[^a-z0-9_-]/g,'');
  const name=form.querySelector('#pf-name').value.trim(),base=form.querySelector('#pf-base').value.trim().replace(/\/$/,''),authMode=form.querySelector('#pf-auth').value;
  let u;try{u=new URL(base)}catch(_){toast('Base URL tidak valid.');return false}
  if(!pid||!name||u.protocol!=='https:'||u.username||u.password||u.search||u.hash){toast('Isi ID, nama, dan HTTPS Base URL yang valid.');return false}
  if(!id&&P[pid]){toast('ID provider sudah digunakan.');return false}
  const record={name,base:u.href.replace(/\/$/,''),auth:authMode};
  if(customProviders[pid]||!window.PROVIDERS[pid]){customProviders[pid]=record;P[pid]=record;SV('customProviders',customProviders)}
  else{providerOverrides[pid]=record;P[pid]=record;SV('providerOverrides',providerOverrides)}
  renderList();toast('Provider disimpan');
  setTimeout(()=>{const overlays=[...document.querySelectorAll('.ov')];if(overlays.length){overlays[0].remove();providerManager()}},80);
 },'Simpan');
}
function saveCurrentRequest(){
 if(!cur)return toast('Pilih endpoint terlebih dahulu.');
 const values={};document.querySelectorAll('[data-q]').forEach(input=>{
  const name=input.dataset.q;if(/api.?key|token|secret|password|authorization/i.test(name))return;
  if(input.value.trim())values[name]=input.value.trim();
 });
 const extra=[...document.querySelectorAll('#pb .row')].map(row=>({name:row.querySelector('.pn').value.trim(),value:row.querySelector('.pv').value.trim()})).filter(x=>x.name&&x.value&&!/api.?key|token|secret|password/i.test(x.name));
 const record={id:'ws-'+Date.now(),p:cur.p,path:cur.path,name:cur.n,category:cur.c,values,extra,pathOverride:($('#pe')||{}).value||cur.path,method:($('#mt')||{}).value||cur.m||'GET',createdAt:new Date().toISOString()};
 workspace.unshift(record);workspace=workspace.slice(0,100);SV('workspace',workspace);toast('Request disimpan ke Workspace');
}
function workspaceManager(){
 const d=dlg('▤ API Workspace',`<p class="m">Simpan konfigurasi request di browser ini. Nilai parameter sensitif seperti API key dan token tidak ikut disimpan.</p><div class="workspace-list">${workspace.length?workspace.map(item=>`<div class="workspace-item"><div><b>${esc(item.name)}</b><small>${esc(P[item.p]?.name||item.p)} · ${esc(item.method||'GET')} · ${esc(item.path)}</small></div><div><button type="button" data-open-workspace="${esc(item.id)}">Buka</button><button type="button" data-delete-workspace="${esc(item.id)}">Hapus</button></div></div>`).join(''):'<p class="empty-state">Belum ada request tersimpan. Buka endpoint lalu pilih “Simpan ke Workspace”.</p>'}</div>`,null);
 const win=d.querySelector('.win');if(win){win.style.width='min(760px,96vw)';win.style.maxHeight='90vh'}
 d.querySelectorAll('[data-open-workspace]').forEach(b=>b.onclick=()=>{
  const item=workspace.find(x=>x.id===b.dataset.openWorkspace);if(!item)return;
  const wantedMethod=methodKey(item.method),index=all().findIndex(e=>e.p===item.p&&e.path===item.path&&methodKey(e.m)===wantedMethod);if(index<0){toast('Endpoint sudah tidak ada di katalog.');return}
  d.querySelector('.x').click();show(index);
  setTimeout(()=>{Object.entries(item.values||{}).forEach(([key,value])=>{const field=document.querySelector(`[data-q="${CSS.escape(key)}"]`);if(field)field.value=value});if($('#pe'))$('#pe').value=item.pathOverride||item.path;if($('#mt'))$('#mt').value=item.method||'GET';(item.extra||[]).forEach(pair=>{const row=addRow(pair.name,pair.value);if(row)row.querySelector('.pv').value=pair.value})},0);
 });
 d.querySelectorAll('[data-delete-workspace]').forEach(b=>b.onclick=()=>{workspace=workspace.filter(x=>x.id!==b.dataset.deleteWorkspace);SV('workspace',workspace);d.querySelector('.x').click();workspaceManager()});
}
function jsonDiff(){
 const d=dlg('⇄ JSON Diff',`<p class="m">Tempel dua response JSON untuk melihat field yang ditambah, dihapus, atau berubah. Semua perbandingan berjalan lokal di browser.</p><div class="diff-inputs"><label>JSON A<textarea id="diff-a" rows="10" spellcheck="false" placeholder='{"name":"OezyLabs","version":1}'></textarea></label><label>JSON B<textarea id="diff-b" rows="10" spellcheck="false" placeholder='{"name":"OezyLabs","version":2}'></textarea></label></div><button type="button" id="diff-run">Bandingkan JSON</button><div id="diff-result" class="diff-result"></div>`,null);
 const win=d.querySelector('.win');if(win){win.style.width='min(1050px,97vw)';win.style.maxHeight='94vh'}
 d.querySelector('#diff-run').onclick=()=>{
  let a,b;try{a=JSON.parse(d.querySelector('#diff-a').value);b=JSON.parse(d.querySelector('#diff-b').value)}catch(_){d.querySelector('#diff-result').innerHTML='<p class="er">JSON A atau JSON B tidak valid.</p>';return}
  const changes=[];const walk=(left,right,path)=>{
   if(changes.length>=300)return;
   const lo=left&&typeof left==='object',ro=right&&typeof right==='object';
   if(lo&&ro&&Array.isArray(left)===Array.isArray(right)){
    const keys=new Set([...Object.keys(left),...Object.keys(right)]);for(const key of keys){const existsA=Object.prototype.hasOwnProperty.call(left,key),existsB=Object.prototype.hasOwnProperty.call(right,key),next=Array.isArray(left)?`${path}[${key}]`:`${path}.${key}`;
     if(!existsA)changes.push({type:'Added',path:next,a:'—',b:right[key]});else if(!existsB)changes.push({type:'Removed',path:next,a:left[key],b:'—'});else walk(left[key],right[key],next);
    }return;
   }
   if(JSON.stringify(left)!==JSON.stringify(right))changes.push({type:'Changed',path:path||'$',a:left,b:right});
  };
  walk(a,b,'$');
  d.querySelector('#diff-result').innerHTML=changes.length?`<p><b>${changes.length}${changes.length===300?'+':''} perubahan ditemukan.</b></p><div class="diff-table-wrap"><table class="diff-table"><thead><tr><th>Jenis</th><th>JSON Path</th><th>JSON A</th><th>JSON B</th></tr></thead><tbody>${changes.map(c=>`<tr class="diff-${c.type.toLowerCase()}"><td>${c.type}</td><td><code>${esc(c.path)}</code></td><td><code>${esc(JSON.stringify(c.a))}</code></td><td><code>${esc(JSON.stringify(c.b))}</code></td></tr>`).join('')}</tbody></table></div>`:'<p class="diff-same">✓ Kedua JSON identik.</p>';
 };
}
async function healthMonitor(){
 const d=dlg('◉ Provider Health Monitor',`<p class="m">Monitor ini menguji root host provider satu per satu. Bila browser tidak dapat membaca respons, penyebabnya bisa CORS—bukan selalu server offline.</p><button type="button" id="health-run">Jalankan pemeriksaan</button><div id="health-results" class="health-results"><p class="m">Belum ada pemeriksaan.</p></div>`,null);
 const win=d.querySelector('.win');if(win){win.style.width='min(850px,96vw)';win.style.maxHeight='90vh'}
 d.querySelector('#health-run').onclick=async()=>{
  const out=d.querySelector('#health-results');out.innerHTML='<p class="m">Memeriksa provider…</p>';
  const activeProviders=providerEndpointCounts();const entries=Object.keys(P).filter(id=>id!=='free'&&P[id].base&&(activeProviders[id]||0)>0);
  const results=await Promise.all(entries.map(async id=>{
   const started=performance.now(),controller=new AbortController(),timer=setTimeout(()=>controller.abort(),6500);
   try{const r=await fetch(P[id].base,{method:'GET',cache:'no-store',signal:controller.signal});return{id,status:'HTTP '+r.status,detail:`Host merespons dalam ${Math.round(performance.now()-started)} ms`,ok:true}}
   catch(err){return{id,status:err.name==='AbortError'?'Timeout':'CORS / Network tidak terbaca',detail:'Tidak dapat diverifikasi dari browser. Coba endpoint atau cURL untuk membedakannya.',ok:false}}
   finally{clearTimeout(timer)}
  }));
  out.innerHTML=results.map(r=>`<div class="health-row"><b>${esc(P[r.id].name)}</b><span class="${r.ok?'health-ok':'health-warn'}">${esc(r.status)}</span><small>${esc(r.detail)}</small></div>`).join('');
 };
}
function openApiImporter(){
 const options=Object.keys(P).filter(id=>id!=='free').map(id=>`<option value="${esc(id)}">${esc(P[id].name)} — ${esc(P[id].base)}</option>`).join('');
 const d=dlg('↥ OpenAPI Importer',`<p class="m">Impor OpenAPI / Swagger JSON ke katalog lokal. Setiap endpoint mempertahankan provider, path, HTTP method, parameter, dan tag-nya. File YAML belum didukung.</p><label>Provider tujuan<select id="oi-provider">${options}</select></label><label>Spesifikasi OpenAPI JSON<input type="file" id="oi-file" accept=".json,application/json"></label><label>Atau tempel JSON<textarea id="oi-text" rows="8" spellcheck="false" placeholder='{"openapi":"3.0.0","paths":{...}}'></textarea></label><button type="button" id="oi-import">Import endpoints</button><div id="oi-status" class="m"></div>`,null);
 const win=d.querySelector('.win');if(win){win.style.width='min(760px,96vw)';win.style.maxHeight='94vh'}
 d.querySelector('#oi-import').onclick=async()=>{
  const status=d.querySelector('#oi-status');let raw=d.querySelector('#oi-text').value.trim();
  try{const file=d.querySelector('#oi-file').files[0];if(file)raw=await file.text();if(!raw)throw new Error('Pilih file atau tempel OpenAPI JSON.');const spec=JSON.parse(raw);if(!spec.paths||typeof spec.paths!=='object')throw new Error('Struktur OpenAPI tidak memiliki objek paths.');
   const provider=d.querySelector('#oi-provider').value,existing=new Set(all().map(e=>e.p+'|'+e.path+'|'+(e.m||'GET'))),created=[];
   const httpMethods=['get','post','put','patch','delete'];
   Object.entries(spec.paths).forEach(([path,pathItem])=>httpMethods.forEach(method=>{
    const op=pathItem&&pathItem[method];if(!op)return;
    const id=provider+'|'+path+'|'+(method==='get'?'GET':method.toUpperCase());if(existing.has(id))return;
    const parameters=[...(pathItem.parameters||[]),...(op.parameters||[])],names=[],required=new Set(),queryKeys=[],placeholders=[...path.matchAll(/\{([^}]+)\}/g)].map(m=>m[1]);
    parameters.forEach(param=>{if(param&&param.name&&['path','query'].includes(param.in)){if(!names.includes(param.name))names.push(param.name);if(param.in==='query'&&!queryKeys.includes(param.name))queryKeys.push(param.name);if(param.required)required.add(param.name)}});
    placeholders.forEach(name=>{if(!names.includes(name)){names.push(name);required.add(name)}});
    let bodyProperties={},bodyRequired=[];
    const schema=op.requestBody?.content?.['application/json']?.schema||op.requestBody?.content?.['application/x-www-form-urlencoded']?.schema;
    if(schema?.properties){bodyProperties=schema.properties;bodyRequired=schema.required||[];Object.keys(bodyProperties).forEach(name=>{if(!names.includes(name))names.push(name);if(bodyRequired.includes(name))required.add(name)})}
    const bodyKeys=Object.keys(bodyProperties);bodyKeys.forEach(name=>{if(!names.includes(name))names.push(name)});
    const q=names,optional=Object.fromEntries(names.filter(name=>!required.has(name)).map(name=>[name,1])),summary=op.summary||op.operationId||`${method.toUpperCase()} ${path}`,tag=(op.tags&&op.tags[0])||path.split('/').filter(Boolean)[0]||'Imported';
    const methodValue=method==='get'?'GET':method==='post'?'POST JSON':method==='put'?'PUT JSON':method==='patch'?'PATCH JSON':'DELETE';
    const ph={};Object.entries({...parameters.reduce((o,p)=>{if(p.example!==undefined)o[p.name]=String(p.example);else if(p.schema?.example!==undefined)o[p.name]=String(p.schema.example);return o},{}),...Object.fromEntries(Object.entries(bodyProperties).filter(([k,v])=>v.example!==undefined).map(([k,v])=>[k,String(v.example)]))}).forEach(([k,v])=>ph[k]=v);
    created.push({p:provider,c:tag,n:summary,path,q,z:optional,d:op.description||'',m:methodValue,ph,queryKeys,bodyKeys});existing.add(id);
   }));
   if(!created.length){status.textContent='Tidak ada endpoint baru. Semua path/method mungkin sudah ada atau paths kosong.';return}
   custom=custom.concat(created);SV('custom',custom);status.textContent=`Berhasil mengimpor ${created.length} endpoint ke ${P[provider].name}.`;
   renderList();toast(created.length+' endpoint OpenAPI diimpor');
  }catch(err){status.textContent=err.message||'Gagal membaca spesifikasi.';status.className='er'}
 };
}
function openAiCenter(){selectedCategory='AI Center';$('#s').value='';$('#app').classList.remove('vd');renderList();}

function about(){dlg('Tentang OezyLabs','<p>OezyLabs adalah API workspace multi-provider. Seluruh endpoint tetap memakai provider, base URL, metode, autentikasi, dan path aslinya. Katalog dikelompokkan berdasarkan fungsi sehingga API serupa dapat dipilih sebagai V1, V2, dan seterusnya.</p>',null)}

$('#bs').onclick=settings;$('#ba').onclick=addEp;$('#st').onclick=about;$('#bp').onclick=providerManager;$('#bw').onclick=workspaceManager;$('#bj').onclick=jsonDiff;$('#bh').onclick=healthMonitor;$('#bi').onclick=openApiImporter;$('#ai').onclick=openAiCenter;let st;$('#s').oninput=()=>{clearTimeout(st);st=setTimeout(renderList,120)};
$('#list').onclick=e=>{const t=e.target.closest('.it');if(t)show(+t.dataset.i)};
const categoryClick=e=>{const b=e.target.closest('[data-cat]');if(!b)return;selectedCategory=b.dataset.cat;renderList()};$('#nav-cats').addEventListener('click',categoryClick);$('#mobile-cats').addEventListener('click',categoryClick);
const tick=()=>{$('#clk').textContent=new Date().toLocaleTimeString('id-ID',{hour:'2-digit',minute:'2-digit'})};
tick();setInterval(tick,3e4);renderList();

function donate(){dlg('☕ Donasi','<p>Suka aplikasinya? Traktir lewat QRIS ya 🙏</p><a href="qris.jpg" target="_blank" rel="noopener"><img src="qris.jpg" alt="QRIS donasi" style="width:100%"></a><p class="m">Ketuk gambar untuk memperbesar atau menyimpannya. Bisa discan pakai e-wallet atau mobile banking apa pun.</p>',null)}
function boom(){
 try{
  const C=new(window.AudioContext||window.webkitAudioContext)(),t=C.currentTime,out=C.createDynamicsCompressor(),g=C.createGain();
  g.gain.value=.9;out.connect(g);g.connect(C.destination);
  const L=C.sampleRate*2.2,b=C.createBuffer(1,L,C.sampleRate),d=b.getChannelData(0);
  for(let i=0;i<L;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/L,2.2);
  const n=C.createBufferSource(),f=C.createBiquadFilter(),ng=C.createGain();
  n.buffer=b;f.type='lowpass';f.frequency.setValueAtTime(2400,t);f.frequency.exponentialRampToValueAtTime(70,t+1.8);
  ng.gain.setValueAtTime(1.4,t);ng.gain.exponentialRampToValueAtTime(.001,t+2.1);
  n.connect(f);f.connect(ng);ng.connect(out);n.start(t);
  const o=C.createOscillator(),og=C.createGain();
  o.type='sine';o.frequency.setValueAtTime(110,t);o.frequency.exponentialRampToValueAtTime(28,t+.9);
  og.gain.setValueAtTime(1.2,t);og.gain.exponentialRampToValueAtTime(.001,t+1.2);
  o.connect(og);og.connect(out);o.start(t);o.stop(t+1.3);
  setTimeout(()=>C.close(),3000);
 }catch(e){}
}
let scareOK=false;
function scare(){
 const s=$('#scare');s.hidden=true;void s.offsetWidth;s.hidden=false;
 scareOK=false;setTimeout(()=>{scareOK=true},1200);
 boom();if(navigator.vibrate)navigator.vibrate([250,60,350]);
}
$('#bd').onclick=donate;$('#sx').onclick=scare;
$('#scare').onclick=()=>{if(scareOK)$('#scare').hidden=true};
new Image().src='scare.jpg';

function changelog(){dlg('📜 Changelog',window.CHANGELOG.map(c=>`<fieldset><legend>v${esc(c.v)} · ${esc(c.d)}</legend><ul>${c.t.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></fieldset>`).join(''),null)}
$('#bc').onclick=changelog;
$('#sc').onclick=()=>{$('#s').value='';renderList();$('#s').focus()};
$('#ver').textContent='v'+window.CHANGELOG[0].v;

document.addEventListener('click',ev=>{const b=ev.target.closest&&ev.target.closest('[data-addp]');if(!b||!$('#pb'))return;const r=addRow(b.dataset.addp,'');b.remove();r.querySelector('.pv').focus()});

document.addEventListener('click',ev=>{const t=ev.target;if(t.classList&&t.classList.contains('cu'))copy(lastUrl,'URL disalin (tanpa apiKey)');if(t.id==='ce'){$('#s').value='';renderList()}});
