// ==========================================================================
// Thailand Data Center Interactive Map — Application Logic
// ==========================================================================

(function () {
  'use strict';

  const state = {
    search: '',
    category: 'all',
    status: 'all',
    region: 'all',
    sort: 'mw-desc',
    selectedId: null,
    mapLayer: 'pastel'
  };

  let map;
  let currentTileLayer;
  let clusterGroup;
  const markersById = new Map();

  // DOM References
  const elMap = document.getElementById('map');
  const elMapStage = document.querySelector('.map-stage');
  const elSearch = document.getElementById('search-input');
  const elClearSearch = document.getElementById('clear-search');
  const elCategoryFilters = document.getElementById('category-filters');
  const elStatusFilters = document.getElementById('status-filters');
  const elSortSelect = document.getElementById('sort-select');
  const elResultCount = document.getElementById('result-count');
  const elDcList = document.getElementById('dc-list');
  const elRegionBar = document.getElementById('region-bar');
  const elLegendItems = document.getElementById('legend-items');
  const elDetailDrawer = document.getElementById('detail-drawer');
  const elDetailContent = document.getElementById('detail-content');
  const elDrawerClose = document.getElementById('drawer-close');
  const elKpiCount = document.getElementById('kpi-count');
  const elKpiMw = document.getElementById('kpi-mw');
  const elKpiJv = document.getElementById('kpi-jv');
  const elSidebar = document.getElementById('sidebar');
  const elMobileToggle = document.getElementById('mobile-list-toggle');

  // --------------------------------------------------------------------------
  // 1. Initialize Interactive Thailand-Only Google Map
  // --------------------------------------------------------------------------
  function initMap() {
    const thailandBounds = L.latLngBounds([4.8, 96.2], [21.2, 106.8]);

    map = L.map('map', {
      center: window.THAILAND_CENTER,
      zoom: 6,
      minZoom: 6,
      maxZoom: 18,
      maxBounds: thailandBounds,
      maxBoundsViscosity: 0.92,
      zoomControl: false
    });

    // Place zoom control at bottom-right so it doesn't collide with region bar
    L.control.zoom({ position: 'bottomright' }).addTo(map);

    setGoogleMapLayer('pastel');
    addThailandMaskAndBorder();

    // Pastel Marker Cluster Group so all 65 pins stay clean and uncluttered
    clusterGroup = L.markerClusterGroup({
      maxClusterRadius: 42,
      spiderfyOnMaxZoom: true,
      showCoverageOnHover: false,
      zoomToBoundsOnClick: true,
      disableClusteringAtZoom: 14,
      iconCreateFunction: function (cluster) {
        const count = cluster.getChildCount();
        const sizeClass = count >= 15 ? 'cluster-lg' : count >= 6 ? 'cluster-md' : 'cluster-sm';
        const px = count >= 15 ? 54 : count >= 6 ? 46 : 38;
        return L.divIcon({
          className: 'dc-cluster-icon',
          html: `
            <div class="dc-cluster-bubble ${sizeClass}">
              <span class="dc-cluster-count">${count}</span>
              <span class="dc-cluster-sub">แห่ง</span>
            </div>
          `,
          iconSize: [px, px],
          iconAnchor: [px / 2, px / 2]
        });
      }
    });
    map.addLayer(clusterGroup);

    // Clicking empty map closes detail drawer
    map.on('click', () => {
      closeDetailDrawer();
    });
  }

  function setGoogleMapLayer(mode) {
    state.mapLayer = mode;
    if (currentTileLayer) {
      map.removeLayer(currentTileLayer);
    }

    // Google Maps tiles in Thai (hl=th):
    // m = standard road map, y = satellite hybrid with labels
    const lyrs = mode === 'hybrid' ? 'y' : 'm';
    currentTileLayer = L.tileLayer(
      `https://mt{s}.google.com/vt/lyrs=${lyrs}&x={x}&y={y}&z={z}&hl=th`,
      {
        subdomains: ['0', '1', '2', '3'],
        maxZoom: 19,
        attribution: 'Map data &copy; Google'
      }
    );
    currentTileLayer.addTo(map);

    if (mode === 'pastel') {
      elMap.classList.add('map-pastel-mode');
    } else {
      elMap.classList.remove('map-pastel-mode');
    }

    document.querySelectorAll('.layer-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.layer === mode);
    });
  }

  // Smooth high-resolution Thailand cutout mask (no rough dashed lines!)
  function addThailandMaskAndBorder() {
    if (!window.THAILAND_RINGS || !window.THAILAND_RINGS.length) return;

    const outerWorld = [
      [-10, 75],
      [35, 75],
      [35, 130],
      [-10, 130]
    ];

    // Smooth inverse mask fading areas outside Thailand cleanly
    L.polygon([outerWorld, ...window.THAILAND_RINGS], {
      color: '#8C7E6A',
      weight: 1.1,
      opacity: 0.32,
      fillColor: '#FAF9F6',
      fillOpacity: 0.66,
      smoothFactor: 0.6,
      interactive: false
    }).addTo(map);
  }

  // --------------------------------------------------------------------------
  // 2. Hand-drawn SVG Pin Generator (Reference Theme House/DC Icon)
  // --------------------------------------------------------------------------
  function formatMW(mw) {
    return mw !== null && mw !== undefined ? `${mw} MW` : 'ไม่ระบุ MW';
  }

  function createPinIcon(dc, isSelected) {
    const cat = window.CATEGORIES[dc.category];
    const fill = cat ? cat.fill : '#DCDFE3';
    const doorFill = dc.category === 'jv_mega' ? '#F8C6AE' : '#FCEEA7';
    const mw = dc.capacityMW || 0;

    // Scale house gently by MW capacity
    const size = mw >= 200 ? 48 : mw >= 100 ? 42 : mw >= 30 ? 37 : 33;
    const height = Math.round(size * 0.9);
    const sparkle = isSelected
      ? `<path d="M54 7V17M49 12H59" stroke="#E86F9A" stroke-width="2.5" stroke-linecap="round"/>`
      : mw >= 100
      ? `<path d="M54 8V16M50 12H58" stroke="#A89778" stroke-width="2" stroke-linecap="round"/>`
      : '';

    const html = `
      <div class="dc-pin ${isSelected ? 'is-selected' : ''}">
        <svg viewBox="0 0 64 56" width="${size}" height="${height}" fill="none" aria-hidden="true">
          ${sparkle}
          <path d="M8 26L28 8L48 26H43V49H13V26H8Z"
                fill="${fill}"
                stroke="#3D3B38"
                stroke-width="2.4"
                stroke-linejoin="round"/>
          <rect x="21.5" y="31" width="13" height="18" rx="1.5"
                fill="${doorFill}"
                stroke="#3D3B38"
                stroke-width="2.1"/>
          <path d="M24.5 36.5H31.5M24.5 40.5H31.5M24.5 44.5H31.5"
                stroke="#3D3B38"
                stroke-width="1.6"
                stroke-linecap="round"/>
        </svg>
        <span class="dc-pin-badge">${formatMW(dc.capacityMW)}</span>
      </div>
    `;

    return L.divIcon({
      className: 'dc-marker-wrapper',
      html,
      iconSize: [size + 14, height + 20],
      iconAnchor: [(size + 14) / 2, height + 10],
      tooltipAnchor: [0, -height]
    });
  }

  // --------------------------------------------------------------------------
  // 3. Filtering & Sorting
  // --------------------------------------------------------------------------
  function getFilteredDataCenters() {
    const q = state.search.trim().toLowerCase();

    const filtered = window.DATA_CENTERS.filter((dc) => {
      if (state.category !== 'all' && dc.category !== state.category) return false;
      if (state.status !== 'all' && dc.status !== state.status) return false;
      if (state.region !== 'all' && dc.region !== state.region) return false;

      if (q) {
        const partnerNames = dc.partners.map((p) => `${p.name} ${p.country} ${p.role}`).join(' ');
        const haystack = [
          dc.name,
          dc.nameTh,
          dc.province,
          dc.locationDetail,
          dc.jvEntity,
          dc.ownershipType,
          partnerNames
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    filtered.sort((a, b) => {
      const aMw = a.capacityMW !== null && a.capacityMW !== undefined ? a.capacityMW : -1;
      const bMw = b.capacityMW !== null && b.capacityMW !== undefined ? b.capacityMW : -1;
      if (state.sort === 'mw-desc') return bMw - aMw;
      if (state.sort === 'mw-asc') {
        const aAsc = aMw < 0 ? Number.MAX_SAFE_INTEGER : aMw;
        const bAsc = bMw < 0 ? Number.MAX_SAFE_INTEGER : bMw;
        return aAsc - bAsc;
      }
      return a.name.localeCompare(b.name);
    });

    return filtered;
  }

  // --------------------------------------------------------------------------
  // 4. Render Static Controls (Category Chips, Region Bar, Legend)
  // --------------------------------------------------------------------------
  function renderStaticControls() {
    // Category Chips
    const catHtml = [
      `<button class="filter-chip active" data-category="all">ทั้งหมด</button>`,
      ...Object.values(window.CATEGORIES).map(
        (c) => `
          <button class="filter-chip" data-category="${c.id}">
            <span class="chip-dot" style="background:${c.fill}"></span>
            ${c.shortLabel}
          </button>
        `
      )
    ].join('');
    elCategoryFilters.innerHTML = catHtml;

    // Region Bar
    elRegionBar.innerHTML = window.REGIONS.map((r) => {
      const text = r.id === 'all' ? `${r.label} (${window.DATA_CENTERS.length})` : r.label;
      return `
        <button class="region-btn ${r.id === 'all' ? 'active' : ''}" data-region="${r.id}">
          ${text}
        </button>
      `;
    }).join('');

    // Legend
    elLegendItems.innerHTML = Object.values(window.CATEGORIES)
      .map(
        (c) => `
          <div class="legend-item">
            <span class="legend-swatch" style="background:${c.fill}"></span>
            <span>${c.shortLabel}</span>
          </div>
        `
      )
      .join('');
  }

  // --------------------------------------------------------------------------
  // 5. Render Map Markers, Sidebar List & KPI Cards
  // --------------------------------------------------------------------------
  function renderAll() {
    const items = getFilteredDataCenters();
    updateKPIs(items);
    renderMarkers(items);
    renderList(items);
  }

  function updateKPIs(items) {
    const totalMW = Math.round(
      items.reduce((sum, d) => sum + (d.capacityMW ? d.capacityMW : 0), 0)
    );
    const jvCount = items.filter(
      (d) => d.partners.length > 1 || d.category === 'jv_mega'
    ).length;

    elKpiCount.textContent = items.length;
    elKpiMw.textContent = totalMW.toLocaleString('en-US');
    elKpiJv.textContent = jvCount;
    elResultCount.textContent = `แสดง ${items.length} จาก ${window.DATA_CENTERS.length} โครงการ`;
  }

  function renderMarkers(items) {
    clusterGroup.clearLayers();
    markersById.clear();

    const newMarkers = [];
    items.forEach((dc) => {
      const isSelected = dc.id === state.selectedId;
      const marker = L.marker([dc.lat, dc.lng], {
        icon: createPinIcon(dc, isSelected),
        zIndexOffset: isSelected ? 1000 : Math.round(dc.capacityMW || 10)
      });

      marker.bindTooltip(`${dc.name} (${formatMW(dc.capacityMW)})`, {
        direction: 'top',
        className: 'sketch-tooltip',
        offset: [0, -2]
      });

      marker.on('click', (e) => {
        L.DomEvent.stopPropagation(e);
        selectDataCenter(dc.id, true);
      });

      newMarkers.push(marker);
      markersById.set(dc.id, marker);
    });

    clusterGroup.addLayers(newMarkers);
  }

  function renderList(items) {
    if (!items.length) {
      elDcList.innerHTML = `
        <div class="empty-state">
          ไม่พบโครงการ Data Center ที่ตรงกับเงื่อนไข<br/>
          ลองล้างคำค้นหาหรือเปลี่ยนตัวกรองดูนะครับ
        </div>
      `;
      return;
    }

    elDcList.innerHTML = items
      .map((dc) => {
        const cat = window.CATEGORIES[dc.category];
        const status = window.STATUS_MAP[dc.status];
        const isSelected = dc.id === state.selectedId;
        const partnerSummary = dc.partners.map((p) => p.name).join(' + ');

        return `
          <article class="dc-card ${isSelected ? 'selected' : ''}" data-id="${dc.id}">
            <div class="dc-card-top">
              <div>
                <div class="dc-card-title">${dc.name}</div>
                <div class="dc-card-sub">${dc.province} • ${cat.shortLabel}</div>
              </div>
              <span class="mw-pill" style="background:${cat.fill}">${formatMW(dc.capacityMW)}</span>
            </div>
            <div class="dc-card-meta">
              <span class="meta-tag" style="background:${status.bg};color:${status.color};border-color:${status.color}55">
                ${status.label}
              </span>
              <span class="meta-tag">${dc.tier}</span>
            </div>
            <div class="jv-preview">
              <span>เจ้าของ/ร่วมทุน:</span>
              <strong>${partnerSummary}</strong>
            </div>
          </article>
        `;
      })
      .join('');
  }

  // --------------------------------------------------------------------------
  // 6. Select Data Center & Render Detail Drawer
  // --------------------------------------------------------------------------
  function selectDataCenter(id, flyToPin = true) {
    const dc = window.DATA_CENTERS.find((d) => d.id === id);
    if (!dc) return;

    state.selectedId = id;
    renderAll();

    // Scroll active card into view
    const card = elDcList.querySelector(`.dc-card[data-id="${id}"]`);
    if (card) {
      card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    if (flyToPin) {
      const targetZoom = Math.max(map.getZoom(), 14);
      flyToWithDrawerOffset(dc.lat, dc.lng, targetZoom, 0.75);
    }

    // Close mobile sidebar if open
    elSidebar.classList.remove('mobile-open');

    renderDetailDrawer(dc);
  }

  function flyToWithDrawerOffset(lat, lng, zoom, duration) {
    if (window.innerWidth > 960) {
      const targetPoint = map.project([lat, lng], zoom);
      // Shift center right by half the drawer width so the pin sits cleanly in the visible map area
      const offsetPoint = L.point(targetPoint.x + 195, targetPoint.y);
      const offsetLatLng = map.unproject(offsetPoint, zoom);
      map.flyTo(offsetLatLng, zoom, { duration });
    } else {
      map.flyTo([lat, lng], zoom, { duration });
    }
  }

  function renderDetailDrawer(dc) {
    const cat = window.CATEGORIES[dc.category];
    const status = window.STATUS_MAP[dc.status];
    const disclosedMWs = window.DATA_CENTERS.map((d) => d.capacityMW || 0);
    const maxMW = Math.max(...disclosedMWs, 1);
    const hasMW = dc.capacityMW !== null && dc.capacityMW !== undefined;
    const barPct = hasMW ? Math.max(8, Math.round((dc.capacityMW / maxMW) * 100)) : 0;
    const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${dc.lat},${dc.lng}`;

    const partnersHtml = dc.partners
      .map(
        (p) => `
          <div class="partner-item">
            <div class="partner-top">
              <span class="partner-name">${p.name}</span>
              <span class="partner-share">${p.share}</span>
            </div>
            <div class="partner-meta">${p.country} • ${p.role}</div>
          </div>
        `
      )
      .join('');

    const highlightsHtml = dc.highlights.map((h) => `<li>${h}</li>`).join('');

    elDetailContent.innerHTML = `
      <div class="detail-banner" style="background:${cat.fill}">
        <span class="detail-cat-badge">${cat.label}</span>
        <h2>${dc.nameTh}</h2>
        <div class="detail-en">${dc.name}</div>
      </div>

      <div class="detail-body">
        <!-- Power Capacity Spotlight -->
        <div class="capacity-box">
          <div class="capacity-header">
            <span class="capacity-label">ขนาดกำลังไฟฟ้า (IT Load Capacity)</span>
            <span class="capacity-value">${hasMW ? `${dc.capacityMW} MW` : 'ยังไม่เปิดเผย'}</span>
          </div>
          <div class="capacity-sub">${dc.capacityText}</div>
          ${
            hasMW
              ? `<div class="power-bar-track" title="เทียบสัดส่วนกับโครงการใหญ่ที่สุดในไทย (${maxMW} MW)">
                   <div class="power-bar-fill" style="width:${barPct}%;background:${cat.fill}"></div>
                 </div>`
              : `<div class="power-bar-track" style="border-style:dashed;background:#FAF9F6"></div>`
          }
        </div>

        <!-- Key Facts Grid -->
        <div class="facts-grid">
          <div class="fact-cell">
            <div class="fact-cell-label">ที่ตั้งโครงการ</div>
            <div class="fact-cell-value">${dc.locationDetail}</div>
          </div>
          <div class="fact-cell">
            <div class="fact-cell-label">มูลค่าการลงทุน</div>
            <div class="fact-cell-value">${dc.investment}</div>
          </div>
          <div class="fact-cell">
            <div class="fact-cell-label">สถานะปัจจุบัน</div>
            <div class="fact-cell-value" style="color:${status.color}">${status.label} (${dc.year})</div>
          </div>
          <div class="fact-cell">
            <div class="fact-cell-label">มาตรฐาน / ระดับ</div>
            <div class="fact-cell-value">${dc.tier}</div>
          </div>
        </div>

        <!-- Joint Venture & Ownership Breakdown -->
        <div class="jv-section">
          <div class="jv-section-head">
            <span class="jv-section-title">โครงสร้างเจ้าของและบริษัทร่วมทุน</span>
            <span class="meta-tag" style="background:#FFF;border-color:#3D3B38">${dc.ownershipType}</span>
          </div>
          <div class="jv-entity-name">นิติบุคคล / ผู้ดำเนินโครงการ: ${dc.jvEntity}</div>
          <div class="partner-list">
            ${partnersHtml}
          </div>
        </div>

        <!-- Project Highlights -->
        <div class="highlights-section">
          <h3>จุดเด่นของโครงการ</h3>
          <ul class="highlights-list">
            ${highlightsHtml}
          </ul>
        </div>

        <!-- Direct Google Maps Action -->
        <div class="detail-actions">
          <a class="btn-primary" href="${googleMapsUrl}" target="_blank" rel="noopener noreferrer">
            เปิดพิกัดบน Google Maps ↗
          </a>
          <button class="btn-secondary" id="btn-zoom-in">ซูมใกล้</button>
        </div>
      </div>
    `;

    const zoomBtn = document.getElementById('btn-zoom-in');
    if (zoomBtn) {
      zoomBtn.addEventListener('click', () => {
        flyToWithDrawerOffset(dc.lat, dc.lng, 15, 0.7);
      });
    }

    elDetailDrawer.classList.add('open');
    elDetailDrawer.setAttribute('aria-hidden', 'false');
    if (elMapStage) elMapStage.classList.add('drawer-open');
  }

  function closeDetailDrawer() {
    if (!state.selectedId) return;
    state.selectedId = null;
    elDetailDrawer.classList.remove('open');
    elDetailDrawer.setAttribute('aria-hidden', 'true');
    if (elMapStage) elMapStage.classList.remove('drawer-open');
    renderAll();
  }

  // --------------------------------------------------------------------------
  // 7. Wire Up Events
  // --------------------------------------------------------------------------
  function bindEvents() {
    // Search input
    elSearch.addEventListener('input', (e) => {
      state.search = e.target.value;
      elClearSearch.hidden = !state.search;
      renderAll();
    });

    elClearSearch.addEventListener('click', () => {
      state.search = '';
      elSearch.value = '';
      elClearSearch.hidden = true;
      renderAll();
    });

    // Category filters
    elCategoryFilters.addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-chip');
      if (!btn) return;
      state.category = btn.dataset.category;
      elCategoryFilters.querySelectorAll('.filter-chip').forEach((b) => {
        b.classList.toggle('active', b === btn);
      });
      renderAll();
    });

    // Status filters
    elStatusFilters.addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-chip');
      if (!btn) return;
      state.status = btn.dataset.status;
      elStatusFilters.querySelectorAll('.filter-chip').forEach((b) => {
        b.classList.toggle('active', b === btn);
      });
      renderAll();
    });

    // Sort select
    elSortSelect.addEventListener('change', (e) => {
      state.sort = e.target.value;
      renderAll();
    });

    // Sidebar card clicks
    elDcList.addEventListener('click', (e) => {
      const card = e.target.closest('.dc-card');
      if (!card) return;
      selectDataCenter(card.dataset.id, true);
    });

    // Region quick-jump buttons
    elRegionBar.addEventListener('click', (e) => {
      const btn = e.target.closest('.region-btn');
      if (!btn) return;
      const regionId = btn.dataset.region;
      const regionObj = window.REGIONS.find((r) => r.id === regionId);
      if (!regionObj) return;

      state.region = regionId;
      elRegionBar.querySelectorAll('.region-btn').forEach((b) => {
        b.classList.toggle('active', b === btn);
      });

      elDcList.scrollTop = 0;
      map.flyTo(regionObj.center, regionObj.zoom, { duration: 0.75 });
      renderAll();
    });

    // Google Maps layer switcher
    document.querySelectorAll('.layer-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        setGoogleMapLayer(btn.dataset.layer);
      });
    });

    // Close detail drawer
    elDrawerClose.addEventListener('click', closeDetailDrawer);

    // Keyboard Escape closes drawer
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeDetailDrawer();
    });

    // Mobile list drawer toggle
    elMobileToggle.addEventListener('click', () => {
      elSidebar.classList.toggle('mobile-open');
    });
  }

  // --------------------------------------------------------------------------
  // 8. Boot Application
  // --------------------------------------------------------------------------
  renderStaticControls();
  initMap();
  bindEvents();
  renderAll();
})();
