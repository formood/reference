/* GitHub registration: one commit, no forced updates, no stored credentials. */
let token = '', branch = '', snapshot = null, pendingConfig = null;
const repo = 'formood/reference';
const dataPath = 'data/references.js';
async function api(path, method = 'GET', body) {
    const response = await fetch('https://api.github.com/repos/' + repo + path, {
        method, cache: 'no-store', headers: {Authorization: 'Bearer ' + token, Accept: 'application/vnd.github+json', 'Content-Type': 'application/json'},
        ...(body ? {body: JSON.stringify(body)} : {})
    });
    if (!response.ok) throw Error('GitHub API 오류: ' + response.status + ' ' + (await response.json().catch(()=>({}))).message);
    return response.json();
}
function base64(bytes) {
    let str = '';
    for (let i = 0; i < bytes.length; i += 8192) str += String.fromCharCode(...bytes.subarray(i, i + 8192));
    return btoa(str);
}
async function latest() {
    const head = (await api('/git/ref/heads/' + encodeURIComponent(branch))).object.sha;
    const commit = await api('/git/commits/' + head);
    const tree = await api('/git/trees/' + commit.tree.sha + '?recursive=1');
    if (tree.truncated) throw Error('저장소 트리가 너무 큽니다. 안전을 위해 중단합니다.');
    const file = tree.tree.find(x => x.path === dataPath && x.type === 'blob');
    if (!file) throw Error(dataPath + ' 파일을 찾을 수 없습니다.');
    const blob = await api('/git/blobs/' + file.sha);
    const text = new TextDecoder().decode(Uint8Array.from(atob(blob.content.replace(/\s/g,'')), c=>c.charCodeAt(0)));
    const archiveFile = tree.tree.find(x => x.path === 'js/archive.js' && x.type === 'blob');
    if (!archiveFile) throw Error('archive.js 없음');
    const archiveBlob = await api('/git/blobs/' + archiveFile.sha);
    const archiveText = new TextDecoder().decode(Uint8Array.from(atob(archiveBlob.content.replace(/\s/g,'')), c=>c.charCodeAt(0)));
    return {archiveText, head, tree:commit.tree.sha, paths:new Set(tree.tree.map(x=>x.path.toLowerCase())), text};
}
function updateButtons() {
    const pending = items.filter(item => !validItem(item));
    for (const item of items) item.el?.classList.toggle('unclassified', !validItem(item));
    const ready = !busy && !!snapshot && items.length && !pending.length;
    for (const id of ['save','preview','export']) $(id).disabled = !ready;
    $('manage').disabled = busy || !snapshot;
    $('quickIndustry').disabled = busy || !snapshot || $('site').value !== '';
    $('disconnectGit').hidden = !snapshot;
    $('connectGit').disabled = busy;
    $('classification').textContent = pending.length ? `분류 필요: ${pending.length}개` : '';
}
async function connectGit() {
    if (busy) return;
    busy = true; updateButtons();
    try {
        $('gitError').textContent = '';
        token = $('token').value.trim() || token;
        if (!token) throw Error('토큰을 입력하세요.');
        branch = (await api('')).default_branch;
        const loaded = await latest();
        const config = readClassification(loaded.archiveText);
        const parsed = parseSource(loaded.text).v;
        snapshot = loaded; source = loaded.text; sites = parsed; pendingConfig = null; applyClassification(config);
        $('token').value = '';
        refreshSites(); chooseSite(); $('connection').textContent = repo + ' · ' + branch;
        $('settingsDialog').close(); status('연결 완료 · ' + sites.length + '개 사이트');
    } catch(e) { token=''; snapshot=null; status(e.message); $('gitError').textContent = e.message; $('connection').textContent='연결 실패'; }
    finally { busy=false; updateButtons(); }
}
async function registerGit(save) {
    if (busy || !snapshot) return;
    busy=true; updateButtons();
    try {
        const current = await latest();
        if (current.text !== source || current.archiveText !== snapshot.archiveText) throw Error('원격 데이터가 변경되었습니다. 다시 연결한 후 확인하세요.');
        const existing = $('site').value !== '';
        const site = existing ? sites.find(s=>String(s.id)===$('site').value) : {id:Math.max(-1,...sites.map(s=>s.id))+1,name:$('name').value.trim(),category:$('category').value,url:$('url').value.trim(),folder:$('folder').value.trim()||$('name').value.trim(),fonts:{ko:$('ko').value.trim(),en:$('en').value.trim()},colors:$('colors').value.split(',').map(x=>x.trim()).filter(Boolean)};
        if (!site?.name || !site.category || (!existing && !/^https?:\/\/[^\s]+$/i.test(site.url))) throw Error('사이트 정보를 확인하세요.');
        safe(site.folder); if (['.','..'].includes(site.folder)) throw Error('폴더명 오류');
        if (!existing && sites.some(s=>s.folder.toLowerCase()===site.folder.toLowerCase())) throw Error('기존 폴더와 중복됩니다.');
        const additions=Object.create(null), plan=[], used=new Set(current.paths);
        const prefix='assets/images/websites/'+site.folder+'/';
        for (const item of items) {
            if (!validItem(item)) throw Error('화면 분류를 확인하세요.');
            const base=item.key.toLowerCase(); let file=base+'.webp', i=1;
            while ([prefix+file,prefix+'thumbnails/'+file].some(x=>used.has(x.toLowerCase()))) file=base+String(i++).padStart(2,'0')+'.webp';
            used.add((prefix+file).toLowerCase());
            (additions[item.key]??=[]).push({file,menu:item.menu.trim(),pattern:item.pattern,title:item.title.trim(),...(item.type?{type:item.type}:{}),thumbnail:true});
            plan.push({item,file});
        }
        const next=update(source,site,additions,existing); parseSource(next);
        const message=$('commitMessage').value.trim();
        const summary=site.name+'\n'+plan.map(x=>x.item.title+' → '+x.file).join('\n');
        status(summary); if (!save) { $('previewText').textContent = summary; $('previewDialog').showModal(); return; }
        if (!message || !confirm(summary+'\n\n'+message+'\n커밋하시겠습니까?')) return;
        const entries=[], notes=[];
        async function upload(path, bytes) {
            const blob=await api('/git/blobs','POST',{content:base64(bytes),encoding:'base64'});
            entries.push({path,mode:'100644',type:'blob',sha:blob.sha});
        }
        for (const x of plan) {
            status('변환 및 업로드: '+x.file);
            const result=await encode(x.item.file); notes.push(result.resizeNote);
            await upload(prefix+x.file,new Uint8Array(await result[0].arrayBuffer()));
            await upload(prefix+'thumbnails/'+x.file,new Uint8Array(await result[1].arrayBuffer()));
        }
        await upload(dataPath,new TextEncoder().encode(next));
        const archiveText = pendingConfig ? current.archiveText.replace(classificationMarker, () => '/* CLASSIFICATION_START */ '+JSON.stringify(pendingConfig,null,4)+' /* CLASSIFICATION_END */') : current.archiveText;
        if (pendingConfig) await upload('js/archive.js',new TextEncoder().encode(archiveText));
        if ((await api('/git/ref/heads/'+encodeURIComponent(branch))).object.sha!==current.head) throw Error('브랜치가 변경되었습니다. 다시 시도하세요.');
        const tree=await api('/git/trees','POST',{base_tree:current.tree,tree:entries});
        const commit=await api('/git/commits','POST',{message,tree:tree.sha,parents:[current.head]});
        await api('/git/refs/heads/'+encodeURIComponent(branch),'PATCH',{sha:commit.sha,force:false});
        source=next; sites=parseSource(next).v; snapshot={...current,head:commit.sha,archiveText,text:next}; pendingConfig=null;
        for (const item of items) { URL.revokeObjectURL(item.objectURL); item.el.remove(); }
        items=[]; $('count').textContent='0개'; refreshSites(); $('site').value=String(site.id); chooseSite();
        status('커밋 완료: '+commit.sha+'\nGitHub Pages 배포 후 반영됩니다.'+resizeReport(notes));
    } catch(e) { status('오류: '+e.message); }
    finally { busy=false; updateButtons(); }
}
for (const c of industries) option($('category'),c);
$('site').onchange=()=>{chooseSite();updateButtons();};
$('settings').onclick=()=>{const menu=$('settingsMenu');menu.hidden=!menu.hidden;$('settings').setAttribute('aria-expanded',String(!menu.hidden));};
$('openGit').onclick=()=>{hideMenu();$('settingsDialog').showModal();};
$('closeSettings').onclick=()=>$('settingsDialog').close();
$('connectGit').onclick=connectGit;
$('disconnectGit').onclick=()=>{if(busy)return;token='';snapshot=null;pendingConfig=null;$('token').value='';$('connection').textContent='GitHub 연결 필요';updateButtons();};
$('pick').onclick=()=>$('files').click();
$('files').onchange=()=>{addFiles([...$('files').files]);$('files').value='';};
$('drop').ondragover=e=>e.preventDefault();
$('drop').ondrop=e=>{e.preventDefault();addFiles([...e.dataTransfer.files]);};
$('preview').onclick=()=>registerGit(false);
$('save').onclick=()=>registerGit(true);
$('export').hidden=true;
updateButtons();

/* Classification management: edit the existing archive.js, not a separate JSON file. */
const classificationMarker = /\/\* CLASSIFICATION_START \*\/\s*([\s\S]*?)\s*\/\* CLASSIFICATION_END \*\//;
function readClassification(text) {
    const match = text.match(classificationMarker);
    if (!match) throw Error('최신 archive.js를 먼저 배포하세요.');
    return JSON.parse(match[1]);
}
function applyClassification(config) {
    industries = config.industries.slice();
    GROUPS = Object.fromEntries(Object.entries(config.groups).map(([k,v])=>[k,Object.keys(v)]));
    const selected = $('category').value;
    $('category').replaceChildren();
    for (const value of industries) option($('category'),value);
    if (industries.includes(selected)) $('category').value=selected;
    for (const item of items) {
        const select=item.patternSelect;
        select.replaceChildren(new Option('페이지 유형 선택',''));
        for (const [major, minors] of Object.entries(GROUPS)) {
            const group=document.createElement('optgroup'); group.label=major;
            for (const minor of minors) option(group,minor);
            select.append(group);
        }
        select.value=item.pattern;
        item.pattern=select.value;
    }
}
let dragState = null;
let draft, renames, activeTab='industry', activeMajor='';
function nameInput(label, old='') {
    const value=prompt(label,old);
    if (value===null) return null;
    const name=value.trim();
    if (!name || ['전체','All','__proto__','constructor','prototype'].includes(name) || /[\x00-\x1f]/.test(name)) throw Error('분류명을 확인하세요.');
    return name;
}
function used(kind,name) {
    return kind==='industry' ? sites.some(s=>s.category===name) : sites.some(s=>Object.values(s.screens).flat().some(x=>typeof x==='object' && x.pattern===name));
}
function drawClassification() {
    const root=$('classificationRows'); root.replaceChildren();
    function action(label, fn) {
        const button = document.createElement('button');
        button.type = 'button';
        button.textContent = label;
        button.onclick = () => {
            try { fn(); drawClassification(); }
            catch (error) { $('classificationStatus').textContent = error.message; }
        };
        return button;
    }
    function iconAction(label, icon, fn) {
        const button = action(label, fn);
        button.innerHTML = `<i class="ph ph-${icon}" aria-hidden="true"></i>`;
        button.title = label;
        button.setAttribute('aria-label', label);
        button.className = 'icon-action' + (icon === 'trash' ? ' danger' : '');
        return button;
    }
    function sortable(el, arr, index, commit) {
        const handle = document.createElement('button');
        handle.type = 'button';
        handle.className = 'drag-handle';
        handle.innerHTML = '<i class="ph ph-dots-six-vertical" aria-hidden="true"></i>';
        handle.title = '순서 변경 (Alt + 방향키)';
        handle.setAttribute('aria-label', handle.title);
        handle.draggable = true;
        function move(from, to) {
            if (from === to || to < 0 || to >= arr.length) return;
            arr.splice(to, 0, arr.splice(from, 1)[0]);
            commit();
            drawClassification();
        }
        handle.addEventListener('dragstart', event => {
            dragState = { arr, index };
            event.dataTransfer.setData('text/plain', String(index));
            event.dataTransfer.effectAllowed = 'move';
        });
        handle.addEventListener('dragend', () => { dragState = null; });
        el.addEventListener('dragover', event => {
            if (dragState?.arr !== arr) return;
            event.preventDefault();
            event.dataTransfer.dropEffect = 'move';
        });
        el.addEventListener('drop', event => {
            if (dragState?.arr !== arr) return;
            event.preventDefault();
            const from = dragState.index;
            dragState = null;
            move(from, index);
        });
        handle.addEventListener('keydown', event => {
            if (!event.altKey || !['ArrowUp', 'ArrowDown'].includes(event.key)) return;
            event.preventDefault();
            const to = index + (event.key === 'ArrowUp' ? -1 : 1);
            move(index, to);
        });
        el.prepend(handle);
    }
    function row(parent, name, arr, index, rename, remove, commit = () => {}, drag = true) {
        const el = document.createElement('div');
        el.className = 'classification-row';
        const text = document.createElement('span');
        text.textContent = name;
        el.append(text, iconAction('수정', 'pencil-simple', rename), iconAction('삭제', 'trash', remove));
        if (drag) sortable(el, arr, index, commit);
        parent.append(el);
    }
    $('industryTab').classList.toggle('active',activeTab==='industry'); $('pageTab').classList.toggle('active',activeTab==='page'); $('addIndustry').hidden=activeTab!=='industry'; $('addMajor').hidden=activeTab!=='page';
    if(activeTab==='industry') {
    draft.industries.forEach((name,i)=>row(root,name,draft.industries,i,()=>{const n=nameInput('산업군 수정',name);if(!n||n===name)return;if(draft.industries.includes(n))throw Error('중복 분류');draft.industries[i]=n;renames.push(['industry',name,n]);},()=>{if(used('industry',name)||renames.some(x=>x[2]===name))throw Error('사용 중인 분류는 삭제할 수 없습니다.');draft.industries.splice(i,1);}));
    return; }
    const layout=document.createElement('div');layout.className='classification-layout';root.append(layout);const rail=document.createElement('div');rail.className='major-rail';layout.append(rail);const panel=document.createElement('div');layout.append(panel);
    const majors=Object.keys(draft.groups);
    function reorder(obj,order){return Object.fromEntries(order.map(k=>[k,obj[k]]));}
    function unique(n){return !Object.values(draft.groups).some(g=>Object.hasOwn(g,n)||Object.values(g).flat().some(a=>a.toLowerCase()===n.toLowerCase()));}
    if(!majors.includes(activeMajor))activeMajor=majors[0];
    majors.forEach((major, index) => {
        const line = document.createElement('div');
        line.className = 'major-row';
        const b = action(major, () => { activeMajor = major; });
        b.classList.toggle('active', major === activeMajor);
        line.append(b);
        sortable(line, majors, index, () => { draft.groups = reorder(draft.groups, majors); });
        rail.append(line);
    });
    majors.forEach((major,i)=>{if(major!==activeMajor)return;
        const section=document.createElement('section');section.className='classification-group';panel.append(section);
        row(section,major,majors,i,()=>{const n=nameInput('대분류 수정',major);if(!n||n===major)return;if(Object.hasOwn(draft.groups,n))throw Error('중복 분류');draft.groups=Object.fromEntries(Object.entries(draft.groups).map(([k,v])=>[k===major?n:k,v]));},()=>{if(Object.keys(draft.groups[major]).length)throw Error('하위분류를 먼저 삭제하세요.');delete draft.groups[major];}, () => {}, false);
        const inner=document.createElement('div');inner.className='classification-minors';section.append(inner);const minors=Object.keys(draft.groups[major]);
        minors.forEach((minor,j)=>{row(inner,minor,minors,j,()=>{const n=nameInput('하위분류 수정',minor);if(!n||n===minor)return;if(!unique(n))throw Error('중복 분류 또는 기존 별칭');draft.groups[major]=Object.fromEntries(Object.entries(draft.groups[major]).map(([k,v])=>[k===minor?n:k,k===minor?[...v,minor]:v]));renames.push(['pattern',minor,n]);},()=>{if(used('pattern',minor)||renames.some(x=>x[2]===minor))throw Error('사용 중인 분류는 삭제할 수 없습니다.');delete draft.groups[major][minor];}, () => { draft.groups[major] = reorder(draft.groups[major], minors); });});
        inner.append(action('+ 하위분류 추가',()=>{const n=nameInput('하위분류 이름');if(!n)return;if(!unique(n))throw Error('중복 분류 또는 기존 별칭');draft.groups[major][n]=[];}));
    });
}
$('manage').onclick=()=>{if(busy||!snapshot)return;hideMenu();draft=structuredClone(pendingConfig||readClassification(snapshot.archiveText));renames=[];$('classificationStatus').textContent='';drawClassification();$('classificationDialog').showModal();};
$('closeClassification').onclick=()=>{if(!busy)$('classificationDialog').close();};
$('cancelClassification').onclick = $('closeClassification').onclick;
$('addIndustry').onclick=()=>{try{const n=nameInput('산업군 이름');if(n){if(draft.industries.includes(n))throw Error('중복 분류');draft.industries.push(n);drawClassification();}}catch(e){$('classificationStatus').textContent=e.message;}};
$('addMajor').onclick=()=>{try{const n=nameInput('대분류 이름');if(n){if(Object.hasOwn(draft.groups,n))throw Error('중복 분류');draft.groups[n]={};drawClassification();}}catch(e){$('classificationStatus').textContent=e.message;}};
function migrateClassification(text, changes) {
    const edits=[];const root=parseSource(text);
    function change(node,kind){if(!node)return;let value=node.v;for(const [k,from,to] of changes)if(k===kind&&value===from)value=to;if(value!==node.v)edits.push([node.start,node.end,JSON.stringify(value)]);}
    for(const site of root.children){change(site.children.find(x=>x.key==='category'),'industry');const screens=site.children.find(x=>x.key==='screens');for(const group of screens?.children||[])for(const screen of group.children)change(screen.children.find(x=>x.key==='pattern'),'pattern');}
    for(const [start,end,value] of edits.sort((a,b)=>b[0]-a[0]))text=text.slice(0,start)+value+text.slice(end);
    parseSource(text);return text;
}
$('saveClassification').onclick=async()=>{
    if(busy||!snapshot||!confirm('분류 변경사항을 커밋하시겠습니까?'))return;
    busy=true;updateButtons();const dialog=$('classificationDialog');const buttons=[...dialog.querySelectorAll('button')];buttons.forEach(b=>b.disabled=true);
    try{
        const current=await latest();if(current.text!==source||current.archiveText!==snapshot.archiveText)throw Error('원격 변경 감지: 다시 연결하세요.');
        const archiveText=current.archiveText.replace(classificationMarker,()=> '/* CLASSIFICATION_START */ '+JSON.stringify(draft,null,4)+' /* CLASSIFICATION_END */');
        const next=migrateClassification(current.text,renames);const entries=[];
        for(const [path,text] of [['js/archive.js',archiveText],[dataPath,next]]){if(path===dataPath&&next===current.text)continue;const blob=await api('/git/blobs','POST',{content:base64(new TextEncoder().encode(text)),encoding:'base64'});entries.push({path,mode:'100644',type:'blob',sha:blob.sha});}
        if((await api('/git/ref/heads/'+encodeURIComponent(branch))).object.sha!==current.head)throw Error('브랜치 변경 감지');
        const tree=await api('/git/trees','POST',{base_tree:current.tree,tree:entries});const commit=await api('/git/commits','POST',{message:'refactor: 레퍼런스 분류 변경',tree:tree.sha,parents:[current.head]});await api('/git/refs/heads/'+encodeURIComponent(branch),'PATCH',{sha:commit.sha,force:false});
        snapshot={...current,head:commit.sha,archiveText,text:next};source=next;sites=parseSource(next).v;
        for(const item of items)for(const [kind,from,to] of renames)if(kind==='pattern'&&item.pattern===from)item.pattern=to;
        pendingConfig=null;applyClassification(draft);refreshSites();dialog.close();status('분류 커밋 완료: '+commit.sha);
    }catch(e){$('classificationStatus').textContent=e.message;}finally{busy=false;buttons.forEach(b=>b.disabled=false);drawClassification();updateButtons();}
};

function hideMenu(){ $('settingsMenu').hidden=true; $('settings').setAttribute('aria-expanded','false'); }
document.addEventListener('click', e=>{if(!e.target.closest('.settings-wrap'))hideMenu();});
$('showToken').onclick=()=>{const input=$('token');input.type=input.type==='password'?'text':'password';const button = $('showToken'); const hidden = input.type === 'password'; button.innerHTML = `<i class="ph ph-eye${hidden ? '' : '-slash'}" aria-hidden="true"></i>`; button.title = hidden ? '토큰 보기' : '토큰 숨기기'; button.setAttribute('aria-label', button.title);};
$('industryTab').onclick=()=>{activeTab='industry';drawClassification();};
$('pageTab').onclick=()=>{activeTab='page';drawClassification();};
$('closePreview').onclick=$('previewDone').onclick=()=>$('previewDialog').close();
let quickItem=null;
function openQuick(kind,item=null){
    if(!snapshot||busy){status('GitHub 연결이 필요합니다.');return;}
    quickItem=item; $('quickKind').value=kind; $('quickName').value=''; $('newMajor').value=''; $('quickError').textContent='';
    const config=pendingConfig||readClassification(snapshot.archiveText);
    $('quickMajor').replaceChildren(...Object.keys(config.groups).map(x=>new Option(x,x)),new Option('신규 대분류','__new__'));
    if(item){const major=Object.keys(config.groups).find(x=>Object.hasOwn(config.groups[x],item.pattern));if(major)$('quickMajor').value=major;}
    refreshQuick(); $('quickDialog').showModal();
}
function refreshQuick(){ $('quickPage').hidden=$('quickKind').value!=='page'; $('newMajorLabel').hidden=$('quickMajor').value!=='__new__'; }
$('quickKind').onchange=$('quickMajor').onchange=refreshQuick;
$('quickIndustry').onclick=e=>{e.preventDefault();openQuick('industry');};
$('closeQuick').onclick=()=>$('quickDialog').close();
function validateName(value){const n=value.trim();if(!n||['전체','All','__proto__','constructor','prototype'].includes(n)||/[\x00-\x1f]/.test(n))throw Error('분류명을 확인하세요.');return n;}
$('confirmQuick').onclick=()=>{try{
    const config=structuredClone(pendingConfig||readClassification(snapshot.archiveText));const name=validateName($('quickName').value);const kind=$('quickKind').value;
    if(kind==='industry'){if(config.industries.includes(name))throw Error('중복 분류');config.industries.push(name);}
    else {let major=$('quickMajor').value;if(major==='__new__'){major=validateName($('newMajor').value);if(Object.hasOwn(config.groups,major))throw Error('중복 대분류');config.groups[major]={};}if(Object.values(config.groups).some(x=>Object.hasOwn(x,name)||Object.values(x).flat().some(a=>a.toLowerCase()===name.toLowerCase())))throw Error('중복 분류');config.groups[major][name]=[];}
    pendingConfig=config;applyClassification(config);
    if(kind==='industry'&&!$('category').disabled)$('category').value=name;
    if(kind==='page'&&quickItem){quickItem.patternSelect.value=name;quickItem.patternSelect.dispatchEvent(new Event('change'));}
    $('quickDialog').close();updateButtons();status('분류 추가 완료 · 등록 시 함께 커밋됩니다.');
}catch(e){$('quickError').textContent=e.message;}};
