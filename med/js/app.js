/**
 * MS General Surgery — All-India Government Medical Colleges Explorer
 * Connects to the FastAPI + MongoDB backend at http://127.0.0.1:8001
 * with seamless offline fallback to local state-wise Government college data.
 */

const API_BASE_URL = 'http://127.0.0.1:8001';
const OFFLINE_SHORTLIST_KEY = 'neetpg_surgery_govt_shortlist_v1';

const OFFLINE_AIQ_COMPARISON = {
  branch_name: 'MS General Surgery',
  title: 'MS General Surgery — AIQ (MCC) Govt Closing Ranks (Open / General)',
  subtitle: '2025 (Final/Later Rounds) vs. 2026 (Up to Round 2; Round 3 Not Yet Done)',
  note: '("Rank drop" = closing at a higher AIR number)',
  overall_context:
    '2026 R1: ~14,012 | 2026 R2: ~15,964 | 2026 R3: Not Yet Done | 2025 Final: ~24,781',
  states: [
    {
      state: '1. Andhra Pradesh',
      closing_2025: '~15,357 (final/later AIQ round)',
      closing_2026: '~12,038 (as of Round 2; R3 Not Yet Done)',
      trend:
        "2026 Round 2 is currently 3,319 ranks tighter than 2025's final cutoff, with Round 3 & stray rounds still remaining (203 Government seats)."
    },
    {
      state: '2. Telangana',
      closing_2025: '~11,968 (Round 3) / up to ~18,418 (later AIQ range)',
      closing_2026: '~9,767 (as of Round 1; R3 Not Yet Done)',
      trend:
        "Early 2026 rounds are tighter than 2025's later movement; Telangana also has fewer government seats (139 vs. AP's 203 and Karnataka's 211)."
    },
    {
      state: '3. Karnataka',
      closing_2025: '~7,249 (R1 Govt Open)',
      closing_2026: '~11,439 (as of Round 1; R3 Not Yet Done)',
      trend:
        'Karnataka holds 211 Government MS General Surgery seats (97 AIQ seats in MCC matrix), supporting deeper early movement.'
    },
    {
      state: 'Overall Context (All-India MCC Open)',
      closing_2025: '~24,781 (Final)',
      closing_2026: 'R1: ~14,012 | R2: ~15,964 | R3: Not Yet Done',
      trend:
        'Benchmark All-India Open Government AIQ cutoffs across early vs final counseling rounds (R1 to R2 movement: ~1,952 ranks).'
    }
  ]
};

// --- APPLICATION STATE ---
const appState = {
  apiConnected: false,
  selectedYear: '2026',
  stateFilter: 'All',
  quota: '',
  search: '',
  statesList: [],
  stateGroups: [],
  totalColleges: 0,
  totalStates: 0,
  aiqComparison: null,
  overview: null,
  shortlist: []
};

// --- HELPERS ---
const escapeHtml = (value) =>
  String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const formatRank = (rank) => {
  if (rank === null || rank === undefined || rank === '') {
    return '<span class="rank-missing">—</span>';
  }
  const num = Number(rank);
  return Number.isFinite(num)
    ? `<span class="rank-value">${num.toLocaleString('en-IN')}</span>`
    : `<span class="rank-value">${escapeHtml(rank)}</span>`;
};

const resolveCategoryKey = (quota) => {
  if (!quota) return null;
  const f = String(quota).trim().toUpperCase();
  if (!f || f === 'ALL') return null;
  if (f === 'GM' || f === 'OPEN' || f === 'UR' || f === 'AIQ') return 'OPEN';
  if (f === 'OBC' || f === '2A / 2AG / OBC') return 'OBC';
  if (['EWS', 'SC', 'ST'].includes(f)) return f;
  return null;
};

const getCategoryYearCutoffs = (col, yr, cat) => {
  const yData = (col.cutoffs_by_year && col.cutoffs_by_year[yr]) || {};
  const byCat = yData.by_category || {};
  const openEntry = byCat.OPEN || {
    round_1: yData.round_1 ?? null,
    round_2: yData.round_2 ?? null,
    round_3: yData.round_3 ?? null
  };
  if (!cat || cat === 'OPEN') return openEntry;
  return byCat[cat] || { round_1: null, round_2: null, round_3: null };
};

const fetchWithTimeout = async (url, options = {}, timeoutMs = 4000) => {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
};

const setApiStatusBadge = (mode) => {
  const badge = document.getElementById('apiStatusBadge');
  if (!badge) return;
  badge.classList.remove('api-status--live', 'api-status--offline', 'api-status--checking');

  if (mode === 'live') {
    badge.classList.add('api-status--live');
    badge.textContent = 'MongoDB Live';
    badge.title = 'Connected to FastAPI + MongoDB Atlas at 127.0.0.1:8001';
  } else if (mode === 'offline') {
    badge.classList.add('api-status--offline');
    badge.textContent = 'Offline Cache';
    badge.title = 'Backend unreachable — serving local Government Medical College data';
  } else {
    badge.classList.add('api-status--checking');
    badge.textContent = 'Checking API…';
  }
};

// --- OFFLINE FALLBACK BUILDERS ---
const getOfflineStatesList = () => {
  const counts = {};
  (window.GOVT_SURGERY_COLLEGES || []).forEach((col) => {
    if (col.college_type !== 'G') return;
    counts[col.state] = (counts[col.state] || 0) + 1;
  });
  return Object.keys(counts)
    .sort()
    .map((state) => ({ state, college_count: counts[state] }));
};

const getOfflineGroupedCutoffs = () => {
  const all = (window.GOVT_SURGERY_COLLEGES || []).filter((c) => c.college_type === 'G');
  const searchLower = appState.search.trim().toLowerCase();
  const activeCat = resolveCategoryKey(appState.quota);
  const sortCat = activeCat || 'OPEN';
  const yr = appState.selectedYear || '2026';

  const filtered = all.filter((item) => {
    if (appState.stateFilter && appState.stateFilter !== 'All') {
      if (item.state.trim().toLowerCase() !== appState.stateFilter.trim().toLowerCase()) {
        return false;
      }
    }
    if (appState.quota && !activeCat) {
      if (String(item.quota || '').trim().toUpperCase() !== appState.quota.trim().toUpperCase()) {
        return false;
      }
    }
    if (searchLower) {
      const nameMatch = String(item.college_name || '').toLowerCase().includes(searchLower);
      const cityMatch = String(item.city || '').toLowerCase().includes(searchLower);
      if (!nameMatch && !cityMatch) return false;
    }
    return true;
  });

  const byState = {};
  filtered.forEach((col) => {
    if (!byState[col.state]) byState[col.state] = [];
    byState[col.state].push(col);
  });

  const numOrInf = (v) => (v === null || v === undefined ? Number.MAX_SAFE_INTEGER : Number(v));

  const states = Object.keys(byState)
    .sort()
    .map((stateName) => {
      const colleges = byState[stateName].slice().sort((a, b) => {
        const aCat = getCategoryYearCutoffs(a, yr, sortCat);
        const bCat = getCategoryYearCutoffs(b, yr, sortCat);
        const aOpen = getCategoryYearCutoffs(a, yr, 'OPEN');
        const bOpen = getCategoryYearCutoffs(b, yr, 'OPEN');

        return (
          numOrInf(aCat.round_1) - numOrInf(bCat.round_1) ||
          numOrInf(aCat.round_2) - numOrInf(bCat.round_2) ||
          numOrInf(aCat.round_3) - numOrInf(bCat.round_3) ||
          numOrInf(aOpen.round_1) - numOrInf(bOpen.round_1) ||
          numOrInf(aOpen.round_2) - numOrInf(bOpen.round_2) ||
          numOrInf(aOpen.round_3) - numOrInf(bOpen.round_3) ||
          a.college_name.localeCompare(b.college_name)
        );
      });
      return {
        state: stateName,
        college_count: colleges.length,
        colleges
      };
    });

  return {
    states,
    total_colleges: filtered.length,
    total_states: states.length
  };
};

const getOfflineOverview = () => {
  const meta = (window.BRANCH_METADATA && window.BRANCH_METADATA[0]) || {
    code: 'SURG',
    name: 'MS General Surgery',
    type: 'Clinical',
    categoryGroup: 'Surgical',
    description:
      'Surgical management of gastrointestinal, endocrine, breast, trauma, laparoscopic, and acute abdomen conditions across Government Medical Colleges.',
    lifestyle: 'High Intensity (Long operative hours, emergency calls)',
    emergencyLoad: 'High',
    ssScope: 'Surgical Oncology, GI Surgery, Urology, Plastic Surgery, Neurosurgery, CTVS (MCh/DrNB)',
    privatePractice: 'High (Surgical setups, visiting surgeon)'
  };
  const bonds = (window.STATE_BOND_DATA || []).map((b) => ({
    state: b.state,
    stipend: b.stipend,
    bond_duration: b.bondDuration,
    notes: b.notes
  }));
  return {
    branch_code: meta.code,
    branch_name: meta.name,
    type: meta.type,
    category_group: meta.categoryGroup,
    description: meta.description,
    lifestyle: meta.lifestyle,
    emergency_load: meta.emergencyLoad,
    ss_scope: meta.ssScope,
    private_practice: meta.privatePractice,
    state_bonds: bonds
  };
};

const getOfflineShortlist = () => {
  try {
    const raw = localStorage.getItem(OFFLINE_SHORTLIST_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((i) => i.college_type === 'G') : [];
  } catch {
    return [];
  }
};

const saveOfflineShortlist = (items) => {
  try {
    localStorage.setItem(OFFLINE_SHORTLIST_KEY, JSON.stringify(items));
  } catch (err) {
    console.warn('Unable to persist offline shortlist', err);
  }
};

// --- API FETCHING ---
const checkApiHealth = async () => {
  try {
    const res = await fetchWithTimeout(`${API_BASE_URL}/api/health`, {}, 2500);
    if (!res.ok) return false;
    const data = await res.json();
    return data.status === 'ok' && data.database === 'connected';
  } catch {
    return false;
  }
};

const populateStateDropdown = () => {
  const select = document.getElementById('stateFilter');
  if (!select) return;
  const previous = appState.stateFilter || 'All';
  const totalCount = appState.statesList.reduce((acc, s) => acc + (s.college_count || 0), 0);

  const options = [
    `<option value="All">All States — India (${totalCount} Govt Colleges)</option>`,
    ...appState.statesList.map(
      (s) =>
        `<option value="${escapeHtml(s.state)}">${escapeHtml(s.state)} (${s.college_count})</option>`
    )
  ];
  select.innerHTML = options.join('');
  const matched = appState.statesList.some((s) => s.state === previous);
  select.value = matched ? previous : 'All';
  appState.stateFilter = select.value;
};

const fetchGroupedCutoffs = async () => {
  if (!appState.apiConnected) {
    const grouped = getOfflineGroupedCutoffs();
    appState.stateGroups = grouped.states;
    appState.totalColleges = grouped.total_colleges;
    appState.totalStates = grouped.total_states;
    return;
  }

  try {
    const params = new URLSearchParams();
    params.set('grouped_by_state', 'true');
    params.set('year', appState.selectedYear);
    if (appState.stateFilter && appState.stateFilter !== 'All') {
      params.set('state', appState.stateFilter);
    }
    if (appState.quota) {
      params.set('quota', appState.quota);
    }
    if (appState.search.trim()) {
      params.set('search', appState.search.trim());
    }

    const res = await fetchWithTimeout(`${API_BASE_URL}/api/v1/cutoffs?${params.toString()}`);
    if (!res.ok) {
      throw new Error(`Cutoffs endpoint returned ${res.status}`);
    }

    const grouped = await res.json();
    appState.stateGroups = grouped.states || [];
    appState.totalColleges = grouped.total_colleges || 0;
    appState.totalStates = grouped.total_states || 0;
  } catch (err) {
    console.warn('Switching to offline fallback for state-wise cutoffs:', err);
    appState.apiConnected = false;
    setApiStatusBadge('offline');
    const grouped = getOfflineGroupedCutoffs();
    appState.stateGroups = grouped.states;
    appState.totalColleges = grouped.total_colleges;
    appState.totalStates = grouped.total_states;
  }
};

const loadAllExplorerData = async () => {
  setApiStatusBadge('checking');
  const isLive = await checkApiHealth();
  appState.apiConnected = isLive;
  setApiStatusBadge(isLive ? 'live' : 'offline');

  if (!isLive) {
    appState.statesList = getOfflineStatesList();
    populateStateDropdown();
    const grouped = getOfflineGroupedCutoffs();
    appState.stateGroups = grouped.states;
    appState.totalColleges = grouped.total_colleges;
    appState.totalStates = grouped.total_states;
    appState.aiqComparison = OFFLINE_AIQ_COMPARISON;
    appState.overview = getOfflineOverview();
    appState.shortlist = getOfflineShortlist();
    renderAll();
    return;
  }

  try {
    const [statesRes, , aiqRes, overviewRes, shortlistRes] = await Promise.all([
      fetchWithTimeout(`${API_BASE_URL}/api/v1/states`),
      fetchGroupedCutoffs(),
      fetchWithTimeout(`${API_BASE_URL}/api/v1/aiq-comparisons`),
      fetchWithTimeout(`${API_BASE_URL}/api/v1/overview`),
      fetchWithTimeout(`${API_BASE_URL}/api/v1/shortlist`)
    ]);

    if (statesRes.ok) {
      const statesData = await statesRes.json();
      appState.statesList = statesData.states || [];
    } else {
      appState.statesList = getOfflineStatesList();
    }
    populateStateDropdown();

    appState.aiqComparison = aiqRes.ok ? await aiqRes.json() : OFFLINE_AIQ_COMPARISON;
    appState.overview = overviewRes.ok ? await overviewRes.json() : getOfflineOverview();
    if (shortlistRes.ok) {
      const slData = await shortlistRes.json();
      appState.shortlist = slData.items || [];
    } else {
      appState.shortlist = getOfflineShortlist();
    }
  } catch (err) {
    console.warn('Error loading live data, using offline cache:', err);
    appState.apiConnected = false;
    setApiStatusBadge('offline');
    appState.statesList = getOfflineStatesList();
    populateStateDropdown();
    const grouped = getOfflineGroupedCutoffs();
    appState.stateGroups = grouped.states;
    appState.totalColleges = grouped.total_colleges;
    appState.totalStates = grouped.total_states;
    appState.aiqComparison = OFFLINE_AIQ_COMPARISON;
    appState.overview = getOfflineOverview();
    appState.shortlist = getOfflineShortlist();
  }

  renderAll();
};

// --- SHORTLIST MUTATIONS & EXPORT ---
const isCollegeShortlisted = (college, quota, year) => {
  const normCollege = String(college || '').trim().toLowerCase();
  const normQuota = String(quota || '').trim().toLowerCase();
  return appState.shortlist.some(
    (item) =>
      String(item.college || '').trim().toLowerCase() === normCollege &&
      String(item.quota || '').trim().toLowerCase() === normQuota &&
      (item.year ?? null) === (year ?? null)
  );
};

const handleAddToShortlist = async (payload) => {
  const strictPayload = { ...payload, college_type: 'G' };
  if (isCollegeShortlisted(strictPayload.college, strictPayload.quota, strictPayload.year)) {
    return;
  }

  if (appState.apiConnected) {
    try {
      const res = await fetchWithTimeout(`${API_BASE_URL}/api/v1/shortlist`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(strictPayload)
      });
      if (res.ok || res.status === 409) {
        const listRes = await fetchWithTimeout(`${API_BASE_URL}/api/v1/shortlist`);
        if (listRes.ok) {
          const data = await listRes.json();
          appState.shortlist = data.items || [];
          renderAll();
          return;
        }
      }
    } catch (err) {
      console.warn('Shortlist POST failed, falling back to offline:', err);
    }
  }

  const list = getOfflineShortlist();
  list.unshift({
    id: `LOCAL-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    ...strictPayload,
    created_at: new Date().toISOString()
  });
  saveOfflineShortlist(list);
  appState.shortlist = list;
  renderAll();
};

const handleRemoveFromShortlist = async (id) => {
  if (appState.apiConnected && !String(id).startsWith('LOCAL-')) {
    try {
      const res = await fetchWithTimeout(
        `${API_BASE_URL}/api/v1/shortlist/${encodeURIComponent(id)}`,
        { method: 'DELETE' }
      );
      if (res.ok) {
        appState.shortlist = appState.shortlist.filter((item) => item.id !== id);
        renderAll();
        return;
      }
    } catch (err) {
      console.warn('Shortlist DELETE failed:', err);
    }
  }

  const next = getOfflineShortlist().filter((item) => item.id !== id);
  saveOfflineShortlist(next);
  appState.shortlist = next;
  renderAll();
};

const handleExportShortlist = (format) => {
  if (appState.apiConnected) {
    window.open(
      `${API_BASE_URL}/api/v1/shortlist/export?format=${encodeURIComponent(format)}`,
      '_blank',
      'noopener'
    );
    return;
  }

  const items = appState.shortlist;
  let content = '';
  let mime = 'text/plain;charset=utf-8';
  const filename = `ms_general_surgery_shortlist.${format}`;

  if (format === 'json') {
    content = JSON.stringify(items, null, 2);
    mime = 'application/json';
  } else {
    const esc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
    const headers = ['ID', 'College', 'College Type', 'Quota', 'Year', 'State', 'Closing Rank', 'Created At'];
    const rows = items.map((i) => [
      esc(i.id),
      esc(i.college),
      esc(i.college_type || 'G'),
      esc(i.quota),
      i.year || '',
      esc(i.state),
      i.closing_rank || '',
      esc(i.created_at)
    ]);
    content = [headers.join(','), ...rows.map((r) => r.join(','))].join('\r\n');
    mime = 'text/csv;charset=utf-8;';
  }

  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

// --- RENDERING ---
const renderRoundRankCell = (openVals, obcVals, selVals, roundKey, activeCat, isRound32026) => {
  if (isRound32026) {
    return '<span class="pending-badge">Not Yet Done</span>';
  }
  const openVal = openVals[roundKey];
  if (!activeCat) {
    const obcVal = obcVals[roundKey];
    if (obcVal !== null && obcVal !== undefined) {
      return `
        <span class="rank-line"><span class="rank-cat-tag">Open</span> ${formatRank(openVal)}</span>
        <span class="rank-subline">OBC: ${formatRank(obcVal)}</span>
      `;
    }
    return `<span class="rank-line">${formatRank(openVal)}</span>`;
  }
  if (activeCat === 'OPEN') {
    return formatRank(openVal);
  }
  const catVal = selVals[roundKey];
  const baseLine = `<span class="rank-line">${formatRank(catVal)}</span>`;
  if (openVal !== null && openVal !== undefined) {
    return `${baseLine}<span class="rank-subline">Open: ${formatRank(openVal)}</span>`;
  }
  return baseLine;
};

const renderStateSections = () => {
  const yr = appState.selectedYear;
  const is2026 = yr === '2026';
  const activeCat = resolveCategoryKey(appState.quota);
  const round3Header = is2026 ? 'Round 3 (Not Yet Done)' : 'Round 3 AIR';

  const summaryPill = `${appState.totalColleges} Govt college${appState.totalColleges === 1 ? '' : 's'} across ${appState.totalStates} state${appState.totalStates === 1 ? '' : 's'}`;

  if (!appState.stateGroups.length) {
    return `
      <section class="branch-result">
        <div class="section-heading-row">
          <h3>State-Wise Government Medical Colleges — ${escapeHtml(yr)} Cutoffs</h3>
          <span class="count-pill">${summaryPill}</span>
        </div>
        <div class="empty-state">
          <p>No Government Medical Colleges match the current filters for ${escapeHtml(yr)}. Try clearing the search, switching quota to All, or choosing All States.</p>
        </div>
      </section>
    `;
  }

  const sectionsHtml = appState.stateGroups
    .map((group) => {
      const rowsHtml = group.colleges
        .map((col) => {
          const openVals = getCategoryYearCutoffs(col, yr, 'OPEN');
          const obcVals = getCategoryYearCutoffs(col, yr, 'OBC');
          const selVals = activeCat ? getCategoryYearCutoffs(col, yr, activeCat) : openVals;

          const r1Html = renderRoundRankCell(openVals, obcVals, selVals, 'round_1', activeCat, false);
          const r2Html = renderRoundRankCell(openVals, obcVals, selVals, 'round_2', activeCat, false);
          const r3Html = renderRoundRankCell(openVals, obcVals, selVals, 'round_3', activeCat, is2026);

          const bestClosing =
            selVals.round_3 ??
            selVals.round_2 ??
            selVals.round_1 ??
            openVals.round_3 ??
            openVals.round_2 ??
            openVals.round_1 ??
            null;
          const displayQuota = activeCat || col.quota;
          const badgeLabel = activeCat ? `${col.quota} · ${activeCat}` : col.quota;
          const yearInt = parseInt(yr, 10);
          const saved = isCollegeShortlisted(col.college_name, displayQuota, yearInt);
          const payloadAttr = escapeHtml(
            JSON.stringify({
              college: col.college_name,
              college_type: 'G',
              quota: displayQuota,
              year: yearInt,
              state: col.state,
              closing_rank: bestClosing
            })
          );

          const metaBits = [col.city, 'Govt (G)'];
          if (col.seats) metaBits.push(`${col.seats} seats`);

          return `
            <tr>
              <td class="state-college-cell" data-label="College Name">
                <span class="college-cell-main">${escapeHtml(col.college_name)}</span>
                <span class="college-meta-sub">${escapeHtml(metaBits.join(' • '))}</span>
              </td>
              <td data-label="Quota"><span class="type-badge type-badge--G">${escapeHtml(badgeLabel)}</span></td>
              <td data-label="Round 1 AIR">${r1Html}</td>
              <td data-label="Round 2 AIR">${r2Html}</td>
              <td data-label="${round3Header}">${r3Html}</td>
              <td data-label="Action">
                <button
                  type="button"
                  class="bookmark-btn${saved ? ' is-saved' : ''}"
                  data-shortlist-payload="${payloadAttr}"
                  ${saved ? 'disabled' : ''}
                >
                  ${saved ? 'Shortlisted ✓' : '+ Shortlist'}
                </button>
              </td>
            </tr>
          `;
        })
        .join('');

      return `
        <section class="state-section">
          <div class="state-section-header">
            <h4>${escapeHtml(group.state)} — Government Medical Colleges (${group.college_count} ${group.college_count === 1 ? 'College' : 'Colleges'})</h4>
            <span class="type-badge type-badge--G">Govt Only</span>
          </div>
          <div class="table-wrap state-table-wrap">
            <table class="state-cutoffs-table">
              <thead>
                <tr>
                  <th style="width: 34%;">College Name</th>
                  <th style="width: 11%;">Quota</th>
                  <th style="width: 13%;">Round 1 AIR</th>
                  <th style="width: 13%;">Round 2 AIR</th>
                  <th style="width: 16%;">${round3Header}</th>
                  <th style="width: 13%;">Action</th>
                </tr>
              </thead>
              <tbody>
                ${rowsHtml}
              </tbody>
            </table>
          </div>
        </section>
      `;
    })
    .join('');

  return `
    <section class="branch-result">
      <div class="section-heading-row">
        <h3>State-Wise Government Medical Colleges — ${escapeHtml(yr)} Cutoffs</h3>
        <span class="count-pill">${summaryPill}</span>
      </div>
      <div class="state-groups-wrap">
        ${sectionsHtml}
      </div>
      <p class="source-footnote">
        Note: Verified MCC &amp; State Government closing ranks are displayed where confirmed; unconfirmed per-college rounds are shown as <strong>—</strong> (never fabricated). ${is2026 ? '2026 Round 3 counselling has not yet been conducted.' : ''}
      </p>
    </section>
  `;
};

const renderAiqSection = () => {
  const data = appState.aiqComparison;
  if (!data) return '';

  const rows = (data.states || [])
    .map(
      (item) => `
      <tr>
        <td class="aiq-state-cell" data-label="State / Region">${escapeHtml(item.state)}</td>
        <td class="aiq-cutoff-cell" data-label="2025 AIQ Closing">${escapeHtml(item.closing_2025)}</td>
        <td class="aiq-cutoff-cell highlight-cell" data-label="2026 AIQ Closing">${escapeHtml(item.closing_2026)}</td>
        <td class="aiq-trend-cell" data-label="Trend & Key Insights">${escapeHtml(item.trend)}</td>
      </tr>
    `
    )
    .join('');

  return `
    <div class="branch-allotment-wrap aiq-comparison-wrap">
      <div class="aiq-header">
        <div class="aiq-title-row">
          <h3 class="aiq-heading">${escapeHtml(data.title)}</h3>
          <span class="aiq-badge">2025 vs 2026</span>
        </div>
        <p class="aiq-subtitle">${escapeHtml(data.subtitle)}</p>
        <p class="aiq-note"><em>${escapeHtml(data.note)}</em></p>
        ${
          data.overall_context
            ? `<div class="aiq-context-banner"><strong>Overall Context (All-India MCC Open):</strong> ${escapeHtml(data.overall_context)}</div>`
            : ''
        }
      </div>
      <div class="table-wrap aiq-table-wrap">
        <table class="aiq-table">
          <thead>
            <tr>
              <th style="width: 22%;">State / Region</th>
              <th style="width: 24%;">2025 AIQ Closing</th>
              <th style="width: 24%;">2026 AIQ Closing</th>
              <th style="width: 30%;">Trend &amp; Key Insights</th>
            </tr>
          </thead>
          <tbody>
            ${rows}
          </tbody>
        </table>
      </div>
    </div>
  `;
};

const renderOverviewSection = () => {
  const ov = appState.overview;
  if (!ov) return '';

  const bondCards = (ov.state_bonds || [])
    .map(
      (b) => `
      <article class="bond-card">
        <h4>${escapeHtml(b.state)}</h4>
        <p><strong>Stipend:</strong> ${escapeHtml(b.stipend)}</p>
        <p><strong>Bond:</strong> ${escapeHtml(b.bond_duration)}</p>
        <p class="bond-notes">${escapeHtml(b.notes)}</p>
      </article>
    `
    )
    .join('');

  return `
    <section class="overview-section">
      <div class="section-heading-row">
        <h3>MS General Surgery — Specialty Overview &amp; State Bonds</h3>
        <span class="count-pill">${escapeHtml(ov.type)} &bull; ${escapeHtml(ov.category_group)}</span>
      </div>
      <p class="note" style="margin-top: 0;">${escapeHtml(ov.description)}</p>

      <div class="overview-grid">
        <div class="overview-card">
          <h4>Lifestyle</h4>
          <p>${escapeHtml(ov.lifestyle)}</p>
        </div>
        <div class="overview-card">
          <h4>Emergency Load</h4>
          <p>${escapeHtml(ov.emergency_load)}</p>
        </div>
        <div class="overview-card">
          <h4>Super-Specialty (MCh / DrNB) Scope</h4>
          <p>${escapeHtml(ov.ss_scope)}</p>
        </div>
        <div class="overview-card">
          <h4>Private Practice</h4>
          <p>${escapeHtml(ov.private_practice)}</p>
        </div>
      </div>

      <h4 style="margin: 1.1rem 0 0.25rem; font-size: 0.92rem;">State-wise PG Stipend &amp; Service Bond Directory</h4>
      <div class="bond-grid">
        ${bondCards}
      </div>
    </section>
  `;
};

const renderShortlistPanel = () => {
  const panel = document.getElementById('shortlistPanel');
  const countBadge = document.getElementById('shortlistCount');
  if (countBadge) {
    countBadge.textContent = String(appState.shortlist.length);
  }
  if (!panel) return;

  const itemsHtml = appState.shortlist.length
    ? `<div class="shortlist-list">
        ${appState.shortlist
          .map(
            (item) => `
          <div class="shortlist-item">
            <div class="shortlist-item-info">
              <strong>${escapeHtml(item.college)}</strong>
              <span class="shortlist-item-meta">
                Govt (G) &bull; ${escapeHtml(item.quota)}
                ${item.year ? ` &bull; ${escapeHtml(item.year)}` : ''}
                ${item.state ? ` &bull; ${escapeHtml(item.state)}` : ''}
                ${item.closing_rank ? ` &bull; Closing Rank: ${Number(item.closing_rank).toLocaleString('en-IN')}` : ''}
              </span>
            </div>
            <button type="button" class="remove-btn" data-remove-id="${escapeHtml(item.id)}">Remove</button>
          </div>
        `
          )
          .join('')}
      </div>`
    : '<p class="empty-state" style="padding: 0.25rem 0;">No Government Medical Colleges shortlisted yet. Click <strong>+ Shortlist</strong> on any college above to save it.</p>';

  panel.innerHTML = `
    <div class="shortlist-header">
      <h3>Your Government Surgery Shortlist (${appState.shortlist.length})</h3>
      <div class="shortlist-actions">
        <button type="button" id="exportCsvBtn" class="export-btn" ${appState.shortlist.length === 0 ? 'disabled' : ''}>
          Export CSV
        </button>
        <button type="button" id="exportJsonBtn" class="export-btn" ${appState.shortlist.length === 0 ? 'disabled' : ''}>
          Export JSON
        </button>
      </div>
    </div>
    ${itemsHtml}
  `;

  const csvBtn = document.getElementById('exportCsvBtn');
  const jsonBtn = document.getElementById('exportJsonBtn');
  if (csvBtn) csvBtn.addEventListener('click', () => handleExportShortlist('csv'));
  if (jsonBtn) jsonBtn.addEventListener('click', () => handleExportShortlist('json'));

  panel.querySelectorAll('[data-remove-id]').forEach((btn) => {
    btn.addEventListener('click', () => handleRemoveFromShortlist(btn.getAttribute('data-remove-id')));
  });
};

const renderResults = () => {
  const panel = document.getElementById('resultPanel');
  if (!panel) return;

  panel.innerHTML = `
    ${renderStateSections()}
    ${renderAiqSection()}
    ${renderOverviewSection()}
  `;

  panel.querySelectorAll('[data-shortlist-payload]').forEach((btn) => {
    btn.addEventListener('click', () => {
      try {
        const payload = JSON.parse(btn.getAttribute('data-shortlist-payload'));
        handleAddToShortlist(payload);
      } catch (err) {
        console.error('Invalid shortlist payload', err);
      }
    });
  });
};

const renderAll = () => {
  renderResults();
  renderShortlistPanel();
};

// --- THEME MANAGEMENT (UNIFIED WITH StorageManager: neetpg_theme_v1) ---
const initUnifiedTheme = () => {
  try {
    const legacy = localStorage.getItem('theme');
    if (legacy && !localStorage.getItem('neetpg_theme_v1')) {
      window.StorageManager.setTheme(legacy);
      localStorage.removeItem('theme');
    } else {
      window.StorageManager.setTheme(window.StorageManager.getTheme());
    }
  } catch {
    document.body.setAttribute('data-theme', 'light');
  }
  syncThemeButton();
};

const syncThemeButton = () => {
  const button = document.getElementById('themeToggle');
  if (!button) return;
  const mode = window.StorageManager
    ? window.StorageManager.getTheme()
    : document.body.dataset.theme || 'light';
  button.textContent = mode === 'dark' ? 'Light mode' : 'Dark mode';
};

// --- EVENT BINDING ---
const refreshFilteredViews = async () => {
  await fetchGroupedCutoffs();
  renderAll();
};

const bindControls = () => {
  const welcomeScreen = document.getElementById('welcomeScreen');
  const searchExperience = document.getElementById('searchExperience');
  const appHeader = document.getElementById('appHeader');
  const searchInput = document.getElementById('collegeSearch');
  const form = document.getElementById('branchSearchForm');
  const yearTabs = document.getElementById('yearTabs');
  const stateSelect = document.getElementById('stateFilter');
  const quotaGroup = document.getElementById('quotaFilter');

  document.getElementById('openSearchBtn').addEventListener('click', () => {
    welcomeScreen.hidden = true;
    appHeader.hidden = false;
    searchExperience.hidden = false;
    if (!appState.stateGroups.length) {
      loadAllExplorerData();
    }
    searchInput.focus();
  });

  document.getElementById('backToWelcome').addEventListener('click', () => {
    searchExperience.hidden = true;
    appHeader.hidden = true;
    welcomeScreen.hidden = false;
  });

  document.getElementById('scrollToShortlistBtn').addEventListener('click', () => {
    const shortlistPanel = document.getElementById('shortlistPanel');
    if (shortlistPanel) {
      shortlistPanel.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });

  yearTabs.querySelectorAll('[data-year]').forEach((tab) => {
    tab.addEventListener('click', () => {
      yearTabs.querySelectorAll('.year-tab').forEach((t) => {
        t.classList.remove('is-active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('is-active');
      tab.setAttribute('aria-selected', 'true');
      appState.selectedYear = tab.getAttribute('data-year') || '2026';
      refreshFilteredViews();
    });
  });

  stateSelect.addEventListener('change', () => {
    appState.stateFilter = stateSelect.value || 'All';
    refreshFilteredViews();
  });

  quotaGroup.querySelectorAll('[data-quota]').forEach((btn) => {
    btn.addEventListener('click', () => {
      quotaGroup.querySelectorAll('.filter-chip').forEach((c) => c.classList.remove('is-active'));
      btn.classList.add('is-active');
      appState.quota = btn.getAttribute('data-quota') || '';
      refreshFilteredViews();
    });
  });

  let searchTimer = null;
  searchInput.addEventListener('input', () => {
    appState.search = searchInput.value;
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      refreshFilteredViews();
    }, 180);
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    clearTimeout(searchTimer);
    appState.search = searchInput.value;
    refreshFilteredViews();
  });

  document.getElementById('themeToggle').addEventListener('click', () => {
    if (window.StorageManager) {
      window.StorageManager.toggleTheme();
    } else {
      const next = document.body.dataset.theme === 'dark' ? 'light' : 'dark';
      document.body.dataset.theme = next;
    }
    syncThemeButton();
  });
};

document.addEventListener('DOMContentLoaded', () => {
  initUnifiedTheme();
  bindControls();
  loadAllExplorerData();
});
