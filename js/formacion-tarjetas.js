/* Formación gratuita (13/12/2026: agrupada por sectores, con Ubuntu y entidades colaboradoras arriba): convierte cada ficha (.fg-curso) en una tarjeta con «Saber más».
   Datos cortos de cada tarjeta: atributos data-* del <article>.
   data-cat (salud|idiomas|digital|prl|comercio|profesional|convivencia), data-chips ("a|b|c"),
   data-cuando, data-lugar, data-org, data-gratis ("1") */
(function () {
  var sec = document.getElementById('formacion-gratuita');
  if (!sec || !window.HTMLDialogElement) return;
  var cursos = [].slice.call(sec.querySelectorAll('article.fg-curso'));
  if (!cursos.length) return;
  var lang = (document.documentElement.lang || 'es').slice(0, 2);
  var T = {
    es: { todas: 'Todas', mas: 'Saber más', buscar: 'Buscar: español, empleo, informática…', gratis: 'Gratis', cerrar: 'Cerrar', vacio: 'No hay formaciones con ese filtro.', cats: { ubuntu: 'Formación de Ubuntu Canarias', salud: 'Salud y bienestar', idiomas: 'Idiomas', digital: 'Informática y competencias digitales', prl: 'Prevención de riesgos laborales', comercio: 'Comercio, gestión y administración', profesional: 'Formación profesional', convivencia: 'Convivencia', profesionales: 'Para profesionales', certificado: 'Cursos con certificado oficial' } },
    en: { todas: 'All', mas: 'Learn more', buscar: 'Search: Spanish, jobs, computers…', gratis: 'Free', cerrar: 'Close', vacio: 'No courses match this filter.', cats: { ubuntu: 'Ubuntu Canarias training', salud: 'Health and wellbeing', idiomas: 'Languages', digital: 'Computers & digital skills', prl: 'Health & safety at work', comercio: 'Sales, management & admin', profesional: 'Vocational training', convivencia: 'Living together', profesionales: 'For professionals', certificado: 'Official certificate courses' } },
    fr: { todas: 'Tous', mas: 'En savoir plus', buscar: 'Rechercher : espagnol, emploi, informatique…', gratis: 'Gratuit', cerrar: 'Fermer', vacio: 'Aucune formation pour ce filtre.', cats: { ubuntu: 'Formation Ubuntu Canarias', salud: 'Santé et bien-être', idiomas: 'Langues', digital: 'Informatique et compétences numériques', prl: 'Prévention des risques professionnels', comercio: 'Commerce, gestion et administration', profesional: 'Formation professionnelle', convivencia: 'Vivre ensemble', profesionales: 'Pour les professionnels', certificado: 'Formations à certificat officiel' } },
    ar: { todas: 'الكل', mas: 'اعرف المزيد', buscar: 'ابحث: الإسبانية، العمل، الحاسوب…', gratis: 'مجاني', cerrar: 'إغلاق', vacio: 'لا توجد دورات بهذا الاختيار.', cats: { ubuntu: 'تكوين أوبونتو كناريا', salud: 'الصحة والرفاه', idiomas: 'اللغات', digital: 'الحاسوب والمهارات الرقمية', prl: 'الوقاية من المخاطر المهنية', comercio: 'التجارة والتسيير والإدارة', profesional: 'التكوين المهني', convivencia: 'العيش المشترك', profesionales: 'للمهنيين', certificado: 'دورات بشهادة رسمية' } },
    pt: { todas: 'Todos', mas: 'Saber mais', buscar: 'Pesquisar: espanhol, emprego, informática…', gratis: 'Grátis', cerrar: 'Fechar', vacio: 'Não há formações com este filtro.', cats: { ubuntu: 'Formação da Ubuntu Canarias', salud: 'Saúde e bem-estar', idiomas: 'Línguas', digital: 'Informática e competências digitais', prl: 'Prevenção de riscos laborais', comercio: 'Comércio, gestão e administração', profesional: 'Formação profissional', convivencia: 'Convivência', profesionales: 'Para profissionais', certificado: 'Cursos com certificado oficial' } }
  }[lang] || null;
  var S = {
    es: { titulo: '¿Qué formación buscas?', ayuda: 'Elige un sector para ver solo esos cursos, o escribe lo que buscas.', ver: 'Ver los cursos', ocultar: 'Ocultar', cursos: 'cursos', curso: 'curso', secs: { destacados: 'Formación de Ubuntu Canarias y entidades colaboradoras', hosteleria: 'Hostelería y turismo', personas: 'Atención a personas y servicios sociales', logistica: 'Logística, almacén y transporte', industria: 'Electricidad, mecánica y energía', admin: 'Administración, gestión y recursos humanos', comercio: 'Comercio, marketing y diseño', digital: 'Informática e inteligencia artificial', idiomas: 'Idiomas y español', agro: 'Agricultura y medio ambiente', seguridad: 'Seguridad y prevención de riesgos', docencia: 'Educación y docencia' } },
    en: { titulo: 'What training are you looking for?', ayuda: 'Choose a sector to see only those courses, or type what you are looking for.', ver: 'See the courses', ocultar: 'Hide', cursos: 'courses', curso: 'course', secs: { destacados: 'Ubuntu Canarias and partner organisations', hosteleria: 'Hospitality and tourism', personas: 'Care and social services', logistica: 'Logistics, warehouse and transport', industria: 'Electricity, mechanics and energy', admin: 'Administration, management and HR', comercio: 'Retail, marketing and design', digital: 'Computing and artificial intelligence', idiomas: 'Languages and Spanish', agro: 'Agriculture and environment', seguridad: 'Security and risk prevention', docencia: 'Education and teaching' } },
    fr: { titulo: 'Quelle formation cherches-tu ?', ayuda: 'Choisis un secteur pour ne voir que ces formations, ou écris ce que tu cherches.', ver: 'Voir les formations', ocultar: 'Masquer', cursos: 'formations', curso: 'formation', secs: { destacados: 'Ubuntu Canarias et organisations partenaires', hosteleria: 'Hôtellerie et tourisme', personas: 'Aide à la personne et services sociaux', logistica: 'Logistique, entrepôt et transport', industria: 'Électricité, mécanique et énergie', admin: 'Administration, gestion et RH', comercio: 'Commerce, marketing et design', digital: 'Informatique et intelligence artificielle', idiomas: 'Langues et espagnol', agro: 'Agriculture et environnement', seguridad: 'Sécurité et prévention des risques', docencia: 'Éducation et enseignement' } },
    ar: { titulo: 'ما التكوين الذي تبحث عنه؟', ayuda: 'اختر قطاعاً لترى دوراته فقط، أو اكتب ما تبحث عنه.', ver: 'عرض الدورات', ocultar: 'إخفاء', cursos: 'دورات', curso: 'دورة', secs: { destacados: 'أوبونتو كناريا والجهات المتعاونة', hosteleria: 'الضيافة والسياحة', personas: 'رعاية الأشخاص والخدمات الاجتماعية', logistica: 'اللوجستيك والمستودعات والنقل', industria: 'الكهرباء والميكانيك والطاقة', admin: 'الإدارة والتسيير والموارد البشرية', comercio: 'التجارة والتسويق والتصميم', digital: 'الإعلاميات والذكاء الاصطناعي', idiomas: 'اللغات والإسبانية', agro: 'الفلاحة والبيئة', seguridad: 'الأمن والوقاية من المخاطر', docencia: 'التعليم والتدريس' } },
    pt: { titulo: 'Que formação procura?', ayuda: 'Escolha um setor para ver só esses cursos, ou escreva o que procura.', ver: 'Ver os cursos', ocultar: 'Ocultar', cursos: 'cursos', curso: 'curso', secs: { destacados: 'Ubuntu Canarias e entidades parceiras', hosteleria: 'Hotelaria e turismo', personas: 'Cuidados e serviços sociais', logistica: 'Logística, armazém e transporte', industria: 'Eletricidade, mecânica e energia', admin: 'Administração, gestão e RH', comercio: 'Comércio, marketing e design', digital: 'Informática e inteligência artificial', idiomas: 'Línguas e espanhol', agro: 'Agricultura e ambiente', seguridad: 'Segurança e prevenção de riscos', docencia: 'Educação e ensino' } }
  }[lang];
  var ORDEN = ['destacados', 'hosteleria', 'personas', 'logistica', 'industria', 'admin', 'comercio', 'digital', 'idiomas', 'agro', 'seguridad', 'docencia'];
  cursos.sort(function (a, b) { return (+(a.getAttribute('data-orden') || 99)) - (+(b.getAttribute('data-orden') || 99)); });
  if (!T) return;
  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }

  var bloques = el('div', 'fct-bloques');
  var grupos = {};
  ORDEN.forEach(function (k) {
    var g = el('section', 'fct-grupo fct-grupo--' + k); g.id = 'sector-' + k; g.setAttribute('data-sector', k);
    var cab = el('button', 'fct-grupo__cab'); cab.type = 'button';
    cab.appendChild(el('span', 'fct-grupo__titulo', S.secs[k]));
    var n = el('span', 'fct-grupo__n'); cab.appendChild(n);
    var acc = el('span', 'fct-grupo__acc', S.ver); cab.appendChild(acc);
    var r = el('div', 'fct-rejilla');
    g.appendChild(cab); g.appendChild(r);
    cab.addEventListener('click', function () { abreGrupo(k, !g.classList.contains('abierto')); });
    grupos[k] = { g: g, r: r, n: n, acc: acc, total: 0 };
  });
  var usadas = {};
  var dialogos = {};
  cursos.forEach(function (art) {
    var id = art.id, cat = art.getAttribute('data-cat') || '';
    usadas[cat] = true;
    var img = art.querySelector('.fg-curso__img img');
    var card = el('article', cat === 'ubuntu' ? 'fct fct--ubuntu' : 'fct');
    card.setAttribute('data-cat', cat);
    var marco = el('button', 'fct__img'); marco.type = 'button'; marco.setAttribute('aria-label', T.mas);
    if (img) {
      var src = img.currentSrc || img.src;
      var f1 = el('img', 'fct__fondo'); f1.src = src; f1.alt = ''; f1.loading = 'lazy';
      var f2 = el('img', 'fct__foto'); f2.src = src; f2.alt = img.alt || ''; f2.loading = 'lazy';
      marco.appendChild(f1); marco.appendChild(f2);
    }
    card.appendChild(marco);
    if (cat && T.cats[cat]) card.appendChild(el('span', 'fct__cat fct__cat--' + cat, T.cats[cat]));
    var h = art.querySelector('h2');
    card.appendChild(el('h3', 'fct__titulo', h ? h.textContent : ''));
    var chips = (art.getAttribute('data-chips') || '').split('|').filter(Boolean);
    if (chips.length) { var c = el('div', 'fct__chips'); chips.forEach(function (x) { c.appendChild(el('span', 'fct__chip', x)); }); card.appendChild(c); }
    var meta = el('ul', 'fct__meta');
    if (art.getAttribute('data-cuando')) meta.appendChild(el('li', null, '📅 ' + art.getAttribute('data-cuando')));
    if (art.getAttribute('data-lugar')) meta.appendChild(el('li', null, '📍 ' + art.getAttribute('data-lugar')));
    card.appendChild(meta);
    var pie = el('div', 'fct__pie');
    pie.appendChild(el('span', 'fct__org', art.getAttribute('data-org') || ''));
    if (art.getAttribute('data-gratis') === '1') pie.appendChild(el('span', 'fct__precio', T.gratis));
    card.appendChild(pie);
    var btn = el('button', 'fct__boton', T.mas + (document.documentElement.dir === 'rtl' ? ' ←' : ' →')); btn.type = 'button';
    card.appendChild(btn);

    var dlg = el('dialog', 'fct-dialogo');
    var x = el('button', 'fct-dialogo__cerrar', '×'); x.type = 'button'; x.setAttribute('aria-label', T.cerrar);
    x.addEventListener('click', function () { dlg.close(); });
    dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener('close', function () { if (location.hash === '#' + id) history.replaceState(null, '', location.pathname + location.search); });
    dlg.appendChild(x);
    art.parentNode.insertBefore(card, art);
    dlg.appendChild(art);
    document.body.appendChild(dlg);
    dialogos[id] = dlg;
    function abrir() { dlg.showModal(); dlg.scrollTop = 0; history.replaceState(null, '', '#' + id); }
    marco.addEventListener('click', abrir); btn.addEventListener('click', abrir);
    card.setAttribute('data-texto', (card.textContent + ' ' + art.textContent).toLowerCase());
    var sk = art.getAttribute('data-sector') || 'destacados'; if (!grupos[sk]) sk = 'destacados';
    card.setAttribute('data-sector', sk);
    grupos[sk].r.appendChild(card); grupos[sk].total++;
  });

  function sinTildes(x) { return x.toLowerCase().normalize ? x.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '') : x.toLowerCase(); }
  function etiqueta(n) { return n + ' ' + (n === 1 ? S.curso : S.cursos); }
  function abreGrupo(k, abrir) {
    var o = grupos[k]; o.g.classList.toggle('abierto', abrir); o.acc.textContent = abrir ? S.ocultar : S.ver;
  }
  ORDEN.forEach(function (k) { var o = grupos[k]; o.n.textContent = etiqueta(o.total); if (o.total) bloques.appendChild(o.g); });
  abreGrupo('destacados', true);
  sec.insertBefore(bloques, sec.firstChild);

  // Buscador y menú por sectores
  var barra = el('div', 'fct-filtros');
  barra.appendChild(el('h2', 'fct-filtros__titulo', S.titulo));
  barra.appendChild(el('p', 'fct-filtros__ayuda', S.ayuda));
  var q = el('input', 'fct-filtros__buscar'); q.type = 'search'; q.placeholder = T.buscar; q.setAttribute('aria-label', T.buscar);
  barra.appendChild(q);
  var menu = el('div', 'fct-filtros__menu');
  var actual = '';
  var botones = [];
  [''].concat(ORDEN.filter(function (k) { return grupos[k].total; })).forEach(function (k) {
    var b = el('button', 'fct-filtros__btn', k ? S.secs[k] : T.todas); b.type = 'button';
    if (k) b.appendChild(el('span', 'fct-filtros__n', String(grupos[k].total)));
    b.setAttribute('aria-pressed', k === '' ? 'true' : 'false');
    b.addEventListener('click', function () {
      actual = k; q.value = '';
      botones.forEach(function (o) { o.setAttribute('aria-pressed', o === b ? 'true' : 'false'); });
      filtra();
      if (k) grupos[k].g.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    botones.push(b); menu.appendChild(b);
  });
  barra.appendChild(menu);
  var vacio = el('p', 'fct-vacio', T.vacio); vacio.hidden = true;
  sec.insertBefore(barra, bloques);
  sec.insertBefore(vacio, bloques.nextSibling);
  function filtra() {
    var t = sinTildes(q.value.trim()), total = 0;
    ORDEN.forEach(function (k) {
      var o = grupos[k], n = 0;
      [].forEach.call(o.r.children, function (c) {
        var ok = !t || sinTildes(c.getAttribute('data-texto')).indexOf(t) > -1;
        c.hidden = !ok; if (ok) n++;
      });
      var visible = o.total && (actual ? k === actual : true) && n > 0;
      o.g.hidden = !visible;
      o.n.textContent = etiqueta(t ? n : o.total);
      if (visible) total += n;
      abreGrupo(k, visible && (!!t || !!actual || k === 'destacados'));
    });
    vacio.hidden = total > 0;
  }
  q.addEventListener('input', function () {
    if (q.value.trim() && actual) { actual = ''; botones.forEach(function (o, i) { o.setAttribute('aria-pressed', i === 0 ? 'true' : 'false'); }); }
    filtra();
  });

  // Enlaces compartidos (#id) abren la ficha
  function porHash() { var id = decodeURIComponent(location.hash.slice(1)); if (dialogos[id] && !dialogos[id].open) dialogos[id].showModal(); else if (id.indexOf('sector-') === 0 && grupos[id.slice(7)]) { abreGrupo(id.slice(7), true); grupos[id.slice(7)].g.scrollIntoView(); } }
  porHash(); window.addEventListener('hashchange', porHash);
  document.documentElement.classList.add('fct-activo');
})();
