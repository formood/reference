let GROUPS = {
    "메인": [
        "메인",
        "랜딩페이지",
        "인트로",
        "온보딩"
    ],
    "소개": [
        "기업소개",
        "브랜드 소개",
        "인사말",
        "연혁",
        "비전·미션",
        "조직도",
        "고객사·파트너사",
        "수상·인증",
        "사업장 안내",
        "오시는 길"
    ],
    "사업": [
        "사업",
        "서비스",
        "솔루션",
        "기술",
        "제품",
        "수행실적",
        "이용 안내",
        "요금 안내"
    ],
    "경영": [
        "ESG",
        "IR",
        "정보보호"
    ],
    "채용": [
        "채용 안내", "인사제도", "직무소개", "복리후생", "임직원 인터뷰",
        "채용공고"
    ],
    "콘텐츠": [
        "공지사항",
        "뉴스",
        "스토리",
        "블로그",
        "자료실",
        "FAQ",
        "이벤트",
        "갤러리",
        "포트폴리오",
        "전시",
        "아카이브"
    ],
    "탐색": [
        "전체 메뉴",
        "검색",
        "비교",
        "지도",
        "뷰어"
    ],
    "참여": [
        "신청",
        "문의",
        "상담",
        "예약",
        "설문",
        "투표",
        "구독"
    ],
    "커머스": [
        "상품",
        "장바구니",
        "주문",
        "결제"
    ],
    "회원": [
        "로그인",
        "회원가입",
        "약관동의",
        "본인인증",
        "계정 찾기"
    ],
    "마이페이지": [
        "대시보드",
        "마이페이지",
        "회원정보",
        "활동내역",
        "신청내역",
        "주문내역",
        "결제내역",
        "북마크",
        "알림",
        "설정",
        "회원탈퇴"
    ],
    "기타": [
        "개인정보처리방침",
        "이용약관",
        "사이트맵",
        "오류",
        "점검",
        "팝업·모달",
        "로딩",
        "빈 화면"
    ]
};
/* Literal-only parser: never execute the archive source. */
function parseSource(source) {
    const match = /\bconst\s+sites\s*=\s*(?=\[)/.exec(source);
    if (!match) throw Error('sites 배열을 찾을 수 없습니다.');
    let p = match.index + match[0].length;
    function skip() { while (true) { const m = /^(?:\s+|\/\/[^\n]*|\/\*[\s\S]*?\*\/)/.exec(source.slice(p)); if (!m) break; p += m[0].length; } }
    function str() { const q=source[p++]; let s=''; while(p<source.length){let c=source[p++]; if(c===q)return s; if(c==='\\'){c=source[p++]; if(c==='u'){const h=source.slice(p,p+4); if(!/^[0-9a-f]{4}$/i.test(h))throw Error('문자열 오류'); s+=String.fromCharCode(parseInt(h,16));p+=4;}else{s+=({n:'\n',r:'\r',t:'\t',b:'\b',f:'\f'})[c]??c;}}else s+=c;} throw Error('문자열 오류'); }
    function value() { skip(); const start=p,c=source[p]; let v,children=[]; if(c==='['||c==='{'){p++;v=c==='['?[]:Object.create(null); const close=c==='['?']':'}';skip();while(source[p]!==close){let key;if(c==='{'){skip();if(/["']/.test(source[p]))key=str();else{const m=/^[A-Za-z_$][\w$]*/.exec(source.slice(p));if(!m)throw Error('지원하지 않는 키');key=m[0];p+=key.length;}skip();if(source[p++]!==':')throw Error('콜론 오류');}const child=value();child.key=key;children.push(child);if(c==='[')v.push(child.v);else{if(Object.hasOwn(v,key))throw Error('중복 키');v[key]=child.v;}skip();if(source[p]===','){p++;skip();}else if(source[p]!==close)throw Error('구분자 오류');}p++;}else if(c==='"'||c==="'")v=str();else{const m=/^(?:-?\d+(?:\.\d+)?|true\b|false\b|null\b)/.exec(source.slice(p));if(!m)throw Error('지원하지 않는 데이터 표현');p+=m[0].length;v=JSON.parse(m[0]);}return {start,end:p,v,children}; }
    const root=value(); if(!Array.isArray(root.v))throw Error('sites 배열 오류');return root;
}
function append(source,node,entries,indent) {
    const pad=' '.repeat(indent), last=node.children.at(-1), pos=last?last.end:node.start+1;
    const tail=source.slice(pos,node.end-1); const comma=last&&!/^\s*,/.test(tail)?',':'';
    // Insert before existing whitespace/comments, consuming only an existing trailing comma.
    const trailing=last?/^\s*,/.exec(tail):null; const end=trailing?pos+trailing[0].length:pos;
    return source.slice(0,pos)+(last?',':'')+'\n'+pad+entries.join(',\n'+pad)+source.slice(end);
}
const dump=(v,n)=>JSON.stringify(v,null,4).replace(/\n/g,'\n'+' '.repeat(n));
function update(source,site,additions,existing){
    if(!existing){const root=parseSource(source);return append(source,root,[dump({...site,screens:additions},4)],4);}
    for(const [key,rows] of Object.entries(additions)){const root=parseSource(source), obj=root.children.find(x=>x.v.id===site.id), screens=obj?.children.find(x=>x.key==='screens');if(!screens)throw Error('screens 없음');const group=screens.children.find(x=>x.key===key);source=group?append(source,group,rows.map(r=>JSON.stringify(r)),16):append(source,screens,[JSON.stringify(key)+': '+dump(rows,12)],12);}
    parseSource(source);return source;
}
const $=id=>document.getElementById(id); let industries=["IT·테크", "금융", "제조·산업", "건축·부동산", "자동차·모빌리티", "패션·뷰티", "식품·외식", "유통·커머스", "문화·예술", "미디어·엔터테인먼트", "교육·연구", "의료·헬스케어", "여행·레저", "생활·리빙", "디자인·에이전시", "전문서비스", "공공·기관", "기타"];
let project,watch,ref,source='',sites=[],items=[],seen=new Set(),busy=false;
const status=s=>$('status').textContent=s;
function option(select,value,label=value){select.append(new Option(label,value));}
function safe(s){if(!s||/[<>:"/\\|?*\x00-\x1f]/.test(s)||/[. ]$/.test(s)||/^(con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\.|$)/i.test(s))throw Error('폴더명 확인: '+s);return s;}
async function directory(root,parts,create=false){for(const part of parts)root=await root.getDirectoryHandle(part,{create});return root;}
async function readRef(){source=await (await ref.getFile()).text();sites=parseSource(source).v;}
function refreshSites(){const selected=$('site').value;$('site').replaceChildren(new Option('신규 사이트',''));for(const s of sites)option($('site'),String(s.id),`${s.name} · ${s.id}`);$('site').value=selected;}
function chooseSite(){const s=sites.find(s=>String(s.id)===$('site').value);for(const k of ['name','url','folder','ko','en','colors','category','custom'])$(k).disabled=!!s; if(s){for(const k of ['name','url','folder'])$(k).value=s[k]||'';$('ko').value=s.fonts?.ko||'';$('en').value=s.fonts?.en||'';$('colors').value=(s.colors||[]).join(', ');$('category').value=industries.includes(s.category)?s.category:'기타';$('custom').value=s.category;}else{for(const k of ['name','url','folder','ko','en','colors','custom'])$(k).value='';$('category').selectedIndex=0;}$('customLabel').hidden=$('category').value!=='기타';}
function init(){$('settings').onclick=()=>$('settingsDialog').showModal();$('closeSettings').onclick=()=>$('settingsDialog').close();$('restore').onclick=restoreFolders;for(const c of industries)option($('category'),c);$('category').onchange=()=>$('customLabel').hidden=$('category').value!=='기타';$('site').onchange=chooseSite;$('project').onclick=pickProject;$('watch').onclick=async()=>{try{watch=await showDirectoryPicker({mode:'read'});seen.clear();remember('watch',watch);$('watchName').textContent=watch.name+' · 감시 중';await scan();}catch(e){status(e.message);}};$('pick').onclick=()=>$('files').click();$('files').onchange=()=>{addFiles([...$('files').files]);$('files').value='';};const drop=$('drop');drop.ondragover=e=>{e.preventDefault();drop.classList.add('over');};drop.ondragleave=()=>drop.classList.remove('over');drop.ondrop=e=>{e.preventDefault();drop.classList.remove('over');addFiles([...e.dataTransfer.files]);};$('preview').onclick=()=>run(false);$('save').onclick=()=>run(true);$('export').onclick=exportZip;$('loadData').onchange=loadData;updateButtons();setInterval(()=>scan().catch(e=>status(e.message)),3000);if(!window.showDirectoryPicker)status('이 환경에서는 폴더 접근 API를 사용할 수 없습니다. 최신 Chrome에서 실행하세요.');}
function signature(f){return `${f.name}:${f.size}:${f.lastModified}`;}
async function scan(){if(!watch||busy)return;const files=[];for await(const h of watch.values())if(h.kind==='file'&&/\.(png|jpe?g|webp)$/i.test(h.name)){const f=await h.getFile();if(!seen.has(signature(f)))files.push(f);}addFiles(files);}
function addFiles(files){if(busy)return;for(const f of files){if(!/\.(png|jpe?g|webp)$/i.test(f.name)||seen.has(signature(f)))continue;const item={file:f,objectURL:URL.createObjectURL(f),key:'',menu:'',pattern:'',title:'',type:''};try { renderItem(item); items.push(item); seen.add(signature(f)); } catch (e) { item.el?.remove(); URL.revokeObjectURL(item.objectURL); status('이미지 카드 생성 실패: '+f.name+' · '+e.message); }}$('count').textContent=items.length+'개';updateButtons();}
const keys={'메인':'Main','기업소개':'About','브랜드 소개':'Brand','로그인':'Login','회원가입':'Signup','마이페이지':'Mypage','공지사항':'Notice','뉴스룸':'Newsroom','포트폴리오':'Portfolio','문의하기':'Contact','아카이브':'Archive','전시':'Exhibition','고객사·파트너사':'Clients','신청하기':'Apply','신청 안내':'Apply','개인정보처리방침':'Privacy'};
function renderItem(item) {
    const el = document.createElement('article');
    el.className = 'item';
    const img = document.createElement('img');
    img.src = item.objectURL;
    img.alt = item.file.name;
    img.onclick = () => window.open(item.objectURL);
    const fields = document.createElement('div');
    fields.className = 'fields';
    const head = document.createElement('div');
    head.className = 'heading';
    const name = document.createElement('small');
    name.className = 'filename';
    name.textContent = item.file.name;
    name.title = item.file.name;
    const del = document.createElement('button');
    del.className = 'remove';
    del.innerHTML = '<i class="ph ph-trash" aria-hidden="true"></i>';
    del.title = '이미지 삭제';
    del.setAttribute('aria-label', '이미지 삭제');
    del.onclick = () => {
        if (busy) return;
        items = items.filter(x => x !== item);
        seen.delete(signature(item.file));
        URL.revokeObjectURL(item.objectURL);
        el.remove();
        $('count').textContent = items.length + '개';updateButtons();
    };
    head.append(name, del);
    fields.append(head);
    function field(parent, label, key, select = false) {
        const l = document.createElement('label');
        l.textContent = label;
        const input = document.createElement(select ? 'select' : 'input');
        l.append(input);
        parent.append(l);
        if (select) {
            option(input, '', '페이지 유형 선택');
            for (const [major, patterns] of Object.entries(GROUPS)) {
                const g = document.createElement('optgroup');
                g.label = major;
                for (const p of patterns) option(g, p);
                input.append(g);
            }
        }
        input.value = item[key];
        input.oninput = () => { item[key] = input.value; updateButtons(); };
        return input;
    }
    const pattern = field(fields, '페이지 유형', 'pattern', true);
    item.patternSelect = pattern;
    const quick = document.createElement('button');
    quick.type = 'button'; quick.textContent = '+'; quick.className = 'quick-add';
    quick.setAttribute('aria-label', '페이지 유형 추가');
    quick.onclick = () => openQuick('page', item);
    pattern.parentElement.insertBefore(quick, pattern);
    const type = document.createElement('select');
    for (const v of ['', '목록', '상세', '입력', '완료']) option(type, v, v || '선택 안 함');
    type.onchange = () => { item.type = type.value; };
    const typeLabel = document.createElement('label');
    typeLabel.textContent = '화면 유형 (선택)';
    typeLabel.append(type);
    fields.append(typeLabel);
    const details = document.createElement('details');
    const summary = document.createElement('summary');
    summary.textContent = '세부 정보 수정 (선택)';
    details.append(summary);
    fields.append(details);
    const key = field(details, '영문 메뉴 키', 'key');
    const menu = field(details, '실제 메뉴명', 'menu');
    const title = field(details, '화면명', 'title');
    pattern.onchange = () => {
        item.pattern = pattern.value;
        const base = item.pattern.replace(/ (목록|상세)$/, '');
        key.value = item.key = newKeys[item.pattern] || keys[item.pattern] || keys[base] || extraKeys[item.pattern] || extraKeys[base] || 'Screen';
        menu.value = item.menu = base;
        title.value = item.title = item.pattern;
        updateButtons();
    };
    item.el = el;
    el.append(img, fields);
    $('rows').append(el);
}
const newKeys = {'뉴스':'Newsroom','스토리':'Blog','인사제도':'Careers','직무소개':'Careers','복리후생':'Careers','임직원 인터뷰':'Careers','채용 안내':'Careers','채용공고':'Careers','사업':'Business','서비스':'Service','솔루션':'Solution','기술':'Technology','신청':'Apply','문의':'Contact','투표':'Vote','상담':'Consultation','예약':'Reservation','설문':'Survey','구독':'Subscription','주문':'Order','결제':'Payment','사업장 안내':'Location','계정 찾기':'FindPassword','정보보호':'Security','전체 메뉴':'Menu','비교':'Comparison','북마크':'Mypage','오류':'Error','점검':'Maintenance'};
const extraKeys = {'랜딩페이지':'Landing','인트로':'Intro','약관동의':'Signup','본인인증':'Verification','아이디·비밀번호 찾기':'FindPassword','온보딩':'Onboarding','인사말':'Greeting','연혁':'History','비전·미션':'Vision','조직도':'Organization','수상·인증':'Awards','오시는 길':'Location','지속가능경영':'ESG','채용':'Careers','경영공시':'IR','사업소개':'Business','서비스 소개':'Service','솔루션 소개':'Solution','제품 소개':'Product','기술 소개':'Technology','이용 안내':'Guide','요금 안내':'Pricing','수행실적':'Projects','제품':'Product','메뉴':'Menu','검색':'Search','검색 결과':'Search','목록':'List','상세정보':'Detail','서브탭':'Tabs','비교하기':'Comparison','뷰어':'Viewer','지도':'Map','블로그':'Blog','자료실':'Resources','FAQ':'FAQ','이벤트':'Event','갤러리':'Gallery','커뮤니티':'Community','상담하기':'Consultation','투표하기':'Vote','설문조사':'Survey','예약하기':'Reservation','구독하기':'Subscription','신청 완료':'Apply','상품':'Product','장바구니':'Cart','주문하기':'Order','결제하기':'Payment','구매 완료':'Order','대시보드':'Dashboard','회원정보':'Mypage','회원정보 변경':'Mypage','비밀번호 변경':'Mypage','활동내역':'Mypage','신청내역':'Mypage','출품내역':'Mypage','주문내역':'Mypage','결제내역':'Mypage','북마크·찜':'Mypage','알림':'Notifications','설정':'Settings','회원탈퇴':'Mypage','이용약관':'Terms','사이트맵':'Sitemap','오류 페이지':'Error','점검 안내':'Maintenance','팝업·모달':'Popup','빈 화면':'Empty','로딩':'Loading'};
/* ========================================
   WebP Image Conversion
======================================== */

function webpDimensions(width, height) {
    const scale = Math.min(1, 16383 / Math.max(width, height));
    return {
        width: Math.max(1, Math.floor(width * scale)),
        height: Math.max(1, Math.floor(height * scale))
    };
}

async function encode(file) {
    const bitmap = await createImageBitmap(file);
    try {
        const size = webpDimensions(bitmap.width, bitmap.height);
        async function make(width, height, sourceWidth, sourceHeight, quality) {
            const canvas = document.createElement('canvas');
            canvas.width = width;
            canvas.height = height;
            try {
                const context = canvas.getContext('2d');
                context.imageSmoothingQuality = 'high';
                context.drawImage(bitmap, 0, 0, sourceWidth, sourceHeight, 0, 0, width, height);
                const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/webp', quality));
                if (!blob || blob.type !== 'image/webp') throw Error('WebP 변환 실패: ' + file.name);
                return blob;
            } finally {
                canvas.width = canvas.height = 0;
            }
        }
        const width = Math.min(1280, bitmap.width);
        const height = Math.max(1, Math.round(width * 9 / 16));
        const sourceHeight = Math.min(bitmap.height, bitmap.width * 9 / 16);
        const sourceWidth = sourceHeight * 16 / 9;
        const result = [
            await make(size.width, size.height, bitmap.width, bitmap.height, .95),
            await make(width, height, sourceWidth, sourceHeight, .8)
        ];
        result.resizeNote = size.width !== bitmap.width || size.height !== bitmap.height
            ? `${file.name}: ${bitmap.width} × ${bitmap.height} → ${size.width} × ${size.height}px`
            : '';
        return result;
    } finally {
        bitmap.close();
    }
}

function resizeReport(notes) {
    const resized = notes.filter(Boolean);
    return resized.length ? '\n\n자동 축소 (' + resized.length + '개)\n' + resized.join('\n') : '';
}

async function write(handle,data){const w=await handle.createWritable();try{await w.write(data);await w.close();}catch(e){await w.abort().catch(()=>{});throw e;}}
async function run(save){if(busy)return;busy=true;for(const e of document.querySelectorAll('button,input,select'))e.disabled=true;let created=[];try{if(!project)throw Error('프로젝트 폴더를 먼저 연결하세요. ZIP 내보내기는 연결 없이 가능합니다.');if(!items.length)throw Error('이미지를 추가하세요.');await readRef();const existing=$('site').value!=='';let site=existing?sites.find(s=>String(s.id)===$('site').value):{id:Math.max(-1,...sites.map(s=>s.id))+1,name:$('name').value.trim(),category:$('category').value==='기타'?$('custom').value.trim():$('category').value,url:$('url').value.trim(),folder:$('folder').value.trim()||$('name').value.trim(),fonts:{ko:$('ko').value.trim(),en:$('en').value.trim()},colors:$('colors').value.split(',').map(x=>x.trim()).filter(Boolean)};if(!site||!site.name||!site.category)throw Error('사이트명과 산업 분류를 확인하세요.');if(!existing&&!/^https?:\/\/[^\s]+$/i.test(site.url))throw Error('사이트 URL을 확인하세요.');safe(site.folder);if(!existing&&sites.some(s=>s.folder.toLowerCase()===site.folder.toLowerCase()||s.name.toLowerCase()===site.name.toLowerCase()))throw Error('이미 등록된 사이트입니다.');const used=new Set(Object.values(site.screens||{}).flat().map(r=>(typeof r==='string'?r:r.file).toLowerCase()));let folder,thumb;try{folder=await directory(project,['assets','images','websites',site.folder]);for await(const h of folder.values())used.add(h.name.toLowerCase());try{thumb=await folder.getDirectoryHandle('thumbnails');for await(const h of thumb.values())used.add(h.name.toLowerCase());}catch(e){if(e.name!=='NotFoundError')throw e;}}catch(e){if(e.name!=='NotFoundError')throw e;}const additions=Object.create(null),plan=[];for(const item of items){if(!item.pattern||!/^[A-Za-z][A-Za-z0-9_]*$/.test(item.key)||!item.menu.trim()||!item.title.trim())throw Error(item.file.name + ': UI 패턴, 메뉴 키, 메뉴명, 화면명을 확인하세요.');let base=item.key.toLowerCase(),file=base+'.webp',i=1;while(used.has(file))file=base+String(i++).padStart(2,'0')+'.webp';used.add(file);(additions[item.key]??=[]).push({file,menu:item.menu.trim(),pattern:item.pattern,title:item.title.trim(),...(item.type ? {type:item.type} : {}),thumbnail:true});plan.push({item,file});}const next=update(source,site,additions,existing);parseSource(next);const summary=`${site.name} (ID ${site.id})\n${plan.map(x=>x.item.title+' → '+x.file).join('\n')}`;status(summary);if(!save||!confirm(summary+'\n\n등록하시겠습니까?'))return;for(const x of plan){status('변환 중: '+x.file);x.blobs=await encode(x.item.file);}if(await (await ref.getFile()).text()!==source)throw Error('등록 중 references.js가 변경되었습니다. 다시 시도하세요.');const backup=await project.getDirectoryHandle('.collector-backups',{create:true});await write(await backup.getFileHandle('references-'+Date.now()+'.js.bak',{create:true}),source);folder=await directory(project,['assets','images','websites',site.folder],true);thumb=await folder.getDirectoryHandle('thumbnails',{create:true});for(const x of plan){for(const [dir,blob] of [[folder,x.blobs[0]],[thumb,x.blobs[1]]]){try{await dir.getFileHandle(x.file);throw Error('파일 중복: '+x.file);}catch(e){if(e.name!=='NotFoundError')throw e;}const h=await dir.getFileHandle(x.file,{create:true});created.push([dir,x.file]);await write(h,blob);}}if(await (await ref.getFile()).text()!==source)throw Error('references.js가 변경되었습니다.');await write(ref,next);created=[];for(const item of items){URL.revokeObjectURL(item.objectURL);item.el.remove();}items=[];$('count').textContent='0개';await readRef();refreshSites();$('site').value=String(site.id);status('등록 완료\n'+summary+resizeReport(plan.map(x=>x.blobs.resizeNote))+'\n백업: .collector-backups (Git 커밋에서 제외 권장)');}catch(e){for(const [d,n] of created.reverse())await d.removeEntry(n).catch(()=>{});status('오류: '+e.message);}finally{busy=false;for(const e of document.querySelectorAll('button,input,select'))e.disabled=false;const existing=$('site').value!=='';for(const k of ['name','url','folder','ko','en','colors','category','custom'])$(k).disabled=existing;updateButtons();}}
/* Folder handles are stored when supported; permission is always user-controlled. */
function handleDB() {
    return new Promise((resolve, reject) => {
        const req = indexedDB.open('reference-collector-folders', 1);
        req.onupgradeneeded = () => req.result.createObjectStore('handles');
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
    });
}
async function remember(key, handle) {
    try {
        const db = await handleDB();
        const tx = db.transaction('handles', 'readwrite');
        tx.objectStore('handles').put(handle, key);
        tx.oncomplete = tx.onerror = () => db.close();
    } catch { /* Manual folder selection remains available. */ }
}
async function locate(root) {
    for (const parts of [['js'], [], ['data'], ['assets','js']]) {
        try { return await (await directory(root,parts)).getFileHandle('references.js'); }
        catch(e) { if (!['NotFoundError','TypeMismatchError'].includes(e.name)) throw e; }
    }
    throw Error('references.js를 찾지 못했습니다. reference 프로젝트 최상위 폴더를 선택하세요.');
}
function validItem(item) {
    return Object.values(GROUPS).flat().includes(item.pattern) && /^[A-Za-z][A-Za-z0-9_]*$/.test(item.key) && !!item.menu.trim() && !!item.title.trim();
}
function updateButtons() {
    const pending = items.filter(item => !validItem(item));
    for (const item of items) item.el?.classList.toggle('unclassified', !validItem(item));
    const ready = items.length > 0 && pending.length === 0;
    $('save').disabled = busy || !project || !ready;
    $('preview').disabled = busy || !project || !ready;
    $('export').disabled = busy || !ready;
    $('classification').textContent = pending.length ? `UI 패턴 및 세부 정보 확인 필요: ${pending.length}개` : items.length ? '분류 완료' : '';
}
function connectionError(e) {
    const message = `${e.name || '오류'}: ${e.message}`;
    $('projectName').textContent = message;
    $('folderStatus').textContent = message;
    status(message);
}
async function connect(root) {
    const handle = await locate(root);
    const text = await (await handle.getFile()).text();
    const parsed = parseSource(text).v;
    if (await root.queryPermission({mode:'readwrite'}) !== 'granted') throw Error('읽기·쓰기 권한이 허용되지 않았습니다. 폴더를 다시 선택하세요.');
    project = root; ref = handle; source = text; sites = parsed;
    refreshSites();
    $('projectName').textContent = root.name + ' · 읽기/쓰기 허용';
    $('connection').textContent = root.name + ' 연결 완료';
    $('folderStatus').textContent = `${sites.length}개 사이트 연결 완료`;
    status($('folderStatus').textContent); updateButtons();
}
async function pickProject() {
    try {
        if (!window.showDirectoryPicker) throw Error('폴더 접근 API 미지원. 최신 Chrome에서 실행하거나 ZIP을 이용하세요.');
        const root = await showDirectoryPicker({mode:'readwrite'});
        await connect(root);
        $('settingsDialog').close();
        remember('project',root);
    } catch(e) { connectionError(e); }
}
async function restoreFolders() {
    try {
        const db = await handleDB();
        const root = await new Promise((resolve,reject)=>{const r=db.transaction('handles').objectStore('handles').get('project');r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);});
        db.close();
        if (!root) throw Error('저장된 폴더가 없습니다. 직접 선택하세요.');
        if (await root.requestPermission({mode:'readwrite'}) !== 'granted') throw Error('권한이 필요합니다. 직접 폴더를 다시 선택하세요.');
        await connect(root); $('settingsDialog').close();
    } catch(e) { connectionError(e); }
}
async function loadData(e) {
    try {
        if(project) throw Error('이미 프로젝트가 연결되어 있습니다.');
        const text=await e.target.files[0].text(); const parsed=parseSource(text).v;
        source=text;sites=parsed;refreshSites();status(`${sites.length}개 사이트 데이터 불러오기 완료 (ZIP 모드)`);
    } catch(e){status(e.message);} finally{e.target.value='';}
}
/* Uncompressed ZIP, UTF-8 filenames, CRC32. */
async function zipFiles(entries) {
    const enc=new TextEncoder(), parts=[], central=[];let offset=0, size=0;
    for(const [path,blob] of entries){const name=enc.encode(path), data=new Uint8Array(await blob.arrayBuffer());let crc=0xffffffff;for(const b of data){crc^=b;for(let i=0;i<8;i++)crc=(crc>>>1)^((crc&1)?0xedb88320:0);}crc=(crc^0xffffffff)>>>0;
        const l=new Uint8Array(30+name.length),v=new DataView(l.buffer);v.setUint32(0,0x04034b50,true);v.setUint16(4,20,true);v.setUint16(6,2048,true);v.setUint32(14,crc,true);v.setUint32(18,data.length,true);v.setUint32(22,data.length,true);v.setUint16(26,name.length,true);l.set(name,30);
        const c=new Uint8Array(46+name.length),w=new DataView(c.buffer);w.setUint32(0,0x02014b50,true);w.setUint16(4,20,true);w.setUint16(6,20,true);w.setUint16(8,2048,true);w.setUint32(16,crc,true);w.setUint32(20,data.length,true);w.setUint32(24,data.length,true);w.setUint16(28,name.length,true);w.setUint32(42,offset,true);c.set(name,46);parts.push(l,data);central.push(c);offset+=l.length+data.length;size+=c.length;
    }const end=new Uint8Array(22),v=new DataView(end.buffer);v.setUint32(0,0x06054b50,true);v.setUint16(8,entries.length,true);v.setUint16(10,entries.length,true);v.setUint32(12,size,true);v.setUint32(16,offset,true);return new Blob([...parts,...central,end],{type:'application/zip'});
}
async function exportZip(){
    if(busy||!items.length)return;busy=true;updateButtons();
    try{
        if(project)await readRef();
        const existing=$('site').value!=='';
        const site=existing?sites.find(s=>String(s.id)===$('site').value):{id:Math.max(-1,...sites.map(s=>s.id))+1,name:$('name').value.trim(),category:$('category').value==='기타'?$('custom').value.trim():$('category').value,url:$('url').value.trim(),folder:$('folder').value.trim()||$('name').value.trim(),fonts:{ko:$('ko').value.trim(),en:$('en').value.trim()},colors:$('colors').value.split(',').map(x=>x.trim()).filter(Boolean)};
        if(!site?.name||!site.category||(!existing&&!/^https?:\/\/[^\s]+$/i.test(site.url)))throw Error('사이트명, 산업 분류, URL을 확인하세요.');safe(site.folder);
        const used=new Set(Object.values(site.screens||{}).flat().map(r=>(typeof r==='string'?r:r.file).toLowerCase()));const additions=Object.create(null),entries=[],resizeNotes=[];
        for(const item of items){if(!item.pattern||!/^[A-Za-z][A-Za-z0-9_]*$/.test(item.key)||!item.menu.trim()||!item.title.trim())throw Error(item.file.name + ': UI 패턴 및 세부 정보를 확인하세요.');let base=item.key.toLowerCase(),file=base+'.webp',i=1;while(used.has(file))file=base+String(i++).padStart(2,'0')+'.webp';used.add(file);status('변환 중: '+file);const converted=await encode(item.file);const [original,thumb]=converted;resizeNotes.push(converted.resizeNote);const path='assets/images/websites/'+site.folder+'/';entries.push([path+file,original],[path+'thumbnails/'+file,thumb]);(additions[item.key]??=[]).push({file,menu:item.menu.trim(),pattern:item.pattern,title:item.title.trim(),...(item.type ? {type:item.type} : {}),thumbnail:true});}
        const data={...site,screens:additions};if(!source&&!existing)delete data.id;
        entries.push(['reference-data.js',new Blob([JSON.stringify(data,null,4)],{type:'text/plain'})]);
        if(source)entries.push(['references.updated.js',new Blob([update(source,site,additions,existing)],{type:'text/plain'})]);
        const blob=await zipFiles(entries),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=site.folder+'-reference.zip';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);status('ZIP 다운로드 요청 완료. 기존 파일과 중복 여부를 확인 후 병합하세요. '+(!source?'기존 references.js를 불러오지 않아 ID는 직접 지정해야 합니다.':'references.updated.js는 기존 데이터와 비교 후 반영하세요.')+resizeReport(resizeNotes));
    }catch(e){status('오류: '+e.message);}finally{busy=false;updateButtons();}
}

