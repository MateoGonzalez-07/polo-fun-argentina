/* ============================================================
   POLO FUN ARGENTINA — JAVASCRIPT PRINCIPAL
   - Sistema de traducción 3 idiomas (es / pt / en)
   - Navbar scroll
   - Hamburger menu
   - Intersection Observer (animaciones)
   - Contador animado de estadísticas
   - Smooth scroll
   - FAQ acordeón
   ============================================================ */

/* ============================================================
   TRADUCCIONES
   ============================================================ */
const translations = {
  es: {
    // NAV
    nav_inicio:      'Inicio',
    nav_servicios:   'Nuestros Servicios',
    nav_metodo:      'El Método',
    nav_quienes:     'Quiénes Somos',
    nav_contacto:    'Contacto',
    nav_cta:         'Reservá tu experiencia',

    // HERO
    hero_eyebrow:   'Capilla del Señor · Buenos Aires',
    hero_title:     'Viví el polo. Sentí Argentina.',
    hero_subtitle:  'Clases, experiencias y transformación con caballos en el corazón de Capilla del Señor.',
    hero_cta1:      'Conocé nuestros programas',
    hero_cta2:      'Escribinos por WhatsApp',
    hero_scroll:    'Descubrí más',

    // ABOUT
    about_badge_years: '20+ años',
    about_badge_sub:   'de experiencia',
    about_label:       'Quiénes Somos',
    about_title:       'La pasión hecha escuela en el corazón de Capilla del Señor',
    about_text1:       'Pablo Avellaneda es jugador profesional de polo con experiencia internacional en China, Irlanda, Colombia, Ecuador, Chile y Uruguay. Pero su mayor desafío no fue competir en el exterior — fue volver a Argentina y demostrar que el polo no tiene por qué ser un deporte de élite.',
    about_text2:       'En Capilla del Señor, a menos de una hora de Buenos Aires, fundó Polo Fun con una misión simple: hacer que cualquier persona pueda vivir la magia del polo y la conexión con los caballos, sin importar su experiencia previa.',
    about_quote:       'El polo no es para cualquiera... hasta que descubrís Polo Fun.',
    about_founder:     'Pablo Avellaneda',
    about_founder_title: 'Fundador & Instructor Profesional',

    // STATS
    stat_years_label:    'Años de experiencia',
    stat_countries_label: 'Países',
    stat_students_label: 'Alumnos formados',
    stat_horses_label:   'Caballos propios',

    // SERVICES
    services_label:  'Nuestros Servicios',
    services_title:  'Tres formas de vivir el polo',
    services_desc:   'Para principiantes o avanzados, turistas o locales — tenemos el programa perfecto para vos.',

    srv1_tag:   'Jugadores',
    srv1_title: 'Curso de Equitación y Técnica de Polo',
    srv1_desc:  'Para jugadores que quieren llevar su juego al siguiente nivel. Trabajamos swing, equitación, táctica y la conexión con el caballo.',
    srv1_li1:   'Caballos, canchas y equipamiento incluido',
    srv1_li2:   'Instructor profesional con experiencia internacional',
    srv1_li3:   'Clases individuales o grupales',
    srv1_li4:   'Para jugadores de 0 a 3 goles de hándicap',
    srv1_cta:   'Quiero mejorar mi juego',

    srv2_tag:   'Turistas & Empresas',
    srv2_title: 'Experiencias y Días de Campo',
    srv2_desc:  'Viví un día de polo auténtico en el campo, sin experiencia previa. Ideal para turistas, empresas y grupos que buscan algo diferente.',
    srv2_li1:   'Introducción al polo y cabalgata guiada',
    srv2_li2:   'Almuerzo y merienda típica argentina',
    srv2_li3:   'Perfecto para team building corporativo',
    srv2_li4:   'A 1 hora de Buenos Aires',
    srv2_cta:   'Reservá tu día de campo',

    srv3_tag:   'Desarrollo Personal',
    srv3_title: 'Sanación con Caballos – Encuentro Grupal',
    srv3_desc:  'Un programa de desarrollo personal donde los caballos actúan como espejos emocionales. Sin experiencia ecuestre necesaria.',
    srv3_li1:   'Metodología probada de coaching equino',
    srv3_li2:   'Para individuos, equipos y empresas',
    srv3_li3:   'Facilitadores certificados',
    srv3_li4:   'Sin experiencia ecuestre requerida',
    srv3_cta:   'Quiero saber más',

    // MÉTODO (resumen)
    method_label:    'Cómo trabajamos',
    method_title:    'El Método Polo Fun',
    method_subtitle: 'Un enfoque único que combina técnica, emoción y conexión con la naturaleza.',
    method_p1_title: 'Aprendizaje progresivo',
    method_p1_text:  'Desde cero o desde donde estés, sin presiones ni comparaciones innecesarias.',
    method_p2_title: 'Caballos como maestros',
    method_p2_text:  'El animal como herramienta de enseñanza, guía y espejo emocional.',
    method_p3_title: 'Sin estructura propia',
    method_p3_text:  'Nosotros ponemos los caballos, el campo y todo el equipamiento necesario.',
    method_p4_title: 'Comunidad y pasión',
    method_p4_text:  'Más que clases — un estilo de vida y una comunidad de apasionados.',
    method_cta:      'Conocé el método completo',

    // FEATURE GRID — CÓMO TRABAJAMOS (home)
    metodo_titulo:    'Nuestro Método',
    metodo_subtitulo: 'Cuatro pilares que transforman cada sesión en una experiencia única.',
    feat1_titulo:     'Aprendizaje progresivo',
    feat1_desc:       'Desde cero o desde donde estés. Sin presiones, a tu ritmo.',
    feat2_titulo:     'Caballos como maestros',
    feat2_desc:       'El animal como herramienta de enseñanza y espejo emocional.',
    feat3_titulo:     'Sin estructura propia',
    feat3_desc:       'Ponemos los caballos, la cancha y el equipamiento. Vos solo venís a disfrutar.',
    feat4_titulo:     'Comunidad y pasión',
    feat4_desc:       'Más que clases, un estilo de vida. Una comunidad de personas que comparten la misma pasión.',

    // BADGE CURSO PRINCIPAL
    badge_principal:  '⭐ Curso Principal',

    // WHY
    why_label:   'Por qué elegirnos',
    why_title:   'Todo lo que necesitás, sin complicaciones',
    why1_title:  'Sin caballos propios',
    why1_text:   'Todo el equipamiento y los caballos son nuestros. Vos solo traés las ganas.',
    why2_title:  'Sin experiencia previa',
    why2_text:   'Nuestros programas están diseñados para recibirte desde cero, con paciencia y pedagogía.',
    why3_title:  'A 1 hora de Buenos Aires',
    why3_text:   'Nos encontramos en Capilla del Señor — un escape perfecto al campo.',
    why4_title:  'Precio accesible',
    why4_text:   'Calidad profesional sin los precios de club privado. El polo democratizado.',
    why5_title:  'Instructor internacional',
    why5_text:   'Pablo jugó y enseñó polo en 6 países. Su experiencia es tu ventaja.',
    why6_title:  'Experiencia auténtica',
    why6_text:   'No es un show para turistas. Es polo real, en campo real, con caballos reales.',

    // GALLERY
    gallery_label:    'La experiencia en imágenes',
    gallery_title:    'Viví antes de llegar',
    gallery_subtitle: 'Cada imagen es una historia real. Próximamente, la tuya.',
    gallery_img1_cat: 'Polo',
    gallery_img1_txt: 'Partido de polo en campo abierto',
    gallery_img2_cat: 'Técnica',
    gallery_img2_txt: 'Perfeccionando el swing con mallet',
    gallery_img3_cat: 'Libertad',
    gallery_img3_txt: 'Galope en la pampa argentina',
    gallery_img4_cat: 'Experiencia',
    gallery_img4_txt: 'Día de campo con almuerzo típico',
    gallery_img5_cat: 'Conexión',
    gallery_img5_txt: 'La conexión entre jinete y caballo',
    gallery_img6_cat: 'Atardecer',
    gallery_img6_txt: 'Atardecer en el polo club',

    // LOCATION
    location_label:         'Cómo llegarnos',
    location_title:         'Capilla del Señor, Buenos Aires',
    ubicacion_titulo:       'Cómo encontrarnos',
    location_text:          'A menos de 1 hora de la Ciudad de Buenos Aires — un escape al campo que no te vas a olvidar.',
    location_addr_label:    'Dirección',
    location_addr_value:    'Capilla del Señor, Partido de Exaltación de la Cruz, Buenos Aires',
    location_time_label:    'Desde CABA',
    location_time_value:    'Menos de 1 hora por la Ruta 8 o Ruta 9',
    location_dir_label:     'Instrucciones',
    location_dir_value:     'Consultá el acceso exacto al reservar — te enviamos el link de Google Maps por WhatsApp.',
    location_contact_label: 'WhatsApp',
    location_contact_value: '+54 9 11 2237-8952',

    // TESTIMONIOS
    test_label:     'Lo que dicen nuestros alumnos',
    test_title:     'Experiencias que hablan',
    test1_text:     '«Nunca pensé que podría hacer polo. Pablo tiene una manera increíble de enseñar que te hace sentir seguro desde el primer minuto. Ya hice tres jornadas y no paro más.»',
    test1_name:     'María González',
    test1_country:  'Buenos Aires, Argentina',
    test2_text:     '«Vinimos de São Paulo de vacaciones y el día de campo fue el highlight del viaje. La experiencia superó todas nuestras expectativas. ¡Obrigado Pablo!»',
    test2_name:     'Carlos & Ana Ferreira',
    test2_country:  'São Paulo, Brasil',
    test3_text:     '«I\'ve played polo in England but this was completely different. The genuine connection with Argentina, the horses and the landscape — absolutely remarkable.»',
    test3_name:     'James Richardson',
    test3_country:  'London, United Kingdom',

    // CONTACTO / CTA FINAL
    contact_label:    '¿Listo para vivir esto?',
    contact_title:    '¿Listos para vivir esta experiencia?',
    contact_subtitle: 'Escribinos por WhatsApp y te respondemos en menos de 24 horas con toda la información que necesitás.',
    contact_cta:      'Escribinos ahora',
    contact_email_label: 'Email',

    // FOOTER
    footer_tagline:       'Polo para todos. Experiencia para siempre.',
    footer_nav_title:     'Navegación',
    footer_contact_title: 'Contacto',
    footer_social_title:  'Seguinos',
    footer_legal:         '© 2026 Polo Fun Argentina. Todos los derechos reservados.',
    footer_location:      'Capilla del Señor Polo Club, Buenos Aires, Argentina',

    // LANG (labels para el switcher)
    lang_es: 'ES',
    lang_pt: 'PT',
    lang_en: 'EN',

    // BADGES
    badge_quienes:   'Nuestra Historia',
    badge_servicios: 'Nuestros Servicios',
    badge_metodo:    'Metodología',
    badge_ventajas:  'Nuestras Ventajas',
    badge_galeria:   'Galería',
    badge_contacto:  'Encontranos',

    // CONTACTO FUSIONADO
    cta_final_titulo: '¿Listos para vivir esta experiencia?',
    cta_subtitulo:    'Estamos a 1 hora de Buenos Aires, en Capilla del Señor. Escribinos y coordinamos tu visita.',
    cta_whatsapp_btn: 'Escribinos por WhatsApp',
    seguinos_label:   'Seguinos en Instagram',

    // ─── METODO.HTML ────────────────────────────────────────
    metodo_hero_label:   'El Método',
    metodo_hero_title:   'El Método Polo Fun',
    metodo_hero_sub:     'Cómo transformamos completos desconocidos en personas que aman el polo.',

    metodo_s1_label: 'Origen',
    metodo_s1_title: 'Cómo nació el Método Polo Fun',
    metodo_s1_p1:    'Pablo Avellaneda pasó más de dos décadas jugando polo en cuatro continentes. En cada país aprendió algo nuevo sobre cómo enseñar, cómo conectar al alumno con el caballo y cómo hacer que la primera vez en un campo sea una experiencia que cambie la vida.',
    metodo_s1_p2:    'Al volver a Argentina, se propuso hacer algo diferente: un método de enseñanza que combinara la técnica del polo de alto rendimiento con la accesibilidad del turismo vivencial. El resultado es Polo Fun — un sistema donde cualquier persona, sin importar su edad, condición física o experiencia, puede aprender polo y enamorarse del deporte.',
    metodo_s1_p3:    'No se trata de bajar el nivel. Se trata de encontrar el punto de entrada correcto para cada alumno.',

    metodo_phil_label: 'Filosofía',
    metodo_phil_title: '¿Por qué el polo SÍ es para cualquiera?',
    metodo_phil_p1:    'El polo tiene fama de deporte exclusivo. Caballos caros, canchas privadas, equipamiento importado. Esa es la imagen que la industria construyó durante décadas.',
    metodo_phil_p2:    'En Polo Fun rompemos esa imagen. Nosotros ponemos los caballos, el campo y el equipamiento. Vos ponés la actitud. Es así de simple.',
    metodo_phil_quote: '"No necesitás tener nada para vivir el polo. Solo necesitás las ganas."',
    metodo_phil_p3:    'Nuestro método está pensado para democratizar el acceso al polo en Argentina — un país donde este deporte nació pero donde la mayoría nunca tuvo la oportunidad de probarlo.',

    metodo_pillars_label: 'Los 4 Pilares',
    metodo_pillars_title: 'Cómo trabajamos',
    metodo_pillars_desc:  'Cada clase, cada día de campo, cada sesión de transformación está construida sobre estos cuatro principios.',

    metodo_p1_title: 'Aprendizaje progresivo',
    metodo_p1_body:  'Empezamos donde estás vos, no donde creemos que deberías estar. Si es tu primera vez en un caballo, comenzamos desde cero: cómo montar, cómo comunicarte con el animal, cómo mantener el equilibrio. Recién cuando estás listo, agregamos el palo y la pelota.',
    metodo_p1_li1:   'Diagnóstico inicial de nivel y objetivos',
    metodo_p1_li2:   'Progresión clara y medible de habilidades',
    metodo_p1_li3:   'Sin comparaciones ni competencia entre alumnos',
    metodo_p1_li4:   'Feedback constante y personalizado',

    metodo_p2_title: 'Caballos como maestros',
    metodo_p2_body:  'Los caballos no mienten. Son espejos emocionales perfectos — reflejan tu energía, tu confianza, tu miedo. Trabajar con ellos desarrolla habilidades que van mucho más allá del deporte: liderazgo, presencia, comunicación no verbal, inteligencia emocional.',
    metodo_p2_li1:   'Lectura del lenguaje corporal equino',
    metodo_p2_li2:   'Técnicas de conexión y comunicación con el caballo',
    metodo_p2_li3:   'Aplicación de aprendizajes en contextos personales',
    metodo_p2_li4:   'Sesiones individuales y grupales disponibles',

    metodo_p3_title: 'Sin estructura propia necesaria',
    metodo_p3_body:  'Uno de los principales obstáculos para aprender polo es el equipamiento y el acceso a canchas y caballos. En Polo Fun eliminamos esa barrera completamente. Contamos con caballos entrenados para enseñanza, canchas propias y equipamiento completo para todos los alumnos.',
    metodo_p3_li1:   'Caballos de polo entrenados para enseñanza',
    metodo_p3_li2:   'Canchas propias en Capilla del Señor',
    metodo_p3_li3:   'Mallets, cascos y protecciones disponibles',
    metodo_p3_li4:   'Sin costo adicional por uso de equipamiento',

    metodo_p4_title: 'Comunidad y pasión',
    metodo_p4_body:  'El polo no es solo un deporte — es un estilo de vida. En Polo Fun construimos una comunidad de personas apasionadas por los caballos y la pampa argentina. Nuestros alumnos vuelven, se hacen amigos, traen a sus familias. Eso es lo que buscamos.',
    metodo_p4_li1:   'Grupos pequeños para mayor atención',
    metodo_p4_li2:   'Eventos y partidas amistosas periódicas',
    metodo_p4_li3:   'Red de alumnos argentinos e internacionales',
    metodo_p4_li4:   'Cultura de respeto y alegría en el campo',

    metodo_perf_label: 'A quién va dirigido',
    metodo_perf_title: 'Encontrá tu perfil',
    metodo_perf1_tag:  'Jugador local',
    metodo_perf1_title: 'El Amateur de Buenos Aires',
    metodo_perf1_text:  'Jugás polo los fines de semana o querés empezar. Buscás un espacio serio, con caballos buenos y un instructor que te dé feedback real. Querés mejorar tu hándicap sin gastar una fortuna.',
    metodo_perf2_tag:  'Turista internacional',
    metodo_perf2_title: 'El Visitante del Exterior',
    metodo_perf2_text:  'Venís a Argentina y querés vivir algo único que no encontrás en tu país. El polo argentino tiene fama mundial — y ahora podés experimentarlo de primera mano, con o sin experiencia previa.',
    metodo_perf3_tag:  'Iniciante absoluto',
    metodo_perf3_title: 'El que nunca montó un caballo',
    metodo_perf3_text:  'No necesitás saber nada. Literalmente nada. Nuestro programa de iniciación te lleva de cero a cabalgar, de cabalgar a jugar polo. Todo en un ambiente seguro, divertido y sin juicio.',

    faq_label: 'Preguntas frecuentes',
    faq_title: 'Tus dudas, resueltas',
    faq1_q: '¿Necesito experiencia previa para tomar clases?',
    faq1_a: 'No. Tenemos programas para todos los niveles, incluyendo personas que nunca se subieron a un caballo. El programa de iniciación está especialmente diseñado para que tu primera experiencia sea segura, divertida y memorable.',
    faq2_q: '¿Tengo que tener mis propios caballos o equipamiento?',
    faq2_a: 'No. Polo Fun provee caballos entrenados para enseñanza, canchas, mallets, cascos y protecciones. No necesitás traer nada — solo ropa cómoda y calzado con un pequeño taco o bota.',
    faq3_q: '¿Cuánto duran las clases o experiencias?',
    faq3_a: 'Las clases de equitación y técnica tienen una duración aproximada de 1.5 a 2 horas. Los días de campo duran entre 4 y 6 horas, incluyendo la actividad ecuestre, el tiempo con los caballos y el almuerzo. Las sesiones de transformación se coordinan según el programa.',
    faq4_q: '¿Dónde están ubicados y cómo llego?',
    faq4_a: 'Estamos en Capilla del Señor, Partido de Exaltación de la Cruz, Buenos Aires. A menos de 1 hora de la Ciudad de Buenos Aires por la Ruta 8 o Ruta 9. Al reservar te enviamos las instrucciones de acceso exactas por WhatsApp.',
    faq5_q: '¿Pueden venir grupos o empresas para team building?',
    faq5_a: 'Sí, absolutamente. Tenemos experiencias especialmente diseñadas para grupos corporativos. El polo y las actividades con caballos son herramientas poderosas para el desarrollo de equipos, liderazgo y comunicación. Contactanos para armar una propuesta a medida.',
    faq6_q: '¿Qué pasa si llueve o hay mal tiempo?',
    faq6_a: 'En caso de lluvia intensa o condiciones climáticas que afecten la seguridad, reprogramamos sin costo. El campo argentino tiene sus propias reglas — y aprender a leer el clima es parte de la experiencia. Te avisamos con anticipación si es necesario cambiar la fecha.',

    metodo_cta_label:    '¿Listo para el primer paso?',
    metodo_cta_title:    'Tu historia con el polo empieza acá',
    metodo_cta_subtitle: 'Escribinos por WhatsApp y en menos de 24 horas te armamos un programa a medida.',
    metodo_cta_btn:      'Escribinos por WhatsApp',

    faq_cta_titulo:    '¿No encontrás tu pregunta?',
    faq_cta_subtitulo: 'Escribinos y te respondemos en minutos.',
    faq_cta_btn:       'Escribinos →',

    // PILARES (metodo.html cards)
    pilar1_titulo: 'Aprendizaje progresivo',
    pilar1_desc:   'Desde cero o desde donde estés. Sin presiones, respetando cada proceso individual.',
    pilar2_titulo: 'El caballo como maestro',
    pilar2_desc:   'El animal como herramienta de enseñanza, espejo emocional y compañero de proceso.',
    pilar3_titulo: 'Accesibilidad real',
    pilar3_desc:   'No necesitás caballos propios, ni estructura. Nosotros ponemos todo. Vos traés las ganas.',
    pilar4_titulo: 'Comunidad y pertenencia',
    pilar4_desc:   'Más que clases, un espacio de encuentro. Una comunidad que comparte valores y pasión.',

    // CONTACTO — DETALLES
    contacto_tel_label:    'Teléfono / WhatsApp',
    contacto_email_label:  'Email',
    contacto_horario_label: 'Horario de atención',
    contacto_horario_valor: 'Lunes a Domingo · 8:00 – 18:00 hs',
    contacto_resenas_label: 'Reseñas en Google',
    contacto_resenas_link:  'Ver reseñas en Google Maps →',

    // BADGES METODO.HTML
    badge_origen:      'Origen',
    badge_filosofia:   'Filosofía',
    badge_pilares:     'Nuestros Pilares',
    badge_dirigido:    'Para vos',
    badge_faq:         'FAQ',
    badge_primer_paso: 'Primer Paso',

    // FILOSOFÍA — BLOQUES
    filosofia_bloque1_titulo: 'El mito del polo exclusivo',
    filosofia_bloque1_texto:  'El polo tiene fama de deporte exclusivo. Caballos caros, canchas privadas, equipamiento importado. Esa imagen la construyó la industria durante décadas.',
    filosofia_bloque2_titulo: 'La realidad en Polo Fun',
    filosofia_bloque2_texto:  'En Polo Fun rompemos esa imagen. Nosotros ponemos los caballos, el campo y el equipamiento. Vos ponés la actitud. Es así de simple.',
    filosofia_cierre:         'Nuestro método democratiza el acceso al polo en Argentina — un país donde este deporte nació pero donde la mayoría nunca tuvo la oportunidad de probarlo.',

    // PERFILES GRID
    perfil1_tag:   'Principiante',
    perfil1_titulo: 'Principiante',
    perfil1_desc:  'Nunca montaste un caballo o querés dar tus primeros pasos en el polo. Te guiamos desde cero con paciencia, estructura y el mejor ambiente para aprender.',
    perfil2_tag:   'Internacional',
    perfil2_titulo: 'Visitante del exterior',
    perfil2_desc:  'Venís de afuera de Argentina y querés vivir el polo en su tierra natal. Te ofrecemos una experiencia completa con caballos y canchas de primer nivel.',
    perfil3_tag:   'Amateur',
    perfil3_titulo: 'Amateur de Buenos Aires',
    perfil3_desc:  'Ya jugás o jugaste al polo y vivís en Buenos Aires. Querés seguir mejorando sin el desgaste de tener caballos propios. Vos venís a jugar, nosotros nos encargamos del resto.',
    servicios_recomendados: 'Servicios recomendados',
  },

  /* ================================================================
     PORTUGUÊS
     ================================================================ */
  pt: {
    nav_inicio:    'Início',
    nav_servicios: 'Nossos Serviços',
    nav_metodo:    'O Método',
    nav_quienes:   'Quem Somos',
    nav_contacto:  'Contato',
    nav_cta:       'Reserve sua experiência',

    hero_eyebrow:  'Capilla del Señor · Buenos Aires',
    hero_title:    'Viva o polo. Sinta a Argentina.',
    hero_subtitle: 'Aulas, experiências e transformação com cavalos no coração de Capilla del Señor.',
    hero_cta1:     'Conheça nossos programas',
    hero_cta2:     'Escreva-nos no WhatsApp',
    hero_scroll:   'Descubra mais',

    about_badge_years: '20+ anos',
    about_badge_sub:   'de experiência',
    about_label:   'Quem Somos',
    about_title:   'A paixão transformada em escola no coração de Capilla del Señor',
    about_text1:   'Pablo Avellaneda é jogador profissional de polo com experiência internacional na China, Irlanda, Colômbia, Equador, Chile e Uruguai. Mas seu maior desafio não foi competir no exterior — foi voltar à Argentina e provar que o polo não precisa ser um esporte de elite.',
    about_text2:   'Em Capilla del Señor, a menos de uma hora de Buenos Aires, fundou o Polo Fun com uma missão simples: que qualquer pessoa possa viver a magia do polo e a conexão com os cavalos, independentemente de sua experiência anterior.',
    about_quote:   'O polo não é para qualquer um... até você descobrir o Polo Fun.',
    about_founder: 'Pablo Avellaneda',
    about_founder_title: 'Fundador & Instrutor Profissional',

    stat_years_label:    'Anos de experiência',
    stat_countries_label: 'Países',
    stat_students_label: 'Alunos formados',
    stat_horses_label:   'Cavalos próprios',

    services_label:  'Nossos Serviços',
    services_title:  'Três formas de viver o polo',
    services_desc:   'Para iniciantes ou avançados, turistas ou locais — temos o programa perfeito para você.',

    srv1_tag:   'Jogadores',
    srv1_title: 'Curso de Equitação e Técnica de Polo',
    srv1_desc:  'Para jogadores que querem levar seu jogo ao próximo nível. Trabalhamos swing, equitação, tática e a conexão com o cavalo.',
    srv1_li1:   'Cavalos, campos e equipamentos incluídos',
    srv1_li2:   'Instrutor profissional com experiência internacional',
    srv1_li3:   'Aulas individuais ou em grupo',
    srv1_li4:   'Para jogadores de 0 a 3 gols de handicap',
    srv1_cta:   'Quero melhorar meu jogo',

    srv2_tag:   'Turistas & Empresas',
    srv2_title: 'Experiências e Dias no Campo',
    srv2_desc:  'Viva um dia de polo autêntico no campo, sem experiência prévia. Ideal para turistas, empresas e grupos que buscam algo diferente.',
    srv2_li1:   'Introdução ao polo e cavalgada guiada',
    srv2_li2:   'Almoço e lanche típico argentino',
    srv2_li3:   'Perfeito para team building corporativo',
    srv2_li4:   'A 1 hora de Buenos Aires',
    srv2_cta:   'Reserve seu dia no campo',

    srv3_tag:   'Desenvolvimento Pessoal',
    srv3_title: 'Cura com Cavalos – Encontro Grupal',
    srv3_desc:  'Um programa de desenvolvimento pessoal onde os cavalos atuam como espelhos emocionais. Sem experiência equestre necessária.',
    srv3_li1:   'Metodologia comprovada de coaching equino',
    srv3_li2:   'Para indivíduos, equipes e empresas',
    srv3_li3:   'Facilitadores certificados',
    srv3_li4:   'Sem experiência equestre requerida',
    srv3_cta:   'Quero saber mais',

    method_label:    'Como trabalhamos',
    method_title:    'O Método Polo Fun',
    method_subtitle: 'Uma abordagem única que combina técnica, emoção e conexão com a natureza.',
    method_p1_title: 'Aprendizado progressivo',
    method_p1_text:  'Do zero ou de onde você está, sem pressões nem comparações desnecessárias.',
    method_p2_title: 'Cavalos como mestres',
    method_p2_text:  'O animal como ferramenta de ensino, guia e espelho emocional.',
    method_p3_title: 'Sem estrutura própria',
    method_p3_text:  'Nós fornecemos os cavalos, o campo e todo o equipamento necessário.',
    method_p4_title: 'Comunidade e paixão',
    method_p4_text:  'Mais do que aulas — um estilo de vida e uma comunidade de apaixonados.',
    method_cta:      'Conheça o método completo',

    // FEATURE GRID — COMO TRABALHAMOS (home)
    metodo_titulo:    'Nosso Método',
    metodo_subtitulo: 'Quatro pilares que transformam cada sessão em uma experiência única.',
    feat1_titulo:     'Aprendizado progressivo',
    feat1_desc:       'Do zero ou de onde você está. Sem pressão, no seu ritmo.',
    feat2_titulo:     'Cavalos como mestres',
    feat2_desc:       'O animal como ferramenta de ensino e espelho emocional.',
    feat3_titulo:     'Sem estrutura própria',
    feat3_desc:       'Nós fornecemos os cavalos, o campo e o equipamento. Você só vem para aproveitar.',
    feat4_titulo:     'Comunidade e paixão',
    feat4_desc:       'Mais do que aulas, um estilo de vida. Uma comunidade que compartilha a mesma paixão.',

    // BADGE CURSO PRINCIPAL
    badge_principal:  '⭐ Curso Principal',

    why_label:   'Por que nos escolher',
    why_title:   'Tudo o que você precisa, sem complicações',
    why1_title:  'Sem cavalos próprios',
    why1_text:   'Todo o equipamento e os cavalos são nossos. Você só precisa trazer a vontade.',
    why2_title:  'Sem experiência prévia',
    why2_text:   'Nossos programas são projetados para receber você do zero, com paciência e pedagogia.',
    why3_title:  'A 1 hora de Buenos Aires',
    why3_text:   'Estamos em Capilla del Señor — uma fuga perfeita para o campo.',
    why4_title:  'Preço acessível',
    why4_text:   'Qualidade profissional sem os preços de clube privado. O polo democratizado.',
    why5_title:  'Instrutor internacional',
    why5_text:   'Pablo jogou e ensinou polo em 6 países. Sua experiência é sua vantagem.',
    why6_title:  'Experiência autêntica',
    why6_text:   'Não é um show para turistas. É polo real, em campo real, com cavalos reais.',

    gallery_label:    'A experiência em imagens',
    gallery_title:    'Viva antes de chegar',
    gallery_subtitle: 'Cada imagem é uma história real. Em breve, a sua.',
    gallery_img1_cat: 'Polo',
    gallery_img1_txt: 'Partida de polo em campo aberto',
    gallery_img2_cat: 'Técnica',
    gallery_img2_txt: 'Aperfeiçoando o swing com o mallet',
    gallery_img3_cat: 'Liberdade',
    gallery_img3_txt: 'Galope no pampa argentino',
    gallery_img4_cat: 'Experiência',
    gallery_img4_txt: 'Dia no campo com almoço típico',
    gallery_img5_cat: 'Conexão',
    gallery_img5_txt: 'A conexão entre jinete e cavalo',
    gallery_img6_cat: 'Pôr do sol',
    gallery_img6_txt: 'Pôr do sol no polo club',

    location_label:         'Como nos encontrar',
    location_title:         'Capilla del Señor, Buenos Aires',
    ubicacion_titulo:       'Como nos encontrar',
    location_text:          'A menos de 1 hora da Cidade de Buenos Aires — uma fuga para o campo que você não vai esquecer.',
    location_addr_label:    'Endereço',
    location_addr_value:    'Capilla del Señor, Partido de Exaltación de la Cruz, Buenos Aires',
    location_time_label:    'De Buenos Aires',
    location_time_value:    'Menos de 1 hora pela Ruta 8 ou Ruta 9',
    location_dir_label:     'Como chegar',
    location_dir_value:     'Consulte o acesso exato ao reservar — enviamos o link do Google Maps pelo WhatsApp.',
    location_contact_label: 'WhatsApp',
    location_contact_value: '+54 9 11 2237-8952',

    test_label:    'O que dizem nossos alunos',
    test_title:    'Experiências que falam',
    test1_text:    '«Nunca pensei que poderia fazer polo. Pablo tem uma maneira incrível de ensinar que te faz sentir seguro desde o primeiro minuto. Já fiz três dias e não paro mais.»',
    test1_name:    'María González',
    test1_country: 'Buenos Aires, Argentina',
    test2_text:    '«Viemos de São Paulo de férias e o dia no campo foi o destaque da viagem. A experiência superou todas as nossas expectativas. Obrigado Pablo!»',
    test2_name:    'Carlos & Ana Ferreira',
    test2_country: 'São Paulo, Brasil',
    test3_text:    '«I\'ve played polo in England but this was completely different. The genuine connection with Argentina, the horses and the landscape — absolutely remarkable.»',
    test3_name:    'James Richardson',
    test3_country: 'London, United Kingdom',

    contact_label:    'Pronto para viver isso?',
    contact_title:    'Prontos para viver esta experiência?',
    contact_subtitle: 'Escreva-nos pelo WhatsApp e respondemos em menos de 24 horas com todas as informações que você precisa.',
    contact_cta:      'Escreva-nos agora',
    contact_email_label: 'Email',

    footer_tagline:       'Polo para todos. Experiência para sempre.',
    footer_nav_title:     'Navegação',
    footer_contact_title: 'Contato',
    footer_social_title:  'Siga-nos',
    footer_legal:         '© 2026 Polo Fun Argentina. Todos os direitos reservados.',
    footer_location:      'Capilla del Señor Polo Club, Buenos Aires, Argentina',

    lang_es: 'ES',
    lang_pt: 'PT',
    lang_en: 'EN',

    // BADGES
    badge_quienes:   'Nossa História',
    badge_servicios: 'Nossos Serviços',
    badge_metodo:    'Metodologia',
    badge_ventajas:  'Nossas Vantagens',
    badge_galeria:   'Galeria',
    badge_contacto:  'Nos Encontre',

    // CONTACTO FUSIONADO
    cta_final_titulo: 'Prontos para viver esta experiência?',
    cta_subtitulo:    'Estamos a 1 hora de Buenos Aires, em Capilla del Señor. Escreva para nós e organizamos sua visita.',
    cta_whatsapp_btn: 'Escreva-nos pelo WhatsApp',
    seguinos_label:   'Siga-nos no Instagram',

    metodo_hero_label:   'O Método',
    metodo_hero_title:   'O Método Polo Fun',
    metodo_hero_sub:     'Como transformamos completos iniciantes em pessoas que amam o polo.',
    metodo_s1_label:     'Origem',
    metodo_s1_title:     'Como nasceu o Método Polo Fun',
    metodo_s1_p1:        'Pablo Avellaneda passou mais de duas décadas jogando polo em quatro continentes. Em cada país aprendeu algo novo sobre como ensinar, como conectar o aluno ao cavalo e como tornar a primeira vez em um campo uma experiência que muda a vida.',
    metodo_s1_p2:        'Ao voltar à Argentina, se propôs a fazer algo diferente: um método de ensino que combinasse a técnica do polo de alto rendimento com a acessibilidade do turismo vivencial. O resultado é o Polo Fun.',
    metodo_s1_p3:        'Não se trata de baixar o nível. Trata-se de encontrar o ponto de entrada correto para cada aluno.',
    metodo_phil_label:   'Filosofia',
    metodo_phil_title:   'Por que o polo SIM é para qualquer um?',
    metodo_phil_p1:      'O polo tem fama de esporte exclusivo. Cavalos caros, campos privados, equipamentos importados. Essa é a imagem que a indústria construiu durante décadas.',
    metodo_phil_p2:      'No Polo Fun quebramos essa imagem. Nós fornecemos os cavalos, o campo e o equipamento. Você traz a atitude.',
    metodo_phil_quote:   '"Você não precisa ter nada para viver o polo. Só precisa da vontade."',
    metodo_phil_p3:      'Nosso método foi pensado para democratizar o acesso ao polo na Argentina.',
    metodo_pillars_label: 'Os 4 Pilares',
    metodo_pillars_title: 'Como trabalhamos',
    metodo_pillars_desc:  'Cada aula, cada dia no campo, cada sessão de transformação é construída sobre estes quatro princípios.',
    metodo_p1_title: 'Aprendizado progressivo',
    metodo_p1_body:  'Começamos de onde você está. Se é sua primeira vez num cavalo, começamos do zero.',
    metodo_p1_li1:   'Diagnóstico inicial de nível e objetivos',
    metodo_p1_li2:   'Progressão clara e mensurável',
    metodo_p1_li3:   'Sem comparações entre alunos',
    metodo_p1_li4:   'Feedback constante e personalizado',
    metodo_p2_title: 'Cavalos como mestres',
    metodo_p2_body:  'Os cavalos não mentem. São espelhos emocionais perfeitos — refletem sua energia, sua confiança, seu medo.',
    metodo_p2_li1:   'Leitura da linguagem corporal equina',
    metodo_p2_li2:   'Técnicas de conexão e comunicação',
    metodo_p2_li3:   'Aplicação em contextos pessoais',
    metodo_p2_li4:   'Sessões individuais e em grupo',
    metodo_p3_title: 'Sem estrutura própria necessária',
    metodo_p3_body:  'No Polo Fun eliminamos a barreira do equipamento completamente.',
    metodo_p3_li1:   'Cavalos de polo treinados para ensino',
    metodo_p3_li2:   'Campos próprios em Capilla del Señor',
    metodo_p3_li3:   'Mallets, capacetes e proteções disponíveis',
    metodo_p3_li4:   'Sem custo adicional por uso de equipamentos',
    metodo_p4_title: 'Comunidade e paixão',
    metodo_p4_body:  'No Polo Fun construímos uma comunidade de pessoas apaixonadas por cavalos e pelo pampa argentino.',
    metodo_p4_li1:   'Grupos pequenos para maior atenção',
    metodo_p4_li2:   'Eventos e partidas amistosas periódicas',
    metodo_p4_li3:   'Rede de alunos argentinos e internacionais',
    metodo_p4_li4:   'Cultura de respeito e alegria no campo',
    metodo_perf_label:  'A quem se destina',
    metodo_perf_title:  'Encontre seu perfil',
    metodo_perf1_tag:   'Jogador local',
    metodo_perf1_title: 'O Amateur de Buenos Aires',
    metodo_perf1_text:  'Você joga polo nos fins de semana ou quer começar. Busca um espaço sério, com bons cavalos e um instrutor que dê feedback real.',
    metodo_perf2_tag:   'Turista internacional',
    metodo_perf2_title: 'O Visitante do Exterior',
    metodo_perf2_text:  'Você vem à Argentina e quer viver algo único. O polo argentino tem fama mundial — e agora você pode experimentá-lo em primeira mão.',
    metodo_perf3_tag:   'Iniciante absoluto',
    metodo_perf3_title: 'Quem nunca montou um cavalo',
    metodo_perf3_text:  'Você não precisa saber nada. Nosso programa de iniciação te leva do zero a cavalgar, de cavalgar a jogar polo.',
    faq_label: 'Perguntas frequentes',
    faq_title: 'Suas dúvidas, resolvidas',
    faq1_q: 'Preciso de experiência prévia para fazer aulas?',
    faq1_a: 'Não. Temos programas para todos os níveis, incluindo pessoas que nunca montaram um cavalo.',
    faq2_q: 'Preciso ter meus próprios cavalos ou equipamentos?',
    faq2_a: 'Não. O Polo Fun fornece cavalos treinados, campos, mallets, capacetes e proteções.',
    faq3_q: 'Quanto tempo duram as aulas ou experiências?',
    faq3_a: 'As aulas duram de 1,5 a 2 horas. Os dias no campo duram de 4 a 6 horas.',
    faq4_q: 'Onde vocês estão e como chego?',
    faq4_a: 'Estamos em Capilla del Señor, a menos de 1 hora de Buenos Aires. Ao reservar, enviamos as instruções de acesso pelo WhatsApp.',
    faq5_q: 'Podem vir grupos ou empresas para team building?',
    faq5_a: 'Sim. Temos experiências especialmente projetadas para grupos corporativos. Entre em contato para montar uma proposta personalizada.',
    faq6_q: 'O que acontece se chover?',
    faq6_a: 'Em caso de chuva intensa, reprogramamos sem custo. Avisamos com antecedência se for necessário mudar a data.',
    metodo_cta_label:    'Pronto para o primeiro passo?',
    metodo_cta_title:    'Sua história com o polo começa aqui',
    metodo_cta_subtitle: 'Escreva-nos pelo WhatsApp e em menos de 24 horas montamos um programa sob medida para você.',
    metodo_cta_btn:      'Escreva-nos no WhatsApp',

    faq_cta_titulo:    'Não encontrou sua pergunta?',
    faq_cta_subtitulo: 'Escreva para nós e respondemos em minutos.',
    faq_cta_btn:       'Escreva →',

    // PILARES (metodo.html cards)
    pilar1_titulo: 'Aprendizado progressivo',
    pilar1_desc:   'Do zero ou de onde você está. Sem pressão, respeitando cada processo individual.',
    pilar2_titulo: 'O cavalo como mestre',
    pilar2_desc:   'O animal como ferramenta de ensino, espelho emocional e companheiro de processo.',
    pilar3_titulo: 'Acessibilidade real',
    pilar3_desc:   'Você não precisa de cavalos próprios nem estrutura. Nós colocamos tudo. Você traz a vontade.',
    pilar4_titulo: 'Comunidade e pertencimento',
    pilar4_desc:   'Mais do que aulas, um espaço de encontro. Uma comunidade que compartilha valores e paixão.',

    // CONTACTO — DETALLES
    contacto_tel_label:    'Telefone / WhatsApp',
    contacto_email_label:  'E-mail',
    contacto_horario_label: 'Horário de atendimento',
    contacto_horario_valor: 'Segunda a Domingo · 8:00 – 18:00 hs',
    contacto_resenas_label: 'Avaliações no Google',
    contacto_resenas_link:  'Ver avaliações no Google Maps →',

    // BADGES METODO.HTML
    badge_origen:      'Origem',
    badge_filosofia:   'Filosofia',
    badge_pilares:     'Nossos Pilares',
    badge_dirigido:    'Para você',
    badge_faq:         'FAQ',
    badge_primer_paso: 'Primeiro Passo',

    // FILOSOFÍA — BLOQUES
    filosofia_bloque1_titulo: 'O mito do polo exclusivo',
    filosofia_bloque1_texto:  'O polo tem fama de esporte exclusivo. Cavalos caros, campos privados, equipamentos importados. Essa imagem foi construída pela indústria durante décadas.',
    filosofia_bloque2_titulo: 'A realidade no Polo Fun',
    filosofia_bloque2_texto:  'No Polo Fun quebramos essa imagem. Nós fornecemos os cavalos, o campo e o equipamento. Você traz a atitude. É simples assim.',
    filosofia_cierre:         'Nosso método democratiza o acesso ao polo na Argentina — um país onde esse esporte nasceu, mas onde a maioria nunca teve a oportunidade de experimentá-lo.',

    // PERFILES GRID
    perfil1_tag:   'Iniciante',
    perfil1_titulo: 'Iniciante',
    perfil1_desc:  'Você nunca montou um cavalo ou quer dar os primeiros passos no polo. Te guiamos do zero com paciência, estrutura e o melhor ambiente para aprender.',
    perfil2_tag:   'Internacional',
    perfil2_titulo: 'Visitante do exterior',
    perfil2_desc:  'Você vem de fora da Argentina e quer viver o polo em sua terra natal. Oferecemos uma experiência completa com cavalos e campos de primeiro nível.',
    perfil3_tag:   'Amateur',
    perfil3_titulo: 'Amateur de Buenos Aires',
    perfil3_desc:  'Você já joga ou jogou polo e mora em Buenos Aires. Quer continuar melhorando sem o desgaste de ter cavalos próprios. Você vem jogar, nós cuidamos do resto.',
    servicios_recomendados: 'Serviços recomendados',
  },

  /* ================================================================
     ENGLISH
     ================================================================ */
  en: {
    nav_inicio:    'Home',
    nav_servicios: 'Our Services',
    nav_metodo:    'The Method',
    nav_quienes:   'About Us',
    nav_contacto:  'Contact',
    nav_cta:       'Book your experience',

    hero_eyebrow:  'Capilla del Señor · Buenos Aires',
    hero_title:    'Live polo. Feel Argentina.',
    hero_subtitle: 'Lessons, experiences and horse-powered transformation in the heart of Capilla del Señor.',
    hero_cta1:     'Explore our programs',
    hero_cta2:     'Message us on WhatsApp',
    hero_scroll:   'Discover more',

    about_badge_years: '20+ years',
    about_badge_sub:   'of experience',
    about_label:   'About Us',
    about_title:   'Passion turned into craft in the heart of Capilla del Señor',
    about_text1:   'Pablo Avellaneda is a professional polo player with international experience in China, Ireland, Colombia, Ecuador, Chile and Uruguay. But his greatest challenge wasn\'t competing abroad — it was returning to Argentina and proving that polo doesn\'t have to be an elite sport.',
    about_text2:   'In Capilla del Señor, less than an hour from Buenos Aires, he founded Polo Fun with a simple mission: to let anyone experience the magic of polo and the connection with horses, regardless of their prior experience.',
    about_quote:   'Polo is not for everyone... until you discover Polo Fun.',
    about_founder: 'Pablo Avellaneda',
    about_founder_title: 'Founder & Professional Instructor',

    stat_years_label:    'Years of experience',
    stat_countries_label: 'Countries',
    stat_students_label: 'Students trained',
    stat_horses_label:   'Own horses',

    services_label:  'Our Services',
    services_title:  'Three ways to live polo',
    services_desc:   'For beginners or advanced players, tourists or locals — we have the perfect program for you.',

    srv1_tag:   'Players',
    srv1_title: 'Polo Riding & Technique Course',
    srv1_desc:  'For players looking to take their game to the next level. We work on swing, equitation, tactics and horse connection.',
    srv1_li1:   'Horses, fields and equipment included',
    srv1_li2:   'Professional instructor with international experience',
    srv1_li3:   'Individual or group lessons',
    srv1_li4:   'For players 0 to 3 goal handicap',
    srv1_cta:   'Improve my game',

    srv2_tag:   'Tourists & Companies',
    srv2_title: 'Polo Experiences & Field Days',
    srv2_desc:  'Live an authentic polo day in the countryside, no prior experience needed. Perfect for tourists, companies and groups seeking something extraordinary.',
    srv2_li1:   'Polo introduction and guided horseback ride',
    srv2_li2:   'Traditional Argentine lunch and snacks',
    srv2_li3:   'Perfect for corporate team building',
    srv2_li4:   '1 hour from Buenos Aires',
    srv2_cta:   'Book your field day',

    srv3_tag:   'Personal Development',
    srv3_title: 'Horse Healing – Group Retreat',
    srv3_desc:  'A personal development program where horses act as emotional mirrors. No equestrian experience needed.',
    srv3_li1:   'Proven equine coaching methodology',
    srv3_li2:   'For individuals, teams and companies',
    srv3_li3:   'Certified facilitators',
    srv3_li4:   'No equestrian experience required',
    srv3_cta:   'I want to know more',

    method_label:    'How we work',
    method_title:    'The Polo Fun Method',
    method_subtitle: 'A unique approach combining technique, emotion and connection with nature.',
    method_p1_title: 'Progressive learning',
    method_p1_text:  'From zero or wherever you are, with no pressure or unnecessary comparisons.',
    method_p2_title: 'Horses as teachers',
    method_p2_text:  'The animal as a teaching tool, guide and emotional mirror.',
    method_p3_title: 'No own equipment needed',
    method_p3_text:  'We provide the horses, the field and all the necessary equipment.',
    method_p4_title: 'Community and passion',
    method_p4_text:  'More than lessons — a lifestyle and a community of passionate people.',
    method_cta:      'Explore the full method',

    // FEATURE GRID — HOW WE WORK (home)
    metodo_titulo:    'Our Method',
    metodo_subtitulo: 'Four pillars that turn every session into a unique experience.',
    feat1_titulo:     'Progressive learning',
    feat1_desc:       'From scratch or wherever you are. No pressure, at your own pace.',
    feat2_titulo:     'Horses as teachers',
    feat2_desc:       'The animal as a teaching tool and emotional mirror.',
    feat3_titulo:     'No own structure needed',
    feat3_desc:       'We provide the horses, the field, and the gear. You just show up and enjoy.',
    feat4_titulo:     'Community and passion',
    feat4_desc:       'More than lessons, a lifestyle. A community that shares the same passion.',

    // BADGE MAIN COURSE
    badge_principal:  '⭐ Main Course',

    why_label:   'Why choose us',
    why_title:   'Everything you need, without the hassle',
    why1_title:  'No horses required',
    why1_text:   'All equipment and horses are ours. All you need to bring is enthusiasm.',
    why2_title:  'No prior experience',
    why2_text:   'Our programs are designed to welcome you from scratch, with patience and great teaching.',
    why3_title:  '1 hour from Buenos Aires',
    why3_text:   'We\'re in Capilla del Señor — a perfect countryside escape from the city.',
    why4_title:  'Accessible pricing',
    why4_text:   'Professional quality without the private club price tag. Democratized polo.',
    why5_title:  'International instructor',
    why5_text:   'Pablo played and taught polo in 6 countries. His experience is your advantage.',
    why6_title:  'Authentic experience',
    why6_text:   'This isn\'t a tourist show. It\'s real polo, on a real field, with real horses.',

    gallery_label:    'The experience in pictures',
    gallery_title:    'Live it before you arrive',
    gallery_subtitle: 'Every image is a real story. Soon, yours will be too.',
    gallery_img1_cat: 'Polo',
    gallery_img1_txt: 'Polo match on an open field',
    gallery_img2_cat: 'Technique',
    gallery_img2_txt: 'Perfecting the mallet swing',
    gallery_img3_cat: 'Freedom',
    gallery_img3_txt: 'Galloping across the Argentine pampas',
    gallery_img4_cat: 'Experience',
    gallery_img4_txt: 'Field day with traditional Argentine lunch',
    gallery_img5_cat: 'Connection',
    gallery_img5_txt: 'The connection between rider and horse',
    gallery_img6_cat: 'Sunset',
    gallery_img6_txt: 'Sunset at the polo club',

    location_label:         'How to find us',
    location_title:         'Capilla del Señor, Buenos Aires',
    ubicacion_titulo:       'How to find us',
    location_text:          'Less than 1 hour from Buenos Aires City — a countryside escape you won\'t forget.',
    location_addr_label:    'Address',
    location_addr_value:    'Capilla del Señor, Partido de Exaltación de la Cruz, Buenos Aires',
    location_time_label:    'From Buenos Aires',
    location_time_value:    'Under 1 hour via Route 8 or Route 9',
    location_dir_label:     'Directions',
    location_dir_value:     'Ask for exact access details when booking — we\'ll send you the Google Maps link via WhatsApp.',
    location_contact_label: 'WhatsApp',
    location_contact_value: '+54 9 11 2237-8952',

    test_label:    'What our students say',
    test_title:    'Experiences that speak',
    test1_text:    '«I never thought I could play polo. Pablo has an incredible way of teaching that makes you feel safe from the very first minute. I\'ve done three sessions and I\'m hooked.»',
    test1_name:    'María González',
    test1_country: 'Buenos Aires, Argentina',
    test2_text:    '«We came from São Paulo on vacation and the field day was the highlight of the trip. The experience exceeded all our expectations. Thank you Pablo!»',
    test2_name:    'Carlos & Ana Ferreira',
    test2_country: 'São Paulo, Brazil',
    test3_text:    '«I\'ve played polo in England but this was completely different. The genuine connection with Argentina, the horses and the landscape — absolutely remarkable.»',
    test3_name:    'James Richardson',
    test3_country: 'London, United Kingdom',

    contact_label:    'Ready to live this?',
    contact_title:    'Ready to live this experience?',
    contact_subtitle: 'Message us on WhatsApp and we\'ll reply within 24 hours with everything you need to know.',
    contact_cta:      'Message us now',
    contact_email_label: 'Email',

    footer_tagline:       'Polo for everyone. Experience forever.',
    footer_nav_title:     'Navigation',
    footer_contact_title: 'Contact',
    footer_social_title:  'Follow us',
    footer_legal:         '© 2026 Polo Fun Argentina. All rights reserved.',
    footer_location:      'Capilla del Señor Polo Club, Buenos Aires, Argentina',

    lang_es: 'ES',
    lang_pt: 'PT',
    lang_en: 'EN',

    // BADGES
    badge_quienes:   'Our Story',
    badge_servicios: 'Our Services',
    badge_metodo:    'Methodology',
    badge_ventajas:  'Our Advantages',
    badge_galeria:   'Gallery',
    badge_contacto:  'Find Us',

    // CONTACTO FUSIONADO
    cta_final_titulo: 'Ready to live this experience?',
    cta_subtitulo:    'We\'re 1 hour from Buenos Aires, in Capilla del Señor. Message us and we\'ll arrange your visit.',
    cta_whatsapp_btn: 'Message us on WhatsApp',
    seguinos_label:   'Follow us on Instagram',

    metodo_hero_label:   'The Method',
    metodo_hero_title:   'The Polo Fun Method',
    metodo_hero_sub:     'How we turn complete beginners into people who love polo.',
    metodo_s1_label:     'Origin',
    metodo_s1_title:     'How the Polo Fun Method was born',
    metodo_s1_p1:        'Pablo Avellaneda spent over two decades playing polo on four continents. In each country he learned something new about how to teach, how to connect students to horses and how to make the first time on a polo field a life-changing experience.',
    metodo_s1_p2:        'Back in Argentina, he set out to do something different: a teaching method that combined high-performance polo technique with the accessibility of experiential tourism. The result is Polo Fun.',
    metodo_s1_p3:        'It\'s not about lowering the bar. It\'s about finding the right entry point for each student.',
    metodo_phil_label:   'Philosophy',
    metodo_phil_title:   'Why polo IS for everyone',
    metodo_phil_p1:      'Polo has a reputation as an exclusive sport. Expensive horses, private fields, imported equipment. That\'s the image the industry built for decades.',
    metodo_phil_p2:      'At Polo Fun we break that image. We provide the horses, the field and the equipment. You bring the attitude.',
    metodo_phil_quote:   '"You don\'t need to own anything to experience polo. You just need the will."',
    metodo_phil_p3:      'Our method is designed to democratize access to polo in Argentina.',
    metodo_pillars_label: 'The 4 Pillars',
    metodo_pillars_title: 'How we work',
    metodo_pillars_desc:  'Every lesson, every field day, every transformation session is built on these four principles.',
    metodo_p1_title: 'Progressive learning',
    metodo_p1_body:  'We start where you are. If it\'s your first time on a horse, we begin from zero.',
    metodo_p1_li1:   'Initial level and goals assessment',
    metodo_p1_li2:   'Clear and measurable skill progression',
    metodo_p1_li3:   'No comparisons between students',
    metodo_p1_li4:   'Constant personalized feedback',
    metodo_p2_title: 'Horses as teachers',
    metodo_p2_body:  'Horses don\'t lie. They are perfect emotional mirrors — reflecting your energy, confidence and fear.',
    metodo_p2_li1:   'Reading equine body language',
    metodo_p2_li2:   'Connection and communication techniques',
    metodo_p2_li3:   'Applying learnings to personal contexts',
    metodo_p2_li4:   'Individual and group sessions available',
    metodo_p3_title: 'No own equipment needed',
    metodo_p3_body:  'At Polo Fun we completely eliminate the equipment barrier.',
    metodo_p3_li1:   'Polo horses trained for teaching',
    metodo_p3_li2:   'Own fields in Capilla del Señor',
    metodo_p3_li3:   'Mallets, helmets and pads available',
    metodo_p3_li4:   'No extra charge for equipment use',
    metodo_p4_title: 'Community and passion',
    metodo_p4_body:  'At Polo Fun we build a community of people passionate about horses and the Argentine pampas.',
    metodo_p4_li1:   'Small groups for more personal attention',
    metodo_p4_li2:   'Periodic events and friendly matches',
    metodo_p4_li3:   'Network of Argentine and international students',
    metodo_p4_li4:   'Culture of respect and joy on the field',
    metodo_perf_label:  'Who it\'s for',
    metodo_perf_title:  'Find your profile',
    metodo_perf1_tag:   'Local player',
    metodo_perf1_title: 'The Buenos Aires Amateur',
    metodo_perf1_text:  'You play polo on weekends or want to start. You\'re looking for a serious space with good horses and an instructor who gives real feedback.',
    metodo_perf2_tag:   'International tourist',
    metodo_perf2_title: 'The Visitor from Abroad',
    metodo_perf2_text:  'You\'re coming to Argentina and want to experience something unique. Argentine polo is world-famous — and now you can experience it firsthand.',
    metodo_perf3_tag:   'Complete beginner',
    metodo_perf3_title: 'Never ridden a horse before',
    metodo_perf3_text:  'You don\'t need to know anything. Our introductory program takes you from zero to riding, from riding to playing polo.',
    faq_label: 'Frequently asked questions',
    faq_title: 'Your questions, answered',
    faq1_q: 'Do I need prior experience to take lessons?',
    faq1_a: 'No. We have programs for all levels, including people who have never been on a horse.',
    faq2_q: 'Do I need my own horses or equipment?',
    faq2_a: 'No. Polo Fun provides trained horses, fields, mallets, helmets and protective gear.',
    faq3_q: 'How long do lessons or experiences last?',
    faq3_a: 'Lessons last 1.5 to 2 hours. Field days run 4 to 6 hours including the polo activity and lunch.',
    faq4_q: 'Where are you located and how do I get there?',
    faq4_a: 'We\'re in Capilla del Señor, less than 1 hour from Buenos Aires. When you book, we\'ll send you directions via WhatsApp.',
    faq5_q: 'Can groups or companies come for team building?',
    faq5_a: 'Absolutely. We have experiences specially designed for corporate groups. Contact us to put together a custom proposal.',
    faq6_q: 'What happens if it rains?',
    faq6_a: 'In case of heavy rain, we reschedule at no cost. We\'ll notify you in advance if a date change is needed.',
    metodo_cta_label:    'Ready to take the first step?',
    metodo_cta_title:    'Your polo story starts here',
    metodo_cta_subtitle: 'Message us on WhatsApp and within 24 hours we\'ll put together a custom program for you.',
    metodo_cta_btn:      'Message us on WhatsApp',

    faq_cta_titulo:    'Didn\'t find your question?',
    faq_cta_subtitulo: 'Message us and we\'ll reply in minutes.',
    faq_cta_btn:       'Message us →',

    // PILARES (metodo.html cards)
    pilar1_titulo: 'Progressive learning',
    pilar1_desc:   'From scratch or wherever you are. No pressure, respecting each individual process.',
    pilar2_titulo: 'The horse as teacher',
    pilar2_desc:   'The animal as a teaching tool, emotional mirror and companion through the process.',
    pilar3_titulo: 'Real accessibility',
    pilar3_desc:   'You don\'t need your own horses or facilities. We provide everything. You bring the enthusiasm.',
    pilar4_titulo: 'Community and belonging',
    pilar4_desc:   'More than lessons, a meeting place. A community that shares values and passion.',

    // CONTACTO — DETALLES
    contacto_tel_label:    'Phone / WhatsApp',
    contacto_email_label:  'Email',
    contacto_horario_label: 'Opening hours',
    contacto_horario_valor: 'Monday to Sunday · 8:00 AM – 6:00 PM',
    contacto_resenas_label: 'Google Reviews',
    contacto_resenas_link:  'See reviews on Google Maps →',

    // BADGES METODO.HTML
    badge_origen:      'Origin',
    badge_filosofia:   'Philosophy',
    badge_pilares:     'Our Pillars',
    badge_dirigido:    'For you',
    badge_faq:         'FAQ',
    badge_primer_paso: 'First Step',

    // FILOSOFÍA — BLOQUES
    filosofia_bloque1_titulo: 'The myth of exclusive polo',
    filosofia_bloque1_texto:  'Polo has a reputation as an exclusive sport. Expensive horses, private fields, imported equipment. The industry built that image over decades.',
    filosofia_bloque2_titulo: 'The reality at Polo Fun',
    filosofia_bloque2_texto:  'At Polo Fun we break that image. We provide the horses, the field and the equipment. You bring the attitude. It\'s that simple.',
    filosofia_cierre:         'Our method democratizes access to polo in Argentina — a country where the sport was born but where most people never had the chance to try it.',

    // PERFILES GRID
    perfil1_tag:   'Beginner',
    perfil1_titulo: 'Beginner',
    perfil1_desc:  'You\'ve never ridden a horse or want to take your first steps in polo. We guide you from zero with patience, structure and the best environment to learn.',
    perfil2_tag:   'International',
    perfil2_titulo: 'Visitor from abroad',
    perfil2_desc:  'You\'re coming from outside Argentina and want to experience polo in its homeland. We offer a complete experience with world-class horses and fields.',
    perfil3_tag:   'Amateur',
    perfil3_titulo: 'Buenos Aires Amateur',
    perfil3_desc:  'You already play or have played polo and live in Buenos Aires. You want to keep improving without the hassle of owning horses. You come to play, we take care of the rest.',
    servicios_recomendados: 'Recommended services',
  }
}

/* ============================================================
   SISTEMA DE IDIOMAS
   ============================================================ */
const LANG_KEY = 'polofun_lang'
let currentLang = localStorage.getItem(LANG_KEY) || 'es'

function applyLanguage (lang) {
  if (!translations[lang]) return
  currentLang = lang
  localStorage.setItem(LANG_KEY, lang)

  // Actualizar atributo lang del html
  document.documentElement.lang = lang === 'pt' ? 'pt-BR' : lang === 'en' ? 'en' : 'es'

  // Actualizar todos los elementos con data-i18n
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n')
    if (translations[lang][key] !== undefined) {
      el.textContent = translations[lang][key]
    }
  })

  // Actualizar placeholders con data-i18n-placeholder
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder')
    if (translations[lang][key] !== undefined) {
      el.placeholder = translations[lang][key]
    }
  })

  // Marcar botón de idioma activo
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang)
  })

  // Actualizar title de la página si existe la key
  const titleEl = document.querySelector('[data-page-title]')
  if (titleEl) {
    const titleKey = titleEl.getAttribute('data-page-title')
    if (translations[lang][titleKey]) {
      document.title = translations[lang][titleKey]
    }
  }
}

/* ============================================================
   NAVBAR SCROLL
   ============================================================ */
function initNavbarScroll () {
  const navbar = document.querySelector('.navbar')
  if (!navbar) return

  const handleScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 80)
  }
  window.addEventListener('scroll', handleScroll, { passive: true })
  handleScroll()
}

/* ============================================================
   HAMBURGER MENU
   ============================================================ */
function initHamburger () {
  const btn        = document.getElementById('hamburger-btn')
  const mobileMenu = document.getElementById('mobile-menu')
  if (!btn || !mobileMenu) return

  btn.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.toggle('open')
    btn.classList.toggle('open', isOpen)
    btn.setAttribute('aria-expanded', String(isOpen))
    document.body.style.overflow = isOpen ? 'hidden' : ''
  })

  // Cerrar al hacer click en un link del menú
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('open')
      btn.classList.remove('open')
      btn.setAttribute('aria-expanded', 'false')
      document.body.style.overflow = ''
    })
  })
}

/* ============================================================
   SMOOTH SCROLL
   ============================================================ */
function initSmoothScroll () {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'))
      if (!target) return
      e.preventDefault()
      const offset = parseInt(getComputedStyle(document.documentElement)
        .getPropertyValue('--nav-height')) || 80
      const top = target.getBoundingClientRect().top + window.scrollY - offset
      window.scrollTo({ top, behavior: 'smooth' })
    })
  })
}

/* ============================================================
   INTERSECTION OBSERVER — ANIMACIONES
   ============================================================ */
function initScrollAnimations () {
  const animClasses = ['.fade-in-up', '.fade-in', '.slide-in-left', '.slide-in-right', '.feature-card', '.why-item', '.ventaja-item']
  const elements = document.querySelectorAll(animClasses.join(','))
  if (!elements.length) return

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible')
        observer.unobserve(entry.target)
      }
    })
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' })

  elements.forEach(el => observer.observe(el))
}

/* ============================================================
   CONTADOR ANIMADO DE ESTADÍSTICAS
   ============================================================ */
function animateCounter (el, target, suffix = '', duration = 1800) {
  let start = null
  const step = (timestamp) => {
    if (!start) start = timestamp
    const progress = Math.min((timestamp - start) / duration, 1)
    const eased = 1 - Math.pow(1 - progress, 3) // ease-out cubic
    const current = Math.floor(eased * target)
    el.innerHTML = current + '<span class="suffix">' + suffix + '</span>'
    if (progress < 1) requestAnimationFrame(step)
    else el.innerHTML = target + '<span class="suffix">' + suffix + '</span>'
  }
  requestAnimationFrame(step)
}

function initCounters () {
  const counters = document.querySelectorAll('[data-counter]')
  if (!counters.length) return

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el     = entry.target
        const target = parseInt(el.dataset.counter)
        const suffix = el.dataset.suffix || ''
        animateCounter(el, target, suffix)
        observer.unobserve(el)
      }
    })
  }, { threshold: 0.5 })

  counters.forEach(c => observer.observe(c))
}

/* ============================================================
   ACTIVE NAV LINK AL SCROLL
   ============================================================ */
function initActiveNav () {
  const sections  = document.querySelectorAll('section[id]')
  const navLinks  = document.querySelectorAll('.navbar__menu a[href^="#"]')
  if (!sections.length || !navLinks.length) return

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => link.classList.remove('active'))
        const active = document.querySelector(`.navbar__menu a[href="#${entry.target.id}"]`)
        if (active) active.classList.add('active')
      }
    })
  }, { threshold: 0.4 })

  sections.forEach(s => observer.observe(s))
}

/* ============================================================
   FAQ ACORDEÓN (metodo.html)
   ============================================================ */
function initFaq () {
  const faqItems = document.querySelectorAll('.faq-item')
  if (!faqItems.length) return

  faqItems.forEach(item => {
    const question = item.querySelector('.faq-item__question')
    question.addEventListener('click', () => {
      const isOpen = item.classList.contains('open')
      // Cerrar todos
      faqItems.forEach(i => i.classList.remove('open'))
      // Abrir el clickeado (si no estaba abierto)
      if (!isOpen) item.classList.add('open')
    })
  })
}

/* ============================================================
   GLOW CARDS — efecto spotlight cursor
   ============================================================ */
function initGlowCards () {
  const glowCards = document.querySelectorAll('.glow-card')
  if (!glowCards.length) return

  document.addEventListener('mousemove', (e) => {
    glowCards.forEach(card => {
      const rect = card.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      card.style.setProperty('--mouse-x', `${x}px`)
      card.style.setProperty('--mouse-y', `${y}px`)
    })
  })
}

/* ============================================================
   LANGUAGE SWITCHER (botones de bandera)
   ============================================================ */
function initLangSwitcher () {
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      applyLanguage(btn.dataset.lang)
    })
  })
}

/* ============================================================
   INIT
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  applyLanguage(currentLang)
  initNavbarScroll()
  initHamburger()
  initSmoothScroll()
  initScrollAnimations()
  initCounters()
  initActiveNav()
  initFaq()
  initLangSwitcher()
  initGlowCards()
})
