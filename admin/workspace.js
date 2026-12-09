/* Menu workspace — local draft, committed only by the existing GitHub workflow. */
let menus = [], loadedSite = '', selectedItems = new Set(), originalSite = null;
const make = (tag, text, cls) => { const el = document.createElement(tag); if (text) el.textContent = text; if (cls) el.className = cls; return el; };
function action(text, fn, cls) { const b = make('button', text, cls); b.type = 'button'; b.onclick = () => { if (!busy) fn(); }; return b; }
function addMenu(name, url = '') {
    name = name.trim(); if (!name) return;
    let m = menus.find(x => x.name === name); if (m) return m;
    m = {name, url}; menus.push(m); return m;
}
function iconButton(icon, label, fn, cls = '') {
    const button = action('', fn, 'table-icon ' + cls);
    button.title = label;
    button.setAttribute('aria-label', label);
    button.append(make('i', '', 'ph ph-' + icon));
    return button;
}
function menuInput(group = null) {
    const list = $('menuInputs');
    list.replaceChildren();
    function append(value = '') {
        const row = make('div', '', 'menu-input-row');
        const input = make('input');
        input.placeholder = '메뉴명'; input.value = value;
        row.append(input, iconButton('trash', '삭제', () => row.remove(), 'danger'));
        list.append(row);
    }
    append(group?.name || '');
    $('menuDialogTitle').textContent = group ? '메뉴 수정' : '메뉴 추가';
    $('menuMore').hidden = !!group;
    $('menuMore').onclick = () => append();
    $('menuConfirm').onclick = () => {
        const names = [...list.querySelectorAll('input')].map(x => x.value.trim()).filter(Boolean);
        if (!names.length) return;
        if (group) {
            if (menus.some(x => x !== group && x.name === names[0])) return alert('이미 있는 메뉴입니다.');
            group.name = names[0];
            for (const item of items.filter(x => x.group === group)) item.menu = group.name;
        } else names.forEach(name => addMenu(name));
        $('menuDialog').close(); drawWorkspace();
    };
    $('menuDialog').showModal();
}
$('manualMenus').onclick = () => menuInput();
$('menuClose').onclick = () => $('menuDialog').close();
$('imageClose').onclick = () => $('imageDialog').close();
$('imageDialog').addEventListener('click', e => { if (e.target === $('imageDialog')) $('imageDialog').close(); });
$('imageDialog').addEventListener('close', () => $('imageOriginal').removeAttribute('src'));
function releaseItems() { for (const i of items) if (i.file) URL.revokeObjectURL(i.objectURL); items=[]; seen.clear(); selectedItems.clear(); }
chooseSite = function () {
    releaseItems(); menus=[]; loadedSite=$('site').value; originalSite=sites.find(s=>String(s.id)===loadedSite)||null;
    const s=originalSite;
    for (const k of ['name','url','folder']) $(k).value=s?.[k]||'';
    $('folder').disabled=!!s; $('ko').value=s?.fonts?.ko||''; $('en').value=s?.fonts?.en||''; $('colors').value=(s?.colors||[]).join(', ');
    $('category').value=s?.category||industries[0]; $('customLabel').hidden=true;
    let index=0;
    for (const [key, rows] of Object.entries(s?.screens||{})) for (const raw of rows) {
        const entry=typeof raw==='string'?{file:raw}:raw; const menu=entry.menu||key;
        const group=addMenu(menu); items.push({group,key,menu,pattern:entry.pattern||'',title:entry.title||menu,type:entry.type||'',form:entry.form||(['팝업·모달','Popup','Modal'].includes(entry.pattern||key)?'팝업·모달':''),filename:entry.file,original:entry,partGroup:entry.partGroup||"",bookmarkIndex:entry.bookmarkIndex??index,objectURL:'../assets/images/websites/'+encodeURIComponent(s.folder)+'/'+encodeURIComponent(entry.file)}); index++;
    }
    $('commitMessage').value=s?'feat: 레퍼런스 수정':'feat: 레퍼런스 추가'; drawWorkspace();
};
$('site').onchange=()=>{ if(items.length&&!confirm('현재 작업을 버리고 사이트를 변경할까요?')) { $('site').value=loadedSite; return; } chooseSite(); };
function addToMenu(files, group) {
    for (const file of files) {
        if (!/\.(png|jpe?g|webp)$/i.test(file.name)) continue;
        items.push({group,file,objectURL:URL.createObjectURL(file),key:'Screen',menu:group.name,pattern:'',title:group.name,type:'',form:'',filename:''});
    } drawWorkspace();
}
addFiles = files => addToMenu(files, menus[0]||addMenu('메인'));
function picker(group, item) { const input=make('input'); input.type='file'; input.accept='image/png,image/jpeg,image/webp'; input.multiple=!item; input.onchange=()=>{ if(item&&input.files[0]) { if(item.file) URL.revokeObjectURL(item.objectURL); item.file=input.files[0]; item.objectURL=URL.createObjectURL(item.file); drawWorkspace(); } else addToMenu([...input.files],group); }; input.click(); }
function patternOptions(select, value) { select.replaceChildren(new Option('페이지 유형 선택','')); for(const [major, minors] of Object.entries(GROUPS)){const g=make('optgroup');g.label=major;for(const minor of minors)option(g,minor);select.append(g);} if (['팝업·모달','Popup','Modal'].includes(value)) select.append(new Option('기존 팝업·모달 (재분류 필요)',value)); select.value=value||''; }
function setPattern(item, value) { item.pattern=value; if(!item.original&&!item.filename){item.key=newKeys[value]||keys[value]||extraKeys[value]||'Screen';} }
function removeItem(item) {
    items = items.filter(x => x !== item);
    selectedItems.delete(item);
    if (item.file) URL.revokeObjectURL(item.objectURL);
}
function logicalCount(rows) {
    return new Set(rows.map(item => item.partGroup || item)).size;
}
function refreshSelection() {
    $("bulkMerge").disabled = selectedItems.size < 2;
    $("bulkUnmerge").disabled = ![...selectedItems].some(item => item.partGroup);
    $('bulkTools').hidden = !selectedItems.size;
    $('selectedCount').textContent = selectedItems.size + '개 선택';
}
function renderWorkspaceItem(item, grid) {
    const el = make('div', '', 'item screen-row'); item.el = el;
    const controls = make('div', '', 'row-controls');
    const drag = iconButton('dots-six-vertical', '순서 이동', () => {}, 'drag-handle');
    drag.draggable = true;
    drag.ondragstart = e => e.dataTransfer.setData('text/plain', String(items.indexOf(item)));
    el.ondragover = e => { if (e.dataTransfer.types.includes('text/plain')) e.preventDefault(); };
    el.ondrop = e => {
        e.preventDefault(); const raw = e.dataTransfer.getData('text/plain');
        if (!/^\d+$/.test(raw)) return;
        const n = Number(raw), moved = items[n];
        if (!moved || moved === item || moved.group !== item.group) return;
        items.splice(n, 1); items.splice(items.indexOf(item), 0, moved); drawWorkspace();
    };
    const check = make('input'); check.type = 'checkbox'; check.checked = selectedItems.has(item);
    check.setAttribute('aria-label', '이미지 선택');
    check.onchange = () => { if (check.checked) selectedItems.add(item); else selectedItems.delete(item); refreshSelection(); };
    controls.append(drag, check);
    const info = make('div', '', 'screen-info');
    const thumb = action('', () => { $('imageOriginal').src = item.objectURL; $('imageDialog').showModal(); }, 'screen-thumb');
    const img = make('img'); img.src = item.objectURL; img.alt = item.title;
    img.onerror = () => { img.hidden = true; thumb.classList.add('missing'); thumb.title = '이미지 경로 확인 필요'; };
    thumb.append(img); info.append(thumb);
    const names = make('div', '', 'screen-names');
    for (const [key, label] of [['title','화면명'], ['filename','파일명']]) {
        const input = make('input'); input.value = item[key]; input.placeholder = key === 'filename' ? '자동 생성 (.webp)' : label;
        input.title = item[key] || label; input.setAttribute('aria-label', label);
        if (key === 'filename') { input.className = 'file-input'; input.disabled = !!item.original; }
        input.oninput = () => { item[key] = input.value; input.title = input.value; updateButtons(); };
        names.append(input);
    }
    if (item.partGroup) {
        const parts = items.filter(x => x.partGroup === item.partGroup);
        names.append(make("small", `묶음 · Part ${parts.indexOf(item)+1}/${parts.length}`, "screen-part"));
    }
    info.append(names);
    const pattern = make('div', '', 'pattern-cell');
    const select = make('select'); patternOptions(select, item.pattern); item.patternSelect = select;
    select.setAttribute('aria-label','페이지 유형'); select.onchange = () => { setPattern(item, select.value); updateButtons(); };
    pattern.append(select);
    const type = make('select'); type.setAttribute('aria-label','화면 유형');
    for (const t of ['', ...new Set([...screenTypes, ...item.type ? [item.type] : []])]) type.append(new Option(t || '없음', t));
    type.value = item.type; type.onchange = () => { item.type = type.value; };
    const form = make('select'); form.setAttribute('aria-label','화면 형태');
    for (const value of ['', ...new Set([...screenForms, ...item.form ? [item.form] : []])]) form.append(new Option(value || '일반', value));
    form.value = item.form || ''; form.onchange = () => { item.form = form.value; };
    const manage = make('div', '', 'row-controls');
    manage.append(iconButton('image-square','이미지 교체', () => picker(item.group,item)), iconButton('trash','이미지 삭제', () => { if (confirm('이 화면을 삭제할까요?')) { removeItem(item); drawWorkspace(); } },'danger'));
    el.append(controls, info, pattern, type, form, manage); grid.append(el);
}
function drawWorkspace() {
    $('rows').replaceChildren();
    for (const group of menus) {
        const section = make('section','','menu-section');
        const rows = items.filter(x => x.group === group);
        const head = make('div','','heading menu-heading');
        head.append(make('h2',group.name),make('small',logicalCount(rows) + (logicalCount(rows) === 1 ? ' Screen' : ' Screens')),iconButton('pencil-simple','메뉴 수정',()=>menuInput(group)),iconButton('trash','메뉴 삭제',()=>{if(confirm('메뉴와 포함된 화면을 삭제할까요?')){rows.forEach(removeItem);menus=menus.filter(x=>x!==group);drawWorkspace();}},'danger'));
        section.append(head);
        const grid = make('div','','screen-table');
        const labels = make('div','','screen-row table-labels');
        for (const text of ['', '화면 정보','페이지 유형','화면 유형','화면 형태','관리']) labels.append(make('small',text));
        if (rows.length) grid.append(labels);
        rows.forEach(item => renderWorkspaceItem(item,grid));
        const drop = action('+ 이미지 추가',()=>picker(group),'menu-drop');
        drop.ondragover=e=>e.preventDefault(); drop.ondrop=e=>{e.preventDefault();addToMenu([...e.dataTransfer.files],group);};
        grid.append(drop); section.append(grid); $('rows').append(section);
    }
    $('drop').hidden=menus.length>0; $('count').textContent=menus.length+' Menus · '+logicalCount(items)+' Screens';
    patternOptions($('bulkPattern'),$('bulkPattern').value);
    for (const [id, values, label] of [['bulkType', screenTypes, '화면 유형 유지'], ['bulkForm', screenForms, '화면 형태 유지']]) {
        const select = $(id), previous = select.value;
        select.replaceChildren(new Option(label, '__keep__'), new Option(id === 'bulkForm' ? '일반' : '없음', ''), ...values.map(value => new Option(value, value)));
        select.value = [...select.options].some(option => option.value === previous) ? previous : '__keep__';
    } refreshSelection(); updateButtons();
}
$('selectAll').onclick=()=>{selectedItems=new Set(selectedItems.size===items.length?[]:items);drawWorkspace();};
$('clearSelection').onclick=()=>{selectedItems.clear();drawWorkspace();};
$('bulkApply').onclick=()=>{for (const i of selectedItems) {
        if ($('bulkPattern').value) setPattern(i, $('bulkPattern').value);
        if ($('bulkType').value !== '__keep__') i.type = $('bulkType').value;
        if ($('bulkForm').value !== '__keep__') i.form = $('bulkForm').value;
    }drawWorkspace();};
$('bulkMerge').onclick = () => {
    const chosen = items.filter(x => selectedItems.has(x));
    if (chosen.length < 2 || chosen.some(x => x.group !== chosen[0].group)) return alert('같은 메뉴의 이미지를 선택하세요.');
    const groups = new Set(chosen.map(x => x.partGroup).filter(Boolean));
    const parts = items.filter(x => selectedItems.has(x) || groups.has(x.partGroup));
    const first = parts[0];
    const title = prompt('묶음 화면명', first.title.replace(/\s*\(\d+\)$/, ''));
    if (!title?.trim()) return;
    const id = first.partGroup || crypto.randomUUID();
    for (const part of parts) {
        part.partGroup = id;
        for (const key of ['pattern', 'type', 'form']) part[key] = first[key];
        part.title = title.trim();
    }
    selectedItems.clear(); drawWorkspace();
};
$('bulkUnmerge').onclick = () => {
    const groups = new Set([...selectedItems].map(x => x.partGroup).filter(Boolean));
    for (const item of items) if (groups.has(item.partGroup)) item.partGroup = '';
    selectedItems.clear(); drawWorkspace();
};
$('bulkDelete').onclick=()=>{if(!selectedItems.size||!confirm('선택한 화면을 삭제할까요?'))return;[...selectedItems].forEach(removeItem);drawWorkspace();};
const originalUpdateButtons=updateButtons;
updateButtons=function(){originalUpdateButtons();const ready=!busy&&!!snapshot&&items.every(validItem)&&(items.length>0||!!originalSite);$('save').disabled=$('preview').disabled=!ready;};
