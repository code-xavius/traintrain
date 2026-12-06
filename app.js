(() => {
  'use strict';

  const API = 'https://api.transitous.org';
  const RAIL_LD = ['HIGHSPEED_RAIL', 'LONG_DISTANCE', 'NIGHT_RAIL'];
  const RAIL_REG = ['REGIONAL_RAIL'];
  const RAIL_SET = new Set([...RAIL_LD, ...RAIL_REG, 'SUBURBAN']);
  const EU = new Set(['FR', 'BE', 'CH', 'DE', 'IT', 'ES', 'LU', 'GB', 'NL', 'AT', 'PT', 'DK', 'SE', 'NO', 'PL', 'CZ', 'SK', 'HU', 'SI', 'HR', 'IE', 'FI', 'EE', 'LV', 'LT', 'RO', 'BG', 'GR', 'RS', 'ME', 'BA', 'MK', 'AL', 'TR', 'MA']);
  const COLORS = { high: '#c8102e', inter: '#1d4ed8', regional: '#15803d', other: '#8a8f98' };
  const FAMILY_ORDER = { high: 0, inter: 1, regional: 2, other: 3 };
  const TTL = { geo: 86400000, dests: 1800000, lines: 1800000, plan: 3600000 };
  const SMALL = new Set(['de', 'du', 'des', 'la', 'le', 'les', 'sur', 'sous', 'et', 'aux', 'au', 'en', 'd', 'l']);
  const LANGS = ['fr', 'en', 'es', 'it'];
  const UNSPEC = '\u0000unspecified';
  const I18N = {
    fr: {
      title: 'traintrain — destinations directes en train',
      metaDesc: 'Carte des destinations accessibles en train direct depuis une gare, avec durée, type de train et compagnie.',
      home: 'traintrain, accueil',
      langLabel: 'Langue',
      searchPlaceholder: 'Ville ou gare de départ',
      mapLabel: 'Carte des destinations directes',
      departure: 'Départ',
      chooseStation: 'Choisissez une gare',
      collapsePanel: 'Réduire le panneau',
      expandPanel: 'Agrandir le panneau',
      filterPlaceholder: 'Filtrer les destinations',
      typeFilterLabel: 'Filtrer par type de train',
      operatorFilterLabel: 'Filtrer par compagnie',
      allTypes: 'Tous les types',
      allOperators: 'Toutes les compagnies',
      data: 'Données',
      cached: 'résultats mis en cache',
      legendHigh: 'Grande vitesse / TGV',
      legendInter: 'Intercités',
      legendRegional: 'TER / régional',
      legendOther: 'Autre',
      noStation: 'Aucune gare trouvée',
      directTrain: 'Train direct',
      departures: (n) => `${n} départ${n > 1 ? 's' : ''}/24 h`,
      emptyTitle: 'Où partez-vous ?',
      emptyText: 'Cherchez une gare pour voir toutes les destinations en train direct.',
      directDestinations: 'Destinations directes',
      noMatch: 'Aucune destination ne correspond aux filtres.',
      noDest: 'Aucune destination directe trouvée.',
      unspecified: 'Non précisée',
      searching: 'Recherche des destinations directes…',
      serviceDown: 'Le service de recherche est indisponible.',
      retry: 'Réessayer',
      direct: 'direct',
      loading: 'chargement…',
      typeLabel: 'Type',
      timeLabel: 'Temps',
      operatorLabel: 'Compagnie',
      train: 'Train',
      highSpeed: 'Grande vitesse',
      destCount: (n) => `${n} destination${n > 1 ? 's' : ''} directe${n > 1 ? 's' : ''}`,
    },
    en: {
      title: 'traintrain — direct train destinations',
      metaDesc: 'Map of destinations reachable by direct train from a station, with travel time, train type and operator.',
      home: 'traintrain, home',
      langLabel: 'Language',
      searchPlaceholder: 'City or departure station',
      mapLabel: 'Map of direct destinations',
      departure: 'Departure',
      chooseStation: 'Choose a station',
      collapsePanel: 'Collapse panel',
      expandPanel: 'Expand panel',
      filterPlaceholder: 'Filter destinations',
      typeFilterLabel: 'Filter by train type',
      operatorFilterLabel: 'Filter by operator',
      allTypes: 'All types',
      allOperators: 'All operators',
      data: 'Data',
      cached: 'cached results',
      legendHigh: 'High speed / TGV',
      legendInter: 'Intercités',
      legendRegional: 'TER / regional',
      legendOther: 'Other',
      noStation: 'No station found',
      directTrain: 'Direct train',
      departures: (n) => `${n} departure${n === 1 ? '' : 's'}/24 h`,
      emptyTitle: 'Where are you leaving from?',
      emptyText: 'Search for a station to see every direct train destination.',
      directDestinations: 'Direct destinations',
      noMatch: 'No destination matches the filters.',
      noDest: 'No direct destination found.',
      unspecified: 'Not specified',
      searching: 'Searching for direct destinations…',
      serviceDown: 'The search service is unavailable.',
      retry: 'Retry',
      direct: 'direct',
      loading: 'loading…',
      typeLabel: 'Type',
      timeLabel: 'Time',
      operatorLabel: 'Operator',
      train: 'Train',
      highSpeed: 'High speed',
      destCount: (n) => `${n} direct destination${n === 1 ? '' : 's'}`,
    },
    es: {
      title: 'traintrain — destinos directos en tren',
      metaDesc: 'Mapa de los destinos accesibles en tren directo desde una estación, con duración, tipo de tren y operador.',
      home: 'traintrain, inicio',
      langLabel: 'Idioma',
      searchPlaceholder: 'Ciudad o estación de salida',
      mapLabel: 'Mapa de los destinos directos',
      departure: 'Salida',
      chooseStation: 'Elige una estación',
      collapsePanel: 'Contraer el panel',
      expandPanel: 'Expandir el panel',
      filterPlaceholder: 'Filtrar los destinos',
      typeFilterLabel: 'Filtrar por tipo de tren',
      operatorFilterLabel: 'Filtrar por operador',
      allTypes: 'Todos los tipos',
      allOperators: 'Todos los operadores',
      data: 'Datos',
      cached: 'resultados en caché',
      legendHigh: 'Alta velocidad / TGV',
      legendInter: 'Intercités',
      legendRegional: 'TER / regional',
      legendOther: 'Otro',
      noStation: 'No se encontró ninguna estación',
      directTrain: 'Tren directo',
      departures: (n) => `${n} salida${n === 1 ? '' : 's'}/24 h`,
      emptyTitle: '¿Desde dónde sales?',
      emptyText: 'Busca una estación para ver todos los destinos en tren directo.',
      directDestinations: 'Destinos directos',
      noMatch: 'Ningún destino coincide con los filtros.',
      noDest: 'No se encontró ningún destino directo.',
      unspecified: 'No especificado',
      searching: 'Buscando destinos directos…',
      serviceDown: 'El servicio de búsqueda no está disponible.',
      retry: 'Reintentar',
      direct: 'directo',
      loading: 'cargando…',
      typeLabel: 'Tipo',
      timeLabel: 'Duración',
      operatorLabel: 'Operador',
      train: 'Tren',
      highSpeed: 'Alta velocidad',
      destCount: (n) => `${n} destino${n === 1 ? '' : 's'} directo${n === 1 ? '' : 's'}`,
    },
    it: {
      title: 'traintrain — destinazioni dirette in treno',
      metaDesc: 'Mappa delle destinazioni raggiungibili in treno diretto da una stazione, con durata, tipo di treno e operatore.',
      home: 'traintrain, home',
      langLabel: 'Lingua',
      searchPlaceholder: 'Città o stazione di partenza',
      mapLabel: 'Mappa delle destinazioni dirette',
      departure: 'Partenza',
      chooseStation: 'Scegli una stazione',
      collapsePanel: 'Riduci il pannello',
      expandPanel: 'Espandi il pannello',
      filterPlaceholder: 'Filtra le destinazioni',
      typeFilterLabel: 'Filtra per tipo di treno',
      operatorFilterLabel: 'Filtra per operatore',
      allTypes: 'Tutti i tipi',
      allOperators: 'Tutti gli operatori',
      data: 'Dati',
      cached: 'risultati in cache',
      legendHigh: 'Alta velocità / TGV',
      legendInter: 'Intercités',
      legendRegional: 'TER / regionale',
      legendOther: 'Altro',
      noStation: 'Nessuna stazione trovata',
      directTrain: 'Treno diretto',
      departures: (n) => `${n} partenz${n === 1 ? 'a' : 'e'}/24 h`,
      emptyTitle: 'Da dove parti?',
      emptyText: 'Cerca una stazione per vedere tutte le destinazioni in treno diretto.',
      directDestinations: 'Destinazioni dirette',
      noMatch: 'Nessuna destinazione corrisponde ai filtri.',
      noDest: 'Nessuna destinazione diretta trovata.',
      unspecified: 'Non specificato',
      searching: 'Ricerca delle destinazioni dirette…',
      serviceDown: 'Il servizio di ricerca non è disponibile.',
      retry: 'Riprova',
      direct: 'diretto',
      loading: 'caricamento…',
      typeLabel: 'Tipo',
      timeLabel: 'Durata',
      operatorLabel: 'Operatore',
      train: 'Treno',
      highSpeed: 'Alta velocità',
      destCount: (n) => `${n} destinazion${n === 1 ? 'e' : 'i'} dirett${n === 1 ? 'a' : 'i'}`,
    },
  };

  function detectLang() {
    const fromUrl = String(new URLSearchParams(location.search).get('lang') || '').slice(0, 2).toLowerCase();
    if (LANGS.includes(fromUrl)) {
      try {
        localStorage.setItem('tt:lang', fromUrl);
      } catch (_) {}
      return fromUrl;
    }
    try {
      const saved = localStorage.getItem('tt:lang');
      if (LANGS.includes(saved)) return saved;
    } catch (_) {}
    for (const l of navigator.languages || [navigator.language || '']) {
      const code = String(l).slice(0, 2).toLowerCase();
      if (LANGS.includes(code)) return code;
    }
    return 'fr';
  }

  let lang = detectLang();

  function t(key, ...args) {
    const dict = I18N[lang] || I18N.fr;
    const value = key in dict ? dict[key] : I18N.fr[key];
    return typeof value === 'function' ? value(...args) : value;
  }

  function typeLabel(type) {
    if (type === 'Grande vitesse') return t('highSpeed');
    if (type === 'Train') return t('train');
    return type;
  }

  const $ = (id) => document.getElementById(id);
  const q = $('q');
  const suggest = $('suggest');
  const originName = $('origin-name');
  const summary = $('summary');
  const results = $('results');
  const panel = $('panel');
  const filterWrap = $('filter-wrap');
  const filter = $('filter');
  const progress = $('progress');
  const collapse = $('collapse');

  const state = {
    origin: null,
    destinations: [],
    allDestinations: [],
    lines: [],
    maxMinutes: 360,
    markerByKey: new Map(),
    selectedKey: null,
    geoItems: [],
    geoIndex: -1,
    abort: [],
    detailCtl: null,
    typeFilter: 'all',
    operatorFilter: 'all',
  };

  let runId = 0;

  const map = L.map('map', {
    zoomControl: false,
    attributionControl: true,
    worldCopyJump: true,
  }).setView([46.6, 2.4], 6);

  L.control.zoom({ position: 'bottomright' }).addTo(map);

  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    maxZoom: 19,
  }).addTo(map);

  const originLayer = L.layerGroup().addTo(map);
  const destLayer = L.layerGroup().addTo(map);

  const legend = L.control({ position: 'bottomleft' });
  let legendEl = null;
  function renderLegend() {
    if (!legendEl) return;
    legendEl.innerHTML = [
      `<span><i style="background:${COLORS.high}"></i>${t('legendHigh')}</span>`,
      `<span><i style="background:${COLORS.inter}"></i>${t('legendInter')}</span>`,
      `<span><i style="background:${COLORS.regional}"></i>${t('legendRegional')}</span>`,
      `<span><i style="background:${COLORS.other}"></i>${t('legendOther')}</span>`,
    ].join('');
  }
  legend.onAdd = () => {
    legendEl = L.DomUtil.create('div', 'legend');
    renderLegend();
    return legendEl;
  };
  legend.addTo(map);

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (c) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    }[c]));
  }

  function toRad(value) {
    return value * Math.PI / 180;
  }

  function dist(a, b) {
    const R = 6371000;
    const dLat = toRad(b.lat - a.lat);
    const dLon = toRad(b.lon - a.lon);
    const s = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLon / 2) ** 2;
    return 2 * R * Math.asin(Math.sqrt(s));
  }

  function norm(value) {
    return String(value || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]/g, '');
  }

  function stationKey(value) {
    const n = norm(value);
    if (/charlesdegaulle|cdg|roissy/.test(n)) return 'cdg';
    return n;
  }

  function cleanName(value) {
    return String(value || '')
      .replace(/\s+Hall\s+\d+(\s*-\s*\d+)?/gi, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function displayName(value) {
    let s = cleanName(value);
    if (!s) return '';
    if (s === s.toUpperCase() && /[A-ZÀ-Ý]{3}/.test(s)) {
      s = s.toLowerCase().replace(/(^|[\s\-'’])([a-zà-ÿ])/g, (m, p, c) => p + c.toUpperCase());
      s = s.replace(/\b([A-ZÀ-Ý])([a-zà-ÿ]*)/g, (m, a, b) => {
        const w = (a + b).toLowerCase();
        return SMALL.has(w) ? w : a + b;
      });
      s = s.replace(/\b(Sncf|Tgv|Ter|Rer|Ave|Ice|Ouigo|Inoui|Cdg)\b/g, (m) => m.toUpperCase());
    }
    return s;
  }

  function fmtDuration(min) {
    const m = Math.max(1, Math.round(min));
    if (m < 60) return `${m} min`;
    const h = Math.floor(m / 60);
    const r = m % 60;
    return `${h} h${r ? ` ${String(r).padStart(2, '0')}` : ''}`;
  }

  function modes() {
    return RAIL_LD.concat(RAIL_REG);
  }

  function modeKey() {
    return modes().join(',');
  }

  function keyOf(dest) {
    return dest.stopId || `${dest.lat.toFixed(4)},${dest.lon.toFixed(4)}`;
  }

  function familyOf(type) {
    const t = String(type || '').toLowerCase();
    if (/tgv|ave|frecciarossa|ice|grande vitesse/.test(t)) return 'high';
    if (/intercit|nuit/.test(t)) return 'inter';
    if (/ter|rer|transilien|régional|regional/.test(t)) return 'regional';
    return 'other';
  }

  function cleanOperator(value) {
    if (!value) return '';
    const t = String(value).trim().replace(/\s+/g, ' ');
    const k = t.toUpperCase();
    const known = {
      'SNCF VOYAGEURS': 'SNCF Voyageurs',
      'TRENITALIA': 'Trenitalia',
      'RENFE OPERADORA': 'Renfe',
      'ZOU ! TER': 'ZOU !',
      'NOMAD TRAIN (SNCF, RÉGION NORMANDIE)': 'Nomad Train',
      'SNCF': 'SNCF',
    };
    if (known[k]) return known[k];
    if (/^[A-Z0-9 !'’\-.]+$/.test(t) && t.length > 5) {
      return t.toLowerCase()
        .replace(/(^|[\s\-'’])([a-zà-ÿ])/g, (m, p, c) => p + c.toUpperCase())
        .replace(/\bSncf\b/g, 'SNCF')
        .replace(/\bTer\b/g, 'TER')
        .replace(/\bRer\b/g, 'RER');
    }
    return t.length > 32 ? `${t.slice(0, 30)}…` : t;
  }

  function classify(ev) {
    const mode = ev.mode || '';
    if (!RAIL_SET.has(mode)) return null;
    const dn = String(ev.displayName || '').toUpperCase();
    const rl = String(ev.routeLongName || '').toUpperCase();
    const rs = String(ev.routeShortName || '').toUpperCase();
    const ag = String(ev.agencyName || '').toUpperCase();
    const hay = `${dn} ${rl} ${rs} ${ag}`;
    let type = '';
    let operator = cleanOperator(ev.agencyName);
    if (/OUIGO/.test(hay)) {
      type = 'TGV';
      operator = 'OUIGO';
    } else if (/FRECCIAROSSA/.test(hay) || /TRENITALIA/.test(ag)) {
      type = 'Grande vitesse';
      operator = operator || 'Trenitalia';
    } else if (/\bAVE\b/.test(hay) || /RENFE/.test(ag)) {
      type = 'Grande vitesse';
      operator = operator || 'Renfe';
    } else if (/\bICE\b/.test(dn)) {
      type = 'Grande vitesse';
      operator = operator || 'DB';
    } else if (/TGV|INOUI/.test(hay)) {
      type = 'TGV';
      operator = 'SNCF Voyageurs';
    } else if (/NIGHT|NUIT/.test(hay) || mode === 'NIGHT_RAIL') {
      type = 'Intercités de nuit';
    } else if (/INTERCIT|\bIC\b/.test(hay) || mode === 'LONG_DISTANCE') {
      type = 'Intercités';
    } else if (/TRANSILIEN/.test(hay)) {
      type = 'Transilien';
    } else if (/\bRER\b/.test(hay)) {
      type = 'RER';
    } else if (/TER|ZOU|NOMAD|REGIONAL/.test(hay) || mode === 'REGIONAL_RAIL' || mode === 'SUBURBAN') {
      type = 'TER';
    } else if (mode === 'HIGHSPEED_RAIL') {
      type = 'Grande vitesse';
    } else {
      type = 'Train';
    }
    const family = familyOf(type);
    let code = String(ev.routeShortName || '').trim();
    if (code.length > 6 || code.includes('/')) code = '';
    if (code && (code.toUpperCase() === type.toUpperCase() || /^(FR|AVE|ICE|TGV|TER|OUIGO|IC)$/.test(code.toUpperCase()))) code = '';
    const terminus = cleanName((ev.tripTo && ev.tripTo.name) || ev.headsign || '');
    return { type, family, operator, terminus, code };
  }

  function classifyLeg(leg) {
    return classify({
      mode: leg.mode,
      displayName: leg.displayName || '',
      routeShortName: leg.routeShortName || '',
      routeLongName: leg.routeLongName || '',
      agencyName: leg.agencyName || '',
      headsign: leg.headsign || '',
      tripTo: leg.tripTo || leg.to || null,
    });
  }

  function decode(value) {
    try {
      return decodeURIComponent(value);
    } catch (_) {
      return value;
    }
  }

  const cache = {
    get(key, ttl) {
      try {
        const v = JSON.parse(localStorage.getItem(key));
        if (v && Date.now() - v.t < ttl) return v.d;
      } catch (_) {}
      return null;
    },
    set(key, data) {
      try {
        localStorage.setItem(key, JSON.stringify({ t: Date.now(), d: data }));
      } catch (_) {}
    },
    key(parts) {
      return `tt:v2:${parts.join(':')}`;
    },
  };

  function abortAll() {
    for (const ctl of state.abort) ctl.abort();
    state.abort = [];
  }

  async function api(path, params, signal) {
    const ctl = new AbortController();
    const relay = () => ctl.abort();
    if (signal) {
      if (signal.aborted) ctl.abort();
      else signal.addEventListener('abort', relay, { once: true });
    }
    state.abort.push(ctl);
    try {
      const res = await fetch(`${API}${path}?${params}`, {
        signal: ctl.signal,
        headers: { Accept: 'application/json' },
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } finally {
      if (signal) signal.removeEventListener('abort', relay);
      state.abort = state.abort.filter((c) => c !== ctl);
    }
  }

  function serviceDay() {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    d.setDate(d.getDate() + 1);
    return d.toISOString();
  }

  function serviceDateKey() {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  async function geocode(text) {
    const key = cache.key(['geo', lang, text.toLowerCase()]);
    const hit = cache.get(key, TTL.geo);
    if (hit) return hit;
    const params = [
      `text=${encodeURIComponent(text)}`,
      'type=STOP',
      'mode=RAIL',
      'numResults=12',
      `language=${lang}`,
    ].join('&');
    const data = await api('/api/v1/geocode', params);
    const items = dedupeStops(Array.isArray(data) ? data : [], text);
    cache.set(key, items);
    return items;
  }

  function dedupeStops(items, query) {
    const nq = norm(query);
    const sorted = items.slice().sort((a, b) => {
      const pa = a && norm(a.name).startsWith(nq) ? 0 : 1;
      const pb = b && norm(b.name).startsWith(nq) ? 0 : 1;
      return pa - pb;
    });
    const out = [];
    for (const s of sorted) {
      if (!s || !s.name || typeof s.lat !== 'number' || typeof s.lon !== 'number') continue;
      if (s.country && !EU.has(String(s.country).toUpperCase())) continue;
      const sm = s.modes || [];
      if (sm.length && !sm.some((m) => RAIL_SET.has(m))) continue;
      const item = {
        name: cleanName(s.name),
        lat: s.lat,
        lon: s.lon,
        country: s.country || '',
        zip: s.zip || '',
      };
      if (!item.name) continue;
      if (out.some((o) => norm(o.name) === norm(item.name) && dist(o, item) < 800)) continue;
      out.push(item);
    }
    return out;
  }

  function hideSuggest() {
    suggest.hidden = true;
    q.setAttribute('aria-expanded', 'false');
    state.geoItems = [];
    state.geoIndex = -1;
  }

  function renderSuggest(items) {
    suggest.innerHTML = '';
    state.geoItems = items;
    state.geoIndex = -1;
    if (!items.length) {
      const li = document.createElement('li');
      li.className = 'empty';
      li.textContent = t('noStation');
      suggest.appendChild(li);
      suggest.hidden = false;
      q.setAttribute('aria-expanded', 'true');
      return;
    }
    items.forEach((s, i) => {
      const li = document.createElement('li');
      li.role = 'option';
      li.dataset.i = String(i);
      const name = document.createElement('span');
      name.className = 's-name';
      name.textContent = displayName(s.name);
      const meta = document.createElement('span');
      meta.className = 's-meta';
      meta.textContent = [s.zip, s.country].filter(Boolean).join(' · ');
      li.append(name, meta);
      li.addEventListener('mousedown', (e) => {
        e.preventDefault();
        chooseStation(s);
      });
      suggest.appendChild(li);
    });
    suggest.hidden = false;
    q.setAttribute('aria-expanded', 'true');
  }

  function moveSuggest(delta) {
    if (!state.geoItems.length) return;
    state.geoIndex = (state.geoIndex + delta + state.geoItems.length) % state.geoItems.length;
    for (const li of suggest.querySelectorAll('li[role="option"]')) {
      const active = Number(li.dataset.i) === state.geoIndex;
      li.setAttribute('aria-selected', active ? 'true' : 'false');
      if (active) li.scrollIntoView({ block: 'nearest' });
    }
  }

  function chooseStation(station) {
    q.value = displayName(station.name);
    hideSuggest();
    loadOrigin({ name: station.name, lat: station.lat, lon: station.lon });
  }

  let geoTimer = 0;

  q.addEventListener('input', () => {
    clearTimeout(geoTimer);
    const text = q.value.trim();
    if (text.length < 2) {
      hideSuggest();
      return;
    }
    geoTimer = setTimeout(async () => {
      try {
        renderSuggest(await geocode(text));
      } catch (_) {
        hideSuggest();
      }
    }, 220);
  });

  q.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown' && !suggest.hidden) {
      e.preventDefault();
      moveSuggest(1);
    } else if (e.key === 'ArrowUp' && !suggest.hidden) {
      e.preventDefault();
      moveSuggest(-1);
    } else if (e.key === 'Enter') {
      if (!suggest.hidden && state.geoIndex >= 0 && state.geoItems[state.geoIndex]) {
        e.preventDefault();
        chooseStation(state.geoItems[state.geoIndex]);
      } else if (!suggest.hidden && state.geoItems[0]) {
        e.preventDefault();
        chooseStation(state.geoItems[0]);
      }
    } else if (e.key === 'Escape') {
      hideSuggest();
      q.blur();
    }
  });

  document.addEventListener('click', (e) => {
    if (!$('search').contains(e.target)) hideSuggest();
  });

  function setLoading(on) {
    progress.hidden = !on;
  }

  function stateNode(text) {
    const el = document.createElement('div');
    el.className = 'state';
    el.textContent = text;
    return el;
  }

  function section(title, count) {
    const el = document.createElement('div');
    el.className = 'section';
    const h = document.createElement('h2');
    h.textContent = title;
    const c = document.createElement('span');
    c.className = 'count';
    c.textContent = String(count);
    el.append(h, c);
    return el;
  }

  function badge(type, family) {
    const el = document.createElement('span');
    el.className = `badge ${family || familyOf(type)}`;
    el.textContent = type;
    return el;
  }

  function renderOrigin() {
    originName.textContent = state.origin ? displayName(state.origin.name) : t('chooseStation');
    document.title = state.origin ? `${displayName(state.origin.name)} — traintrain` : t('title');
  }

  function activeDests() {
    return state.destinations.filter((d) => {
      if (state.typeFilter !== 'all' && (d.type || 'Train') !== state.typeFilter) return false;
      if (state.operatorFilter !== 'all' && (d.operator || UNSPEC) !== state.operatorFilter) return false;
      return true;
    });
  }

  function setSummary() {
    if (!state.origin) {
      summary.textContent = '';
      return;
    }
    summary.textContent = t('destCount', activeDests().length);
  }

  function syncFilterOptions() {
    const typeSel = $('type-filter');
    const opSel = $('operator-filter');
    if (!typeSel || !opSel) return;
    const types = Array.from(new Set(state.destinations.map((d) => d.type || 'Train'))).sort((a, b) => (FAMILY_ORDER[familyOf(a)] ?? 9) - (FAMILY_ORDER[familyOf(b)] ?? 9) || a.localeCompare(b, lang));
    const ops = Array.from(new Set(state.destinations.map((d) => d.operator || UNSPEC))).sort((a, b) => a.localeCompare(b, lang));
    if (state.typeFilter !== 'all' && !types.includes(state.typeFilter)) state.typeFilter = 'all';
    if (state.operatorFilter !== 'all' && !ops.includes(state.operatorFilter)) state.operatorFilter = 'all';
    typeSel.innerHTML = `<option value="all">${t('allTypes')}</option>${types.map((ty) => `<option value="${escapeHtml(ty)}"${ty === state.typeFilter ? ' selected' : ''}>${escapeHtml(typeLabel(ty))}</option>`).join('')}`;
    opSel.innerHTML = `<option value="all">${t('allOperators')}</option>${ops.map((o) => `<option value="${escapeHtml(o)}"${o === state.operatorFilter ? ' selected' : ''}>${escapeHtml(o === UNSPEC ? t('unspecified') : o)}</option>`).join('')}`;
  }

  function filteredDests() {
    const f = norm(filter.value);
    return activeDests().filter((d) => !f || norm(d.name).includes(f) || norm(d.type || '').includes(f) || norm(d.operator || '').includes(f));
  }

  function destRow(dest) {
    const row = document.createElement('div');
    row.className = 'row';
    row.tabIndex = 0;
    row.dataset.key = keyOf(dest);
    if (state.selectedKey === keyOf(dest)) row.classList.add('active');

    const name = document.createElement('div');
    name.className = 'name';
    name.textContent = displayName(dest.name);

    const dur = document.createElement('div');
    dur.className = 'dur';
    dur.textContent = fmtDuration(dest.duration);

    const meta = document.createElement('div');
    meta.className = 'meta';

    row.append(name, dur, meta);
    fillMeta(dest, meta);

    const open = () => selectDestination(dest);
    row.addEventListener('click', open);
    row.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open();
      }
    });

    dest._row = row;
    return row;
  }

  function fillMeta(dest, meta) {
    meta.innerHTML = '';
    if (dest.type) meta.appendChild(badge(dest.type, dest.family));
    const op = document.createElement('span');
    op.className = 'op';
    op.textContent = dest.operator || t('directTrain');
    meta.appendChild(op);
  }

  function lineRow(line) {
    const row = document.createElement('div');
    row.className = 'line-row';

    const b = badge(line.type, line.family);
    const term = document.createElement('div');
    term.className = 'term';
    term.textContent = `${line.code ? `${line.code} · ` : ''}${displayName(line.terminus) || '—'}`;

    const meta = document.createElement('div');
    meta.className = 'meta';
    const parts = [];
    if (line.operator) parts.push(line.operator);
    parts.push(t('departures', line.departures));
    meta.textContent = parts.join(' · ');

    row.append(b, term, meta);
    row.addEventListener('click', () => {
      if (!line.tripTo) return;
      const match = state.destinations.find((d) => stationKey(d.name) === stationKey(line.terminus) || dist(d, line.tripTo) < 600);
      if (match) selectDestination(match);
      else map.setView([line.tripTo.lat, line.tripTo.lon], 10);
    });
    return row;
  }

  function renderResults() {
    if (!state.origin) {
      results.innerHTML = '';
      const el = document.createElement('div');
      el.className = 'state';
      const strong = document.createElement('strong');
      strong.textContent = t('emptyTitle');
      el.append(strong, document.createElement('br'), document.createTextNode(t('emptyText')));
      results.appendChild(el);
      filterWrap.hidden = true;
      return;
    }

    results.innerHTML = '';
    syncFilterOptions();

    const dests = filteredDests();
    if (dests.length) {
      results.appendChild(section(t('directDestinations'), dests.length));
      const frag = document.createDocumentFragment();
      for (const d of dests) frag.appendChild(destRow(d));
      results.appendChild(frag);
    } else if (state.destinations.length) {
      results.appendChild(stateNode(t('noMatch')));
    } else {
      results.appendChild(stateNode(t('noDest')));
    }

    filterWrap.hidden = state.destinations.length === 0;
  }

  function cleanDestinations(all, origin) {
    const pts = [];
    for (const item of all) {
      if (Number(item.k) !== 1) continue;
      const p = item.place;
      if (!p || !p.name) continue;
      if (typeof p.lat !== 'number' || typeof p.lon !== 'number') continue;
      if (!(p.modes || []).some((m) => RAIL_SET.has(m))) continue;
      const name = cleanName(p.name);
      if (!name) continue;
      if (/gare routi/i.test(name) && !/sncf|train|ferroviaire/i.test(name)) continue;
      if (dist(p, origin) < 500) continue;
      pts.push({
        name,
        lat: p.lat,
        lon: p.lon,
        duration: Math.max(1, Math.round(item.duration)),
        modes: p.modes || [],
        desc: p.description || '',
        stopId: p.stopId || '',
      });
    }
    pts.sort((a, b) => a.duration - b.duration);
    const uniq = [];
    for (const d of pts) {
      if (uniq.some((u) => dist(u, d) < 550 || (stationKey(u.name) === stationKey(d.name) && dist(u, d) < 3000))) continue;
      uniq.push(d);
    }
    return uniq;
  }

  function buildDestinations(events, origin) {
    const pts = [];
    for (const ev of events) {
      const dep = ev.place && ev.place.departure;
      if (!dep) continue;
      const depMs = Date.parse(dep);
      if (!Number.isFinite(depMs)) continue;
      const c = classify(ev);
      if (!c) continue;
      for (const s of ev.nextStops || []) {
        if (s.cancelled || s.dropoffType === 'NONE') continue;
        if (!s.arrival || !s.name || typeof s.lat !== 'number' || typeof s.lon !== 'number') continue;
        const arrMs = Date.parse(s.arrival);
        if (!Number.isFinite(arrMs)) continue;
        const duration = Math.round((arrMs - depMs) / 60000);
        if (duration <= 0) continue;
        if (!(s.modes || []).some((m) => RAIL_SET.has(m))) continue;
        if (dist(s, origin) < 500) continue;
        const name = cleanName(s.name);
        if (!name) continue;
        pts.push({
          name,
          lat: s.lat,
          lon: s.lon,
          duration,
          modes: s.modes || [],
          desc: s.description || '',
          stopId: s.stopId || '',
          type: c.type,
          family: c.family,
          operator: c.operator,
          line: c.code || c.type,
          matchedLine: true,
        });
      }
    }
    pts.sort((a, b) => a.duration - b.duration || (FAMILY_ORDER[a.family] ?? 9) - (FAMILY_ORDER[b.family] ?? 9));
    const uniq = [];
    for (const d of pts) {
      if (uniq.some((u) => dist(u, d) < 550 || (stationKey(u.name) === stationKey(d.name) && dist(u, d) < 3000))) continue;
      uniq.push(d);
    }
    return uniq;
  }

  function mergeDestinations(primary, extra) {
    const out = extra.map((d) => ({ ...d }));
    for (const d of primary) {
      const same = out.find((u) => dist(u, d) < 550 || (stationKey(u.name) === stationKey(d.name) && dist(u, d) < 3000));
      if (!same) {
        out.push(d);
        continue;
      }
      if (d.duration < same.duration) same.duration = d.duration;
      if (!same.type && d.type) {
        same.type = d.type;
        same.family = d.family;
        same.operator = d.operator;
        same.line = d.line;
      }
      if (!same.operator && d.operator) same.operator = d.operator;
      if (!same.stopId && d.stopId) same.stopId = d.stopId;
    }
    return out.sort((a, b) => a.duration - b.duration || (FAMILY_ORDER[a.family] ?? 9) - (FAMILY_ORDER[b.family] ?? 9));
  }

  async function fetchDestinations(origin) {
    const key = cache.key(['dests', origin.lat.toFixed(4), origin.lon.toFixed(4), modeKey(), state.maxMinutes]);
    const hit = cache.get(key, TTL.dests);
    if (hit) return hit;
    const params = [
      `one=${encodeURIComponent(`${origin.lat},${origin.lon}`)}`,
      `maxTravelTime=${state.maxMinutes}`,
      'maxTransfers=0',
      `transitModes=${encodeURIComponent(modeKey())}`,
      'directModes=',
      'maxMatchingDistance=400',
      'maxPreTransitTime=120',
    ].join('&');
    const data = await api('/api/v6/one-to-all', params);
    const clean = cleanDestinations(data.all || [], origin);
    cache.set(key, clean);
    return clean;
  }

  function matchLines() {
    for (const d of state.destinations) {
      if (d.matchedLine) continue;
      let best = null;
      let bestScore = Infinity;
      for (const line of state.lines) {
        if (!line.tripTo) continue;
        const dn = stationKey(d.name);
        const tn = stationKey(line.terminus);
        const dd = dist(d, line.tripTo);
        let score = Infinity;
        if (dn && tn && (dn === tn || dn.includes(tn) || tn.includes(dn))) score = 0;
        else if (dd < 600) score = dd + 300;
        if (score < bestScore) {
          bestScore = score;
          best = line;
        }
      }
      if (best && bestScore < 2500) {
        d.type = best.type;
        d.family = best.family;
        d.operator = best.operator;
        d.line = best.code || best.type;
        d.matchedLine = best;
      }
    }
    for (const d of state.destinations) {
      if (d.type) continue;
      const m = d.modes || [];
      if (/tgv/i.test(d.name) && m.includes('HIGHSPEED_RAIL')) {
        d.type = 'TGV';
        d.family = 'high';
      } else if (m.includes('HIGHSPEED_RAIL')) {
        d.type = 'Grande vitesse';
        d.family = 'high';
      } else if (m.includes('LONG_DISTANCE') || m.includes('NIGHT_RAIL')) {
        d.type = 'Intercités';
        d.family = 'inter';
      } else if (m.includes('REGIONAL_RAIL') || m.includes('SUBURBAN')) {
        d.type = 'TER';
        d.family = 'regional';
      }
    }
  }

  function buildLines(events) {
    const grouped = new Map();
    for (const ev of events) {
      const c = classify(ev);
      if (!c || !c.terminus) continue;
      const groupKey = [c.type, c.operator, norm(c.terminus)].join('|');
      const dep = ev.place && ev.place.departure ? ev.place.departure : '';
      const cur = grouped.get(groupKey);
      if (cur) {
        cur.departures += 1;
        cur.codes.push(c.code);
        if (dep && (!cur.next || dep < cur.next)) cur.next = dep;
      } else {
        grouped.set(groupKey, {
          ...c,
          departures: 1,
          next: dep,
          codes: [c.code],
          tripTo: ev.tripTo ? { name: cleanName(ev.tripTo.name), lat: ev.tripTo.lat, lon: ev.tripTo.lon } : null,
        });
      }
    }
    const merged = [];
    for (const g of grouped.values()) {
      const same = merged.find((m) =>
        m.type === g.type && m.operator === g.operator && m.tripTo && g.tripTo && dist(m.tripTo, g.tripTo) < 500
      );
      if (same) {
        same.departures += g.departures;
        same.codes.push(...g.codes);
        if (g.next && (!same.next || g.next < same.next)) same.next = g.next;
      } else {
        merged.push({ ...g, codes: g.codes.slice() });
      }
    }
    return merged.map((g) => {
      const codes = Array.from(new Set(g.codes.filter(Boolean)));
      const line = { ...g, code: codes.length === 1 ? codes[0] : '' };
      delete line.codes;
      return line;
    }).sort((a, b) => {
      const fa = FAMILY_ORDER[a.family] ?? 9;
      const fb = FAMILY_ORDER[b.family] ?? 9;
      return fa - fb || b.departures - a.departures || a.terminus.localeCompare(b.terminus, 'fr');
    });
  }

  async function fetchTimetable(origin) {
    const key = cache.key(['tt', origin.lat.toFixed(4), origin.lon.toFixed(4), serviceDateKey(), 'all']);
    const hit = cache.get(key, TTL.lines);
    if (hit) return hit;
    const base = [
      `center=${encodeURIComponent(`${origin.lat},${origin.lon}`)}`,
      'radius=300',
      `time=${encodeURIComponent(serviceDay())}`,
      'window=86400',
      'n=1',
      'realTimeMode=OFF',
    ];
    const ldBase = base.concat([`mode=${encodeURIComponent(RAIL_LD.join(','))}`]).join('&');
    const ldParams = `${ldBase}&fetchStops=true`;
    const regParams = base.concat(['mode=REGIONAL_RAIL']).join('&');
    const ldRequest = async () => {
      try {
        return await api('/api/v6/stoptimes', ldParams);
      } catch (err) {
        if (!/HTTP 4\d\d/.test(String(err && err.message))) throw err;
        return api('/api/v6/stoptimes', ldBase);
      }
    };
    const [ldRes, regRes] = await Promise.allSettled([
      ldRequest(),
      api('/api/v6/stoptimes', regParams),
    ]);
    if (ldRes.status === 'rejected' && regRes.status === 'rejected') throw ldRes.reason;
    const ldData = ldRes.status === 'fulfilled' ? ldRes.value : { stopTimes: [] };
    const regData = regRes.status === 'fulfilled' ? regRes.value : { stopTimes: [] };
    const ldEvents = ldData.stopTimes || [];
    const regEvents = regData.stopTimes || [];
    const out = { lines: buildLines(ldEvents.concat(regEvents)), destinations: buildDestinations(ldEvents.concat(regEvents), origin) };
    cache.set(key, out);
    return out;
  }

  function drawOrigin() {
    originLayer.clearLayers();
    if (!state.origin) return;
    const marker = L.circleMarker([state.origin.lat, state.origin.lon], {
      radius: 7,
      color: '#16181a',
      weight: 3,
      fillColor: '#ffffff',
      fillOpacity: 1,
    }).addTo(originLayer);
    marker.bindTooltip(displayName(state.origin.name), { direction: 'top', offset: [0, -8] });
  }

  function fitMap(points) {
    if (!points.length) return;
    if (points.length === 1) {
      map.setView(points[0], 9);
      return;
    }
    const mobile = window.matchMedia('(max-width: 820px)').matches;
    map.fitBounds(L.latLngBounds(points), {
      paddingTopLeft: mobile ? [18, 18] : [44, 44],
      paddingBottomRight: mobile ? [18, Math.round(window.innerHeight * 0.48)] : [44, 44],
      maxZoom: 9,
    });
  }

  function tooltipHtml(dest) {
    const type = dest.type ? ` · ${escapeHtml(dest.type)}` : '';
    const op = dest.operator ? ` · ${escapeHtml(dest.operator)}` : '';
    return `<strong>${escapeHtml(displayName(dest.name))}</strong><br>${fmtDuration(dest.duration)}${type}${op}`;
  }

  function drawMap(fit = true) {
    destLayer.clearLayers();
    state.markerByKey.clear();
    const points = [];
    if (state.origin) points.push([state.origin.lat, state.origin.lon]);
    for (const d of filteredDests()) {
      const marker = L.circleMarker([d.lat, d.lon], {
        radius: 6,
        color: '#ffffff',
        weight: 1.5,
        fillColor: COLORS[d.family] || COLORS.other,
        fillOpacity: 0.92,
      }).addTo(destLayer);
      marker.bindTooltip(tooltipHtml(d), { direction: 'top', offset: [0, -6], opacity: 1 });
      marker.on('click', () => selectDestination(d));
      state.markerByKey.set(keyOf(d), marker);
      points.push([d.lat, d.lon]);
    }
    if (fit) fitMap(points);
  }

  function popupHtml(dest, detail, loading) {
    const type = detail && detail.type ? detail.type : dest.type;
    const family = detail && detail.family ? detail.family : dest.family;
    const operator = detail && detail.operator ? detail.operator : dest.operator;
    const duration = detail && detail.duration ? detail.duration : dest.duration;
    return `
      <div class="pop">
        <div class="pop-name">${escapeHtml(displayName(dest.name))}</div>
        <div class="pop-dur">${fmtDuration(duration)} ${t('direct')}${loading ? ` · ${t('loading')}` : ''}</div>
        <div class="pop-rows">
          <div class="pop-row"><span class="pop-label">${t('typeLabel')}</span>${type ? `<span class="badge ${family || familyOf(type)}">${escapeHtml(typeLabel(type))}</span>` : `<span class="op">${t('train')}</span>`}</div>
          <div class="pop-row"><span class="pop-label">${t('timeLabel')}</span><span class="pop-val">${fmtDuration(duration)}</span></div>
          <div class="pop-row"><span class="pop-label">${t('operatorLabel')}</span><span class="pop-val">${escapeHtml(operator || t('unspecified'))}</span></div>
        </div>
      </div>
    `;
  }

  function refreshRow(dest) {
    if (!dest._row) return;
    const meta = dest._row.querySelector('.meta');
    if (meta) fillMeta(dest, meta);
  }

  async function loadDetail(dest, marker) {
    if (dest.detail) {
      if (marker) marker.bindPopup(popupHtml(dest, dest.detail, false), { maxWidth: 300 }).openPopup();
      return;
    }
    if (dest._loading) return;
    if (state.detailCtl) state.detailCtl.abort();
    state.detailCtl = new AbortController();
    const signal = state.detailCtl.signal;
    dest._loading = true;
    if (marker) marker.bindPopup(popupHtml(dest, null, true), { maxWidth: 300 }).openPopup();
    const key = cache.key(['plan', state.origin.lat.toFixed(4), state.origin.lon.toFixed(4), dest.lat.toFixed(4), dest.lon.toFixed(4), modeKey()]);
    const hit = cache.get(key, TTL.plan);
    if (hit) {
      dest.detail = hit;
      dest._loading = false;
      refreshRow(dest);
      if (marker) marker.bindPopup(popupHtml(dest, hit, false), { maxWidth: 300 }).openPopup();
      return;
    }
    try {
      const params = [
        `fromPlace=${encodeURIComponent(`${state.origin.lat},${state.origin.lon}`)}`,
        `toPlace=${encodeURIComponent(`${dest.lat},${dest.lon}`)}`,
        'maxTransfers=0',
        `transitModes=${encodeURIComponent(modeKey())}`,
        'detailedLegs=false',
        `time=${encodeURIComponent(new Date().toISOString())}`,
      ].join('&');
      const data = await api('/api/v6/plan', params, signal);
      const its = (data.itineraries || []).filter((it) => Number(it.transfers) === 0);
      its.sort((a, b) => a.duration - b.duration);
      const it = its[0] || (data.itineraries || [])[0];
      if (!it) throw new Error('no itinerary');
      const leg = (it.legs || []).find((x) => !['WALK', 'BIKE', 'CAR'].includes(x.mode)) || null;
      const c = leg ? classifyLeg(leg) : null;
      const detail = {
        type: c ? c.type : dest.type,
        family: c ? c.family : dest.family,
        operator: c ? c.operator : dest.operator,
        line: leg ? (leg.displayName || leg.routeLongName || leg.routeShortName || '') : (dest.line || ''),
        duration: leg && leg.duration ? Math.max(1, Math.round(leg.duration / 60)) : Math.max(1, Math.round(it.duration / 60)),
      };
      dest.detail = detail;
      if (!dest.type && detail.type) {
        dest.type = detail.type;
        dest.family = detail.family;
        dest.operator = detail.operator;
      }
      cache.set(key, detail);
      refreshRow(dest);
      if (marker) marker.bindPopup(popupHtml(dest, detail, false), { maxWidth: 300 }).openPopup();
    } catch (_) {
      if (!signal.aborted && marker) marker.bindPopup(popupHtml(dest, null, false), { maxWidth: 300 }).openPopup();
    } finally {
      dest._loading = false;
    }
  }

  function selectDestination(dest) {
    state.selectedKey = keyOf(dest);
    for (const row of results.querySelectorAll('.row.active')) row.classList.remove('active');
    if (dest._row) {
      dest._row.classList.add('active');
      dest._row.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
    const marker = state.markerByKey.get(keyOf(dest));
    map.panTo([dest.lat, dest.lon], { animate: true });
    if (marker) marker.openPopup();
    loadDetail(dest, marker);
  }

  function updateUrl() {
    if (!state.origin) return;
    const p = new URLSearchParams();
    p.set('lat', state.origin.lat.toFixed(5));
    p.set('lon', state.origin.lon.toFixed(5));
    p.set('name', state.origin.name);
    if (state.maxMinutes !== 360) p.set('max', String(state.maxMinutes));
    try {
      history.replaceState(null, '', `?${p.toString()}`);
    } catch (_) {}
  }

  function readUrl() {
    const p = new URLSearchParams(location.search);
    const lat = Number(p.get('lat'));
    const lon = Number(p.get('lon'));
    const name = p.get('name');
    if (!Number.isFinite(lat) || !Number.isFinite(lon) || !name) return false;
    const max = Number(p.get('max') || '360');
    if ([120, 180, 240, 300, 360].includes(max)) state.maxMinutes = max;
    q.value = displayName(decode(name));
    loadOrigin({ name: decode(name), lat, lon });
    return true;
  }

  async function loadOrigin(origin) {
    const my = ++runId;
    abortAll();
    if (state.detailCtl) state.detailCtl.abort();
    state.origin = origin;
    state.destinations = [];
    state.allDestinations = [];
    state.lines = [];
    state.markerByKey.clear();
    state.selectedKey = null;
    filter.value = '';
    filterWrap.hidden = true;
    destLayer.clearLayers();
    originLayer.clearLayers();
    renderOrigin();
    drawOrigin();
    map.setView([origin.lat, origin.lon], 8);
    results.innerHTML = '';
    results.appendChild(stateNode(t('searching')));
    setLoading(true);
    updateUrl();

    const [ttRes, oneRes] = await Promise.allSettled([
      fetchTimetable(origin),
      fetchDestinations(origin),
    ]);
    if (my !== runId) return;

    if (ttRes.status === 'rejected' && oneRes.status === 'rejected') {
      setLoading(false);
      results.innerHTML = '';
      const err = document.createElement('div');
      err.className = 'state error';
      err.innerHTML = `${t('serviceDown')} <button class="retry" type="button">${t('retry')}</button>`;
      results.appendChild(err);
      err.querySelector('.retry').addEventListener('click', () => loadOrigin(origin));
      return;
    }

    const tt = ttRes.status === 'fulfilled' ? ttRes.value : { lines: [], destinations: [] };
    const one = oneRes.status === 'fulfilled' ? oneRes.value : [];
    state.lines = tt.lines;
    state.allDestinations = mergeDestinations(one, tt.destinations);
    state.destinations = state.allDestinations.filter((d) => d.duration <= state.maxMinutes);
    matchLines();
    state.typeFilter = 'all';
    state.operatorFilter = 'all';
    filter.value = '';
    setLoading(false);
    renderResults();
    drawMap();
    setSummary();
  }



  let filterTimer = 0;
  function applyFilters() {
    renderResults();
    drawMap(false);
    setSummary();
  }
  filter.addEventListener('input', () => {
    clearTimeout(filterTimer);
    filterTimer = setTimeout(applyFilters, 80);
  });
  $('type-filter').addEventListener('change', (e) => {
    state.typeFilter = e.target.value;
    applyFilters();
  });
  $('operator-filter').addEventListener('change', (e) => {
    state.operatorFilter = e.target.value;
    applyFilters();
  });

  function updateCollapseLabel() {
    const collapsed = panel.classList.contains('collapsed');
    collapse.setAttribute('aria-label', collapsed ? t('expandPanel') : t('collapsePanel'));
    collapse.setAttribute('aria-expanded', String(!collapsed));
  }

  collapse.addEventListener('click', () => {
    panel.classList.toggle('collapsed');
    const collapsed = panel.classList.contains('collapsed');
    collapse.textContent = collapsed ? '+' : '–';
    updateCollapseLabel();
    setTimeout(() => map.invalidateSize(), 220);
  });

  window.addEventListener('resize', () => map.invalidateSize());

  function applyStatic() {
    document.documentElement.lang = lang;
    for (const el of document.querySelectorAll('[data-i18n]')) el.textContent = t(el.dataset.i18n);
    for (const el of document.querySelectorAll('[data-i18n-placeholder]')) el.placeholder = t(el.dataset.i18nPlaceholder);
    for (const el of document.querySelectorAll('[data-i18n-aria-label]')) el.setAttribute('aria-label', t(el.dataset.i18nAriaLabel));
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', t('metaDesc'));
  }

  const langSel = $('lang');
  if (langSel) {
    langSel.value = lang;
    langSel.addEventListener('change', () => {
      lang = LANGS.includes(langSel.value) ? langSel.value : 'fr';
      try {
        localStorage.setItem('tt:lang', lang);
      } catch (_) {}
      applyStatic();
      renderLegend();
      renderOrigin();
      updateCollapseLabel();
      setSummary();
      renderResults();
      drawMap(false);
    });
  }

  applyStatic();
  renderOrigin();
  if (!readUrl()) renderResults();
})();
