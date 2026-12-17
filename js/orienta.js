/* ===========================================================
   UBUNTU TE ORIENTA — guía de orientación de Ubuntu Canarias
   Un solo archivo (estilos incluidos). Sin IA, sin cookies, sin
   servidores externos y sin guardar nada de la persona que lo usa.
   Idioma: el de la página (<html lang>), con selector propio.
   =========================================================== */
(function () {
  "use strict";
  if (window.__ubuntuOrienta) return;
  window.__ubuntuOrienta = true;

  var LANGS = ["es", "en", "fr", "ar", "pt"];
  var NOMBRES = { es: "Español", en: "English", fr: "Français", ar: "العربية", pt: "Português" };

  /* ---------- Raíz del sitio, a partir de la ruta de este script ---------- */
  var scriptEl = document.currentScript || (function () {
    var s = document.querySelectorAll("script[src*='orienta.js']");
    return s[s.length - 1];
  })();
  var RAIZ = scriptEl ? new URL("../", scriptEl.src).href : "/";

  function idiomaPagina() {
    var l = (document.documentElement.getAttribute("lang") || "es").slice(0, 2).toLowerCase();
    return LANGS.indexOf(l) >= 0 ? l : "es";
  }
  function url(pagina, lang) {
    return RAIZ + (lang === "es" ? "" : lang + "/") + pagina + ".html";
  }

  var ICONO = RAIZ + "img/orienta-icono.webp";
  var CABECERA = RAIZ + "img/orienta-cabecera.webp";
  var MASC = (function () {
    var f = (location.pathname.split("/").pop() || "index").replace(/\.html$/, "") || "index";
    if (/^(aviso-legal|privacidad|cookies|404|gracias|acceso-ofertas)$/.test(f)) return null;
    if (f === "index" || f === "que-hacemos") return "chico";
    if (f === "quienes-somos" || f === "participa") return "latina";
    if (f === "recursos") return "lagarto";
    if (f === "publicaciones") return "manita";
    if (f === "voces-del-mundo") return "chica";
    if (/^(testimonio|equipo|mujeres|que-hacemos-mujeres)/.test(f)) return "chica";
    if (/^(historias|blog-(duelo|racismo|doble-conciencia|biculturalidad|culpa|cuando-|ya-no-vivo|migrar-no|nadie|lo-que-no|por-que-nos|cuanto-cuesta|futuro))/.test(f)) return "lagarto";
    if (/^(recurso|recursos|acompanamiento|enlaces|ayuda|transparencia|blog-(empadronamiento|renovar|antes-de|trabajar-sin|nacionalidad|regulariza|reagrupacion|abogado|aceptados|perder-trabajo|certificado|homologacion|acreditacion|conductores|gecco))/.test(f)) return "chico";
    return "manita";
  })();
  var IMG_BUSTO = MASC ? RAIZ + "img/orienta-busto-" + MASC + ".webp" : "";
  var IMG_CAB = CABECERA;
  var WHATSAPP_GENERAL = "https://chat.whatsapp.com/DXUYYEGMAA5GMh3wPLR7n9";
  var WHATSAPP_ESPANOL = "https://chat.whatsapp.com/GgtEJeDGXblHvXnwo03XpI";
  var CORREO = "mailto:info@ubuntucanarias.org";

  /* ---------- Textos de la interfaz ---------- */
  var T = {
    es: {
      boton: "Ubuntu te orienta", abrir: "Abrir la guía de orientación", cerrar: "Cerrar",
      titulo: "Ubuntu te orienta", sub: "Guía de orientación",
      hola: "Hola, soy la guía de Ubuntu Canarias. Te ayudo a encontrar información y recursos.",
      pregunta: "¿En qué necesitas ayuda?", idioma: "Idioma", volver: "← Volver", inicio: "Inicio",
      otra: "¿Necesitas algo más?", privacidad: "No escribas aquí tu pasaporte, NIE ni otros documentos personales. Esta guía no guarda nada.",
      abreNueva: "se abre en otra pestaña",
      ilustr: "Imagen ilustrativa",
      botonSub: "¿En qué te ayudamos?",
      franjaTit: "¿No sabes por dónde empezar?",
      franjaTxt: "Empleo, papeles, formación, español… te llevamos a la página que te sirve.",
      minim: "Reducir a un círculo", maxim: "Mostrar el cartel completo", franjaBtn: "Abrir la guía"
    },
    en: {
      boton: "Ubuntu guides you", abrir: "Open the guidance assistant", cerrar: "Close",
      titulo: "Ubuntu guides you", sub: "Orientation guide",
      hola: "Hello, I am the Ubuntu Canarias guide. I can help you find information and resources.",
      pregunta: "What do you need help with?", idioma: "Language", volver: "← Back", inicio: "Home",
      otra: "Do you need anything else?", privacidad: "Do not share your passport, NIE or other personal documents here. This guide stores nothing.",
      abreNueva: "opens in a new tab",
      ilustr: "Illustrative image",
      botonSub: "How can we help?",
      franjaTit: "Not sure where to start?",
      franjaTxt: "Jobs, paperwork, training, Spanish… we will take you to the page that helps.",
      minim: "Shrink to a circle", maxim: "Show the full banner", franjaBtn: "Open the guide"
    },
    fr: {
      boton: "Ubuntu vous oriente", abrir: "Ouvrir le guide d'orientation", cerrar: "Fermer",
      titulo: "Ubuntu vous oriente", sub: "Guide d'orientation",
      hola: "Bonjour, je suis le guide d'Ubuntu Canarias. Je vous aide à trouver des informations et des ressources.",
      pregunta: "De quoi avez-vous besoin ?", idioma: "Langue", volver: "← Retour", inicio: "Accueil",
      otra: "Avez-vous besoin d'autre chose ?", privacidad: "N'écrivez pas ici votre passeport, NIE ou d'autres documents personnels. Ce guide ne conserve rien.",
      abreNueva: "s'ouvre dans un nouvel onglet",
      ilustr: "Image illustrative",
      botonSub: "Comment vous aider ?",
      franjaTit: "Vous ne savez pas par où commencer ?",
      franjaTxt: "Emploi, papiers, formation, espagnol… nous vous orientons vers la bonne page.",
      minim: "Réduire en cercle", maxim: "Afficher le bandeau complet", franjaBtn: "Ouvrir le guide"
    },
    ar: {
      boton: "أوبونتو يرشدك", abrir: "فتح دليل التوجيه", cerrar: "إغلاق",
      titulo: "أوبونتو يرشدك", sub: "دليل التوجيه",
      hola: "مرحبًا، أنا دليل أوبونتو كناريا. أساعدك في العثور على المعلومات والموارد.",
      pregunta: "ما الذي تحتاج إليه؟", idioma: "اللغة", volver: "رجوع →", inicio: "الرئيسية",
      otra: "هل تحتاج إلى شيء آخر؟", privacidad: "لا تكتب هنا رقم جواز السفر أو NIE أو أي وثائق شخصية. هذا الدليل لا يحفظ أي شيء.",
      abreNueva: "يفتح في علامة تبويب جديدة",
      ilustr: "صورة توضيحية",
      botonSub: "كيف نساعدك؟",
      franjaTit: "لا تعرف من أين تبدأ؟",
      franjaTxt: "عمل، أوراق، تكوين، إسبانية… نوجّهك إلى الصفحة المناسبة.",
      minim: "تصغير إلى دائرة", maxim: "إظهار اللافتة كاملة", franjaBtn: "افتح الدليل"
    },
    pt: {
      boton: "Ubuntu orienta-o", abrir: "Abrir o guia de orientação", cerrar: "Fechar",
      titulo: "Ubuntu orienta-o", sub: "Guia de orientação",
      hola: "Olá, sou o guia da Ubuntu Canarias. Ajudo-o a encontrar informação e recursos.",
      pregunta: "Do que precisa?", idioma: "Idioma", volver: "← Voltar", inicio: "Início",
      otra: "Precisa de mais alguma coisa?", privacidad: "Não escreva aqui o passaporte, o NIE nem outros documentos pessoais. Este guia não guarda nada.",
      abreNueva: "abre num novo separador",
      ilustr: "Imagem ilustrativa",
      botonSub: "Como podemos ajudar?",
      franjaTit: "Não sabe por onde começar?",
      franjaTxt: "Emprego, documentos, formação, espanhol… levamos você à página que ajuda.",
      minim: "Reduzir a um círculo", maxim: "Mostrar o cartaz completo", franjaBtn: "Abrir o guia"
    }
  };

  /* ---------- Etiquetas de enlaces (por página) ---------- */
  var L = {
    "empleo-semanal": {
      es: "Ofertas de empleo de la semana", en: "This week's job offers", fr: "Offres d'emploi de la semaine",
      ar: "عروض العمل لهذا الأسبوع", pt: "Ofertas de emprego da semana" },
    "recurso-guia-empleo-gran-canaria": {
      es: "Dónde buscar trabajo en Gran Canaria", en: "Where to look for work in Gran Canaria", fr: "Où chercher du travail à Grande Canarie",
      ar: "أين تبحث عن عمل في غران كناريا", pt: "Onde procurar trabalho em Gran Canaria" },
    "blog-como-hacer-cv": {
      es: "Cómo hacer tu currículum", en: "How to write your CV", fr: "Comment faire votre CV",
      ar: "كيف تكتب سيرتك الذاتية", pt: "Como fazer o seu currículo" },
    "blog-entrevista-trabajo": {
      es: "Preparar una entrevista de trabajo", en: "Prepare for a job interview", fr: "Préparer un entretien d'embauche",
      ar: "التحضير لمقابلة عمل", pt: "Preparar uma entrevista de emprego" },
    "blog-antes-de-aceptar-trabajo": {
      es: "Antes de aceptar un trabajo: qué comprobar", en: "Before accepting a job: what to check", fr: "Avant d'accepter un travail : quoi vérifier",
      ar: "قبل قبول عمل: ما الذي يجب التحقق منه", pt: "Antes de aceitar um trabalho: o que verificar" },
    "blog-trabajar-sin-contrato-sin-alta": {
      es: "Si trabajas sin contrato o sin alta", en: "If you work without a contract", fr: "Si vous travaillez sans contrat",
      ar: "إذا كنت تعمل بدون عقد", pt: "Se trabalha sem contrato" },
    "recurso-dudas-extranjeria": {
      es: "Dudas frecuentes sobre extranjería", en: "Frequently asked questions on immigration", fr: "Questions fréquentes sur l'immigration",
      ar: "أسئلة شائعة حول شؤون الأجانب", pt: "Dúvidas frequentes sobre imigração" },
    "recurso-claves-derechos-regularizacion": {
      es: "Regularización: claves y derechos", en: "Regularisation: key points and rights", fr: "Régularisation : points clés et droits",
      ar: "التسوية: أهم النقاط والحقوق", pt: "Regularização: pontos-chave e direitos" },
    "blog-empadronamiento": {
      es: "Empadronarse en Canarias", en: "Registering at the town hall (empadronamiento)", fr: "S'inscrire à la mairie (empadronamiento)",
      ar: "التسجيل في البلدية (empadronamiento)", pt: "Recenseamento na câmara (empadronamiento)" },
    "blog-renovar-residencia-espana": {
      es: "Renovar la residencia en España", en: "Renewing your residence permit in Spain", fr: "Renouveler son titre de séjour en Espagne",
      ar: "تجديد الإقامة في إسبانيا", pt: "Renovar a residência em Espanha" },
    "acompanamiento-tramites": {
      es: "Acompañamiento en trámites administrativos", en: "Support with administrative procedures", fr: "Accompagnement dans les démarches administratives",
      ar: "المرافقة في الإجراءات الإدارية", pt: "Acompanhamento em trâmites administrativos" },
    "formacion-gratuita": {
      es: "Cursos y formación gratuita en Gran Canaria", en: "Free courses and training in Gran Canaria", fr: "Cours et formations gratuits à Grande Canarie",
      ar: "دورات وتكوين مجاني في غران كناريا", pt: "Cursos e formação gratuita em Gran Canaria" },
    "formacion-digital-cibervoluntarios": {
      es: "Talleres digitales gratuitos con Cibervoluntarios", en: "Free digital workshops with Cibervoluntarios", fr: "Ateliers numériques gratuits avec Cibervoluntarios",
      ar: "ورش رقمية مجانية مع Cibervoluntarios", pt: "Workshops digitais gratuitos com Cibervoluntarios" },
    "recurso-practica-espanol-gratis-google": {
      es: "Practicar español gratis en la web", en: "Practise Spanish for free online", fr: "Pratiquer l'espagnol gratuitement en ligne",
      ar: "تدرّب على الإسبانية مجانًا عبر الإنترنت", pt: "Praticar espanhol gratuitamente online" },
    "recursos": {
      es: "Todos los recursos de la web", en: "All resources on the website", fr: "Toutes les ressources du site",
      ar: "جميع الموارد في الموقع", pt: "Todos os recursos do site" },
    "recurso-primeros-pasos-recien-llegados": {
      es: "Primeros pasos al llegar a Gran Canaria", en: "First steps after arriving in Gran Canaria", fr: "Premières démarches à l'arrivée à Grande Canarie",
      ar: "الخطوات الأولى عند الوصول إلى غران كناريا", pt: "Primeiros passos ao chegar a Gran Canaria" },
    "recurso-guia-sanitaria": {
      es: "Guía sanitaria para personas migrantes", en: "Health guide for migrants", fr: "Guide de santé pour les personnes migrantes",
      ar: "دليل الصحة للمهاجرين", pt: "Guia de saúde para migrantes" },
    "recurso-vivienda-empleo-gran-canaria": {
      es: "Vivienda, empleo y exclusión social", en: "Housing, work and social exclusion", fr: "Logement, emploi et exclusion sociale",
      ar: "السكن والعمل والإقصاء الاجتماعي", pt: "Habitação, emprego e exclusão social" },
    "recurso-entidades-ayuda-gran-canaria": {
      es: "Directorio de entidades que ayudan", en: "Directory of organisations that can help", fr: "Annuaire des organismes d'aide",
      ar: "دليل الجهات التي تقدم المساعدة", pt: "Diretório de entidades de apoio" },
    "tablon-anuncios": {
      es: "Tablón de anuncios", en: "Notice board", fr: "Tableau d'annonces",
      ar: "لوحة الإعلانات", pt: "Quadro de anúncios" },
    "conoce-a-los-ubuntu": {
      es: "Conoce a los Ubuntu", en: "Meet the Ubuntu family", fr: "Faites connaissance avec les Ubuntu",
      ar: "تعرّف على أسرة أوبونتو", pt: "Conheça os Ubuntu" },
    "contacto": {
      es: "Página de contacto", en: "Contact page", fr: "Page de contact",
      ar: "صفحة التواصل", pt: "Página de contacto" },
    "_wa_espanol": {
      es: "Grupo de WhatsApp «Español cada día con Ubuntu»", en: "WhatsApp group “Español cada día con Ubuntu”", fr: "Groupe WhatsApp « Español cada día con Ubuntu »",
      ar: "مجموعة واتساب «Español cada día con Ubuntu»", pt: "Grupo de WhatsApp «Español cada día con Ubuntu»" },
    "_wa_general": {
      es: "Grupo de WhatsApp de empleo, formación e información", en: "WhatsApp group for jobs, training and information", fr: "Groupe WhatsApp emploi, formation et information",
      ar: "مجموعة واتساب للعمل والتكوين والمعلومات", pt: "Grupo de WhatsApp de emprego, formação e informação" },
    "_correo": {
      es: "Escribir a info@ubuntucanarias.org", en: "Write to info@ubuntucanarias.org", fr: "Écrire à info@ubuntucanarias.org",
      ar: "راسل info@ubuntucanarias.org", pt: "Escrever para info@ubuntucanarias.org" }
  };

  /* ---------- Temas ---------- */
  var TEMAS = [
    { id: "empleo",
      etiqueta: { es: "Buscar empleo", en: "Find a job", fr: "Chercher un emploi", ar: "البحث عن عمل", pt: "Procurar emprego" },
      icono: "briefcase",
      texto: {
        es: "Estas páginas te sirven para buscar trabajo en Gran Canaria. Ubuntu reúne ofertas, pero no interviene en la selección. Comprueba que la oferta sigue abierta y nunca pagues por un trabajo.",
        en: "These pages help you look for work in Gran Canaria. Ubuntu collects job offers but does not take part in hiring. Check that an offer is still open, and never pay for a job.",
        fr: "Ces pages vous aident à chercher du travail à Grande Canarie. Ubuntu rassemble des offres mais n'intervient pas dans la sélection. Vérifiez que l'offre est toujours ouverte et ne payez jamais pour obtenir un travail.",
        ar: "تساعدك هذه الصفحات في البحث عن عمل في غران كناريا. تجمع أوبونتو العروض لكنها لا تتدخل في الاختيار. تأكد أن العرض ما زال مفتوحًا ولا تدفع أبدًا مقابل الحصول على عمل.",
        pt: "Estas páginas ajudam a procurar trabalho em Gran Canaria. A Ubuntu reúne ofertas, mas não intervém na seleção. Confirme que a oferta continua aberta e nunca pague por um emprego." },
      enlaces: ["empleo-semanal", "recurso-guia-empleo-gran-canaria", "blog-como-hacer-cv", "blog-entrevista-trabajo", "blog-antes-de-aceptar-trabajo", "blog-trabajar-sin-contrato-sin-alta"] },
    { id: "extranjeria",
      etiqueta: { es: "Extranjería y documentación", en: "Immigration and documents", fr: "Immigration et papiers", ar: "الأجانب والوثائق", pt: "Imigração e documentação" },
      icono: "doc",
      texto: {
        es: "Aquí tienes información general sobre extranjería, empadronamiento y trámites. No sustituye el asesoramiento de un abogado ni de una entidad especializada: para tu caso concreto, consulta con una persona profesional.",
        en: "Here is general information about immigration rules, registration at the town hall (empadronamiento) and paperwork. It does not replace advice from a lawyer or a specialised organisation: for your own case, ask a professional.",
        fr: "Voici des informations générales sur l'immigration, l'inscription à la mairie (empadronamiento) et les démarches. Elles ne remplacent pas les conseils d'un avocat ou d'une association spécialisée : pour votre cas, consultez un professionnel.",
        ar: "هنا معلومات عامة عن شؤون الأجانب والتسجيل في البلدية (empadronamiento) والإجراءات. لا تغني عن استشارة محامٍ أو جمعية متخصصة: لحالتك الخاصة استشر مختصًا.",
        pt: "Aqui tem informação geral sobre imigração, recenseamento na câmara (empadronamiento) e trâmites. Não substitui o aconselhamento de um advogado ou de uma entidade especializada: para o seu caso, consulte um profissional." },
      enlaces: ["recurso-dudas-extranjeria", "recurso-claves-derechos-regularizacion", "blog-empadronamiento", "blog-renovar-residencia-espana", "acompanamiento-tramites"] },
    { id: "formacion",
      etiqueta: { es: "Cursos y formación", en: "Courses and training", fr: "Cours et formation", ar: "الدورات والتكوين", pt: "Cursos e formação" },
      icono: "cap",
      texto: {
        es: "Cursos gratuitos y talleres para aprender y mejorar tus oportunidades. La página tiene buscador y cada curso indica fechas, requisitos y contacto.",
        en: "Free courses and workshops. The page has a search box, and each course lists dates, requirements and contact details.",
        fr: "Cours et ateliers gratuits. La page propose une recherche et chaque cours indique dates, conditions et contact.",
        ar: "دورات وورش مجانية. في الصفحة محرك بحث، وكل دورة تذكر التواريخ والشروط وطريقة التواصل.",
        pt: "Cursos e workshops gratuitos. A página tem pesquisa e cada curso indica datas, requisitos e contacto." },
      enlaces: ["formacion-gratuita", "formacion-digital-cibervoluntarios"] },
    { id: "espanol",
      etiqueta: { es: "Aprender español", en: "Learn Spanish", fr: "Apprendre l'espagnol", ar: "تعلّم الإسبانية", pt: "Aprender espanhol" },
      icono: "chat",
      texto: {
        es: "Para practicar español hay un recurso gratuito en la web y un grupo de WhatsApp donde practicar cada día.",
        en: "To practise Spanish there is a free resource on the website and a WhatsApp group to practise every day.",
        fr: "Pour pratiquer l'espagnol, il y a une ressource gratuite sur le site et un groupe WhatsApp pour s'exercer chaque jour.",
        ar: "لممارسة الإسبانية هناك مورد مجاني على الموقع ومجموعة واتساب للتدرّب كل يوم.",
        pt: "Para praticar espanhol há um recurso gratuito no site e um grupo de WhatsApp para praticar todos os dias." },
      enlaces: ["recurso-practica-espanol-gratis-google", { ext: WHATSAPP_ESPANOL, clave: "_wa_espanol" }] },
    { id: "social",
      etiqueta: { es: "Recursos sociales", en: "Social resources", fr: "Ressources sociales", ar: "موارد اجتماعية", pt: "Recursos sociais" },
      icono: "heart",
      texto: {
        es: "Recursos para los primeros pasos, la salud, la vivienda y entidades que pueden ayudarte en Gran Canaria.",
        en: "Resources for first steps, health, housing and organisations that can help you in Gran Canaria.",
        fr: "Ressources pour les premières démarches, la santé, le logement et les organismes qui peuvent vous aider à Grande Canarie.",
        ar: "موارد للخطوات الأولى والصحة والسكن وجهات يمكنها مساعدتك في غران كناريا.",
        pt: "Recursos para os primeiros passos, saúde, habitação e entidades que o podem ajudar em Gran Canaria." },
      enlaces: ["recurso-primeros-pasos-recien-llegados", "recurso-guia-sanitaria", "recurso-vivienda-empleo-gran-canaria", "recurso-entidades-ayuda-gran-canaria", "tablon-anuncios", "recursos"] },
    { id: "persona",
      etiqueta: { es: "Hablar con una persona", en: "Talk to a person", fr: "Parler à une personne", ar: "التحدث مع شخص", pt: "Falar com uma pessoa" },
      icono: "person",
      texto: {
        es: "Si necesitas hablar con alguien del equipo, escríbenos o entra en el grupo de WhatsApp.",
        en: "If you need to talk to someone on the team, write to us or join the WhatsApp group.",
        fr: "Si vous avez besoin de parler à quelqu'un de l'équipe, écrivez-nous ou rejoignez le groupe WhatsApp.",
        ar: "إذا احتجت إلى التحدث مع أحد أعضاء الفريق، راسلنا أو انضم إلى مجموعة واتساب.",
        pt: "Se precisar de falar com alguém da equipa, escreva-nos ou entre no grupo de WhatsApp." },
      enlaces: ["conoce-a-los-ubuntu", "contacto", { ext: CORREO, clave: "_correo", mail: true }, { ext: WHATSAPP_GENERAL, clave: "_wa_general" }] }
  ];

  var ICONOS = {
    briefcase: '<path d="M3 8h18v11H3zM8 8V6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18"/>',
    doc: '<path d="M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h7"/>',
    cap: '<path d="M2 9l10-5 10 5-10 5zM6 11.5V16c0 1.5 3 3 6 3s6-1.5 6-3v-4.5"/>',
    chat: '<path d="M4 5h16v11H9l-5 4z"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.800 2.700 2.800 15.300 0 18M12 3c-2.800 2.700-2.800 15.300 0 18"/>',
    heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.600-7 10-7 10z"/>',
    person: '<circle cx="12" cy="8" r="4"/><path d="M4 20c1-4 4-6 8-6s7 2 8 6"/>',
    ext: '<path d="M14 4h6v6M20 4l-9 9M18 14v6H4V6h6"/>',
    arrow: '<path d="M9 5l7 7-7 7"/>'
  };
  function svg(n) {
    return '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICONOS[n] + "</svg>";
  }
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; });
  }

  /* ---------- Estilos ---------- */
  var CSS = [
    ".uo-btn{position:fixed;right:22px;bottom:22px;z-index:997;display:flex;align-items:center;gap:10px;padding:6px 20px 6px 6px;border-radius:999px;background:var(--uo-bg);color:var(--uo-fg);font-family:var(--font-principal,Inter,sans-serif);text-align:start;border:2.5px solid var(--uo-borde);box-shadow:0 10px 28px rgba(13,44,79,.32),0 2px 6px rgba(13,44,79,.2);cursor:pointer;transition:transform .2s ease,right .25s ease,left .3s ease,bottom .3s ease,padding .25s ease,box-shadow .2s ease,background-color .35s ease,color .35s ease,border-color .35s ease}",
    ".uo-btn,.uo-btn[data-tema=sobre-claro]{--uo-bg:#123B69;--uo-fg:#fff;--uo-sub:#FFC20E;--uo-borde:#fff;--uo-aro:#FFC20E}",
    ".uo-btn[data-tema=sobre-oscuro]{--uo-bg:#fff;--uo-fg:#123B69;--uo-sub:#0F7676;--uo-borde:#FFC20E;--uo-aro:#138C8C}",
    ".uo-btn[data-tema=sobre-medio]{--uo-bg:#0D2C4F;--uo-fg:#fff;--uo-sub:#FFC20E;--uo-borde:#fff;--uo-aro:#FFC20E}",
    ".uo-btn:hover{transform:translateY(-3px);box-shadow:0 14px 32px rgba(18,59,105,.36),0 2px 6px rgba(18,59,105,.18)}",
    ".uo-btn__ic{width:42px;height:42px;border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center;flex-shrink:0;overflow:hidden;box-shadow:0 0 0 2.5px var(--uo-aro);transition:box-shadow .35s ease}",
    ".uo-btn__ic img{width:100%;height:100%;display:block;object-fit:cover}",
    ".uo-cab__av{width:44px;height:44px;border-radius:50%;background:#fff;flex-shrink:0;overflow:hidden;box-shadow:0 0 0 2px #FFC20E}",
    ".uo-cab__av img{width:100%;height:100%;display:block}",
    ".uo-btn__ic svg{width:23px;height:23px}",
    ".uo-btn__t{display:flex;flex-direction:column;gap:3px;max-width:240px;overflow:hidden;white-space:nowrap;transition:max-width .35s ease,opacity .25s ease}",
    ".uo-btn--compacto{padding:6px;gap:0}",
    ".uo-btn--compacto .uo-btn__t{max-width:0;opacity:0}",
    ".uo-btn--compacto:hover,.uo-btn--compacto:focus-visible{padding:8px 24px 8px 8px;gap:12px}",
    ".uo-btn--compacto:hover .uo-btn__t,.uo-btn--compacto:focus-visible .uo-btn__t{max-width:240px;opacity:1}",
    ".uo-btn--oculto,.uo-btn--oculto.uo-btn--compacto:hover,.uo-btn--oculto.uo-btn--compacto:focus-visible{padding:6px;gap:0;right:12px;bottom:14px;transform:none;opacity:1}.uo-btn--oculto .uo-btn__t,.uo-btn--oculto.uo-btn--compacto:hover .uo-btn__t{max-width:0;opacity:0}",
    ".uo-ancla--min{display:none!important}",
    ".uo-ancla{position:absolute;z-index:6;display:flex;align-items:flex-end;gap:4px;transform:translateX(-50%);pointer-events:none}",
    ".uo-ancla>*{pointer-events:auto}",
    ".uo-ancla .uo-btn{position:static;right:auto;bottom:auto;z-index:auto;transform:none;opacity:1}",
    ".uo-ancla .uo-btn:hover{transform:translateY(-2px)}",
    ".uo-ancla__m{width:62px;height:auto;cursor:pointer;display:block;filter:drop-shadow(0 4px 6px rgba(13,44,79,.28))}",
    ".uo-ancla--ico{position:absolute;z-index:61;transform:none}",
    ".uo-ancla--ico .uo-btn{padding:0;gap:0;border-width:2px;box-shadow:0 4px 12px rgba(13,44,79,.3)}",
    ".uo-ancla--ico .uo-btn__ic{box-shadow:none}",
    ".uo-ancla--ico .uo-btn:after{width:10px;height:10px;top:-2px;right:-2px;border-width:2px}",
    "@media(max-width:899px){.uo-ancla{display:none}}",
    ".uo-x{position:fixed;z-index:999;width:22px;height:22px;border-radius:50%;border:1.5px solid #123B69;background:#fff;color:#123B69;display:flex;align-items:center;justify-content:center;padding:0;cursor:pointer;box-shadow:0 2px 6px rgba(13,44,79,.3);opacity:.92;transition:opacity .2s}",
    ".uo-fuera{opacity:0!important;pointer-events:none!important}",
    ".uo-arrastrando{transition:none!important;cursor:grabbing!important}",
    ".uo-min-on .uo-ancla{display:none!important}",
    ".uo-btn,.uo-masc{-webkit-user-select:none;user-select:none}",
    ".uo-ancla__p{position:relative;display:block}",
    ".uo-ax{position:absolute;left:-8px;top:-9px;width:22px;height:22px;border-radius:50%;border:1.5px solid #123B69;background:#fff;color:#123B69;display:flex;align-items:center;justify-content:center;padding:0;cursor:pointer;box-shadow:0 2px 6px rgba(13,44,79,.3);z-index:2}",
    ".uo-ax:hover{background:#FFC20E}",
    ".uo-x:hover{opacity:1;background:#FFC20E}",
    "@media(max-width:560px){.uo-x{width:28px;height:28px}}",
    ".uo-masc{position:fixed;right:12px;bottom:22px;width:70px;height:auto;z-index:996;cursor:pointer;filter:drop-shadow(0 5px 8px rgba(13,44,79,.3));transition:transform .35s ease,opacity .3s ease,left .3s ease,bottom .3s ease}",
    ".uo-masc--off{transform:translateX(130%);opacity:0;pointer-events:none}",
    ".uo-btn--masc{right:90px}",
    ".uo-franja{position:relative;box-sizing:border-box;width:calc(100% - 32px);max-width:1100px;margin:34px auto 26px;padding:12px 22px 12px 150px;border-radius:18px;background:#E5F3F2;border:1.5px solid rgba(19,140,140,.25);display:flex;align-items:center;justify-content:space-between;gap:16px;min-height:78px;font-family:var(--font-principal,Inter,sans-serif)}",
    ".uo-franja[dir=rtl]{padding:12px 150px 12px 22px}",
    ".uo-franja img{position:absolute;inset-inline-start:26px;bottom:0;height:98px;width:auto}",
    ".uo-franja b{display:block;color:#123B69;font-size:18px;line-height:1.25}",
    ".uo-franja span{display:block;color:#374151;font-size:14.5px;margin-top:2px;line-height:1.4}",
    ".uo-franja button{background:#123B69;color:#fff;font:700 15px/1 var(--font-principal,Inter,sans-serif);border:0;padding:12px 20px;border-radius:999px;cursor:pointer;display:inline-flex;align-items:center;gap:9px;white-space:nowrap}",
    ".uo-franja button:before{content:\"\";width:14px;height:14px;border-radius:50%;background:#FFC20E}",
    ".uo-franja button:hover{background:#0D2C4F}.uo-franja button:focus-visible{outline:3px solid #FFC20E;outline-offset:2px}",
    ".uo-franja--sin,.uo-franja--sin[dir=rtl]{padding:14px 22px!important;margin:34px auto 26px!important}",
    "@media(max-width:700px){.uo-franja--sin,.uo-franja--sin[dir=rtl]{margin:34px 16px 24px!important;width:auto}.uo-franja,.uo-franja[dir=rtl]{width:auto;margin:80px 16px 24px;padding:84px 18px 18px;flex-direction:column;align-items:stretch;text-align:center}.uo-franja img{inset-inline-start:50%;transform:translateX(-50%);bottom:auto;top:-62px;height:130px}.uo-franja[dir=rtl] img{transform:translateX(50%)}.uo-franja button{justify-content:center}}",
    ".uo-mascg{position:fixed;z-index:999;height:190px;width:auto;pointer-events:none;filter:drop-shadow(0 6px 8px rgba(13,44,79,.3));opacity:0;transform:translate(-50%,24px);transition:opacity .3s ease,transform .45s cubic-bezier(.2,.9,.3,1.2)}",
    ".uo-mascg--on{opacity:1;transform:translate(-50%,0)}",
    ".uo-panel--masc{height:min(640px,calc(100vh - 250px))!important}",
    "@media(max-width:560px){.uo-mascg{display:none}.uo-panel--masc{height:100dvh!important}}",
    ".uo-btn.uo-btn--masc.uo-btn--oculto{right:12px}",
    "",
    "@media(max-width:560px){.uo-masc{width:60px;right:8px;bottom:14px}.uo-btn.uo-btn--masc{right:76px;bottom:14px}.uo-btn.uo-btn--masc.uo-btn--oculto{right:12px}.uo-mascg{display:none!important}}",
    ".uo-btn--oculto:hover{transform:translateY(-2px)}",
    "[dir=rtl] .uo-btn__t{text-align:right}",
    ".uo-btn__t b{font-size:16px;font-weight:800;line-height:1.1;letter-spacing:.005em}",
    ".uo-btn__t small{font-size:13px;font-weight:800;line-height:1.1;color:var(--uo-sub)}",
    ".uo-btn:after{content:\"\";position:absolute;top:3px;right:6px;width:11px;height:11px;border-radius:50%;background:#FFC20E;border:2px solid var(--uo-borde);animation:uo-pulso 2.4s ease-out infinite}",
    "[dir=rtl] .uo-btn:after,html[dir=rtl] .uo-btn:after{right:auto;left:6px}",
    "@keyframes uo-pulso{0%{box-shadow:0 0 0 0 rgba(229,178,65,.6)}70%,100%{box-shadow:0 0 0 10px rgba(229,178,65,0)}}",
    ".uo-panel{position:fixed;right:20px;bottom:20px;z-index:1000;width:384px;max-width:calc(100vw - 24px);height:min(640px,calc(100vh - 40px));height:min(640px,calc(100dvh - 40px));display:flex;flex-direction:column;background:#fff;border-radius:24px;box-shadow:0 20px 48px rgba(18,59,105,.28);overflow:hidden;font-family:var(--font-principal,Inter,sans-serif);color:#374151;opacity:0;visibility:hidden;transform:translateY(16px) scale(.98);transform-origin:bottom right;transition:opacity .2s ease,transform .2s ease,visibility .2s}",
    ".uo-panel[data-abierto=true]{opacity:1;visibility:visible;transform:none}",
    ".uo-cab{background:linear-gradient(120deg,#123B69 0%,#17607F 60%,#138C8C 100%);color:#fff;padding:16px 18px;display:flex;align-items:center;gap:12px;border-bottom:4px solid #FFC20E}",
    ".uo-cab__txt{flex:1;min-width:0}",
    ".uo-cab__tit{font-size:17px;font-weight:800;line-height:1.2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
    ".uo-cab__sub{font-size:12.5px;color:#ffffffb3;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
    ".uo-lang{position:relative;display:flex;align-items:center;gap:5px;height:34px;padding:0 11px;border-radius:999px;background:#ffffff1f;border:1px solid #ffffff55;color:#fff;font:700 12.5px var(--font-principal,Inter,sans-serif);letter-spacing:.04em;flex-shrink:0}",
    ".uo-lang:hover{background:#ffffff38}",
    ".uo-lang svg{width:15px;height:15px}",
    ".uo-lang select{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer;font-size:16px;color:#123B69}",
    ".uo-lang:focus-within{outline:3px solid #FFC20E;outline-offset:2px}",
    ".uo-cerrar{width:34px;height:34px;border-radius:50%;background:#ffffff1f;color:#fff;border:0;cursor:pointer;display:flex;align-items:center;justify-content:center;flex-shrink:0}",
    ".uo-cerrar:hover{background:#ffffff40}",
    ".uo-cuerpo{flex:1;overflow-y:auto;padding:18px;background:#F7F9FB;display:flex;flex-direction:column;gap:12px}",
    ".uo-banner{position:relative;margin:-18px -18px 8px;flex-shrink:0;background:transparent;line-height:0}",
    ".uo-banner img{width:100%;height:auto;object-fit:contain;display:block}",
    ".uo-banner span{display:block;text-align:end;line-height:1.2;font-size:10.5px;font-weight:600;color:#6B7280;padding:3px 12px 0}",
    ".uo-banner+.uo-msg{margin-top:0;position:relative}",
    "@keyframes uo-sube{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}",
    ".uo-opciones>*,.uo-enlaces>*{opacity:0;animation:uo-sube .35s ease forwards}",
    ".uo-opciones>:nth-child(2),.uo-enlaces>:nth-child(2){animation-delay:.05s}.uo-opciones>:nth-child(3),.uo-enlaces>:nth-child(3){animation-delay:.1s}.uo-opciones>:nth-child(4),.uo-enlaces>:nth-child(4){animation-delay:.15s}.uo-opciones>:nth-child(5),.uo-enlaces>:nth-child(5){animation-delay:.2s}.uo-opciones>:nth-child(6),.uo-enlaces>:nth-child(6){animation-delay:.25s}.uo-enlaces>:nth-child(7){animation-delay:.3s}",
    ".uo-msg{max-width:92%;padding:12px 14px;border-radius:16px;font-size:14.5px;line-height:1.55}",
    ".uo-msg--bot{background:#fff;border:1px solid #E5E9EF;border-top-left-radius:4px;align-self:flex-start}",
    ".uo-msg--yo{background:linear-gradient(120deg,#123B69,#17607F);color:#fff;border-top-right-radius:4px;align-self:flex-end}",
    ".uo-opciones,.uo-enlaces{display:flex;flex-direction:column;gap:8px}",
    ".uo-op,.uo-enl{display:flex;align-items:center;gap:12px;width:100%;text-align:start;padding:10px 14px;border-radius:999px;background:#fff;border:1.5px solid #E5E9EF;color:#123B69;font:600 14.5px/1.3 var(--font-principal,Inter,sans-serif);cursor:pointer;text-decoration:none;transition:border-color .15s ease,background .15s ease,transform .15s ease}",
    ".uo-op:hover,.uo-enl:hover{border-color:#138C8C;background:#E5F3F2;transform:translateY(-1px)}",
    ".uo-op__ic{width:38px;height:38px;border-radius:50%;display:flex;align-items:center;justify-content:center;flex-shrink:0;background:#E5F3F2;color:#138C8C}",
    ".uo-op:nth-child(even) .uo-op__ic{background:#FBF3E3;color:#5C3D10}",
    ".uo-op:nth-child(3n) .uo-op__ic{background:#E7EDF6;color:#123B69}",
    ".uo-op__t,.uo-enl__t{flex:1}",
    ".uo-flecha{color:#6B7280;display:flex}",
    ".uo-enl{border-color:#138C8C55;padding:12px 18px}",
    ".uo-nav{display:flex;gap:8px;flex-wrap:wrap}",
    ".uo-nav button{padding:9px 14px;border-radius:999px;background:transparent;border:1.5px solid #123B69;color:#123B69;font:600 13.5px var(--font-principal,Inter,sans-serif);cursor:pointer}",
    ".uo-nav button:hover{background:#123B69;color:#fff}",
    ".uo-pie{padding:10px 18px 12px;font-size:12px;line-height:1.45;color:#6B7280;background:#fff;border-top:1px solid #E5E9EF}",
    ".uo-btn:focus-visible,.uo-op:focus-visible,.uo-enl:focus-visible,.uo-nav button:focus-visible,.uo-cerrar:focus-visible,.uo-cab select:focus-visible{outline:3px solid #FFC20E;outline-offset:2px}",
    "[dir=rtl] .uo-msg--bot{border-top-left-radius:16px;border-top-right-radius:4px}",
    "[dir=rtl] .uo-msg--yo{border-top-right-radius:16px;border-top-left-radius:4px}",
    "[dir=rtl] .uo-flecha svg{transform:scaleX(-1)}",
    "@media(max-width:560px){.uo-btn{right:12px;bottom:12px}.uo-btn__ic{width:44px;height:44px}.uo-btn__t small{display:none}.uo-btn--compacto:hover,.uo-btn--compacto:focus-visible{padding:6px;gap:0}.uo-btn--compacto:hover .uo-btn__t{max-width:0;opacity:0}.uo-panel{right:0;bottom:0;width:100vw;max-width:100vw;height:100vh;height:100dvh;border-radius:0}}",
    "@media(prefers-reduced-motion:reduce){.uo-panel,.uo-btn,.uo-op,.uo-enl{transition:none}.uo-opciones>*,.uo-enlaces>*{animation:none;opacity:1}.uo-btn:after{animation:none}}"
  ].join("\n");

  /* ---------- Estado y montaje ---------- */
  var lang = idiomaPagina();
  var btn, panel, cuerpo, titEl, subEl, selEl, pieEl, cerrarEl, masc, mascg;

  function montar() {
    var st = document.createElement("style");
    st.textContent = CSS;
    document.head.appendChild(st);

    btn = document.createElement("button");
    btn.type = "button";
    btn.className = "uo-btn";
    btn.setAttribute("aria-haspopup", "dialog");
    btn.setAttribute("aria-expanded", "false");
    btn.innerHTML = '<span class="uo-btn__ic"><img src="' + ICONO + '" alt="" width="46" height="46"></span><span class="uo-btn__t"><b></b><small></small></span>';

    panel = document.createElement("div");
    panel.className = "uo-panel";
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-modal", "false");
    panel.setAttribute("data-abierto", "false");
    panel.innerHTML =
      '<div class="uo-cab">' +
        '<span class="uo-cab__av"><img src="' + ICONO + '" alt="" width="44" height="44"></span>' +
        '<div class="uo-cab__txt"><div class="uo-cab__tit"></div><div class="uo-cab__sub"></div></div>' +
        '<label class="uo-lang">' + svg("globe") + '<span class="uo-lang__v"></span><select aria-label="Idioma"></select></label>' +
        '<button type="button" class="uo-cerrar">' + '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>' +
      '</div>' +
      '<div class="uo-cuerpo" aria-live="polite"></div>' +
      '<div class="uo-pie"></div>';

    document.body.appendChild(btn);
    document.body.appendChild(panel);
    if (MASC) {
      masc = document.createElement("img");
      masc.className = "uo-masc";
      masc.src = IMG_BUSTO; masc.alt = ""; masc.width = 70;
      masc.addEventListener("click", function () { btn.click(); });
      document.body.appendChild(masc);
      btn.classList.add("uo-btn--masc");
      panel.classList.add("uo-panel--masc");
      mascg = document.createElement("img");
      mascg.className = "uo-mascg"; mascg.src = IMG_BUSTO; mascg.alt = "";
      document.body.appendChild(mascg);
    }

    cuerpo = panel.querySelector(".uo-cuerpo");
    titEl = panel.querySelector(".uo-cab__tit");
    subEl = panel.querySelector(".uo-cab__sub");
    selEl = panel.querySelector("select");
    pieEl = panel.querySelector(".uo-pie");
    cerrarEl = panel.querySelector(".uo-cerrar");

    LANGS.forEach(function (l) {
      var o = document.createElement("option");
      o.value = l; o.textContent = NOMBRES[l];
      selEl.appendChild(o);
    });

    btn.addEventListener("click", function () { btn.classList.add("uo-btn--compacto"); abrir(panel.getAttribute("data-abierto") !== "true"); });
    cerrarEl.addEventListener("click", function () { abrir(false); btn.focus(); });
    selEl.addEventListener("change", function () { lang = selEl.value; textosFijos(); inicio(false); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && panel.getAttribute("data-abierto") === "true") { abrir(false); btn.focus(); }
    });

    textosFijos();
    inicio(false);
    comportamientoBoton();
    /* el cartel es siempre flotante y fijo con su muñeco; solo la portada lo tiene en un hueco concreto */
    montarAncla();
  }

  /* Franja fina al final de la página, dentro del contenido: nunca tapa nada. */
  var ancla = null, porAncla = false, revisarExt = function () {};
  function montarFranja() {
    if (document.querySelector(".uo-franja")) return;
    var t = T[lang], f = document.createElement("div");
    f.className = "uo-franja";
    f.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
    f.setAttribute("lang", lang);
    f.innerHTML = (MASC ? '<img src="' + IMG_BUSTO + '" alt="" loading="lazy">' : "") +
      '<div><b>' + esc(t.franjaTit) + '</b><span>' + esc(t.franjaTxt) + '</span></div>' +
      '<button type="button">' + esc(t.franjaBtn) + "</button>";
    f.querySelector("button").addEventListener("click", function () { abrir(true); });
    var pie = document.querySelector("footer, .pie");
    if (pie && pie.parentNode) pie.parentNode.insertBefore(f, pie);
    else document.body.appendChild(f);
    if (!MASC) f.className += " uo-franja--sin";
  }


  /* Puestos fijos en huecos libres de algunas páginas (no empujan nada: van en flotante, sobre el hueco).
     Si no hay hueco suficiente, no se pone y queda el botón de la esquina y la franja del final. */
  function montarAncla() {
    if (window.innerWidth < 900) return;
    var f = (location.pathname.split("/").pop() || "index").replace(/\.html$/, "") || "index";
    var t = T[lang];
    function $(q, r) { return (r || document).querySelector(q); }
    function doc(r) { return { l: r.left + window.pageXOffset, t: r.top + window.pageYOffset, r: r.right + window.pageXOffset, b: r.bottom + window.pageYOffset, w: r.width, h: r.height }; }
    var modo = null; /* "ico" (cabecera) | "pie-de" | "encima-de" | "dcha-de" */
    var ref = null, tope = null;
    if (f === "que-hacemos") modo = null; /* sin círculo en el menú: se quita */
    else if (f === "participa") { ref = $("main h1") || $("h1"); modo = "arriba-dcha"; }
    else if (f === "index") { ref = $("section.hero img"); modo = "hero-dcha"; }
    else if (f === "quienes-somos") { ref = $(".pagina-hero__video"); modo = "sobre"; }
    else if (f === "recursos") { ref = $(".blog-hero__texto .hero__subtitulo"); modo = "bajo-col"; }
    else if (f === "publicaciones") { ref = $("section.boletin-banner"); modo = "bajo-ban"; }
    else if (f === "ofertas-empleo") { ref = $(".empleo-hero h1"); modo = "arriba-dcha"; }
    if (!modo) return;

    ancla = document.createElement("div");
    ancla.className = "uo-ancla" + (modo === "ico" ? " uo-ancla--ico" : "");
    ancla.setAttribute("dir", "ltr");
    var b = document.createElement("button");
    b.type = "button"; b.className = "uo-btn"; b.setAttribute("aria-haspopup", "dialog"); b.setAttribute("aria-label", t.abrir);
    b.innerHTML = '<span class="uo-btn__ic"><img src="' + ICONO + '" alt="" width="46" height="46"></span>' +
      (modo === "ico" ? "" : '<span class="uo-btn__t"><b>' + esc(t.boton) + '</b><small>' + esc(t.botonSub) + "</small></span>");
    b.addEventListener("click", function () { abrir(true); });
    var wp = document.createElement("span");
    wp.className = "uo-ancla__p";
    wp.appendChild(b);
    var ax = document.createElement("button");
    ax.type = "button"; ax.className = "uo-ax"; ax.setAttribute("aria-label", t.minim); ax.title = t.minim;
    ax.innerHTML = '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
    ax.addEventListener("click", function () { var x = document.querySelector(".uo-x"); if (x) x.click(); });
    if (modo !== "ico") wp.appendChild(ax);
    ancla.appendChild(wp);
    var mi = null;
    if (MASC && modo !== "ico") {
      mi = document.createElement("img");
      mi.className = "uo-ancla__m"; mi.src = IMG_BUSTO; mi.alt = ""; mi.width = 62;
      mi.addEventListener("click", function () { abrir(true); });
      ancla.appendChild(mi);
    }
    var padre = modo === "ico" ? $("header .cabecera__interior") : document.body;
    if (!padre) { ancla = null; return; }
    if (modo === "ico" && window.getComputedStyle(padre).position === "static") padre.style.position = "relative";
    padre.appendChild(ancla);

    function primerTexto(el) {
      var tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null), n;
      while ((n = tw.nextNode())) {
        if (!/\S/.test(n.nodeValue)) continue;
        var rg = document.createRange(); rg.selectNodeContents(n);
        var rc = rg.getBoundingClientRect();
        if (rc.width > 2 && rc.height > 2) return rc.top + window.pageYOffset;
      }
      return null;
    }
    function colocar() {
      if (!ancla) return;
      if (window.innerWidth < 900) { ancla.style.display = "none"; return; }
      ancla.style.display = "";
      var W = document.documentElement.clientWidth, cx, top, libre = 0, ok = true;
      if (modo === "ico") {
        var cta = $("header a.nav-principal__cta"), sel = $("header .selector-idioma");
        if (!cta || !sel) { ancla.style.display = "none"; return; }
        var a = cta.getBoundingClientRect(), c = sel.getBoundingClientRect(), pr = padre.getBoundingClientRect();
        var hueco = c.left - a.right, d = Math.min(46, hueco - 6);
        if (d < 26) { ancla.style.display = "none"; return; }
        var ic = $(".uo-btn__ic", ancla); ic.style.width = ic.style.height = (d - 4) + "px";
        ancla.style.left = (a.right - pr.left + (hueco - d) / 2) + "px";
        ancla.style.top = (c.top + c.height / 2 - pr.top - d / 2) + "px";
        return;
      }
      if (!ref) { ancla.style.display = "none"; return; }
      var r = doc(ref.getBoundingClientRect());
      ancla.style.display = "flex";
      var H = ancla.offsetHeight || 80, AW = ancla.offsetWidth || 360;
      var Wd = document.documentElement.clientWidth;
      if (mi) mi.style.display = "";
      if (modo === "hero-dcha") { /* arriba a la derecha de la portada, en el hueco blanco sobre la foto */
        var hb2 = $("header") ? doc($("header").getBoundingClientRect()).b : 100;
        var ex = (r.l + r.r) / 2, ey = (r.t + r.b) / 2, rx = (r.r - r.l) / 2, ry = (r.b - r.t) / 2;
        function fuera(x0, y0, x1, y1) { /* ¿el rectángulo queda fuera de la elipse de la foto? */
          var px = Math.max(x0, Math.min(ex, x1)), py = Math.max(y0, Math.min(ey, y1));
          /* punto del rectángulo más cercano al centro: si está fuera de la elipse, el resto también */
          return Math.pow((px - ex) / (rx + 6), 2) + Math.pow((py - ey) / (ry + 6), 2) >= 1;
        }
        var VAR2 = [[62, 1], [54, 1], [48, 1], [42, 1]], hecho = false;
        for (var v2 = 0; v2 < VAR2.length && !hecho; v2++) {
          if (mi) { mi.style.display = ""; mi.style.width = VAR2[v2][0] + "px"; }
          b.style.zoom = VAR2[v2][1] === 1 ? "" : String(VAR2[v2][1]);
          var Hh = ancla.getBoundingClientRect().height, Ww = ancla.getBoundingClientRect().width;
          var cxx = Math.min(Wd - 24 - Ww / 2, Math.max(r.r - Ww / 2 + 30, ex + Ww / 2));
          for (var tt = hb2 + 14; tt <= hb2 + 60 && !hecho; tt += 6) {
            if (fuera(cxx - Ww / 2, tt, cxx + Ww / 2, tt + Hh)) { cx = cxx; top = tt; hecho = true; }
          }
        }
        if (!hecho) { ancla.style.display = "none"; return; }
        var AWh = ancla.getBoundingClientRect().width;
        ancla.style.left = cx + "px"; ancla.style.top = top + "px";
        return;
      }
      if (modo === "bajo") { /* debajo de la imagen principal, centrado en ella; hasta donde acaba la sección */
        var sec = ref.closest("section"), fin = sec ? doc(sec.getBoundingClientRect()).b : r.b + 120;
        var sg = sec && sec.nextElementSibling, ft = sg ? primerTexto(sg) : null;
        if (ft !== null) fin = Math.max(fin, ft - 6);
        cx = (r.l + r.r) / 2; top = r.b + 8; libre = fin - top - 4;
      } else if (modo === "sobre") { /* encima del vídeo */
        cx = (r.l + r.r) / 2; libre = 0;
        var hb = $("header") ? doc($("header").getBoundingClientRect()).b : 100;
        top = r.t - H - 12; libre = (r.t - 12) - (hb + 8);
      } else if (modo === "bajo-col") { /* centrado bajo el título y su texto */
        var col = ref.parentElement ? doc(ref.parentElement.getBoundingClientRect()) : r;
        var sec2 = ref.closest("section"), fin2 = sec2 ? doc(sec2.getBoundingClientRect()).b : r.b + 120;
        cx = (col.l + col.r) / 2; top = r.b + 22; libre = fin2 - top - 10;
      } else if (modo === "bajo-ban") { /* entre el banner y el bloque de entradas, a la derecha del título */
        var sig = ref.nextElementSibling, ini = sig ? doc(sig.getBoundingClientRect()) : null;
        var h2 = sig && sig.querySelector("h1,h2,h3,.pub-card,article");
        var hr = h2 ? doc(h2.getBoundingClientRect()) : null;
        var tope2 = hr ? hr.b + 6 : (ini ? ini.t + 90 : r.b + 90);
        var textoDcha = 0;
        if (h2) { var rg0 = document.createRange(); rg0.selectNodeContents(h2); var rr = rg0.getBoundingClientRect(); textoDcha = rr.right + window.pageXOffset; }
        var cont = r.r;
        cx = Math.max((Math.max(textoDcha + 40, r.l + (r.r - r.l) * 0.5) + cont) / 2, 0) ; top = r.b + 8; libre = tope2 - top;
        cx = Math.min(cx, cont - 190);
      } else { /* arriba a la derecha, junto al título */
        var h1 = r, area0 = h1.l + 680;
        cx = (Math.max(area0, 760) + Wd - 40) / 2; top = h1.t + 6;
        libre = 999;
      }
      function alto() { return ancla.getBoundingClientRect().height; }
      var VAR = [[62, 1], [54, 1], [48, 1], [42, 1]], cabeza = false;
      for (var vi = 0; vi < VAR.length && !cabeza; vi++) {
        if (mi) { if (VAR[vi][0]) { mi.style.display = ""; mi.style.width = VAR[vi][0] + "px"; } else mi.style.display = "none"; }
        b.style.zoom = VAR[vi][1] === 1 ? "" : String(VAR[vi][1]);
        cabeza = libre >= alto();
      }
      if (!cabeza) { ancla.style.display = "none"; return; }
      var AWf = ancla.getBoundingClientRect().width;
      if (f === "participa") { /* a la derecha del texto real del título; si no cabe, no se pone y queda el flotante de la esquina */
        var rgT = document.createRange(); rgT.selectNodeContents(ref);
        var txR = rgT.getBoundingClientRect().right;
        if (txR + 40 + AWf > Wd - 8) { ancla.style.display = "none"; return; }
        cx = txR + 40 + AWf / 2;
      }
      cx = Math.min(Math.max(cx, AWf / 2 + 8), Wd - AWf / 2 - 8);
      ancla.style.left = cx + "px";
      ancla.style.top = top + "px";
    }
    ancla.__colocar = colocar;
    colocar();
    window.addEventListener("resize", colocar);
    window.addEventListener("load", colocar);
    [600, 1500, 3500].forEach(function (ms) { setTimeout(colocar, ms); });
    /* si el puesto fijo se ve en pantalla, el flotante de la esquina se retira para no repetirse */
    if (modo !== "ico" && "IntersectionObserver" in window) {
      new IntersectionObserver(function (e) {
        porAncla = e[0].isIntersecting && ancla.style.display !== "none";
        revisarExt();
      }, { threshold: 0.6 }).observe(ancla);
    }
  }

  /* El botón no tapa el contenido: se encoge solo, se esconde al bajar
     por la página y al llegar al pie, y vuelve al subir. */
  function comportamientoBoton() {
    var ocultoPorScroll = false, ocultoPorPie = false, ocupado = false, compacto = false, ultimo = window.pageYOffset || 0, ticking = false;
    var minimizado = false, tScroll = null;
    /* El círculo se recuerda en todas las páginas: se guarda al pulsar la X o al arrastrarlo, y se quita al pulsar el +. */
    var CLAVE = "uo-circulo";
    function guardarCirculo() {
      try {
        if (minimizado && posMin) localStorage.setItem(CLAVE, JSON.stringify({ fx: posMin.fx, fy: posMin.fy }));
        else localStorage.removeItem(CLAVE);
      } catch (e) {}
    }
    function leerCirculo() {
      try { var v = JSON.parse(localStorage.getItem(CLAVE) || "null"); return v && typeof v.fx === "number" && typeof v.fy === "number" ? v : null; } catch (e) { return null; }
    }
    /* cada página empieza con el cartel completo; la X (o arrastrar) lo reduce a círculo solo en esa página */
    var xb = document.createElement("button");
    xb.type = "button"; xb.className = "uo-x";
    document.body.appendChild(xb);
    function ponerX() {
      var t = T[lang], r = btn.getBoundingClientRect();
      xb.setAttribute("aria-label", minimizado ? t.maxim : t.minim);
      xb.title = minimizado ? t.maxim : t.minim;
      xb.innerHTML = minimizado
        ? '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M12 5v14"/></svg>'
        : '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
      xb.style.left = Math.max(2, r.left - 6) + "px";
      xb.style.top = Math.max(2, r.top - 8) + "px";
    }
    xb.addEventListener("click", function () {
      if (minimizado) {
        minimizado = false; guardarCirculo();
                ocupado = false; aplicar(); recolocar();
      } else {
        /* la X: el cartel se convierte en círculo y se va al extremo más cercano, a su misma altura */
        var wv = window.innerWidth, hv = window.innerHeight;
        posMin = { fx: (wv - 72) / wv, fy: (hv - 90) / hv };
        minimizado = true; manual = false; aplicar(); guardarCirculo();
      }
    });
    function aplicar() {
      var abierto = panel.getAttribute("data-abierto") === "true";
      ocupado = minimizado;
      if (minimizado && posActual) { quitarPos(); posActual = null; }
      document.documentElement.classList.toggle("uo-min-on", minimizado);
      if (ancla) ancla.classList.toggle("uo-ancla--min", minimizado);
      if (minimizado) ponerMin(); else { btn.style.top = ""; if (masc) masc.style.top = ""; }
      btn.classList.toggle("uo-btn--oculto", minimizado && !abierto);
      if (masc) masc.classList.toggle("uo-masc--off", minimizado || abierto);
      var fuera = porAncla && !minimizado;
      btn.classList.toggle("uo-fuera", fuera); if (masc) masc.classList.toggle("uo-fuera", fuera);
      xb.style.display = (abierto || fuera) ? "none" : "";
      ponerX();
      setTimeout(ponerX, 320);
    }

    /* Si la persona arrastra el cartel, se convierte en el círculo y se queda donde lo suelte. */
    var posMin = null, finArrastre = 0, dr = null;
        function ponerMin() {
      if (!posMin) { btn.style.left = btn.style.top = ""; btn.style.right = btn.style.bottom = ""; return; }
      var w = window.innerWidth, h = window.innerHeight;
      var l = Math.min(Math.max(4, posMin.fx * w), w - 66), t = Math.min(Math.max(4, posMin.fy * h), h - 66);
      btn.style.left = l + "px"; btn.style.top = t + "px"; btn.style.right = "auto"; btn.style.bottom = "auto";
    }
    function moverA(cx, cy) {
      var w = window.innerWidth, h = window.innerHeight;
      var l = Math.min(Math.max(4, cx - 31), w - 66), t = Math.min(Math.max(4, cy - 31), h - 66);
      btn.style.left = l + "px"; btn.style.top = t + "px"; btn.style.right = "auto"; btn.style.bottom = "auto";
      posMin = { fx: l / w, fy: t / h };
    }
    [btn, masc].forEach(function (el) {
      if (!el) return;
      el.style.touchAction = "none";
      el.addEventListener("pointerdown", function (e) {
        if (e.pointerType === "mouse" && e.button !== 0) return;
        dr = { x: e.clientX, y: e.clientY, mov: false };
      });
    });
    window.addEventListener("pointermove", function (e) {
      if (!dr) return;
      if (!dr.mov && Math.hypot(e.clientX - dr.x, e.clientY - dr.y) > 8) {
        dr.mov = true;
        btn.classList.add("uo-arrastrando"); if (masc) masc.classList.add("uo-arrastrando");
        if (!minimizado) { minimizado = true; aplicar(); }
      }
      if (dr.mov) moverA(e.clientX, e.clientY);
    });
    function soltar() {
      if (!dr) return;
      if (dr.mov) {
        finArrastre = Date.now(); manual = true;
        var wv = window.innerWidth;
        posMin.fx = (posMin.fx * wv + 31 < wv / 2) ? 8 / wv : (wv - 72) / wv;
        btn.classList.remove("uo-arrastrando"); if (masc) masc.classList.remove("uo-arrastrando");
        ponerMin();
                ponerX(); guardarCirculo();
      }
      dr = null;
    }
    window.addEventListener("pointerup", soltar);
    window.addEventListener("pointercancel", soltar);
    btn.addEventListener("click", function (e) { if (Date.now() - finArrastre < 400) { e.stopImmediatePropagation(); e.preventDefault(); } }, true);
    window.addEventListener("resize", function () { if (minimizado) ponerMin(); });
    window.addEventListener("resize", function () { ponerX(); });
    window.addEventListener("scroll", function () {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(function () {
        var y = window.pageYOffset || 0;
        ultimo = y; ticking = false; ultimoScroll = Date.now(); clearTimeout(tScroll); tScroll = setTimeout(revisar, 300);
      });
    }, { passive: true });
    var pie = document.querySelector("footer, .pie");
    if (pie && "IntersectionObserver" in window) {
      /* el pie ya no esconde el botón: manda solo si hay algo debajo (zonaOcupada) */
    }
    btn.addEventListener("click", function () { btn.classList.remove("uo-btn--oculto"); compacto = true; aplicar(); });
    var SEL = "p,h1,h2,h3,h4,h5,h6,li,a,button,label,td,th,span,blockquote,figcaption,summary,dt,dd,input,textarea,select,img,picture,video,svg,canvas,iframe";
    function chocan(r, z) { return r.width > 3 && r.height > 3 && r.left < z.x1 && r.right > z.x0 && r.top < z.y1 && r.bottom > z.y0; }
    function visible(e) {
      try { if (e.checkVisibility) return e.checkVisibility({ opacityProperty: true, visibilityProperty: true, contentVisibilityAuto: true }); } catch (x) {}
      var cs = window.getComputedStyle(e);
      return cs.visibility !== "hidden" && cs.display !== "none" && parseFloat(cs.opacity) > 0.05;
    }
    /* Huella exacta de lo que ocuparía el botón y el muñeco (con 4 px de margen). */
    function huellas() {
      var w = window.innerWidth, h = window.innerHeight, z = [];
      if (w <= 560) { z.push({ x0: w - 62, y0: h - 62, x1: w - 8, y1: h - 8 }); return z; }
      var mh = (masc && masc.offsetHeight) ? masc.offsetHeight : 96;
      var bw = compacto ? 66 : 262, bh = 68, br = masc ? 104 : 22;
      z.push({ x0: w - br - bw - 4, y0: h - 22 - bh - 4, x1: w - br + 4, y1: h - 22 + 4 });
      if (masc) z.push({ x0: w - 12 - 84 - 4, y0: h - 22 - mh - 4, x1: w - 12 + 4, y1: h - 22 + 4 });
      return z;
    }
    function zonaOcupada(zsx) {
      var w = window.innerWidth, h = window.innerHeight, zs = zsx || huellas();
      var ux0 = 1e5, uy0 = 1e5, ux1 = 0, uy1 = 0;
      zs.forEach(function (z) { ux0 = Math.min(ux0, z.x0); uy0 = Math.min(uy0, z.y0); ux1 = Math.max(ux1, z.x1); uy1 = Math.max(uy1, z.y1); });
      var U = { x0: ux0, y0: uy0, x1: ux1, y1: uy1 };
      var els = document.querySelectorAll(SEL);
      for (var i = 0; i < els.length; i++) {
        var e = els[i];
        if (e === btn || e === masc || btn.contains(e) || panel.contains(e) || (e.closest && e.closest(".banner-cookies,.uo-btn,.uo-panel,.uo-masc,.uo-mascg"))) continue;
        var r = e.getBoundingClientRect();
        if (!chocan(r, U)) continue;
        var tg = e.tagName;
        if (tg === "SVG" || tg === "svg") { if (e.getAttribute("aria-hidden") === "true" && !e.querySelector("text")) continue; }
        if (/^(IMG|PICTURE|VIDEO|SVG|CANVAS|IFRAME|INPUT|TEXTAREA|SELECT|BUTTON)$/i.test(tg)) {
          if (zs.some(function (z) { return chocan(r, z); }) && visible(e)) return true;
          continue;
        }
        if (!visible(e)) continue;
        for (var n = e.firstChild; n; n = n.nextSibling) {
          if (n.nodeType === 3 && /\S/.test(n.nodeValue)) {
            var rg = document.createRange(); rg.selectNodeContents(n);
            var rs = rg.getClientRects();
            for (var j = 0; j < rs.length; j++) if (zs.some(function (z) { return chocan(rs[j], z); })) return true;
          }
        }
      }
      /* fotos puestas como fondo (CSS) justo debajo del botón o del muñeco */
      for (var q = 0; q < zs.length; q++) {
        var z = zs[q];
        var pts = [[z.x0 + 6, z.y0 + 6], [z.x1 - 6, z.y0 + 6], [z.x0 + 6, z.y1 - 6], [z.x1 - 6, z.y1 - 6], [(z.x0 + z.x1) / 2, (z.y0 + z.y1) / 2]];
        for (var k = 0; k < pts.length; k++) {
          var st = document.elementsFromPoint(Math.min(w - 1, Math.max(1, pts[k][0])), Math.min(h - 1, Math.max(1, pts[k][1])));
          for (var m = 0; m < st.length; m++) {
            var el = st[m];
            if (el === btn || el === masc || btn.contains(el) || panel.contains(el) || (masc && masc.contains(el))) continue;
            if (el === document.body || el === document.documentElement) break;
            var bi = window.getComputedStyle(el).backgroundImage;
            if (bi && /url\(/.test(bi)) return true;
            break;
          }
        }
      }
      return false;
    }

    /* Busca un sitio libre para el cartel completo (con su muñeco). Prefiere la esquina de abajo a la derecha. */
    var CAND = [["r", (window.innerWidth <= 560 ? 14 : 22)], ["l", (window.innerWidth <= 560 ? 14 : 22)], ["c", (window.innerWidth <= 560 ? 14 : 22)], ["r", 130], ["l", 130], ["r", 240], ["l", 240], ["c", 130], ["r", 350], ["l", 350], ["r", 460], ["l", 460], ["r", 570], ["l", 570]];
    var posActual = null, ultimoScroll = 0;
    function geom(c) {
      var w = window.innerWidth, h = window.innerHeight;
      var bw = btn.offsetWidth || 262, bh = btn.offsetHeight || 68, mh = masc ? (masc.offsetHeight || 96) : 0, mw = masc ? (masc.offsetWidth || 70) : 0, extra = masc ? mw + 8 : 0;
      var tot = bw + extra, L;
      if (c[0] === "r") L = w - (masc ? (w <= 560 ? 8 : 12) : 22) - tot; else if (c[0] === "l") L = (w <= 560 ? 8 : 80); else L = (w - tot) / 2;
      var zs = [{ x0: L - 4, y0: h - c[1] - bh - 4, x1: L + bw + 4, y1: h - c[1] + 4 }];
      if (masc) zs.push({ x0: L + bw + 8 - 4, y0: h - c[1] - mh - 4, x1: L + bw + 8 + mw + 4, y1: h - c[1] + 4 });
      return { L: L, b: c[1], bw: bw, zs: zs };
    }
    function ponerEn(g) {
      btn.style.left = g.L + "px"; btn.style.right = "auto"; btn.style.bottom = g.b + "px";
      if (masc) { masc.style.left = (g.L + g.bw + 8) + "px"; masc.style.right = "auto"; masc.style.bottom = g.b + "px"; }
    }
    function quitarPos() {
      btn.style.left = btn.style.right = btn.style.bottom = btn.style.top = "";
      if (masc) masc.style.left = masc.style.right = masc.style.bottom = masc.style.top = "";
    }

    /* El círculo se pega a un lado, pero en un sitio donde no tape nada. */
    var manual = false;
    function libreCirculo(l, t) { return !zonaOcupada([{ x0: l - 6, y0: t - 6, x1: l + 70, y1: t + 70 }]); }
    function buscarCirculo(fy0) {
      var w = window.innerWidth, h = window.innerHeight, base = Math.min(Math.max(70, fy0 * h), h - 90);
      var lados = [w - 72, 8], ds = [0, 70, -70, 140, -140, 210, -210, 280, -280, 350, -350, 420, -420, 490, -490];
      for (var i = 0; i < ds.length; i++) {
        var t = base + ds[i];
        if (t < 70 || t > h - 90) continue;
        for (var j = 0; j < lados.length; j++) if (libreCirculo(lados[j], t)) return { fx: lados[j] / w, fy: t / h };
      }
      return null;
    }
    function recolocar() {
      return; /* el cartel no se mueve solo */
      if (minimizado && !manual && posMin && panel.getAttribute("data-abierto") !== "true" && !dr && Date.now() - ultimoScroll >= 250) {
        var w0 = window.innerWidth, h0 = window.innerHeight;
        if (!libreCirculo(posMin.fx * w0, posMin.fy * h0)) { var rr = buscarCirculo(posMin.fy); if (rr) { posMin = rr; ponerMin(); setTimeout(ponerX, 340); } }
      }
      if (minimizado || panel.getAttribute("data-abierto") === "true") { if (posActual) { quitarPos(); posActual = null; } return; }
      if (Date.now() - ultimoScroll < 250) return;
      var elegido = null, g;
      if (posActual) { g = geom(posActual); if (!zonaOcupada(g.zs)) elegido = posActual; }
      for (var i = 0; !elegido && i < CAND.length; i++) { g = geom(CAND[i]); if (!zonaOcupada(g.zs)) elegido = CAND[i]; }
      if (!elegido) elegido = CAND[0];
      if (elegido !== posActual) { posActual = elegido; ponerEn(geom(elegido)); setTimeout(ponerX, 340); }
    }
    function revisar() { aplicar(); recolocar(); }
    revisarExt = revisar;
    var tick = false;
    function pedir() { if (tick) return; tick = true; window.requestAnimationFrame(function () { tick = false; adaptarColor(); revisar(); }); }
    window.addEventListener("scroll", pedir, { passive: true });
    window.addEventListener("resize", pedir);
    window.addEventListener("load", pedir);
    window.setInterval(function () { if (panel.getAttribute("data-abierto") !== "true") revisar(); }, 1200);
    var guardado = leerCirculo();
    if (guardado) { posMin = guardado; minimizado = true; manual = true; aplicar(); }
    adaptarColor();
    revisar();
  }

  /* Mira qué hay detrás del botón y cambia de colores para que siempre se lea. */
  function luminancia(c) {
    function f(v) { v = v / 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }
    return 0.2126 * f(c[0]) + 0.7152 * f(c[1]) + 0.0722 * f(c[2]);
  }
  function colorDetras() {
    var cb = window.getComputedStyle(btn);
    var dr = parseFloat(cb.right) || 20, db = parseFloat(cb.bottom) || 20;
    var x = Math.min(window.innerWidth - 2, Math.max(2, window.innerWidth - dr - btn.offsetWidth / 2));
    var y = Math.min(window.innerHeight - 2, Math.max(2, window.innerHeight - db - btn.offsetHeight / 2));
    var lista = document.elementsFromPoint(x, y);
    for (var i = 0; i < lista.length; i++) {
      var el = lista[i];
      if (el === btn || btn.contains(el) || panel.contains(el)) continue;
      var tag = el.tagName;
      if (tag === "IMG" || tag === "VIDEO" || tag === "PICTURE" || tag === "CANVAS") return "foto";
      var cs = window.getComputedStyle(el);
      if (cs.backgroundImage && cs.backgroundImage !== "none") {
        if (/url\(/.test(cs.backgroundImage)) return "foto";
        var g = cs.backgroundImage.match(/rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)/);
        if (g) return [parseFloat(g[1]), parseFloat(g[2]), parseFloat(g[3])];
      }
      var m = cs.backgroundColor.match(/rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?/);
      if (m && (m[4] === undefined || parseFloat(m[4]) > 0.6)) return [parseFloat(m[1]), parseFloat(m[2]), parseFloat(m[3])];
    }
    return [255, 255, 255];
  }
  function adaptarColor() {
    if (!btn) return;
    return; /* el cartel es siempre azul con letra blanca */
    var c = colorDetras(), tema;
    if (c === "foto") tema = "sobre-oscuro";
    else {
      var L = luminancia(c);
      tema = L > 0.55 ? "sobre-claro" : (L < 0.12 ? "sobre-oscuro" : "sobre-medio");
    }
    if (btn.getAttribute("data-tema") !== tema) btn.setAttribute("data-tema", tema);
  }

  function textosFijos() {
    var t = T[lang];
    panel.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
    panel.setAttribute("lang", lang);
    panel.setAttribute("aria-label", t.titulo);
    btn.setAttribute("aria-label", t.abrir);
    btn.querySelector("b").textContent = t.boton;
    btn.querySelector("small").textContent = t.botonSub;
    if (ancla) { var ab = ancla.querySelector("b"), as = ancla.querySelector("small"); if (ab) ab.textContent = t.boton; if (as) as.textContent = t.botonSub; ancla.querySelector("button").setAttribute("aria-label", t.abrir); }
    titEl.textContent = t.titulo;
    subEl.textContent = t.sub;
    selEl.value = lang;
    panel.querySelector(".uo-lang__v").textContent = lang.toUpperCase();
    selEl.setAttribute("aria-label", t.idioma);
    pieEl.textContent = t.privacidad;
    cerrarEl.setAttribute("aria-label", t.cerrar);
  }

  function abrir(si) {
    panel.setAttribute("data-abierto", String(si));
    btn.setAttribute("aria-expanded", String(si));
    /* con la guía abierta desaparece el cartel pequeño (y su X); al cerrar vuelve */
    btn.style.display = si ? "none" : "";
    var xcerrar = document.querySelector(".uo-x"); if (xcerrar) xcerrar.style.display = si ? "none" : "";
    if (ancla) ancla.style.visibility = si ? "hidden" : "";
    if (masc) masc.classList.toggle("uo-masc--off", si);
    if (mascg) { colocarGrande(); mascg.classList.toggle("uo-mascg--on", si); }
    if (si) { var p = panel.querySelector(".uo-op"); if (p) p.focus(); }
  }
  function colocarGrande() {
    if (!mascg || !panel) return;
    var r = panel.getBoundingClientRect(), h = 190;
    mascg.style.left = (r.left + r.width / 2) + "px";
    mascg.style.top = Math.max(4, r.top - h + 44) + "px";
  }
  window.addEventListener("resize", function () {
    colocarGrande();
    if (panel) btn.style.display = panel.getAttribute("data-abierto") === "true" && window.innerWidth <= 560 ? "none" : "";
  });

  function burbuja(tipo, txt) {
    var d = document.createElement("div");
    d.className = "uo-msg uo-msg--" + tipo;
    d.textContent = txt;
    cuerpo.appendChild(d);
    return d;
  }

  function inicio(enfocar) {
    var t = T[lang];
    cuerpo.innerHTML = "";
    var ban = document.createElement("div");
    ban.className = "uo-banner";
    var movil = window.matchMedia && window.matchMedia("(max-width:560px)").matches;
    var conMasc = movil && MASC;
    ban.innerHTML = '<img src="' + (conMasc ? RAIZ + "img/orienta-cab-" + MASC + ".webp" : IMG_CAB) + '" alt="" width="' + (conMasc ? 900 : 1000) + '" height="' + (conMasc ? 301 : 333) + '" loading="lazy">';
    cuerpo.appendChild(ban);
    burbuja("bot", t.hola);
    burbuja("bot", t.pregunta);
    var cont = document.createElement("div");
    cont.className = "uo-opciones";
    TEMAS.forEach(function (tema) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "uo-op";
      b.innerHTML = '<span class="uo-op__ic">' + svg(tema.icono) + '</span><span class="uo-op__t">' + esc(tema.etiqueta[lang]) + '</span><span class="uo-flecha">' + svg("arrow") + "</span>";
      b.addEventListener("click", function () { tratar(tema); });
      cont.appendChild(b);
    });
    cuerpo.appendChild(cont);
    cuerpo.scrollTop = 0;
    if (enfocar) { var p = cont.querySelector(".uo-op"); if (p) p.focus(); }
  }

  function tratar(tema) {
    var t = T[lang];
    cuerpo.innerHTML = "";
    burbuja("yo", tema.etiqueta[lang]);
    burbuja("bot", tema.texto[lang]);
    var cont = document.createElement("div");
    cont.className = "uo-enlaces";
    tema.enlaces.forEach(function (e) {
      var a = document.createElement("a");
      a.className = "uo-enl";
      var externo = typeof e === "object";
      var etiqueta = externo ? L[e.clave][lang] : L[e][lang];
      a.href = externo ? e.ext : url(e, lang);
      if (externo && !e.mail) { a.target = "_blank"; a.rel = "noopener noreferrer"; a.title = t.abreNueva; }
      a.innerHTML = '<span class="uo-enl__t">' + esc(etiqueta) + '</span><span class="uo-flecha">' + svg(externo && !e.mail ? "ext" : "arrow") + "</span>";
      cont.appendChild(a);
    });
    cuerpo.appendChild(cont);
    burbuja("bot", t.otra);
    var nav = document.createElement("div");
    nav.className = "uo-nav";
    var b = document.createElement("button");
    b.type = "button"; b.textContent = t.volver;
    b.addEventListener("click", function () { inicio(true); });
    nav.appendChild(b);
    cuerpo.appendChild(nav);
    cuerpo.scrollTop = 0;
    var primero = cont.querySelector("a"); if (primero) primero.focus();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", montar);
  else montar();
})();
