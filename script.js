/* ============================================================
   CLÍNICA VETERINÀRIA CANTÀBRIA — script.js
   Vanilla JS, modular, no dependencies.
   ============================================================ */
(function () {
  'use strict';

  /* ============================================================
     i18n TRANSLATIONS
     ============================================================ */
  const I18N = {
    ca: {
      'urgency.label': 'Urgències telefòniques:',
      'nav.home': 'Inici',
      'nav.services': 'Serveis',
      'nav.reviews': 'Opinions',
      'nav.team': 'Equip',
      'nav.faq': 'Preguntes freqüents',
      'nav.consult': 'Consulta',
      'nav.gallery': 'Galeria',
      'nav.location': 'On som',
      'nav.contact': 'Contacte',
      'nav.call': 'Trucar',

      'hero.eyebrow': 'Clínica veterinària · Barcelona',
      'hero.title': 'Cuidem la salut de la teva mascota amb proximitat i experiència',
      'hero.sub': 'A la Clínica Veterinària Cantàbria oferim atenció veterinària personalitzada a Barcelona, amb serveis de prevenció, diagnòstic, tractaments mèdics i cura integral per a gossos, gats i animals de companyia.',
      'hero.cta1': 'Trucar ara',
      'hero.cta2': 'Fer una consulta',
      'hero.cta3': 'Com arribar',
      'hero.microcopy': 'Sense cita prèvia · Atenció per ordre d\'arribada',
      'hero.status.checking': 'Comprovant horari…',
      'hero.status.open': 'Obert ara',
      'hero.status.closed': 'Tancat ara',
      'hero.card.hours': 'Horari',
      'hero.card.phone': 'Telèfon',
      'hero.card.emergency': 'Urgències telefòniques',
      'hero.card.weekdays': 'Dl–Dv',
      'hero.card.saturday': 'Dissabte',

      'trust.1.title': 'Atenció propera',
      'trust.1.text': 'Tracte humà, explicacions clares i seguiment personalitzat.',
      'trust.2.title': 'Diagnòstic veterinari',
      'trust.2.text': 'Analítiques, ecografies, radiografies i electrocardiogrames.',
      'trust.3.title': 'Prevenció i seguiment',
      'trust.3.text': 'Visites periòdiques, vacunes i desparasitacions al dia.',
      'trust.4.title': 'Urgències telefòniques',
      'trust.4.text': 'Et orientem fora de l\'horari habitual quan ho necessitis.',

      'services.eyebrow': 'Serveis',
      'services.title': 'Serveis veterinaris',
      'services.sub': 'Una atenció integral per acompanyar la salut de la teva mascota en cada etapa.',
      'services.1.title': 'Medicina preventiva',
      'services.1.text': 'Visites, revisions, vacunes i desparasitacions per mantenir la salut de la teva mascota al dia.',
      'services.2.title': 'Diagnòstic veterinari',
      'services.2.text': 'Analítiques de sang, ecografies, radiografies i electrocardiogrames per obtenir diagnòstics precisos.',
      'services.3.title': 'Cirurgia i hospitalització diürna',
      'services.3.text': 'Procediments quirúrgics i seguiment durant el dia amb atenció professional i propera.',
      'services.4.title': 'Salut dental',
      'services.4.text': 'Higienes dentals i neteges de boca per prevenir problemes orals i millorar el benestar.',
      'services.5.title': 'Especialitats veterinàries',
      'services.5.text': 'Oftalmologia, traumatologia i dermatologia per abordar necessitats específiques de salut.',
      'services.6.title': 'Nutrició i complements',
      'services.6.text': 'Alimentació, dietes de prescripció i complements adequats per a cada etapa i necessitat.',
      'services.7.title': 'Urgències telefòniques',
      'services.7.text': 'Telèfon d\'urgències telefòniques per orientar-te quan la teva mascota necessita ajuda fora de l\'horari habitual.',
      'services.8.title': 'Servei a domicili',
      'services.8.text': 'No oferim servei a domicili. Atenem totes les visites a la clínica, on disposem de l\'equipament i les condicions necessàries per oferir la millor atenció a la teva mascota.',
      'services.cta': 'Consultar un servei',

      'reviews.eyebrow': 'Opinions reals',
      'reviews.title': 'Què en diuen els nostres clients',
      'reviews.sub': 'Opinions reals de clients publicades a Google.',
      'reviews.summary': 'Opinions verificades a Google',
      'reviews.cta': 'Veure opinions a Google',
      'reviews.placeholder': 'Les opinions es carregaran directament des de Google. Mentrestant, pots consultar-les fent clic al botó superior.',
      'reviews.loading': 'Carregant opinions…',

      'team.eyebrow': 'El nostre equip',
      'team.title': 'Dues veterinàries, una vocació',
      'team.text': 'El nostre equip està format per dues veterinàries amb experiència, vocació i un tracte proper. Treballem cada dia per oferir una atenció veterinària rigorosa, honesta i adaptada a les necessitats de cada mascota i de cada família.',
      'team.point1': 'Atenció clínica, prevenció i seguiment',
      'team.point2': 'Explicacions clares i decisions compartides',
      'team.point3': 'Compromís amb el benestar animal',

      'faq.eyebrow': 'Resolem dubtes',
      'faq.title': 'Preguntes freqüents',
      'faq.sub': 'Resolem alguns dels dubtes més habituals abans de visitar-nos.',

      'consult.eyebrow': 'Contacta amb nosaltres',
      'consult.title': 'Fes una consulta',
      'consult.sub': 'Explica\'ns què necessita la teva mascota i et respondrem el més aviat possible.',
      'consult.phone': 'Telèfon',
      'consult.email': 'Email',
      'consult.urgency': 'Urgències telefòniques',

      'form.name': 'Nom i cognoms *',
      'form.phone': 'Telèfon *',
      'form.email': 'Email *',
      'form.petName': 'Nom de la mascota',
      'form.animalType': 'Tipus d\'animal',
      'form.animalType.select': 'Selecciona…',
      'form.animalType.dog': 'Gos',
      'form.animalType.cat': 'Gat',
      'form.animalType.rabbit': 'Conill',
      'form.animalType.bird': 'Ocell',
      'form.animalType.other': 'Altre',
      'form.reason': 'Motiu de la consulta',
      'form.message': 'Missatge *',
      'form.privacy': 'He llegit i accepto la ',
      'form.privacyLink': 'política de privacitat',
      'form.submit': 'Enviar consulta',
      'form.success': 'Gràcies! Hem rebut la teva consulta i et respondrem el més aviat possible.',
      'form.error': 'No s\'ha pogut enviar la consulta. Si us plau, prova-ho de nou o truca\'ns directament.',
      'form.errors.required': 'Aquest camp és obligatori.',
      'form.errors.email': 'Introdueix un email vàlid.',
      'form.errors.phone': 'Introdueix un telèfon vàlid.',
      'form.errors.privacy': 'Has d\'acceptar la política de privacitat.',

      'gallery.eyebrow': 'Coneix la clínica',
      'gallery.title': 'La nostra clínica',
      'gallery.sub': 'Un espai pensat per oferir una atenció veterinària propera, còmoda i professional.',

      'sponsors.eyebrow': 'Col·laboradors',
      'sponsors.title': 'Els nostres patrocinadors',
      'sponsors.sub': 'Empreses i entitats que donen suport a la clínica.',

      'location.eyebrow': 'Ens trobaràs aquí',
      'location.title': 'On som',
      'location.intro': 'Ens trobaràs a C/ Josep Miret 15, Barcelona. Hi pots arribar a peu, amb transport públic o cotxe.',
      'location.address': 'Adreça',
      'location.phone': 'Telèfon',
      'location.email': 'Email',
      'location.emergency': 'Urgències telefòniques',
      'location.hours': 'Horari',
      'location.weekdays': 'Dilluns a divendres',
      'location.saturday': 'Dissabte',
      'location.sunday': 'Diumenge',
      'location.closed': 'Tancat',
      'location.cta': 'Obrir a Google Maps',
      'location.mapPlaceholder': 'El mapa es carrega des de Google Maps. Accepta les cookies o fes clic per carregar-lo.',
      'location.loadMap': 'Carregar el mapa',

      'final.title': 'Tens dubtes sobre la salut de la teva mascota?',
      'final.sub': 'Truca\'ns o envia\'ns una consulta i t\'ajudarem a trobar la millor opció.',
      'final.cta1': 'Trucar al 933 133 267',
      'final.cta2': 'Enviar consulta',
      'final.cta3': 'Urgències: 609 312 970',

      'footer.tag': 'Atenció veterinària propera i professional a Barcelona.',
      'footer.contact': 'Contacte',
      'footer.hours': 'Horari',
      'footer.navigation': 'Navegació',
      'footer.legal': 'Legal',
      'footer.emergency': 'Urgències',
      'footer.weekdays': 'Dl–Dv',
      'footer.saturday': 'Dissabte',
      'footer.sunday': 'Diumenge',
      'footer.closed': 'Tancat',
      'footer.legalNotice': 'Avís legal',
      'footer.privacy': 'Política de privacitat',
      'footer.cookies': 'Política de cookies',
      'footer.terms': 'Termes i condicions',
      'footer.cookiePrefs': 'Preferències de cookies',
      'footer.rights': 'Tots els drets reservats.',

      'cookies.title': 'Utilitzem cookies',
      'cookies.text': 'Utilitzem cookies pròpies i de tercers per millorar la teva experiència, analitzar el trànsit i mostrar contingut com el mapa de Google Maps. Pots acceptar, rebutjar o configurar les teves preferències. Més info a la <a href="legal.html#cookies">política de cookies</a>.',
      'cookies.accept': 'Acceptar',
      'cookies.reject': 'Rebutjar',
      'cookies.configure': 'Configurar',
      'cookies.modalTitle': 'Preferències de cookies',
      'cookies.modalText': 'Pots triar quins tipus de cookies vols permetre. Les essencials són necessàries perquè el lloc funcioni.',
      'cookies.essential': 'Cookies essencials',
      'cookies.essentialText': 'Necessàries per al funcionament bàsic del lloc.',
      'cookies.functional': 'Cookies funcionals',
      'cookies.functionalText': 'Permeten funcionalitats com el mapa de Google Maps i l\'idioma preferit.',
      'cookies.analytics': 'Cookies analítiques',
      'cookies.analyticsText': 'Ens ajuden a entendre com s\'utilitza el web per millorar-lo.',
      'cookies.cancel': 'Cancel·lar',
      'cookies.save': 'Desar preferències',

      'faq.items': [
        {
          q: 'Com puc demanar cita a la Clínica Veterinària Cantàbria?',
          a: 'No treballem amb cita prèvia: atenem per ordre d\'arribada. Pots contactar amb nosaltres trucant al 933 133 267, emplenant el formulari d\'aquesta mateixa pàgina o enviant-nos un correu electrònic. Et responem el més aviat possible. L\'horari d\'atenció és de dilluns a divendres de 10:00 a 14:00 i de 16:30 a 20:30, i dissabtes de 10:00 a 14:00.'
        },
        {
          q: 'Teniu servei d\'urgències veterinàries?',
          a: 'Sí, disposem d\'un telèfon d\'urgències veterinàries telefòniques. Si la teva mascota necessita atenció urgent fora de l\'horari habitual, pots trucar-nos i t\'orientarem sobre els passos a seguir. Per a urgències greus fora d\'horari, també et podem indicar el centre d\'urgències més proper.'
        },
        {
          q: 'Feu visites a domicili a Barcelona?',
          a: 'No, no oferim servei a domicili. Atenem totes les visites a la clínica, on disposem de l\'equipament i les condicions necessàries per oferir la millor atenció a la teva mascota.'
        },
        {
          q: 'Quins animals ateneu?',
          a: 'Atenem principalment gossos, gats i animals de companyia. Si tens dubtes sobre el teu cas concret, contacta amb nosaltres abans de venir.'
        },
        {
          q: 'Feu vacunes i desparasitacions?',
          a: 'Sí, realitzem vacunacions i desparasitacions adaptades a l\'edat, l\'estat de salut i l\'estil de vida de cada mascota.'
        },
        {
          q: 'Disposeu de proves diagnòstiques?',
          a: 'Sí, oferim proves com analítiques de sang, ecografies, radiografies i electrocardiogrames per ajudar a obtenir un diagnòstic adequat.'
        },
        {
          q: 'Puc comprar alimentació o dietes de prescripció?',
          a: 'Sí, disposem d\'alimentació, dietes de prescripció i complements per a mascotes segons les necessitats de cada animal.'
        },
        {
          q: 'Què he de fer si la meva mascota necessita atenció urgent?',
          a: 'Truca al telèfon d\'urgències telefòniques 609 312 970 perquè puguem orientar-te. En casos greus fora de l\'horari habitual, et podem indicar el centre d\'urgències més proper.'
        }
      ]
    },

    es: {
      'urgency.label': 'Urgencias telefónicas:',
      'nav.home': 'Inicio',
      'nav.services': 'Servicios',
      'nav.reviews': 'Opiniones',
      'nav.team': 'Equipo',
      'nav.faq': 'Preguntas frecuentes',
      'nav.consult': 'Consulta',
      'nav.gallery': 'Galería',
      'nav.location': 'Dónde estamos',
      'nav.contact': 'Contacto',
      'nav.call': 'Llamar',

      'hero.eyebrow': 'Clínica veterinaria · Barcelona',
      'hero.title': 'Cuidamos la salud de tu mascota con cercanía y experiencia',
      'hero.sub': 'En Clínica Veterinària Cantàbria ofrecemos atención veterinaria personalizada en Barcelona, con servicios de prevención, diagnóstico, tratamientos médicos y cuidado integral para perros, gatos y animales de compañía.',
      'hero.cta1': 'Llamar ahora',
      'hero.cta2': 'Hacer una consulta',
      'hero.cta3': 'Cómo llegar',
      'hero.microcopy': 'Sin cita previa · Atención por orden de llegada',
      'hero.status.checking': 'Comprobando horario…',
      'hero.status.open': 'Abierto ahora',
      'hero.status.closed': 'Cerrado ahora',
      'hero.card.hours': 'Horario',
      'hero.card.phone': 'Teléfono',
      'hero.card.emergency': 'Urgencias telefónicas',
      'hero.card.weekdays': 'L–V',
      'hero.card.saturday': 'Sábado',

      'trust.1.title': 'Atención cercana',
      'trust.1.text': 'Trato humano, explicaciones claras y seguimiento personalizado.',
      'trust.2.title': 'Diagnóstico veterinario',
      'trust.2.text': 'Analíticas, ecografías, radiografías y electrocardiogramas.',
      'trust.3.title': 'Prevención y seguimiento',
      'trust.3.text': 'Visitas periódicas, vacunas y desparasitaciones al día.',
      'trust.4.title': 'Urgencias telefónicas',
      'trust.4.text': 'Te orientamos fuera del horario habitual cuando lo necesites.',

      'services.eyebrow': 'Servicios',
      'services.title': 'Servicios veterinarios',
      'services.sub': 'Una atención integral para acompañar la salud de tu mascota en cada etapa.',
      'services.1.title': 'Medicina preventiva',
      'services.1.text': 'Visitas, revisiones, vacunas y desparasitaciones para mantener la salud de tu mascota al día.',
      'services.2.title': 'Diagnóstico veterinario',
      'services.2.text': 'Analíticas de sangre, ecografías, radiografías y electrocardiogramas para obtener diagnósticos precisos.',
      'services.3.title': 'Cirugía y hospitalización diurna',
      'services.3.text': 'Procedimientos quirúrgicos y seguimiento durante el día con atención profesional y cercana.',
      'services.4.title': 'Salud dental',
      'services.4.text': 'Higienes dentales y limpiezas de boca para prevenir problemas orales y mejorar el bienestar.',
      'services.5.title': 'Especialidades veterinarias',
      'services.5.text': 'Oftalmología, traumatología y dermatología para abordar necesidades específicas de salud.',
      'services.6.title': 'Nutrición y complementos',
      'services.6.text': 'Alimentación, dietas de prescripción y complementos adecuados para cada etapa y necesidad.',
      'services.7.title': 'Urgencias telefónicas',
      'services.7.text': 'Teléfono de urgencias telefónicas para orientarte cuando tu mascota necesita ayuda fuera del horario habitual.',
      'services.8.title': 'Servicio a domicilio',
      'services.8.text': 'No ofrecemos servicio a domicilio. Atendemos todas las visitas en la clínica, donde disponemos del equipamiento y las condiciones necesarias para ofrecer la mejor atención a tu mascota.',
      'services.cta': 'Consultar un servicio',

      'reviews.eyebrow': 'Opiniones reales',
      'reviews.title': 'Qué dicen nuestros clientes',
      'reviews.sub': 'Opiniones reales de clientes publicadas en Google.',
      'reviews.summary': 'Opiniones verificadas en Google',
      'reviews.cta': 'Ver opiniones en Google',
      'reviews.placeholder': 'Las opiniones se cargarán directamente desde Google. Mientras tanto, puedes consultarlas haciendo clic en el botón superior.',
      'reviews.loading': 'Cargando opiniones…',

      'team.eyebrow': 'Nuestro equipo',
      'team.title': 'Dos veterinarias, una vocación',
      'team.text': 'Nuestro equipo está formado por dos veterinarias con experiencia, vocación y un trato cercano. Trabajamos cada día para ofrecer una atención veterinaria rigurosa, honesta y adaptada a las necesidades de cada mascota y de cada familia.',
      'team.point1': 'Atención clínica, prevención y seguimiento',
      'team.point2': 'Explicaciones claras y decisiones compartidas',
      'team.point3': 'Compromiso con el bienestar animal',

      'faq.eyebrow': 'Resolvemos dudas',
      'faq.title': 'Preguntas frecuentes',
      'faq.sub': 'Resolvemos algunas de las dudas más habituales antes de visitarnos.',

      'consult.eyebrow': 'Contacta con nosotros',
      'consult.title': 'Haz una consulta',
      'consult.sub': 'Explícanos qué necesita tu mascota y te responderemos lo antes posible.',
      'consult.phone': 'Teléfono',
      'consult.email': 'Email',
      'consult.urgency': 'Urgencias telefónicas',

      'form.name': 'Nombre y apellidos *',
      'form.phone': 'Teléfono *',
      'form.email': 'Email *',
      'form.petName': 'Nombre de la mascota',
      'form.animalType': 'Tipo de animal',
      'form.animalType.select': 'Selecciona…',
      'form.animalType.dog': 'Perro',
      'form.animalType.cat': 'Gato',
      'form.animalType.rabbit': 'Conejo',
      'form.animalType.bird': 'Pájaro',
      'form.animalType.other': 'Otro',
      'form.reason': 'Motivo de la consulta',
      'form.message': 'Mensaje *',
      'form.privacy': 'He leído y acepto la ',
      'form.privacyLink': 'política de privacidad',
      'form.submit': 'Enviar consulta',
      'form.success': '¡Gracias! Hemos recibido tu consulta y te responderemos lo antes posible.',
      'form.error': 'No se ha podido enviar la consulta. Por favor, inténtalo de nuevo o llámanos directamente.',
      'form.errors.required': 'Este campo es obligatorio.',
      'form.errors.email': 'Introduce un email válido.',
      'form.errors.phone': 'Introduce un teléfono válido.',
      'form.errors.privacy': 'Debes aceptar la política de privacidad.',

      'gallery.eyebrow': 'Conoce la clínica',
      'gallery.title': 'Nuestra clínica',
      'gallery.sub': 'Un espacio pensado para ofrecer una atención veterinaria cercana, cómoda y profesional.',

      'sponsors.eyebrow': 'Colaboradores',
      'sponsors.title': 'Nuestros patrocinadores',
      'sponsors.sub': 'Empresas y entidades que apoyan a la clínica.',

      'location.eyebrow': 'Nos encontrarás aquí',
      'location.title': 'Dónde estamos',
      'location.intro': 'Nos encontrarás en C/ Josep Miret 15, Barcelona. Puedes llegar a pie, en transporte público o en coche.',
      'location.address': 'Dirección',
      'location.phone': 'Teléfono',
      'location.email': 'Email',
      'location.emergency': 'Urgencias telefónicas',
      'location.hours': 'Horario',
      'location.weekdays': 'Lunes a viernes',
      'location.saturday': 'Sábado',
      'location.sunday': 'Domingo',
      'location.closed': 'Cerrado',
      'location.cta': 'Abrir en Google Maps',
      'location.mapPlaceholder': 'El mapa se carga desde Google Maps. Acepta las cookies o haz clic para cargarlo.',
      'location.loadMap': 'Cargar el mapa',

      'final.title': '¿Tienes dudas sobre la salud de tu mascota?',
      'final.sub': 'Llámanos o envíanos una consulta y te ayudaremos a encontrar la mejor opción.',
      'final.cta1': 'Llamar al 933 133 267',
      'final.cta2': 'Enviar consulta',
      'final.cta3': 'Urgencias: 609 312 970',

      'footer.tag': 'Atención veterinaria cercana y profesional en Barcelona.',
      'footer.contact': 'Contacto',
      'footer.hours': 'Horario',
      'footer.navigation': 'Navegación',
      'footer.legal': 'Legal',
      'footer.emergency': 'Urgencias',
      'footer.weekdays': 'L–V',
      'footer.saturday': 'Sábado',
      'footer.sunday': 'Domingo',
      'footer.closed': 'Cerrado',
      'footer.legalNotice': 'Aviso legal',
      'footer.privacy': 'Política de privacidad',
      'footer.cookies': 'Política de cookies',
      'footer.terms': 'Términos y condiciones',
      'footer.cookiePrefs': 'Preferencias de cookies',
      'footer.rights': 'Todos los derechos reservados.',

      'cookies.title': 'Usamos cookies',
      'cookies.text': 'Usamos cookies propias y de terceros para mejorar tu experiencia, analizar el tráfico y mostrar contenido como el mapa de Google Maps. Puedes aceptar, rechazar o configurar tus preferencias. Más info en la <a href="legal.html#cookies">política de cookies</a>.',
      'cookies.accept': 'Aceptar',
      'cookies.reject': 'Rechazar',
      'cookies.configure': 'Configurar',
      'cookies.modalTitle': 'Preferencias de cookies',
      'cookies.modalText': 'Puedes elegir qué tipos de cookies quieres permitir. Las esenciales son necesarias para que el sitio funcione.',
      'cookies.essential': 'Cookies esenciales',
      'cookies.essentialText': 'Necesarias para el funcionamiento básico del sitio.',
      'cookies.functional': 'Cookies funcionales',
      'cookies.functionalText': 'Permiten funcionalidades como el mapa de Google Maps y el idioma preferido.',
      'cookies.analytics': 'Cookies analíticas',
      'cookies.analyticsText': 'Nos ayudan a entender cómo se usa la web para mejorarla.',
      'cookies.cancel': 'Cancelar',
      'cookies.save': 'Guardar preferencias',

      'faq.items': [
        {
          q: '¿Cómo puedo pedir cita en la Clínica Veterinària Cantàbria?',
          a: 'No trabajamos con cita previa: atendemos por orden de llegada. Puedes contactarnos llamando al 933 133 267, rellenando el formulario de esta misma página o enviándonos un correo electrónico. Te responderemos lo antes posible. El horario de atención es de lunes a viernes de 10:00 a 14:00 y de 16:30 a 20:30, y sábados de 10:00 a 14:00.'
        },
        {
          q: '¿Tenéis servicio de urgencias veterinarias?',
          a: 'Sí, disponemos de un teléfono de urgencias veterinarias telefónicas. Si tu mascota necesita atención urgente fuera del horario habitual, puedes llamarnos y te orientaremos sobre los pasos a seguir. Para urgencias graves fuera de horario, también podemos indicarte el centro de urgencias más cercano.'
        },
        {
          q: '¿Hacéis visitas a domicilio en Barcelona?',
          a: 'No, no ofrecemos servicio a domicilio. Atendemos todas las visitas en la clínica, donde disponemos del equipamiento y las condiciones necesarias para ofrecer la mejor atención a tu mascota.'
        },
        {
          q: '¿Qué animales atendéis?',
          a: 'Atendemos principalmente perros, gatos y animales de compañía. Si tienes dudas sobre tu caso concreto, contáctanos antes de venir.'
        },
        {
          q: '¿Hacéis vacunas y desparasitaciones?',
          a: 'Sí, realizamos vacunaciones y desparasitaciones adaptadas a la edad, el estado de salud y el estilo de vida de cada mascota.'
        },
        {
          q: '¿Disponéis de pruebas diagnósticas?',
          a: 'Sí, ofrecemos pruebas como analíticas de sangre, ecografías, radiografías y electrocardiogramas para ayudar a obtener un diagnóstico adecuado.'
        },
        {
          q: '¿Puedo comprar alimentación o dietas de prescripción?',
          a: 'Sí, disponemos de alimentación, dietas de prescripción y complementos para mascotas según las necesidades de cada animal.'
        },
        {
          q: '¿Qué debo hacer si mi mascota necesita atención urgente?',
          a: 'Llama al teléfono de urgencias telefónicas 609 312 970 para que podamos orientarte. En casos graves fuera del horario habitual, podemos indicarte el centro de urgencias más cercano.'
        }
      ]
    }
  };

  /* ============================================================
     STATE
     ============================================================ */
  const STORAGE_LANG = 'cantabria-lang';
  const STORAGE_COOKIES = 'cantabria-cookies';
  let currentLang = localStorage.getItem(STORAGE_LANG) || 'ca';

  /* ============================================================
     i18n APPLY
     ============================================================ */
  function applyI18n(lang) {
    currentLang = lang;
    const dict = I18N[lang];
    document.documentElement.lang = lang;

    // All elements with data-i18n
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      let value = dict[key];
      // Admin override (admin.js): texto editado desde el panel
      const ov = window.__cvOv && window.__cvOv(lang, key);
      if (ov != null) value = ov;
      if (value !== undefined) {
        // Handle elements that have HTML markup inside (e.g. cookies.text with links)
        if (typeof value === 'string' && value.includes('<a')) {
          el.innerHTML = value;
        } else {
          el.textContent = value;
        }
      }
    });

    // Update lang buttons aria
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      const isActive = btn.dataset.lang === lang;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    });

    // Render FAQ items
    renderFAQ(lang);

    // Update open status text
    updateOpenStatus();

    // Save preference
    localStorage.setItem(STORAGE_LANG, lang);

    // Hook para admin.js (reseñas, patrocinadores, overrides)
    if (window.__cvAfterI18n) window.__cvAfterI18n(lang);
  }

  /* ============================================================
     LANGUAGE SWITCH
     ============================================================ */
  function initLanguageSwitch() {
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const lang = btn.dataset.lang;
        if (lang && lang !== currentLang) applyI18n(lang);
      });
    });
  }

  /* ============================================================
     HEADER SCROLL
     ============================================================ */
  function initHeaderScroll() {
    const header = document.getElementById('site-header');
    const onScroll = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 4);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ============================================================
     MOBILE MENU
     ============================================================ */
  function initMobileMenu() {
    const toggle = document.querySelector('.menu-toggle');
    const nav = document.getElementById('nav-mobile');
    if (!toggle || !nav) return;

    const close = () => {
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Obrir menú');
      nav.classList.remove('is-open');
      document.body.classList.remove('no-scroll');
    };
    const open = () => {
      toggle.setAttribute('aria-expanded', 'true');
      toggle.setAttribute('aria-label', 'Tancar menú');
      nav.classList.add('is-open');
    };

    toggle.addEventListener('click', () => {
      const isOpen = toggle.getAttribute('aria-expanded') === 'true';
      isOpen ? close() : open();
    });

    nav.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', close);
    });

    // Close on Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) close();
    });
  }

  /* ============================================================
     FAQ
     ============================================================ */
  function renderFAQ(lang) {
    const list = document.getElementById('faq-list');
    if (!list) return;
    // Las FAQ editadas desde el panel #admin tienen prioridad
    const items = (window.__cvFaqItems && window.__cvFaqItems(lang)) || I18N[lang]['faq.items'] || [];

    list.innerHTML = items.map((item, idx) => `
      <article class="faq-item">
        <button type="button" class="faq-q" aria-expanded="false" aria-controls="faq-a-${idx}" id="faq-q-${idx}">
          <span>${escapeHtml(item.q)}</span>
          <span class="faq-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          </span>
        </button>
        <div class="faq-a" id="faq-a-${idx}" role="region" aria-labelledby="faq-q-${idx}">
          <div class="faq-a-inner">${escapeHtml(item.a)}</div>
        </div>
      </article>
    `).join('');

    list.querySelectorAll('.faq-item').forEach((item) => {
      const btn = item.querySelector('.faq-q');
      btn.addEventListener('click', () => toggleFAQ(item, btn));
    });
  }

  function toggleFAQ(item, btn) {
    const isOpen = item.classList.contains('is-open');
    // Close all
    document.querySelectorAll('.faq-item.is-open').forEach((other) => {
      if (other !== item) {
        other.classList.remove('is-open');
        other.querySelector('.faq-q').setAttribute('aria-expanded', 'false');
      }
    });
    // Toggle this one
    item.classList.toggle('is-open', !isOpen);
    btn.setAttribute('aria-expanded', !isOpen ? 'true' : 'false');
  }

  function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }

  /* ============================================================
     GALLERY CAROUSEL
     ============================================================ */
  function initGallery() {
    const track = document.getElementById('gallery-track');
    const carousel = document.getElementById('gallery-carousel');
    if (!track || !carousel) return;

    const slides = track.querySelectorAll('.gallery-slide');
    const dots = carousel.querySelectorAll('.gallery-dot');
    const prev = carousel.querySelector('.gallery-prev');
    const next = carousel.querySelector('.gallery-next');
    const total = slides.length;
    let current = 0;
    let autoplayTimer = null;
    const AUTOPLAY_MS = 4000;

    function goTo(index, userInitiated = false) {
      current = (index + total) % total;
      track.style.transform = `translateX(-${current * 100}%)`;
      dots.forEach((dot, i) => {
        dot.classList.toggle('is-active', i === current);
        dot.setAttribute('aria-selected', i === current ? 'true' : 'false');
      });
      if (userInitiated) restartAutoplay();
    }
    function nextSlide() { goTo(current + 1); }
    function prevSlide() { goTo(current - 1); }

    function startAutoplay() {
      stopAutoplay();
      autoplayTimer = setInterval(nextSlide, AUTOPLAY_MS);
    }
    function stopAutoplay() {
      if (autoplayTimer) { clearInterval(autoplayTimer); autoplayTimer = null; }
    }
    function restartAutoplay() {
      stopAutoplay();
      startAutoplay();
    }

    prev.addEventListener('click', () => { prevSlide(); restartAutoplay(); });
    next.addEventListener('click', () => { nextSlide(); restartAutoplay(); });
    dots.forEach((dot, i) => {
      dot.addEventListener('click', () => goTo(i, true));
    });

    // Pause on hover
    carousel.addEventListener('mouseenter', stopAutoplay);
    carousel.addEventListener('mouseleave', startAutoplay);
    // Pause when off-screen / page hidden
    document.addEventListener('visibilitychange', () => {
      document.hidden ? stopAutoplay() : startAutoplay();
    });

    // Swipe (touch)
    let touchStartX = 0;
    let touchEndX = 0;
    track.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
      stopAutoplay();
    }, { passive: true });
    track.addEventListener('touchend', (e) => {
      touchEndX = e.changedTouches[0].screenX;
      const diff = touchEndX - touchStartX;
      if (Math.abs(diff) > 40) diff > 0 ? prevSlide() : nextSlide();
      restartAutoplay();
    }, { passive: true });

    // Keyboard accessibility
    carousel.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') { e.preventDefault(); prevSlide(); restartAutoplay(); }
      if (e.key === 'ArrowRight') { e.preventDefault(); nextSlide(); restartAutoplay(); }
    });

    startAutoplay();
  }

  /* ============================================================
     FORM
     ============================================================ */
  function initForm() {
    const form = document.getElementById('consult-form');
    if (!form) return;

    const feedback = document.getElementById('form-feedback');
    const submitBtn = form.querySelector('button[type="submit"]');

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      clearErrors(form);

      // Honeypot
      const hp = form.querySelector('input[name="website"]');
      if (hp && hp.value.trim() !== '') {
        // Looks like a bot - silently "succeed"
        showFeedback('success');
        form.reset();
        return;
      }

      // Validate
      const errors = validateForm(form);
      if (Object.keys(errors).length > 0) {
        showErrors(form, errors);
        const firstErrorField = form.querySelector(`[name="${Object.keys(errors)[0]}"]`);
        if (firstErrorField) firstErrorField.focus();
        return;
      }

      // Submit
      submitBtn.classList.add('is-loading');
      submitBtn.disabled = true;

      try {
        const formData = new FormData(form);
        const action = form.getAttribute('action');

        // If Formspree endpoint is still placeholder, simulate (for demo only)
        if (action.includes('YOUR_FORM_ID')) {
          console.warn('[Cantàbria] Form action is a placeholder. Configure Formspree in index.html or backend in README.md.');
          await sleep(1200);
          showFeedback('success');
          form.reset();
          return;
        }

        const response = await fetch(action, {
          method: 'POST',
          body: formData,
          headers: { 'Accept': 'application/json' }
        });

        if (response.ok) {
          showFeedback('success');
          form.reset();
        } else {
          showFeedback('error');
        }
      } catch (err) {
        console.error('[Cantàbria] Form submission error:', err);
        showFeedback('error');
      } finally {
        submitBtn.classList.remove('is-loading');
        submitBtn.disabled = false;
      }
    });

    // Clear errors on input
    form.querySelectorAll('input, select, textarea').forEach((field) => {
      field.addEventListener('input', () => {
        clearFieldError(form, field.name);
      });
      field.addEventListener('change', () => {
        clearFieldError(form, field.name);
      });
    });

    function showFeedback(type) {
      const dict = I18N[currentLang];
      feedback.textContent = type === 'success' ? dict['form.success'] : dict['form.error'];
      feedback.className = 'form-feedback ' + (type === 'success' ? 'is-success' : 'is-error');
      feedback.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }

  function validateForm(form) {
    const errors = {};
    const dict = I18N[currentLang];
    const data = {
      name: form.elements.name.value.trim(),
      phone: form.elements.phone.value.trim(),
      email: form.elements.email.value.trim(),
      message: form.elements.message.value.trim(),
      privacy: form.elements.privacy.checked
    };

    if (!data.name) errors.name = dict['form.errors.required'];
    if (!data.phone) errors.phone = dict['form.errors.required'];
    else if (!/^[+\d\s()-]{6,}$/.test(data.phone)) errors.phone = dict['form.errors.phone'];
    if (!data.email) errors.email = dict['form.errors.required'];
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errors.email = dict['form.errors.email'];
    if (!data.message) errors.message = dict['form.errors.required'];
    if (!data.privacy) errors.privacy = dict['form.errors.privacy'];

    return errors;
  }

  function showErrors(form, errors) {
    Object.entries(errors).forEach(([name, msg]) => {
      const field = form.querySelector(`[name="${name}"]`);
      const errorEl = form.querySelector(`[data-error-for="${name}"]`);
      if (field) field.setAttribute('aria-invalid', 'true');
      if (errorEl) {
        errorEl.textContent = msg;
        errorEl.classList.add('is-visible');
      }
    });
  }

  function clearErrors(form) {
    form.querySelectorAll('[aria-invalid="true"]').forEach((el) => el.removeAttribute('aria-invalid'));
    form.querySelectorAll('.form-error.is-visible').forEach((el) => {
      el.classList.remove('is-visible');
      el.textContent = '';
    });
    const feedback = document.getElementById('form-feedback');
    if (feedback) { feedback.className = 'form-feedback'; feedback.textContent = ''; }
  }

  function clearFieldError(form, name) {
    const field = form.querySelector(`[name="${name}"]`);
    const errorEl = form.querySelector(`[data-error-for="${name}"]`);
    if (field) field.removeAttribute('aria-invalid');
    if (errorEl) { errorEl.classList.remove('is-visible'); errorEl.textContent = ''; }
  }

  function sleep(ms) { return new Promise((res) => setTimeout(res, ms)); }

  /* ============================================================
     OPEN STATUS (based on schedule)
     Mon–Fri 10–14, 16:30–20:30 | Sat 10–14 | Sun closed
     ============================================================ */
  function updateOpenStatus() {
    const el = document.getElementById('open-status');
    if (!el) return;

    const now = new Date();
    const day = now.getDay(); // 0=Sun, 6=Sat
    const minutes = now.getHours() * 60 + now.getMinutes();

    let isOpen = false;
    if (day >= 1 && day <= 5) {
      // Monday to Friday
      if ((minutes >= 600 && minutes < 840) || (minutes >= 990 && minutes < 1230)) isOpen = true;
    } else if (day === 6) {
      // Saturday
      if (minutes >= 600 && minutes < 840) isOpen = true;
    }

    const dict = I18N[currentLang];
    el.textContent = isOpen ? dict['hero.status.open'] : dict['hero.status.closed'];

    const head = el.closest('.hero-card-head');
    if (head) head.classList.toggle('is-closed', !isOpen);
    const dot = head?.querySelector('.status-dot');
    if (dot) dot.style.background = isOpen ? 'var(--c-success)' : 'var(--c-error)';
  }

  /* ============================================================
     COOKIE BANNER
     ============================================================ */
  function initCookies() {
    const banner = document.getElementById('cookie-banner');
    const modal = document.getElementById('cookie-modal');
    if (!banner) return;

    const stored = getCookiePrefs();

    if (!stored) {
      // Show banner
      banner.hidden = false;
      requestAnimationFrame(() => banner.classList.add('is-visible'));
    } else {
      banner.hidden = true;
      applyCookiePrefs(stored);
    }

    // Banner buttons
    banner.querySelectorAll('[data-cookie]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const action = btn.dataset.cookie;
        if (action === 'accept') {
          saveCookiePrefs({ functional: true, analytics: true });
          hideBanner();
        } else if (action === 'reject') {
          saveCookiePrefs({ functional: false, analytics: false });
          hideBanner();
        } else if (action === 'configure') {
          openCookieModal();
        }
      });
    });

    // Modal
    if (modal) {
      modal.querySelectorAll('[data-close-modal]').forEach((el) => {
        el.addEventListener('click', closeCookieModal);
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !modal.hidden) closeCookieModal();
      });
      document.getElementById('save-cookie-prefs')?.addEventListener('click', () => {
        const prefs = {
          functional: document.getElementById('cookie-functional').checked,
          analytics: document.getElementById('cookie-analytics').checked
        };
        saveCookiePrefs(prefs);
        closeCookieModal();
        hideBanner();
      });
    }

    // Footer link to re-open prefs
    document.getElementById('open-cookie-prefs')?.addEventListener('click', openCookieModal);

    function hideBanner() {
      banner.classList.remove('is-visible');
      setTimeout(() => { banner.hidden = true; }, 500);
    }
    function openCookieModal() {
      if (!modal) return;
      // Reflect stored prefs
      const prefs = getCookiePrefs() || { functional: false, analytics: false };
      document.getElementById('cookie-functional').checked = !!prefs.functional;
      document.getElementById('cookie-analytics').checked = !!prefs.analytics;
      modal.hidden = false;
      document.body.classList.add('no-scroll');
    }
    function closeCookieModal() {
      if (!modal) return;
      modal.hidden = true;
      document.body.classList.remove('no-scroll');
    }
  }

  function getCookiePrefs() {
    try {
      const stored = localStorage.getItem(STORAGE_COOKIES);
      return stored ? JSON.parse(stored) : null;
    } catch { return null; }
  }
  function saveCookiePrefs(prefs) {
    try {
      localStorage.setItem(STORAGE_COOKIES, JSON.stringify({ ...prefs, ts: Date.now() }));
      applyCookiePrefs(prefs);
    } catch (e) { console.warn(e); }
  }
  function applyCookiePrefs(prefs) {
    if (prefs.functional) loadMap();
    // Hook for analytics:
    // if (prefs.analytics) loadAnalytics();
  }

  /* ============================================================
     MAP LAZY LOAD
     ============================================================ */
  function loadMap() {
    const container = document.getElementById('location-map');
    if (!container) return;
    if (container.querySelector('iframe')) return; // already loaded

    const placeholder = document.getElementById('map-placeholder');
    if (placeholder) placeholder.remove();

    const iframe = document.createElement('iframe');
    iframe.src = 'https://www.google.com/maps?q=C%2F+Josep+Miret+15%2C+Barcelona&output=embed';
    iframe.title = 'Mapa de Clínica Veterinària Cantàbria - C/ Josep Miret 15, Barcelona';
    iframe.loading = 'lazy';
    iframe.referrerPolicy = 'no-referrer-when-downgrade';
    iframe.allowFullscreen = true;
    container.appendChild(iframe);
  }

  function initMapButton() {
    const btn = document.getElementById('load-map-btn');
    if (btn) btn.addEventListener('click', loadMap);
  }

  /* ============================================================
     GOOGLE REVIEWS (PLACEHOLDER + INTEGRATION POINT)
     ============================================================
     Real reviews integration:
     1. Get a Google Maps Platform API key with Places API enabled
     2. Restrict it by HTTP referrer (your domain)
     3. Get the Place ID for the clinic
     4. Fill in the constants below
     5. Uncomment fetchGoogleReviews() call in init()

     For production, prefer calling Places API from a server-side
     proxy to avoid exposing the API key in the frontend.
     ============================================================ */
  const GOOGLE_PLACES_API_KEY = ''; // ← put your key here
  const GOOGLE_PLACE_ID = '';        // ← put the place ID here

  async function fetchGoogleReviews() {
    const grid = document.getElementById('reviews-grid');
    const summaryText = document.querySelector('.reviews-summary-text');
    if (!grid) return;
    if (!GOOGLE_PLACES_API_KEY || !GOOGLE_PLACE_ID) {
      // Keep the friendly placeholder — never invent reviews.
      return;
    }
    try {
      // NOTE: This call should go through your server-side proxy in production.
      // Example endpoint pattern (Places API New):
      //   https://places.googleapis.com/v1/places/{PLACE_ID}?fields=rating,userRatingCount,reviews
      // with header: X-Goog-Api-Key: {KEY}
      const url = `https://places.googleapis.com/v1/places/${GOOGLE_PLACE_ID}?fields=rating,userRatingCount,reviews,displayName`;
      const res = await fetch(url, {
        headers: {
          'X-Goog-Api-Key': GOOGLE_PLACES_API_KEY,
          'X-Goog-FieldMask': 'rating,userRatingCount,reviews,displayName'
        }
      });
      if (!res.ok) throw new Error('Places API request failed');
      const data = await res.json();
      renderReviews(data);
      if (summaryText && data.rating && data.userRatingCount) {
        summaryText.textContent = `${data.rating.toFixed(1)} · ${data.userRatingCount} opinions`;
      }
    } catch (err) {
      console.warn('[Cantàbria] Could not fetch Google reviews:', err);
      // Keep placeholder; don't invent data.
    }
  }

  function renderReviews(data) {
    const grid = document.getElementById('reviews-grid');
    if (!grid || !data.reviews || data.reviews.length === 0) return;

    const reviewsHtml = data.reviews.slice(0, 6).map((r) => {
      const author = r.authorAttribution?.displayName || 'Google user';
      const initial = author.charAt(0).toUpperCase();
      const text = r.text?.text || r.originalText?.text || '';
      const rating = Math.max(0, Math.min(5, r.rating || 5));
      const relTime = r.relativePublishTimeDescription || '';
      const stars = Array.from({ length: 5 }, (_, i) => `
        <svg viewBox="0 0 24 24" fill="${i < rating ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.5"><path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
      `).join('');
      return `
        <article class="review-card">
          <div class="review-card-head">
            <div class="review-avatar" aria-hidden="true">${escapeHtml(initial)}</div>
            <div>
              <div class="review-name">${escapeHtml(author)}</div>
              <div class="review-date">${escapeHtml(relTime)}</div>
            </div>
          </div>
          <div class="review-stars" aria-label="${rating} de 5">${stars}</div>
          <p class="review-text">${escapeHtml(text)}</p>
        </article>
      `;
    }).join('');
    grid.innerHTML = reviewsHtml;
  }

  /* ============================================================
     REVEAL ON SCROLL
     ============================================================ */
  function initReveal() {
    const elements = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window) || elements.length === 0) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    elements.forEach((el) => observer.observe(el));
  }

  /* ============================================================
     YEAR
     ============================================================ */
  function initYear() {
    const el = document.getElementById('year');
    if (el) el.textContent = new Date().getFullYear();
  }

  /* ============================================================
     SMOOTH NAV
     ============================================================ */
  function initSmoothNav() {
    document.querySelectorAll('a[href^="#"]').forEach((a) => {
      a.addEventListener('click', (e) => {
        const href = a.getAttribute('href');
        if (!href || href === '#') return;
        const target = document.querySelector(href);
        if (!target) return;
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  }

  /* ============================================================
     INIT
     ============================================================ */
  // Puentes de solo lectura para admin.js
  window.__cvI18N = I18N;
  window.__cvApplyI18n = applyI18n;

  function init() {
    applyI18n(currentLang);
    initLanguageSwitch();
    initHeaderScroll();
    initMobileMenu();
    initGallery();
    initForm();
    initCookies();
    initMapButton();
    initReveal();
    initYear();
    initSmoothNav();

    // Status auto-refresh every minute
    setInterval(updateOpenStatus, 60_000);

    // Google Reviews — uncomment when API key and Place ID are configured
    // fetchGoogleReviews();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
