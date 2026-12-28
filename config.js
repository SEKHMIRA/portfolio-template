/**
 * ============================================================================
 * PORTFOLIO CONFIGURATION — FICHIER UNIQUE DE PERSONNALISATION
 * ============================================================================
 * FR : Modifiez uniquement ce fichier pour adapter tout le portfolio à votre profil.
 * EN : Edit only this file to customize the entire portfolio for your profile.
 * ES : Edita solo este archivo para adaptar todo el portafolio a tu perfil.
 *
 * Astuce / Tip / Consejo :
 * - Remplacez les images dans /assets/images/ (portrait.jpg, project-*.jpg).
 * - Choisissez defaultAccent parmi : "terracotta" | "forest" | "cobalt" | "amber" | "espresso"
 * - Choisissez defaultTheme parmi  : "light" | "dark"
 * - Choisissez defaultLang parmi   : "fr" | "en" | "es"
 * - Ajoutez votre endpoint Formspree dans contact.formspreeEndpoint pour recevoir
 *   les messages directement par e-mail (sinon ouverture automatique du client mail).
 * ============================================================================
 */

window.PORTFOLIO_CONFIG = {
  // --- Paramètres visuels / Visual settings / Ajustes visuales ---
  settings: {
    defaultLang: "fr",
    defaultTheme: "light",
    defaultAccent: "terracotta", // terracotta | forest | cobalt | amber | espresso
    formspreeEndpoint: "",       // Ex: "https://formspree.io/f/xxxxxxxx" (laisser vide pour mailto:)
  },

  // --- Profil principal / Main profile / Perfil principal ---
  profile: {
    name: "Shekhmira",
    monogram: "S",
    email: "contact@shekhmira.dev",
    location: "Abidjan · Remote",
    portrait: "assets/images/shekhmira.jpg",
    footerCredit: "Marie Prunelle Zakeï",
    socials: [
      { label: "GitHub", url: "https://github.com/SEKHMIRA" },
      { label: "LinkedIn", url: "https://linkedin.com/in/username" },
      { label: "X / Twitter", url: "https://x.com/username" },
      { label: "Dribbble", url: "https://dribbble.com/username" },
    ],
  },

  // --- Textes d'interface par langue / Localized UI copy ---
  locales: {
    fr: {
      metaTitle: "{name} — Développeur Créatif & Product Designer",
      metaDescription: "Portfolio multilingue (FR / EN / ES), rapide, élégant et facile à adapter pour développeurs, designers et créatifs.",
      skipLink: "Aller au contenu principal",
      nav: {
        projects: "Projets",
        about: "À propos",
        experience: "Parcours",
        recommendations: "Avis",
        contact: "Contact",
      },
      hero: {
        availability: "Disponible pour de nouveaux projets · 2026",
        titleHtml: "Je conçois des produits numériques <em>clairs</em> et durables.",
        subtitle: "Développeur full-stack et designer produit basé entre Abidjan et l'international. J'accompagne les équipes et startups ambitieuses de la première esquisse jusqu'au déploiement en production.",
        roleCaption: "Product Design & Engineering",
        ctaPrimary: "Voir les projets",
        ctaSecondary: "Me contacter",
        metrics: [
          { value: "06+", label: "Années d'expérience" },
          { value: "24", label: "Projets livrés" },
          { value: "03", label: "Langues (FR / EN / ES)" },
        ],
      },
      projects: {
        title: "Projets sélectionnés",
        subtitle: "Une sélection de réalisations récentes mêlant design d'interface, architecture logicielle et impact business mesurable. Cliquez sur un projet pour lire l'étude de cas complète.",
        allFilter: "Tous",
        categories: {
          web: "Web",
          product: "Produit",
          mobile: "Mobile",
        },
        openCaseStudy: "Étude de cas",
        liveDemo: "Voir en ligne",
        sourceCode: "Code source",
      },
      about: {
        title: "À propos & expertises",
        statement: "Je crois aux interfaces silencieuses, à la typographie soignée et au code simple qui traverse le temps.",
        body: "Mon approche relie le design produit et l'ingénierie logicielle sans couture. Qu'il s'agisse de lancer un MVP en quelques semaines, de refondre une plateforme complexe ou de bâtir un design system modulaire, chaque détail sert un objectif clair : offrir une expérience fluide, rapide et mémorable.",
        adaptCta: "Adapter ce portfolio en 1 clic",
        capabilities: [
          {
            title: "Frontend & Interfaces",
            items: "HTML5, CSS moderne, JavaScript / TypeScript, React, Next.js, Vue, animations fluides, accessibilité WCAG.",
          },
          {
            title: "Backend & Architecture",
            items: "Node.js, Python, API REST & GraphQL, PostgreSQL, Supabase, intégrations paiement & déploiement cloud.",
          },
          {
            title: "Design Produit & UX",
            items: "Recherche utilisateur, wireframes, prototypage Figma, design systems, direction artistique éditoriale.",
          },
          {
            title: "Outils & Méthodes",
            items: "Git & GitHub Actions, tests automatisés, optimisation Core Web Vitals, SEO technique, documentation claire.",
          },
        ],
      },
      experience: {
        title: "Parcours & expériences",
        items: [
          {
            period: "2024 — Présent",
            role: "Lead Product Engineer (Indépendant)",
            org: "Studio Indépendant · Abidjan & Remote",
            description: "Conception et développement de produits web & mobiles pour des startups fintech, e-commerce et SaaS en Europe, en Afrique de l'Ouest et en Amérique latine.",
          },
          {
            period: "2021 — 2024",
            role: "Senior Frontend Developer",
            org: "Atelier Numérique Horizon · Paris",
            description: "Refonte complète du design system utilisé par 12 équipes produit. Réduction du temps de chargement initial de 48 % et amélioration du score Lighthouse à 99/100.",
          },
          {
            period: "2019 — 2021",
            role: "Développeur Web Full-Stack & UI",
            org: "Kora Labs · Dakar / Remote",
            description: "Création de tableaux de bord métiers, d'outils internes et de boutiques en ligne performantes avec suivi analytique en temps réel.",
          },
        ],
      },
      recommendations: {
        title: "Recommandations",
        subtitle: "Ce que disent les fondateurs, responsables produit et ingénieurs avec qui j'ai collaboré.",
        items: [
          {
            quote: "Une rare combinaison entre œil graphique irréprochable et rigueur d'ingénieur. Notre refonte a augmenté la conversion mobile de 34 % dès le premier mois.",
            name: "Claire Beaumont",
            role: "Head of Product · Terra & Form",
          },
          {
            quote: "Livraison propre, documentée et toujours dans les temps. Il anticipe les détails d'expérience utilisateur auxquels personne d'autre ne pense.",
            name: "Mateo Herrera",
            role: "CTO & Co-fondateur · Voya Mobility",
          },
          {
            quote: "Travailler avec lui a transformé notre produit d'un simple outil technique en une plateforme intuitive que nos équipes agricoles adorent ouvrir chaque matin.",
            name: "Amina Koné",
            role: "Directrice Opérations · TerraLink Agro",
          },
        ],
      },
      contact: {
        title: "Construisons quelque chose de mémorable.",
        subtitle: "Un projet produit, une collaboration freelance ou une question sur ce template ? Écrivez-moi directement — réponse sous 24 heures.",
        copy: "Copier",
        copied: "Copié !",
        toastCopied: "Adresse e-mail copiée dans le presse-papiers.",
        form: {
          name: "Nom complet",
          email: "Adresse e-mail",
          subject: "Sujet du projet",
          message: "Message",
          send: "Envoyer le message",
          sending: "Envoi en cours...",
          success: "Merci ! Votre message a bien été envoyé.",
          fallbackMail: "Ouverture de votre client e-mail...",
          errorRequired: "Veuillez renseigner votre nom, un e-mail valide et un message.",
          errorSend: "Impossible d'envoyer pour le moment. Utilisez l'adresse e-mail directe.",
        },
      },
      modal: {
        role: "Rôle",
        client: "Client",
        year: "Année",
        challenge: "Défi",
        solution: "Solution",
        results: "Résultats",
        prev: "Projet précédent",
        next: "Projet suivant",
      },
      customizer: {
        title: "Adapter ce portfolio",
        desc: "Testez vos informations en direct puis téléchargez votre fichier config.js prêt à déposer dans votre dépôt GitHub.",
        name: "Nom complet",
        email: "Email de contact",
        location: "Ville / Zone",
        defaultLang: "Langue par défaut",
        accent: "Palette d'accent",
        download: "Télécharger config.js",
        reset: "Réinitialiser l'aperçu",
        toastDownloaded: "config.js téléchargé ! Remplacez l'ancien dans votre repo.",
        toastReset: "Aperçu réinitialisé.",
      },
      footer: {
        customize: "Personnaliser",
        guide: "Guide & Recommandations",
        backToTop: "Haut de page ↑",
      },
    },

    en: {
      metaTitle: "{name} — Creative Developer & Product Designer",
      metaDescription: "A fast, refined, multilingual (FR / EN / ES) portfolio template built to be adapted effortlessly by developers, designers, and makers.",
      skipLink: "Skip to main content",
      nav: {
        projects: "Work",
        about: "About",
        experience: "Experience",
        recommendations: "Kind words",
        contact: "Contact",
      },
      hero: {
        availability: "Available for selected projects · 2026",
        titleHtml: "Crafting digital products that feel <em>clear</em> and enduring.",
        subtitle: "Full-stack developer and product designer working between Abidjan and global teams. I help startups and creative studios turn ideas into calm, reliable, production-ready software.",
        roleCaption: "Product Design & Engineering",
        ctaPrimary: "View selected work",
        ctaSecondary: "Get in touch",
        metrics: [
          { value: "06+", label: "Years of experience" },
          { value: "24", label: "Shipped projects" },
          { value: "03", label: "Languages (FR / EN / ES)" },
        ],
      },
      projects: {
        title: "Selected work",
        subtitle: "A curated set of recent projects balancing refined interface design, solid engineering, and measurable product impact. Select any project to read the full case study.",
        allFilter: "All",
        categories: {
          web: "Web",
          product: "Product",
          mobile: "Mobile",
        },
        openCaseStudy: "Case study",
        liveDemo: "Live preview",
        sourceCode: "Source code",
      },
      about: {
        title: "About & capabilities",
        statement: "I care deeply about quiet interfaces, honest typography, and maintainable code that ages gracefully.",
        body: "My work sits at the intersection of product design and software engineering. Whether shaping a zero-to-one MVP, modernizing a legacy platform, or architecting a design system, every decision serves a single purpose: making complex tools feel effortless.",
        adaptCta: "Customize this template",
        capabilities: [
          {
            title: "Frontend & UI",
            items: "HTML5, modern CSS, JavaScript / TypeScript, React, Next.js, Vue, fluid motion, WCAG accessibility.",
          },
          {
            title: "Backend & Systems",
            items: "Node.js, Python, REST & GraphQL APIs, PostgreSQL, Supabase, payment flows, cloud deployment.",
          },
          {
            title: "Product Design & UX",
            items: "User research, wireframing, Figma prototyping, design systems, editorial art direction.",
          },
          {
            title: "Tooling & Craft",
            items: "Git & GitHub Actions, automated testing, Core Web Vitals optimization, technical SEO, clear documentation.",
          },
        ],
      },
      experience: {
        title: "Experience",
        items: [
          {
            period: "2024 — Present",
            role: "Independent Lead Product Engineer",
            org: "Independent Studio · Abidjan & Remote",
            description: "Designing and engineering web and mobile products for fintech, e-commerce, and SaaS startups across Europe, West Africa, and Latin America.",
          },
          {
            period: "2021 — 2024",
            role: "Senior Frontend Developer",
            org: "Atelier Numérique Horizon · Paris",
            description: "Led the redesign of a shared design system adopted by 12 product squads. Cut initial load time by 48% and brought Lighthouse performance to 99/100.",
          },
          {
            period: "2019 — 2021",
            role: "Full-Stack Web & UI Developer",
            org: "Kora Labs · Dakar / Remote",
            description: "Built operational dashboards, internal workflows, and high-converting storefronts powered by real-time analytics.",
          },
        ],
      },
      recommendations: {
        title: "Recommendations",
        subtitle: "Notes from founders, product leaders, and engineers I have had the privilege to build alongside.",
        items: [
          {
            quote: "A rare blend of sharp visual taste and disciplined engineering. Our storefront relaunch lifted mobile conversion by 34% in the very first month.",
            name: "Claire Beaumont",
            role: "Head of Product · Terra & Form",
          },
          {
            quote: "Clean, well-documented delivery, always ahead of schedule. He consistently spots UX nuances before anyone else in the room.",
            name: "Mateo Herrera",
            role: "CTO & Co-founder · Voya Mobility",
          },
          {
            quote: "Working together turned a dense technical tool into a calm, intuitive platform that our field teams genuinely enjoy using every morning.",
            name: "Amina Koné",
            role: "Operations Director · TerraLink Agro",
          },
        ],
      },
      contact: {
        title: "Let's build something lasting together.",
        subtitle: "Have a product idea, a freelance collaboration, or a question about adapting this template? Send a note — I typically reply within 24 hours.",
        copy: "Copy",
        copied: "Copied!",
        toastCopied: "Email address copied to clipboard.",
        form: {
          name: "Full name",
          email: "Email address",
          subject: "Project subject",
          message: "Message",
          send: "Send message",
          sending: "Sending...",
          success: "Thank you! Your message has been sent.",
          fallbackMail: "Opening your email client...",
          errorRequired: "Please provide your name, a valid email, and a message.",
          errorSend: "Unable to send right now. Please use the direct email link.",
        },
      },
      modal: {
        role: "Role",
        client: "Client",
        year: "Year",
        challenge: "Challenge",
        solution: "Solution",
        results: "Outcome",
        prev: "Previous project",
        next: "Next project",
      },
      customizer: {
        title: "Adapt this portfolio",
        desc: "Preview your own details live and download a ready-to-use config.js file to drop straight into your GitHub repository.",
        name: "Full name",
        email: "Contact email",
        location: "City / Timezone",
        defaultLang: "Default language",
        accent: "Accent palette",
        download: "Download config.js",
        reset: "Reset preview",
        toastDownloaded: "config.js downloaded! Replace it in your repository.",
        toastReset: "Preview reset to defaults.",
      },
      footer: {
        customize: "Customize",
        guide: "Guide & Recommendations",
        backToTop: "Back to top ↑",
      },
    },

    es: {
      metaTitle: "{name} — Desarrollador Creativo & Product Designer",
      metaDescription: "Plantilla de portafolio multilingüe (FR / EN / ES), rápida, elegante y fácil de adaptar para desarrolladores, diseñadores y creativos.",
      skipLink: "Ir al contenido principal",
      nav: {
        projects: "Proyectos",
        about: "Sobre mí",
        experience: "Trayectoria",
        recommendations: "Recomendaciones",
        contact: "Contacto",
      },
      hero: {
        availability: "Disponible para nuevos proyectos · 2026",
        titleHtml: "Diseño productos digitales <em>claros</em> y duraderos.",
        subtitle: "Desarrollador full-stack y diseñador de producto entre Abiyán y equipos internacionales. Acompaño a startups y estudios creativos desde la primera idea hasta producción.",
        roleCaption: "Product Design & Engineering",
        ctaPrimary: "Ver proyectos",
        ctaSecondary: "Contactar",
        metrics: [
          { value: "06+", label: "Años de experiencia" },
          { value: "24", label: "Proyectos entregados" },
          { value: "03", label: "Idiomas (FR / EN / ES)" },
        ],
      },
      projects: {
        title: "Proyectos seleccionados",
        subtitle: "Una selección de trabajos recientes que combinan diseño de interfaz, ingeniería sólida e impacto real. Haz clic en cualquier proyecto para ver el caso de estudio completo.",
        allFilter: "Todos",
        categories: {
          web: "Web",
          product: "Producto",
          mobile: "Móvil",
        },
        openCaseStudy: "Caso de estudio",
        liveDemo: "Ver en vivo",
        sourceCode: "Código fuente",
      },
      about: {
        title: "Sobre mí y especialidades",
        statement: "Creo en las interfaces serenas, la tipografía cuidada y el código limpio que perdura en el tiempo.",
        body: "Mi trabajo une diseño de producto e ingeniería de software de forma natural. Ya sea lanzando un MVP, modernizando una plataforma o creando un sistema de diseño, cada decisión busca claridad, velocidad y disfrute al usar el producto.",
        adaptCta: "Adaptar este portafolio",
        capabilities: [
          {
            title: "Frontend e Interfaces",
            items: "HTML5, CSS moderno, JavaScript / TypeScript, React, Next.js, Vue, micro-interacciones, accesibilidad WCAG.",
          },
          {
            title: "Backend y Arquitectura",
            items: "Node.js, Python, APIs REST y GraphQL, PostgreSQL, Supabase, pasarelas de pago y despliegue en la nube.",
          },
          {
            title: "Diseño de Producto y UX",
            items: "Investigación de usuarios, wireframes, prototipado en Figma, design systems, dirección de arte editorial.",
          },
          {
            title: "Herramientas y Calidad",
            items: "Git y GitHub Actions, testing automatizado, Core Web Vitals, SEO técnico y documentación clara.",
          },
        ],
      },
      experience: {
        title: "Trayectoria",
        items: [
          {
            period: "2024 — Actualidad",
            role: "Lead Product Engineer Independiente",
            org: "Estudio Independiente · Abiyán y Remoto",
            description: "Diseño y desarrollo de productos web y móviles para startups fintech, e-commerce y SaaS en Europa, África Occidental y América Latina.",
          },
          {
            period: "2021 — 2024",
            role: "Senior Frontend Developer",
            org: "Atelier Numérique Horizon · París",
            description: "Liderazgo del nuevo design system utilizado por 12 equipos. Reducción del tiempo de carga en un 48 % y puntuación Lighthouse de 99/100.",
          },
          {
            period: "2019 — 2021",
            role: "Desarrollador Web Full-Stack y UI",
            org: "Kora Labs · Dakar / Remoto",
            description: "Desarrollo de paneles operativos, herramientas internas y tiendas online rápidas con analítica en tiempo real.",
          },
        ],
      },
      recommendations: {
        title: "Recomendaciones",
        subtitle: "Opiniones de fundadores, líderes de producto e ingenieros con los que he trabajado.",
        items: [
          {
            quote: "Una combinación poco común de criterio visual impecable y rigor técnico. El rediseño aumentó la conversión móvil un 34 % el primer mes.",
            name: "Claire Beaumont",
            role: "Head of Product · Terra & Form",
          },
          {
            quote: "Entregas limpias, bien documentadas y siempre a tiempo. Anticipa detalles de experiencia de usuario que marcan la diferencia.",
            name: "Mateo Herrera",
            role: "CTO y Cofundador · Voya Mobility",
          },
          {
            quote: "Transformó una herramienta técnica compleja en una plataforma intuitiva que nuestros equipos disfrutan usar cada mañana.",
            name: "Amina Koné",
            role: "Directora de Operaciones · TerraLink Agro",
          },
        ],
      },
      contact: {
        title: "Construyamos algo memorable juntos.",
        subtitle: "¿Tienes un proyecto digital, una colaboración freelance o dudas sobre esta plantilla? Escríbeme — respondo en menos de 24 horas.",
        copy: "Copiar",
        copied: "¡Copiado!",
        toastCopied: "Correo copiado al portapapeles.",
        form: {
          name: "Nombre completo",
          email: "Correo electrónico",
          subject: "Asunto del proyecto",
          message: "Mensaje",
          send: "Enviar mensaje",
          sending: "Enviando...",
          success: "¡Gracias! Tu mensaje ha sido enviado.",
          fallbackMail: "Abriendo tu cliente de correo...",
          errorRequired: "Por favor indica tu nombre, un correo válido y un mensaje.",
          errorSend: "No se pudo enviar ahora. Usa el correo directo.",
        },
      },
      modal: {
        role: "Rol",
        client: "Cliente",
        year: "Año",
        challenge: "Desafío",
        solution: "Solución",
        results: "Resultados",
        prev: "Proyecto anterior",
        next: "Siguiente proyecto",
      },
      customizer: {
        title: "Adaptar este portafolio",
        desc: "Prueba tus datos en vivo y descarga tu archivo config.js listo para subir a tu repositorio de GitHub.",
        name: "Nombre completo",
        email: "Correo de contacto",
        location: "Ciudad / Zona horaria",
        defaultLang: "Idioma predeterminado",
        accent: "Paleta de acento",
        download: "Descargar config.js",
        reset: "Restablecer vista",
        toastDownloaded: "¡config.js descargado! Reemplázalo en tu repo.",
        toastReset: "Vista previa restablecida.",
      },
      footer: {
        customize: "Personalizar",
        guide: "Guía y Recomendaciones",
        backToTop: "Volver arriba ↑",
      },
    },
  },

  // --- Projets / Projects / Proyectos (facile à ajouter ou modifier) ---
  projects: [
    {
      id: "kora-pay",
      index: "01",
      category: "product",
      year: "2026",
      image: "assets/images/project-kora.jpg",
      tags: ["TypeScript", "React", "Node.js", "PostgreSQL"],
      liveUrl: "https://example.com/kora-pay",
      githubUrl: "https://github.com/username/kora-pay",
      title: {
        fr: "Kora Pay — Trésorerie Fintech",
        en: "Kora Pay — Fintech Treasury",
        es: "Kora Pay — Tesorería Fintech",
      },
      client: {
        fr: "Kora Financial",
        en: "Kora Financial",
        es: "Kora Financial",
      },
      role: {
        fr: "Lead Design & Full-Stack",
        en: "Lead Design & Full-Stack",
        es: "Lead Design & Full-Stack",
      },
      summary: {
        fr: "Plateforme de gestion de trésorerie multi-devises pour PME, avec suivi des flux en temps réel et réconciliation automatique.",
        en: "Multi-currency treasury platform for growing SMEs featuring real-time cashflow visibility and automated reconciliation.",
        es: "Plataforma de gestión de tesorería multidivisa para pymes con visibilidad en tiempo real y conciliación automática.",
      },
      challenge: {
        fr: "Les équipes financières jonglaient entre quatre banques et des tableurs manuels, entraînant des erreurs et plusieurs jours de retard dans le reporting mensuel.",
        en: "Finance teams juggled four banking portals and manual spreadsheets, causing reconciliation errors and slow month-end reporting.",
        es: "Los equipos financieros alternaban entre cuatro bancos y hojas de cálculo manuales, generando errores y retrasos en los cierres mensuales.",
      },
      solution: {
        fr: "Création d'une interface épurée unifiant les soldes, prévisions et paiements sortants, accompagnée d'un moteur d'alertes configurables et d'exports comptables instantanés.",
        en: "Designed a calm unified workspace for balances, forecasts, and outgoing payments, backed by configurable alerts and one-click accounting exports.",
        es: "Diseño de un espacio unificado para saldos, previsiones y pagos, respaldado por alertas configurables y exportaciones contables inmediatas.",
      },
      results: {
        fr: "Temps de clôture réduit de 62 % sur les 40 premières entreprises pilotes et taux d'adoption quotidien de 89 %.",
        en: "Cut month-end closing time by 62% across the first 40 pilot companies with an 89% daily active adoption rate.",
        es: "Reducción del tiempo de cierre en un 62 % en las primeras 40 empresas piloto y 89 % de uso diario.",
      },
    },
    {
      id: "terra-form",
      index: "02",
      category: "web",
      year: "2025",
      image: "assets/images/project-terra.jpg",
      tags: ["HTML / CSS", "Next.js", "Stripe", "Headless CMS"],
      liveUrl: "https://example.com/terra-form",
      githubUrl: "https://github.com/username/terra-form",
      title: {
        fr: "Terra & Form — Boutique Éditoriale",
        en: "Terra & Form — Editorial Store",
        es: "Terra & Form — Tienda Editorial",
      },
      client: {
        fr: "Atelier Terra & Form",
        en: "Terra & Form Studio",
        es: "Estudio Terra & Form",
      },
      role: {
        fr: "Direction Artistique & Frontend",
        en: "Art Direction & Frontend",
        es: "Dirección de Arte & Frontend",
      },
      summary: {
        fr: "E-commerce minimaliste dédié à la céramique artisanale, pensé comme un magazine interactif rapide et tactile.",
        en: "Minimalist e-commerce flagship for handcrafted earthenware, conceived as a fast, tactile digital lookbook.",
        es: "Tienda online minimalista dedicada a la cerámica artesanal, concebida como un catálogo editorial rápido y sereno.",
      },
      challenge: {
        fr: "L'ancienne boutique surchargée nuisait à l'image haut de gamme de la marque et souffrait d'un fort taux d'abandon sur mobile.",
        en: "The previous cluttered storefront diluted the brand's craftsmanship and suffered from heavy mobile drop-off.",
        es: "La tienda anterior estaba recargada, restaba valor artesanal a la marca y tenía un alto abandono en móvil.",
      },
      solution: {
        fr: "Nouvelle architecture éditoriale centrée sur la photographie, typographie serif élégante, panier latéral fluide et images optimisées chargées instantanément.",
        en: "Built a photography-led editorial architecture with crisp serif typography, a fluid slide-over cart, and aggressively optimized imagery.",
        es: "Nueva arquitectura editorial centrada en la fotografía, tipografía serif cuidada, carrito lateral ágil e imágenes optimizadas.",
      },
      results: {
        fr: "+34 % de conversion mobile dès le premier mois, temps LCP mesuré à 0,9 seconde et score Lighthouse 100/100.",
        en: "+34% mobile conversion in month one, 0.9s LCP load time, and a 100/100 Lighthouse performance score.",
        es: "+34 % de conversión móvil el primer mes, tiempo LCP de 0,9 s y puntuación Lighthouse 100/100.",
      },
    },
    {
      id: "terralink-agro",
      index: "03",
      category: "product",
      year: "2025",
      image: "assets/images/project-terralink.jpg",
      tags: ["Vue 3", "Python", "Mapbox", "PWA Offline"],
      liveUrl: "https://example.com/terralink",
      githubUrl: "https://github.com/username/terralink-agro",
      title: {
        fr: "TerraLink — Analyse Agricole",
        en: "TerraLink — Harvest Analytics",
        es: "TerraLink — Analítica Agrícola",
      },
      client: {
        fr: "TerraLink Agro",
        en: "TerraLink Agro",
        es: "TerraLink Agro",
      },
      role: {
        fr: "Product Designer & Frontend",
        en: "Product Designer & Frontend",
        es: "Product Designer & Frontend",
      },
      summary: {
        fr: "Application tablette fonctionnant hors ligne pour cartographier les parcelles, suivre les rendements et optimiser l'irrigation.",
        en: "Offline-first tablet application for mapping plots, monitoring seasonal yields, and optimizing irrigation schedules.",
        es: "Aplicación para tableta con modo sin conexión para cartografiar parcelas, seguir cosechas y optimizar el riego.",
      },
      challenge: {
        fr: "Les agronomes travaillaient en zone à faible réseau et avaient besoin de visualiser des cartes et graphiques lisibles même en plein soleil.",
        en: "Field agronomists worked in low-connectivity areas and needed high-legibility maps and charts under bright outdoor light.",
        es: "Los agrónomos trabajaban con poca conectividad y necesitaban mapas y gráficos legibles a plena luz del sol.",
      },
      solution: {
        fr: "Interface PWA avec synchronisation différée, contraste naturel sauge & crème pensé pour tablette, et rapports synthétiques exportables en PDF.",
        en: "Shipped an offline-capable PWA with deferred sync, outdoor-friendly sage and cream contrast, and one-tap PDF field reports.",
        es: "PWA con sincronización diferida, paleta natural de alto contraste y reportes de campo exportables en PDF.",
      },
      results: {
        fr: "Déployée sur plus de 1 800 hectares suivis activement et baisse de 21 % de la consommation d'eau estimée.",
        en: "Deployed across 1,800+ actively monitored hectares, contributing to an estimated 21% drop in water usage.",
        es: "Implementada en más de 1.800 hectáreas monitoreadas con una reducción estimada del 21 % en consumo de agua.",
      },
    },
    {
      id: "voya-mobility",
      index: "04",
      category: "mobile",
      year: "2024",
      image: "assets/images/project-voya.jpg",
      tags: ["React Native", "TypeScript", "GraphQL", "Maps"],
      liveUrl: "https://example.com/voya",
      githubUrl: "https://github.com/username/voya-mobility",
      title: {
        fr: "Voya — Mobilité Urbaine",
        en: "Voya — Urban Mobility",
        es: "Voya — Movilidad Urbana",
      },
      client: {
        fr: "Voya Transit",
        en: "Voya Transit",
        es: "Voya Transit",
      },
      role: {
        fr: "Mobile UI & Engineering",
        en: "Mobile UI & Engineering",
        es: "Mobile UI & Engineering",
      },
      summary: {
        fr: "Compagnon de trajet urbain combinant bus, train léger et marche à pied avec alertes trafic fiables en temps réel.",
        en: "Everyday urban transit companion unifying buses, light rail, and walking routes with dependable live arrival alerts.",
        es: "Asistente de movilidad urbana que combina autobús, tren ligero y caminata con alertas fiables en tiempo real.",
      },
      challenge: {
        fr: "Les voyageurs perdaient confiance face à des applications encombrées et des estimations d'arrivée incohérentes aux heures de pointe.",
        en: "Commuters struggled with cluttered transit apps and unreliable arrival estimates during peak hours.",
        es: "Los viajeros se frustraban con aplicaciones saturadas y horarios poco fiables en hora punta.",
      },
      solution: {
        fr: "Conception d'une carte ultra-lisible mettant en valeur uniquement l'itinéraire choisi, navigation à une main et mises à jour en temps réel basse consommation.",
        en: "Created a distraction-free map spotlighting only the active route, thumb-friendly bottom controls, and battery-light live updates.",
        es: "Mapa limpio centrado en la ruta activa, controles accesibles con una mano y actualizaciones eficientes de batería.",
      },
      results: {
        fr: "Note moyenne de 4,8/5 sur les stores et 45 000 trajets planifiés chaque semaine après le lancement.",
        en: "4.8/5 average store rating with 45,000+ weekly trips planned within three months of launch.",
        es: "Valoración media de 4,8/5 y más de 45.000 viajes planificados cada semana tras el lanzamiento.",
      },
    },
  ],
};
