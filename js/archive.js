/* ========================================
   Screen Data Compatibility
======================================== */

function normalizeScreens(screens) {
    if (Array.isArray(screens)) {
        return screens;
    }

    return Object.entries(screens || {}).flatMap(([name, images]) => {
        if (!Array.isArray(images)) {
            return [];
        }

        return images.map(image => ({ name, image }));
    });
}

// Preserve the original image order and bookmark indices.
for (const reference of sites) {
    reference.screens = normalizeScreens(reference.screens);
}

function getMainIndex(site) {
    const index = site.screens.findIndex(screen => screen.name === 'Main');
    return index === -1 ? 0 : index;
}

let saved = [];
try {
    saved = JSON.parse(localStorage.getItem('archive-preview-bookmarks') || '[]');
}
catch { }
let mode = 'home', category = '전체', query = '', screenFilter = 'All', site = null, viewIndex = 0, viewList = [];
let patternSubcategory = 'All';
let visibleRows = [];
const PAGE_SIZE = 24;
let renderedCount = 0;
let pageObserver = null;
let pageSentinel = null;
let renderKey = '';

const app = document.querySelector('#app'), viewer = document.querySelector('#viewer');
const icon = (name) => `<i class="ph ph-${name}"></i>`;
function mark(key) {
    return `<button aria-label="북마크" onclick="toggle('${key}')"><i class="${saved.includes(key) ? 'ph-fill' : 'ph'} ph-bookmark"></i></button>`; }
function toggle(key) {
    saved = saved.includes(key) ? saved.filter(x => x !== key) : [...saved, key]; try {
    localStorage.setItem('archive-preview-bookmarks', JSON.stringify(saved));
}
catch { } renderGrid(); document.querySelectorAll('.intro button[aria-label="북마크"] i').forEach(i => i.className = (site && saved.includes('s' + site.id) ? 'ph-fill' : 'ph') + ' ph-bookmark'); }
/* ========================================
   Image Paths and Rendering
======================================== */

function getImagePath(site, filename) {
    return IMAGE_PATH + encodeURIComponent(site.folder) + '/' + encodeURIComponent(filename);
}

function renderImage(site, index, eager = false) {
    const screen = site.screens[index];
    if (!screen || !screen.image) {
        return '<span class="image-placeholder">이미지 미등록</span>';
    }
    const alt = `${site.name} ${screen.name}`.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
    return `<img src="${getImagePath(site, screen.image)}" alt="${alt}" loading="${eager ? 'eager' : 'lazy'}" decoding="async" fetchpriority="${eager ? 'high' : 'auto'}" onerror="this.hidden=true;this.nextElementSibling.hidden=false"><span class="image-placeholder" hidden>이미지 미등록</span>`;
}

function detailCard(s, j) {
    return `<article class="screen-card">
        <button class="thumb" onclick="openViewer(${s.id},${j})" aria-label="${s.screens[j].name}">${renderImage(s, j)}</button>
        <div class="screen-card-actions">${mark(`s${s.id}-${j}`)}</div>
    </article>`;
}

function card(s, j = null) {
    let key = j === null ? 's' + s.id : `s${s.id}-${j}`; return `<article><button class="thumb" onclick="${j === null ? `location.hash='site-${s.id}'` : `openViewer(${s.id},${j})`}" aria-label="${s.name} ${j === null ? '상세보기' : s.screens[j].name}">${renderImage(s, j ?? getMainIndex(s))}</button><div class="meta"><div><b>${j === null ? s.name : mode === 'detail' ? String(j + 1).padStart(2, '0') + '. ' + s.screens[j].name : s.name + ' · ' + s.screens[j].name}</b><div class="muted">${j === null ? s.category + ' · ' + s.screens.length + ' Screens' : s.category}</div></div>${mark(key)}</div></article>`; }
function setFilter(v) {
    category = v; renderGrid(); }
function setScreen(v) {
    screenFilter = v; renderGrid(); }
/* ========================================
   Pattern Category Filters
======================================== */

function getPatternCategory(screen) {
    const mapping = typeof PATTERN_CATEGORIES !== 'undefined' ? PATTERN_CATEGORIES : {};
    const name = screen.name.trim().toLowerCase();
    const match = Object.entries(mapping).find(([key, aliases]) =>
        [key, ...aliases].some(alias => alias.trim().toLowerCase() === name)
    );
    return match ? match[0] : 'Etc';
}

function closePatternMenus() {
    document.querySelectorAll('.pattern-select-menu').forEach(menu => {
        menu.hidden = true;
        menu.previousElementSibling.setAttribute('aria-expanded', 'false');
    });
}

document.addEventListener('click', event => {
    if (!event.target.closest('.pattern-filter-field')) closePatternMenus();
});

function renderPatternFilters() {
    const filters = document.querySelector('#filters');
    const mapping = typeof PATTERN_CATEGORIES !== 'undefined' ? PATTERN_CATEGORIES : {};
    const majorOptions = ['전체', ...new Set([...Object.keys(mapping), 'Etc'])];
    const minorOptions = [...new Set(sites.flatMap(s => s.screens)
        .filter(screen => getPatternCategory(screen) === category)
        .map(screen => screen.name))].sort((a, b) => a.localeCompare(b));

    if (!minorOptions.includes(patternSubcategory)) {
        patternSubcategory = 'All';
    }

    filters.classList.add('pattern-filters');
    filters.replaceChildren();

    function createSelect(label, options, selected, onChange, disabled = false) {
        const field = document.createElement('div');
        field.className = 'pattern-filter-field';
        const trigger = document.createElement('button');
        trigger.type = 'button';
        trigger.className = 'pattern-select-trigger';
        trigger.disabled = disabled;
        trigger.setAttribute('aria-label', `${label}: ${selected === '전체' ? 'All' : selected}`);
        trigger.setAttribute('aria-expanded', 'false');
        trigger.setAttribute('aria-controls', `pattern-${label.toLowerCase()}-options`);
        const text = document.createElement('span');
        text.textContent = selected === '전체' ? 'All' : selected;
        trigger.append(text);
        trigger.insertAdjacentHTML('beforeend', '<i class="ph ph-caret-down" aria-hidden="true"></i>');

        const menu = document.createElement('div');
        menu.className = 'pattern-select-menu';
        menu.id = `pattern-${label.toLowerCase()}-options`;
        menu.setAttribute('role', 'group');
        menu.setAttribute('aria-label', label);
        menu.hidden = true;
        const items = options.map(value => {
            const item = document.createElement('button');
            item.type = 'button';
            item.className = 'pattern-select-option';
            item.setAttribute('aria-pressed', String(value === selected));
            const caption = document.createElement('span');
            caption.textContent = value === '전체' ? 'All' : value;
            item.append(caption);
            if (value === selected) {
                item.insertAdjacentHTML('beforeend', '<i class="ph ph-check" aria-hidden="true"></i>');
            }
            item.addEventListener('click', () => {
                onChange(value);
                document.querySelector(`[aria-controls="${menu.id}"]`)?.focus({ preventScroll: true });
            });
            menu.append(item);
            return item;
        });

        function openMenu() {
            closePatternMenus();
            menu.hidden = false;
            trigger.setAttribute('aria-expanded', 'true');
            (items[options.indexOf(selected)] || items[0])?.focus({ preventScroll: true });
        }

        trigger.addEventListener('click', () => {
            if (menu.hidden) openMenu();
            else closePatternMenus();
        });
        field.addEventListener('keydown', event => {
            if (event.key === 'Escape' && !menu.hidden) {
                event.preventDefault();
                closePatternMenus();
                trigger.focus();
            } else if (['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) {
                event.preventDefault();
                if (menu.hidden) {
                    openMenu();
                    return;
                }
                const index = items.indexOf(document.activeElement);
                const next = event.key === 'Home' ? 0 : event.key === 'End' ? items.length - 1 :
                    (index + (event.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length;
                items[next]?.focus();
            }
        });
        field.addEventListener('focusout', event => {
            if (!field.contains(event.relatedTarget)) {
                menu.hidden = true;
                trigger.setAttribute('aria-expanded', 'false');
            }
        });
        field.append(trigger, menu);
        filters.append(field);
    }

    createSelect('Category', majorOptions, category, value => {
        category = value;
        patternSubcategory = 'All';
        renderGrid();
    });
    createSelect('Subcategory', ['All', ...minorOptions], patternSubcategory, value => {
        patternSubcategory = value;
        renderGrid();
    }, category === '전체' || !minorOptions.length);

    const reset = document.createElement('button');
    reset.type = 'button';
    reset.className = 'pattern-reset';
    reset.setAttribute('aria-label', 'Reset filters');
    reset.title = 'Reset filters';
    reset.innerHTML = icon('arrow-counter-clockwise');
    reset.addEventListener('click', () => {
        category = '전체';
        patternSubcategory = 'All';
        renderGrid();
    });
    filters.append(reset);
}

function renderGrid() {
    let grid = document.querySelector('#grid'); if (!grid)
    return; let rows = []; if (mode === 'detail') {
    rows = site.screens.map((x, j) => ({ s: site, j })).filter(({ j }) => screenFilter === 'All' || site.screens[j].name === screenFilter);
    document.querySelector('#filters').innerHTML = ['All', ...new Set(site.screens.map(x => x.name))].map(x => `<button class="${x === screenFilter ? 'active' : ''}" onclick="setScreen('${x}')">${x}</button>`).join('');
}
else {
    let patterns = mode === 'patterns';
    if (patterns) {
        renderPatternFilters();
    } else {
        const options = ['전체', ...new Set(sites.map(s => s.category))];
        document.querySelector('#filters').innerHTML = options.map(x => `<button class="${x === category ? 'active' : ''}" onclick="setFilter('${x}')">${x}</button>`).join('');
    }
    for (let s of sites) {
        if (!patterns && category !== '전체' && s.category !== category)
            continue;
        if (![s.name, s.category, ...s.screens.map(x => x.name)].join(' ').toLowerCase().includes(query.toLowerCase()))
            continue;
        if (patterns) {
            s.screens.forEach((x, j) => { if ((category === '전체' || getPatternCategory(x) === category) && (patternSubcategory === 'All' || x.name === patternSubcategory))
                rows.push({ s, j }); });
        }
        else if (mode === 'bookmarks') {
            if (saved.includes('s' + s.id))
                rows.push({ s, j: null });
            s.screens.forEach((x, j) => { if (saved.includes(`s${s.id}-${j}`))
                rows.push({ s, j }); });
        }
        else
            rows.push({ s, j: null });
    }
}
    visibleRows = mode === 'detail'
        ? [...new Set(rows.map(({ s, j }) => s.screens[j].name))].flatMap(name =>
            rows.filter(({ s, j }) => s.screens[j].name === name))
        : rows.slice();
    const nextKey = JSON.stringify([mode, site?.id, category, query, screenFilter, patternSubcategory]);
    const limit = nextKey === renderKey ? Math.max(PAGE_SIZE, renderedCount) : PAGE_SIZE;
    renderKey = nextKey;
    resetPagination();
    grid.replaceChildren();
    if (!visibleRows.length) {
        grid.innerHTML = '<p>등록된 레퍼런스가 없습니다.</p>';
    } else {
        appendCards(limit);
    }
    document.querySelector('#count').textContent = rows.length + (mode === 'detail' ? ' Screens' : ' References');
}

/* ========================================
   Incremental Image Loading
======================================== */

function resetPagination() {
    pageObserver?.disconnect();
    pageSentinel?.remove();
    pageObserver = null;
    pageSentinel = null;
    renderedCount = 0;
}

function appendCards(limit = PAGE_SIZE) {
    const grid = document.querySelector('#grid');
    if (!grid) return;
    pageObserver?.disconnect();
    pageSentinel?.remove();
    pageSentinel = null;
    const batch = visibleRows.slice(renderedCount, renderedCount + limit);
    if (mode === 'detail') {
        for (const { s, j } of batch) {
            const name = s.screens[j].name;
            let group = Array.from(grid.children).find(el => el.dataset.group === name);
            if (!group) {
                group = document.createElement('section');
                group.className = 'screen-group';
                group.dataset.group = name;
                const count = visibleRows.filter(row => row.s.screens[row.j].name === name).length;
                const heading = document.createElement('div');
                heading.className = 'screen-group-heading';
                const title = document.createElement('h2');
                title.textContent = name;
                const total = document.createElement('span');
                total.textContent = `${count} ${count === 1 ? 'Screen' : 'Screens'}`;
                heading.append(title, total);
                const cards = document.createElement('div');
                cards.className = 'grid';
                group.append(heading, cards);
                grid.append(group);
            }
            group.querySelector('.grid').insertAdjacentHTML('beforeend', detailCard(s, j));
        }
    } else {
        grid.insertAdjacentHTML('beforeend', batch.map(({ s, j }) => card(s, j)).join(''));
    }
    renderedCount += batch.length;
    if (renderedCount >= visibleRows.length) return;
    pageSentinel = document.createElement('div');
    pageSentinel.style.height = '1px';
    grid.after(pageSentinel);
    if ('IntersectionObserver' in window) {
        pageObserver = new IntersectionObserver(entries => {
            if (entries.some(entry => entry.isIntersecting)) appendCards();
        }, { rootMargin: '400px 0px' });
        pageObserver.observe(pageSentinel);
    } else {
        const more = document.createElement('button');
        more.className = 'pill';
        more.textContent = 'Load More';
        more.onclick = () => appendCards();
        pageSentinel.style.height = 'auto';
        pageSentinel.append(more);
    }
}

/* ========================================
   Page Routing
======================================== */

function route() {
    resetPagination();
    renderKey = '';
    let h = location.hash.slice(1) || 'home';
    mode = h.startsWith('site-') ? 'detail' : ['patterns', 'bookmarks'].includes(h) ? h : 'home';
    category = '전체';
    query = '';
    screenFilter = 'All';
    patternSubcategory = 'All';
    if (mode === 'detail') {
        site = sites.find(s => String(s.id) === h.slice(5));
        if (!site) {
            location.hash = 'home';
            return;
        }
        app.innerHTML = `<section class="detail"><button class="back" onclick="location.hash='explore'">${icon('arrow-left')} All Websites</button><div class="intro">
    <span class="eyebrow">${site.category}</span>
    <div class="detail-title">
        <h1>${site.name}</h1>
        <div class="detail-actions">
            ${mark('s' + site.id)}
            ${site.url ? `<a href="${site.url}" target="_blank" rel="noopener noreferrer" aria-label="원본 사이트 이동">${icon('arrow-up-right')}</a>` : ''}
        </div>
    </div>
</div>
<div class="filterbar">
    <div id="filters" class="filters"></div>
    <span id="count" aria-live="polite"></span>
</div>
<div id="grid" class="screen-groups"></div></section>`;
    }
    else {
        app.innerHTML = `<section class="library" id="library"><div class="heading"><h2>${({ patterns: 'Patterns.', bookmarks: 'Bookmarks.' })[mode] || 'Websites.'}</h2><label class="search">${icon('magnifying-glass')}<input id="search" placeholder="기업명, 산업 분류, 페이지명 검색" aria-label="기업명, 산업 분류, 페이지명 검색" oninput="query=this.value;renderGrid()"></label></div><div class="filterbar"><div id="filters" class="filters"></div><span id="count" aria-live="polite"></span></div><div id="grid" class="grid"></div>${mode === 'bookmarks' ? `<div class="backup"><button class="pill" onclick="exportMarks()">북마크 내보내기</button><button class="pill" onclick="document.querySelector('#importMarks').click()">북마크 불러오기</button><input hidden type="file" id="importMarks" accept=".json" onchange="importMarks(this)"><button class="pill" onclick="clearMarks()">초기화</button></div>` : ''}</section>`;
    }
    renderGrid();
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
}

/* ========================================
   Image Viewer
======================================== */

function openViewer(id, j) {
    const rows = visibleRows.filter(row => row.j !== null);
    const index = rows.findIndex(row => row.s.id === id && row.j === j);
    if (index === -1) {
        return;
    }

    // Keep the filtered card order for the lifetime of this popup.
    viewList = rows.slice();
    viewIndex = index;
    showViewer();
    viewer.showModal();
    document.body.classList.add('viewer-open');
}

function updateViewerNavigation() {
    const prev = viewer.querySelector('.viewer-arrow.prev');
    const next = viewer.querySelector('.viewer-arrow.next');

    for (const [button, disabled] of [
        [prev, viewIndex === 0],
        [next, viewIndex >= viewList.length - 1]
    ]) {
        if (button) {
            button.disabled = disabled;
            button.style.opacity = disabled ? '0.3' : '';
            button.style.cursor = disabled ? 'default' : '';
        }
    }
}

function showViewer() {
    let { s, j } = viewList[viewIndex]; document.querySelector('#viewerTitle').textContent = s.name; document.querySelector('#viewerType').textContent = s.screens[j].name; updateViewerMark(); const screen = s.screens[j], fonts = screen.fonts || s.fonts || {}; document.querySelector('#fontKo').textContent = fonts.ko || '미등록'; document.querySelector('#fontEn').textContent = fonts.en || ''; document.querySelector('#fontKo').textContent = fonts.ko || ''; document.querySelector('#fontKo').closest('section').hidden = !fonts.ko && !fonts.en; for (const id of ['fontKo', 'fontEn']) {
    const el = document.getElementById(id);
    el.hidden = !el.textContent;
    el.previousElementSibling.hidden = el.hidden;
} const link = document.querySelector('#viewerLink'); link.hidden = !s.url; if (s.url)
    link.href = s.url; const colors = document.querySelector('#viewerColors'); colors.replaceChildren(); for (const color of (screen.colors || s.colors || [])) {
    if (!/^#[0-9a-f]{6}$/i.test(color))
        continue;
    const button = document.createElement('button');
    button.className = 'swatch';
    const hex = color.toUpperCase();
    button.type = 'button';
    button.dataset.tooltip = hex;
    button.setAttribute('aria-label', `${hex} 색상 코드 복사`);
    const chip = document.createElement('span');
    chip.style.backgroundColor = hex;
    button.append(chip);
    let feedbackTimer;
    button.onclick = async () => {
        clearTimeout(feedbackTimer);
        try {
            await navigator.clipboard.writeText(hex);
            button.dataset.tooltip = 'Copied!';
        } catch {
            button.dataset.tooltip = 'Copy failed';
        }
        button.dataset.feedback = 'true';
        feedbackTimer = setTimeout(() => {
            button.dataset.tooltip = hex;
            delete button.dataset.feedback;
        }, 1200);
    };
    colors.append(button);
} colors.closest('section').hidden = !colors.children.length; // Reset the image scroll position whenever a new screen is displayed.
    const imageContainer = document.querySelector('#viewerImage');
    const imageClass = 'thumb is-screenshot';
    imageContainer.innerHTML = `<div class="${imageClass}">${renderImage(s, j, true)}</div>`;
    const stage = imageContainer.closest('.viewer-stage');
    stage.scrollTop = 0;
    const screenshot = imageContainer.querySelector('img');
    if (screenshot) {
        screenshot.loading = 'eager';
        screenshot.addEventListener('load', () => {
            if (imageContainer.contains(screenshot)) {
                stage.scrollTop = 0;
            }
        }, { once: true });
    }
     document.querySelector('#counter').textContent = (viewIndex + 1) + ' / ' + viewList.length;
    updateViewerNavigation();
}
function move(n) {
    const nextIndex = viewIndex + n;
    if (nextIndex < 0 || nextIndex >= viewList.length) {
        return;
    }

    viewIndex = nextIndex;
    showViewer();
}

document.addEventListener('keydown', event => {
    if (!viewer.open) {
        return;
    }

    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault();
        move(event.key === 'ArrowLeft' ? -1 : 1);
    }
});
window.addEventListener('hashchange', route);
route();

/* ========================================
   Bookmark Backup
======================================== */

function persistMarks() {
    try {
    localStorage.setItem('archive-preview-bookmarks', JSON.stringify(saved));
}
catch {
    alert('브라우저 저장이 제한되어 있습니다. 백업 파일을 이용하세요.');
} renderGrid(); }
function exportMarks() {
    const url = URL.createObjectURL(new Blob([JSON.stringify({ version: 1, bookmarks: saved }, null, 2)], { type: 'application/json' })); const a = document.createElement('a'); a.href = url; a.download = 'archive-bookmarks.json'; a.click(); setTimeout(() => URL.revokeObjectURL(url), 1000); }
async function importMarks(input) { try {
    const obj = JSON.parse(await input.files[0].text());
    if (!Array.isArray(obj.bookmarks) || !obj.bookmarks.every(x => typeof x === 'string' && /^s\d+(-\d+)?$/.test(x)))
        throw Error();
    saved = [...new Set([...saved, ...obj.bookmarks])];
    persistMarks();
}
catch {
    alert('올바른 북마크 백업 파일을 선택하세요.');
}
finally {
    input.value = '';
} }
function clearMarks() { if (confirm('북마크를 모두 삭제할까요?')) {
    saved = [];
    persistMarks();
} }
function updateViewerMark() {
    const { s, j } = viewList[viewIndex]; const button = document.querySelector('#viewerBookmark'); const active = saved.includes(`s${s.id}-${j}`); button.setAttribute('aria-pressed', String(active)); button.innerHTML = `<i class="${active ? 'ph-fill' : 'ph'} ph-bookmark"></i>`; }
function toggleViewerMark() {
    const { s, j } = viewList[viewIndex]; toggle(`s${s.id}-${j}`); updateViewerMark(); }
/* ========================================
   Viewer Backdrop Close
======================================== */

viewer.addEventListener('click', (event) => {
    if (event.target !== viewer) {
        return;
    }

    const rect = viewer.getBoundingClientRect();
    const outside = event.clientX < rect.left ||
        event.clientX >= rect.right ||
        event.clientY < rect.top ||
        event.clientY >= rect.bottom;

    if (outside) {
        viewer.close();
    }
});

viewer.addEventListener('close', () => document.body.classList.remove('viewer-open'));
