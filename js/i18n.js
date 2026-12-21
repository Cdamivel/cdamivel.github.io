/* Traducción completa ES/EN del CD Amivel Reyes Gutiérrez.
   Diccionario de cadenas exactas + patrones para fechas y contenido dinámico.
   Los nombres propios de personas, equipos, clubes, pabellones y
   patrocinadores no se traducen. */
(function () {
  "use strict";

  var DICT = {
    "En Instagram": "On Instagram",
    "Ver en Instagram": "View on Instagram",
    "Lo último de": "The latest from",
    /* Cabecera, menú y pie */
    "Saltar al contenido principal": "Skip to main content",
    "· Equipo oficial:": "· Official team:",
    "Contacto:": "Contact:",
    "· Prensa:": "· Press:",
    "Prensa:": "Press:",
    "Menú": "Menu",
    "Navegación principal": "Main navigation",
    "Inicio": "Home",
    "Historia": "History",
    "Plantilla": "Squad",
    "Calendario": "Schedule",
    "Noticias": "News",
    "Partidos históricos": "Historic games",
    "Galería": "Gallery",
    "Patrocinadores": "Sponsors",
    "Tienda": "Shop",
    "Contacto": "Contact",
    "Patrocinadores y colaboradores": "Sponsors and partners",
    "Reyes Gutiérrez Frutas Tropicales, patrocinador principal": "Reyes Gutiérrez Frutas Tropicales, main sponsor",
    "Ayuntamiento de Vélez-Málaga": "Vélez-Málaga Town Council",
    "Diputación Provincial de Málaga y Málaga Compite": "Málaga Provincial Council and Málaga Compite",
    "Diputación de Málaga · Málaga Compite": "Málaga Provincial Council · Málaga Compite",
    "Diputación de Málaga": "Málaga Provincial Council",
    "Club Deportivo de Baloncesto en Silla de Ruedas de Vélez-Málaga, fundado en 1979-1980 y vinculado a": "Wheelchair basketball club from Vélez-Málaga, founded in 1979-1980 and linked to",
    "(Asociación de Personas con Diversidad Funcional y Centro Especial de Empleo de Vélez-Málaga).": "(Association for People with Functional Diversity and Special Employment Centre of Vélez-Málaga).",
    "Sede del club": "Club headquarters",
    "Pabellón de entrenamiento y partidos": "Training and match venue",
    "Secciones del club": "Club sections",
    "Plantilla 2026-27": "2026-27 squad",
    "Calendario y resultados": "Schedule and results",
    "Competición y redes": "Competition and social media",
    "BSR España, competición oficial": "BSR España, official competition",
    "Síguenos": "Follow us",
    "Flickr oficial": "Official Flickr",
    "Visitas": "Visits",

    /* Títulos, descripciones y migas */
    "Calendario y Resultados 2026-27 · CD Amivel": "2026-27 Schedule and Results · CD Amivel",
    "Calendario oficial, resultados por jornada y clasificación del Grupo A de la SuperLiga Fundación ONCE 2026-27 para el Amivel Reyes Gutiérrez.": "Official schedule, results by round and Group A standings in the 2026-27 SuperLiga Fundación ONCE for Amivel Reyes Gutiérrez.",
    "Contacto · CD Amivel — Amivel Reyes Gutiérrez": "Contact · CD Amivel — Amivel Reyes Gutiérrez",
    "Contacto general del CD Amivel, sede en C/ Rocío nº 6 de Vélez-Málaga, y pabellón de entrenamiento y partidos.": "General contact details for CD Amivel, headquarters at C/ Rocío nº 6 in Vélez-Málaga, and its training and match venue.",
    "Galería de Fotos · CD Amivel — Amivel Reyes Gutiérrez": "Photo Gallery · CD Amivel — Amivel Reyes Gutiérrez",
    "Galería fotográfica oficial del CD Amivel / Amivel Reyes Gutiérrez con imágenes de partidos y afición procedentes de Flickr.": "Official photo gallery of CD Amivel / Amivel Reyes Gutiérrez, with match and fan photos from Flickr.",
    "Historia y Asociación AMIVEL · CD Amivel": "History and AMIVEL Association · CD Amivel",
    "Historia del Club Deportivo AMIVEL de baloncesto en silla de ruedas desde su fundación en 1979-1980 en Vélez-Málaga y su vínculo con el Centro Especial de Empleo AMIVEL.": "History of the AMIVEL wheelchair basketball club since its foundation in 1979-1980 in Vélez-Málaga and its link with the AMIVEL Special Employment Centre.",
    "CD Amivel · Amivel Reyes Gutiérrez — Baloncesto en Silla de Ruedas": "CD Amivel · Amivel Reyes Gutiérrez — Wheelchair Basketball",
    "Web oficial del CD Amivel (Amivel Reyes Gutiérrez), club de baloncesto en silla de ruedas de Vélez-Málaga en la SuperLiga Fundación ONCE 2026-27.": "Official website of CD Amivel (Amivel Reyes Gutiérrez), the Vélez-Málaga wheelchair basketball club competing in the 2026-27 SuperLiga Fundación ONCE.",
    "Noticias · CD Amivel — Amivel Reyes Gutiérrez": "News · CD Amivel — Amivel Reyes Gutiérrez",
    "Últimas noticias, crónicas de la SuperLiga Fundación ONCE 2026-27, fichajes y reconocimientos del CD Amivel.": "Latest news, match reports from the 2026-27 SuperLiga Fundación ONCE, signings and awards at CD Amivel.",
    "Partidos históricos · CD Amivel — Amivel Reyes Gutiérrez": "Historic Games · CD Amivel — Amivel Reyes Gutiérrez",
    "Los partidos más importantes del CD Amivel Reyes Gutiérrez en los últimos años, para verlos en vídeo.": "The most important CD Amivel Reyes Gutiérrez games of recent years, available to watch on video.",
    "Patrocinadores y Colaboradores · CD Amivel": "Sponsors and Partners · CD Amivel",
    "Patrocinador principal Reyes Gutiérrez Frutas Tropicales, empresas colaboradoras e instituciones que apoyan al CD Amivel.": "Main sponsor Reyes Gutiérrez Frutas Tropicales, partner companies and institutions supporting CD Amivel.",
    "Plantilla y Cuerpo Técnico 2026-27 · CD Amivel": "2026-27 Squad and Coaching Staff · CD Amivel",
    "Plantilla oficial confirmada y cuerpo técnico del Amivel Reyes Gutiérrez para la temporada 2026-27 en la SuperLiga Fundación ONCE.": "Confirmed official squad and coaching staff of Amivel Reyes Gutiérrez for the 2026-27 season in the SuperLiga Fundación ONCE.",
    "Tienda Oficial · CD Amivel — Próximamente": "Official Shop · CD Amivel — Coming Soon",
    "Sección de tienda oficial del CD Amivel / Amivel Reyes Gutiérrez en preparación para la temporada 2026-27.": "Official CD Amivel / Amivel Reyes Gutiérrez shop section, being prepared for the 2026-27 season.",
    "/ Calendario y resultados": "/ Schedule and results",
    "/ Contacto": "/ Contact",
    "/ Galería": "/ Gallery",
    "/ Historia": "/ History",
    "/ Noticias": "/ News",
    "/ Partidos históricos": "/ Historic games",
    "/ Patrocinadores": "/ Sponsors",
    "/ Plantilla": "/ Squad",
    "/ Tienda": "/ Shop",

    /* Calendario */
    "Calendario y Resultados 2026-27": "2026-27 Schedule and Results",
    "Seguimiento completo del Amivel Reyes Gutiérrez en la SuperLiga Trofeo Fundación ONCE (Grupo A) y competiciones oficiales FEDDF.": "Full coverage of Amivel Reyes Gutiérrez in the SuperLiga Trofeo Fundación ONCE (Group A) and official FEDDF competitions.",
    "SuperLiga Trofeo Fundación ONCE 2026-2027 · Nuevo formato": "SuperLiga Trofeo Fundación ONCE 2026-2027 · New format",
    "16 equipos divididos en dos grupos de 8 en primera fase a una sola vuelta. Los": "16 teams split into two groups of 8 in a single-round first phase. The",
    "5 primeros del Grupo A": "top five in Group A",
    "pasan directamente al": "go straight into the",
    "Grupo Oro": "Gold Group",
    "por el título. Con 5 victorias en 6 partidos (11 puntos), el Amivel Reyes Gutiérrez ya tiene asegurada su plaza matemática en el Grupo Oro.": "to compete for the title. With five wins from six games (11 points), Amivel Reyes Gutiérrez has already mathematically secured its place in the Gold Group.",
    "Próximos partidos": "Upcoming games",
    "Citas confirmadas del primer equipo, en orden cronológico.": "Confirmed first-team fixtures, in chronological order.",
    "Fecha": "Date",
    "Competición": "Competition",
    "Partido": "Game",
    "Hora": "Time",
    "Sede": "Venue",
    "Semifinal de la XXXVIII Copa Andaluza": "XXXVIII Andalusian Cup semi-final",
    "Final de la XXXVIII Copa Andaluza": "XXXVIII Andalusian Cup final",
    "Victoria": "Win",
    "Partidos del Amivel Reyes Gutiérrez · 1.ª Fase (Grupo A)": "Amivel Reyes Gutiérrez games · Phase 1 (Group A)",
    "Todos los resultados verificados de la temporada 2026-27 hasta el 25 de noviembre de 2026.": "All verified results from the 2026-27 season up to 25 November 2026.",
    "Jornada": "Round",
    "Local": "Home",
    "Marcador": "Score",
    "Visitante": "Away",
    "Pabellón / Estado": "Venue / Status",
    "Badalona · Victoria visitante": "Badalona · Away win",
    "Próximo": "Upcoming",
    "Partidos del Amivel Reyes Gutiérrez · 2.ª Fase (Grupo Oro)": "Amivel Reyes Gutiérrez fixtures · Phase 2 (Gold Group)",
    "Clasificación Grupo A · Jornada 6": "Group A standings · Round 6",
    "Balance calculado a partir de los 24 resultados oficiales de las jornadas 1 a 6.": "Standings calculated from the 24 official results in rounds 1 to 6.",
    "Pos": "Pos",
    "Equipo": "Team",
    "PJ": "P",
    "V": "W",
    "D": "L",
    "PF": "PF",
    "PC": "PA",
    "Dif": "Diff",
    "Pts": "Pts",
    "V Supercopa de España · Cuenca": "5th Spanish Super Cup · Cuenca",
    "Semifinal:": "Semi-final:",
    "Disputada el": "Played on",
    "en el Pabellón San Fernando de Cuenca. Sandoval (19 pts), Esparza (17 pts) y Julio Vilas (10 pts) lideraron a un Amivel muy competitivo ante el conjunto manchego.": "at the Pabellón San Fernando in Cuenca. Sandoval (19 pts), Esparza (17 pts) and Julio Vilas (10 pts) led a highly competitive Amivel side against the team from La Mancha.",
    "Fechas clave FEDDF 2026-27": "Key FEDDF dates 2026-27",
    "Próximas grandes citas del calendario": "Upcoming major dates in the calendar",
    "Semifinal de la XXXVIII Copa Andaluza en Sevilla:": "XXXVIII Andalusian Cup semi-final in Seville:",
    "(victoria).": "(win).",
    "Final de la XXXVIII Copa Andaluza en Sevilla: Amivel Reyes Gutiérrez 75 – 46": "XXXVIII Andalusian Cup final in Seville: Amivel Reyes Gutiérrez 75 – 46",
    "(victoria). Decimoquinto título andaluz del club.": "(win). The club's fifteenth Andalusian title.",
    "Cierre de la 1.ª fase (Jornada 7 vs": "End of Phase 1 (Round 7 vs",
    ") en el Pabellón Canal Isabel II.": ") at the Pabellón Canal Isabel II.",
    "Copa del Rey de BSR.": "Wheelchair Basketball King's Cup.",
    "Final a Seis por el título de SuperLiga.": "Final Six for the SuperLiga title.",
    "Competición europea 2026-27:": "European competition 2026-27:",
    "sede y fechas por anunciar": "venue and dates to be announced",

    /* Contacto */
    "Contacto y Sede": "Contact and Headquarters",
    "Contacto general del CD Amivel, sede en Calle Rocío y pabellón de entrenamiento y partidos en Vélez-Málaga.": "General contact details for CD Amivel, headquarters on Calle Rocío and its training and match venue in Vélez-Málaga.",
    "Club": "Club",
    "Contacto general": "General enquiries",
    "Correo electrónico:": "Email:",
    "Teléfono:": "Phone:",
    "Horario de atención (según web anterior):": "Opening hours (from the previous website):",
    "Lunes a viernes · Mañanas 09:30 – 14:00 · Tardes 17:30 – 20:30": "Monday to Friday · Mornings 09:30 – 14:00 · Afternoons 17:30 – 20:30",
    "Escribir al club": "Email the club",
    "Departamento de Comunicación y Prensa": "Communications and Press Department",
    "Escribir a prensa": "Email the press office",
    "Dirección oficial": "Official address",
    "Dónde encontrarnos": "Where to find us",
    "Asociación AMIVEL y Centro Especial de Empleo": "AMIVEL Association and Special Employment Centre",
    "Canales oficiales": "Official channels",
    "La red principal del club es Instagram. También estamos en Facebook, Threads, X y Flickr:": "The club's main social network is Instagram. We are also on Facebook, Threads, X and Flickr:",

    /* Galería */
    "Galería del Club": "Club Gallery",
    "Las fotos del CD Amivel están en Flickr. Entra en una cuenta o mira una pequeña selección.": "CD Amivel photos are on Flickr. Visit an account or browse a small selection.",
    "Nuestras galerías en Flickr": "Our Flickr galleries",
    "Tres cuentas oficiales del club. Cada tarjeta abre la galería completa.": "Three official club accounts. Each card opens the full gallery.",
    "Foto del CD Amivel Reyes Gutiérrez": "Photo of CD Amivel Reyes Gutiérrez",
    "Jugador del CD Amivel Reyes Gutiérrez con el balón durante un partido": "CD Amivel Reyes Gutiérrez player with the ball during a game",
    "Foto: CD Ilunion": "Photo: CD Ilunion",
    "Bill Latham, del CD Ilunion, tirando a canasta ante un jugador del Amivel. Foto: CD Ilunion": "Bill Latham of CD Ilunion shooting over an Amivel player. Photo: CD Ilunion",
    "Ver todas las fotos en Flickr": "See all the photos on Flickr",
    "Una selección de las mejores fotos": "A selection of the best photos",
    "Pulsa una foto para verla más grande. El archivo completo está en Flickr.": "Tap a photo to see it larger. The full archive is on Flickr.",
    "Ampliar foto del CD Amivel Reyes Gutiérrez": "Enlarge photo of CD Amivel Reyes Gutiérrez",
    "Todas las fotos del club están en Flickr": "All the club's photos are on Flickr",
    "Elige la cuenta que quieras ver al completo.": "Choose the account you would like to browse in full.",
    "Visor de fotografía ampliada": "Enlarged photo viewer",
    "Cerrar imagen": "Close image",
    "Cerrar ✕": "Close ✕",

    /* Historia */
    "Historia del CD Amivel": "History of CD Amivel",
    "Más de cuatro décadas de baloncesto en silla de ruedas en Vélez-Málaga, pioneros en la Axarquía y referente andaluz en la élite nacional y europea.": "More than four decades of wheelchair basketball in Vélez-Málaga: pioneers in the Axarquía and an Andalusian benchmark at the top level in Spain and Europe.",
    "De Vélez-Málaga a Europa (1979 – 2026)": "From Vélez-Málaga to Europe (1979 – 2026)",
    "Hitos documentados en el registro oficial del club y su trayectoria deportiva.": "Milestones documented in the club's official record and sporting history.",
    "1979 – 1980 · Fundación del club": "1979 – 1980 · The club is founded",
    "Nacimiento en el Patronato Deportivo Veleño": "Born at the Patronato Deportivo Veleño",
    "El Club Deportivo AMIVEL de Baloncesto en Silla de Ruedas se constituyó en la temporada 1979-1980 por acuerdo unánime de la Junta Directiva del entonces Patronato Deportivo Veleño de Vélez-Málaga. Firmaron el acta fundacional": "The AMIVEL Wheelchair Basketball Club was established in the 1979-1980 season by unanimous agreement of the board of the then Patronato Deportivo Veleño in Vélez-Málaga. The founding deed was signed by",
    ". El club figura inscrito con el número": ". The club is registered under number",
    "en el Registro de Asociaciones y Federaciones Deportivas de la Junta de Andalucía, adscrito a la FADDF y la FEDDF.": "in the Register of Sports Associations and Federations of the Regional Government of Andalusia, affiliated to the FADDF and the FEDDF.",
    "1980 – 1995 · Primeros pasos y ascenso a Primera": "1980 – 1995 · First steps and promotion to the top flight",
    "Debut nacional en 2.ª División y crecimiento constante": "National debut in the 2nd Division and steady growth",
    "En la temporada 1980-81 debutó en la Liga Nacional de 2.ª División, clasificándose para la fase de ascenso en Valls (Tarragona). Tras competir en Segunda hasta la campaña 1994-95, el equipo logró el ascenso a Primera División.": "In the 1980-81 season the team made its debut in the National 2nd Division League, qualifying for the promotion phase in Valls (Tarragona). After competing in the second tier until the 1994-95 campaign, the team won promotion to the First Division.",
    "1998 – 1999 · Llegada a la élite": "1998 – 1999 · Reaching the elite",
    "Ascenso histórico a División de Honor": "Historic promotion to the División de Honor",
    "El CD Amivel alcanzó la máxima categoría del baloncesto en silla de ruedas español, convirtiéndose en el primer club de la Axarquía de cualquier modalidad deportiva en llegar a la élite nacional.": "CD Amivel reached the top tier of Spanish wheelchair basketball, becoming the first club from the Axarquía in any sport to reach the national elite.",
    "2000 – 2024 · Hegemonía andaluza y Final Four": "2000 – 2024 · Andalusian dominance and the Final Four",
    "Más de 15 Copas de Andalucía y salto continental": "More than 15 Andalusian Cups and the leap to Europe",
    "Tras conquistar su primer título autonómico en San Fernando en 2000-01, Amivel ha acumulado más de 15 Copas de Andalucía (incluyendo la XXXV Copa Andaluza en Antequera). En la temporada 2017-18 disputó por primera vez la Final Four en Ávila, con Paco Aguilar —también campeón de Europa Sub-22 y subcampeón mundial como seleccionador nacional— como referente desde el banquillo desde el origen del club. En 2023-24 fue 6.º en liga, disputó la Copa del Rey de Burgos y acogió en el Pabellón Paco Aguilar la fase clasificatoria europea.": "After winning its first regional title in San Fernando in 2000-01, Amivel has accumulated more than 15 Andalusian Cups (including the XXXV Andalusian Cup in Antequera). In the 2017-18 season it played in the Final Four for the first time, in Ávila, with Paco Aguilar — also a European U22 champion and world runner-up as national team coach — as the guiding figure on the bench since the club's beginnings. In 2023-24 the team finished 6th in the league, played in the King's Cup in Burgos and hosted the European qualifying round at the Pabellón Paco Aguilar.",
    "2025 · Primer título europeo": "2025 · First European title",
    "Campeones de la EuroCup 3 en Yalova (Turquía)": "EuroCup 3 champions in Yalova (Türkiye)",
    "El Amivel Reyes Gutiérrez conquistó en 2025 su primer título continental al proclamarse campeón de la EuroCup 3 en Turquía, un hito sin precedentes para el deporte de Vélez-Málaga.": "In 2025 Amivel Reyes Gutiérrez won its first continental title by becoming EuroCup 3 champion in Türkiye, an unprecedented milestone for sport in Vélez-Málaga.",
    "2025 – 2026 · Doble plata histórica y bronce copero": "2025 – 2026 · Historic double silver and cup bronze",
    "Subcampeones de la SuperLiga, subcampeones de EuroCup 3 y Premio «Javier Imbroda»": "SuperLiga runners-up, EuroCup 3 runners-up and the “Javier Imbroda” Award",
    "Bajo la dirección técnica de Jorge Borba, el equipo cerró la temporada 2025-26 con medalla de bronce en la Copa del Rey de Móstoles (86-57 ante Econy Gran Canaria), subcampeonato en la EuroCup 3 de Estambul tras caer 106-99 en la final ante el Beşiktaş, y un histórico subcampeonato de la SuperLiga Fundación ONCE en Guadalajara ante el CD Ilunion (75-85) después de eliminar en semifinales al Amiab Albacete (69-73). En septiembre de 2026 recibió además el galardón": "Under head coach Jorge Borba, the team closed the 2025-26 season with a bronze medal at the King's Cup in Móstoles (86-57 against Econy Gran Canaria), a runners-up finish in the EuroCup 3 in Istanbul after losing the final 106-99 to Beşiktaş, and a historic runners-up finish in the SuperLiga Fundación ONCE in Guadalajara against CD Ilunion (75-85), after knocking out Amiab Albacete in the semi-finals (69-73). In September 2026 it also received the",
    "de la Federación Andaluza de Baloncesto en Málaga.": "award from the Andalusian Basketball Federation in Málaga.",
    "Inclusión laboral y social": "Employment and social inclusion",
    "El CD Amivel es la rama deportiva vinculada a": "CD Amivel is the sporting branch linked to",
    "(Asociación de Personas con Diversidad Funcional de Vélez-Málaga y la Axarquía), presidida junto al club por Cristina Quintero.": "(Association for People with Functional Diversity of Vélez-Málaga and the Axarquía), chaired, together with the club, by Cristina Quintero.",
    "La entidad gestiona el Centro Especial de Empleo": "The organisation runs the Special Employment Centre",
    "(con 55 personas en plantilla, 54 de ellas con discapacidad, según el registro oficial de la Junta de Andalucía y ACECA), desarrollando servicios de aparcamientos, carpintería, cerámica, limpieza, transporte adaptado y gestión administrativa desde su sede en C/ Rocío nº 6, Vélez-Málaga.": "(with 55 people on staff, 54 of them with disabilities, according to the official register of the Regional Government of Andalusia and ACECA), providing car park, carpentry, ceramics, cleaning, adapted transport and administrative management services from its headquarters at C/ Rocío nº 6, Vélez-Málaga.",
    "Cantera y futuro": "Youth development and the future",
    "Escuela Deportiva de Amivel BSR": "Amivel BSR Sports School",
    "La escuela deportiva reúne a jugadores y jugadoras noveles en fase de aprendizaje que compiten en los Campeonatos de España de Escolares y Promesas, aportando habitualmente deportistas a la Selección Andaluza (campeona de España en 2019).": "The sports school brings together novice male and female players who are still learning the game and compete in the Spanish School and Promising Players Championships, regularly supplying athletes to the Andalusian national team (Spanish champions in 2019).",
    "El trabajo de base se enfoca en el grado de asimilación de fundamentos y destrezas físicas sin límite de edad, utilizando el baloncesto en silla de ruedas como herramienta de autonomía, superación e igualdad de oportunidades.": "Grassroots work focuses on mastering fundamentals and physical skills with no age limit, using wheelchair basketball as a tool for independence, self-improvement and equal opportunities.",

    /* Inicio */
    "Presentación del club": "Club introduction",
    "SuperLiga Fundación ONCE 2026-27 · Grupo A (5-1)": "SuperLiga Fundación ONCE 2026-27 · Group A (5-1)",
    "Equipo andaluz en la élite del baloncesto en silla de ruedas español. Desde 1979 llevando el nombre de Vélez-Málaga, la Axarquía y la inclusión social de la Asociación AMIVEL por las mejores pistas de España y Europa.": "An Andalusian team at the top of Spanish wheelchair basketball. Since 1979, taking the name of Vélez-Málaga, the Axarquía and the social inclusion work of the AMIVEL Association to the best courts in Spain and Europe.",
    "Calendario y clasificación": "Schedule and standings",
    "Más de 45 años de historia": "More than 45 years of history",
    "Centro de partidos": "Match centre",
    "Próximo partido · Jornada 7 (Grupo A)": "Next game · Round 7 (Group A)",
    "Sábado, 12 de diciembre de 2026 · 18:00 h · Pabellón Canal Isabel II. Duelo directo en la cumbre del Grupo A.": "Saturday, 12 December 2026 · 18:00 · Pabellón Canal Isabel II. A head-to-head clash at the top of Group A.",
    "Partido en directo": "Live game",
    "CD Ilunion vs Amivel Reyes Gutiérrez en directo": "CD Ilunion vs Amivel Reyes Gutiérrez live",
    "Último resultado · Final Copa Andaluza (6 dic 2026)": "Latest result · Andalusian Cup final (6 Dec 2026)",
    "· Sevilla · Campeones": "· Seville · Champions",
    "Final de la XXXVIII Copa Andaluza. Decimoquinto título andaluz del club.": "XXXVIII Andalusian Cup final. The club's fifteenth Andalusian title.",
    "Leer crónica y últimos partidos": "Read the report and latest games",
    "Hitos del club en cifras": "The club in numbers",
    "Año de fundación": "Year founded",
    "Copas de Andalucía": "Andalusian Cups",
    "Campeón EuroCup 3": "EuroCup 3 champions",
    "Subcampeón SuperLiga y EuroCup 3": "SuperLiga and EuroCup 3 runners-up",
    "Últimas noticias": "Latest news",
    "Actualidad del primer equipo en la SuperLiga Fundación ONCE 2026-27 y reconocimientos al club.": "First-team news from the 2026-27 SuperLiga Fundación ONCE and awards for the club.",
    "Todas las noticias": "All the news",
    "Leer más →": "Read more →",
    "← Volver a Noticias": "← Back to News",
    "Salvador Sandoval, del CD Amivel Reyes Gutiérrez, con el balón durante un partido": "Salvador Sandoval, of CD Amivel Reyes Gutiérrez, with the ball during a game",
    "Clasificación Grupo A · Tras 6 jornadas": "Group A standings · After 6 rounds",
    "Los cinco primeros del Grupo A acceden directamente al Grupo Oro por el título de la SuperLiga Fundación ONCE 2026-27.": "The top five in Group A go straight into the Gold Group to compete for the 2026-27 SuperLiga Fundación ONCE title.",
    "Calendario completo": "Full schedule",
    "Explora el club": "Explore the club",
    "Accesos directos a todas las áreas del CD Amivel y su proyecto deportivo y social.": "Quick links to every area of CD Amivel and its sporting and social project.",
    "Conoce a los 12 jugadores y al cuerpo técnico liderado por Jorge Borba y Paco Aguilar.": "Meet the 12 players and the coaching staff led by Jorge Borba and Paco Aguilar.",
    "Ver plantilla →": "See the squad →",
    "Galería de fotos": "Photo gallery",
    "Abrir galería →": "Open the gallery →",
    "Reyes Gutiérrez Frutas Tropicales y las empresas e instituciones que impulsan al club.": "Reyes Gutiérrez Frutas Tropicales and the companies and institutions driving the club forward.",
    "Ver aliados →": "See our partners →",
    "Rama deportiva ligada a la Asociación y Centro Especial de Empleo CEE-0112/MA de Vélez-Málaga.": "Sporting branch linked to the Association and Special Employment Centre CEE-0112/MA in Vélez-Málaga.",
    "Nuestra labor social →": "Our social work →",
    "Reyes Gutiérrez Frutas Tropicales, sitio oficial": "Reyes Gutiérrez Frutas Tropicales, official website",
    "Patrocinador principal": "Main sponsor",
    "Todos los patrocinadores y colaboradores": "All sponsors and partners",

    /* Noticias: titulares y textos */
    "Noticias y Crónicas": "News and Match Reports",
    "Actualidad del Amivel Reyes Gutiérrez basada en crónicas oficiales de prensa, BSR España y comunicaciones del club.": "Amivel Reyes Gutiérrez news based on official press reports, BSR España and club announcements.",
    "Filtrar noticias por categoría": "Filter news by category",
    "Todas": "All",
    "Club y Reconocimientos": "Club and Awards",
    "SuperLiga Fundación ONCE 2026-27 · Grupo Oro (3.º del Grupo A · 5-2)": "SuperLiga Fundación ONCE 2026-27 · Gold Group (3rd in Group A · 5-2)",
    "Último partido · Jornada 7 (Grupo A)": "Latest game · Round 7 (Group A)",
    "Sorteo Calendario Fase 2 · Grupo Oro": "Phase 2 Group Gold draw",
    "Sorteo del calendario de la segunda fase, Grupo Oro, celebrado el 21 de diciembre de 2026. Amivel llega como tercero del Grupo A.": "Draw for the Phase 2 Gold Group schedule, held on 21 December 2026. Amivel go into it third in Group A.",
    "Próximo partido · Grupo Oro · Jornada 1": "Next game · Gold Group · Round 1",
    "Sábado, 16 de enero de 2027 · Pabellón Paco Aguilar, Vélez-Málaga. Arranque del Grupo Oro por el título. En la tele, el sorteo del calendario.": "Saturday, 16 January 2027 · Pabellón Paco Aguilar, Vélez-Málaga. Start of the Gold Group title phase. On the TV, the calendar draw.",
    "Descargar calendario (PDF)": "Download calendar (PDF)",
    "Calendario completo del Grupo Oro de la SuperLiga Fundación ONCE 2026-27, del 16 de enero al 15 de mayo de 2027. Horarios por confirmar.": "Full Gold Group calendar for the 2026-27 SuperLiga Fundación ONCE, from 16 January to 15 May 2027. Tip-off times to be confirmed.",
    "Seguimiento completo del Amivel Reyes Gutiérrez en la SuperLiga Trofeo Fundación ONCE, Grupo Oro por el título, y competiciones oficiales FEDDF.": "Full coverage of Amivel Reyes Gutiérrez in the SuperLiga Trofeo Fundación ONCE Gold Group title phase and official FEDDF competitions.",
    "Sábado, 12 de diciembre de 2026 · Pabellón Canal Isabel II. Parciales: 17-11, 15-24, 16-16 y 23-14. Amivel cierra la primera fase tercero y pasa al Grupo Oro.": "Saturday, 12 December 2026 · Pabellón Canal Isabel II. Quarters: 17-11, 15-24, 16-16 and 23-14. Amivel finish the first phase third and move into the Gold Group.",
    "Copa Andaluza · Campeones (6 dic 2026)": "Andalusian Cup · Champions (6 Dec 2026)",
    "Clasificación Grupo A · Final de la 1.ª fase": "Group A standings · End of Phase 1",
    "Amivel cierra la primera fase en tercera posición, con 5 victorias y 2 derrotas, y accede directamente al Grupo Oro por el título.": "Amivel finish the first phase in third place, with five wins and two defeats, and go straight into the Gold Group to compete for the title.",
    "por el título. El Amivel Reyes Gutiérrez ha cerrado la primera fase en tercera posición, con 5 victorias y 2 derrotas (12 puntos), y accede directamente al Grupo Oro.": "to compete for the title. Amivel Reyes Gutiérrez finished the first phase in third place, with five wins and two defeats (12 points), and go straight into the Gold Group.",
    "Últimos partidos": "Latest games",
    "Resultados recientes del primer equipo. El Grupo Oro arranca el 16 de enero de 2027 en el Pabellón Paco Aguilar ante el BSR Amiab Albacete.": "Recent first-team results. The Gold Group starts on 16 January 2027 at the Pabellón Paco Aguilar against BSR Amiab Albacete.",
    "Derrota": "Loss",
    "Todos los resultados de la primera fase de la temporada 2026-27, cerrada el 12 de diciembre de 2026 con Amivel tercero del Grupo A y clasificado para el Grupo Oro.": "All the results from the first phase of the 2026-27 season, which ended on 12 December 2026 with Amivel third in Group A and qualified for the Gold Group.",
    "Pabellón Canal Isabel II · Madrid · Derrota": "Pabellón Canal Isabel II · Madrid · Loss",
    "Clasificación final del Grupo A tras las 7 jornadas de la primera fase. Los cinco primeros acceden directamente al Grupo Oro.": "Final Group A standings after the seven rounds of the first phase. The top five go straight into the Gold Group.",
    "Cierre de la 1.ª fase (Jornada 7: derrota 71-65 ante": "End of Phase 1 (Round 7: 71-65 defeat against",
    "Amivel cae en Madrid ante Ilunion (71-65)": "Amivel beaten in Madrid by Ilunion (71-65)",
    "Amivel Reyes Gutiérrez iniciará el Grupo Oro ante Amiab Albacete en el Paco Aguilar": "Amivel Reyes Gutiérrez to open the Gold Group against Amiab Albacete at Paco Aguilar",
    "El sorteo realizado esta mañana ha querido que el 16 de enero el equipo arranque la fase por el título como local ante los manchegos, y el calendario completo del Grupo Oro ya está publicado.": "This morning's draw has paired the team at home against the side from La Mancha on 16 January to start the title phase, and the full Gold Group calendar has now been published.",
    "La jornada 1 del Grupo Oro queda así:": "Round 1 of the Gold Group is as follows:",
    "La vuelta de estos partidos se jugará en la jornada 8.": "The return fixtures will be played in round 8.",
    "El Amivel Reyes Gutiérrez ya conoce su primer rival en el Grupo Oro de la SuperLiga Fundación ONCE. El sorteo celebrado esta mañana ha deparado que el equipo veleño arranque la fase por el título el próximo 16 de enero como local, en el Pabellón Paco Aguilar, ante el BSR Amiab Albacete. Amivel llega a esta segunda fase como tercero del Grupo A, con cinco victorias y dos derrotas. El calendario completo ya puede consultarse en esta misma web oficial.": "Amivel Reyes Gutiérrez now know their first opponents in the Gold Group of the SuperLiga Fundación ONCE. This morning's draw has paired the Vélez-Málaga side at home in their opening game of the title phase, on 16 January at the Paco Aguilar arena, against BSR Amiab Albacete. Amivel reach this second phase in third place in Group A, with five wins and two defeats. The full calendar can now be found on this official website.",
    "El sorteo del calendario de la segunda fase, celebrado este lunes 21 de diciembre, ha deparado un estreno de máxima exigencia para el Amivel Reyes Gutiérrez, que recibirá en el Pabellón Paco Aguilar al BSR Amiab Albacete en la primera jornada del Grupo Oro. El conjunto veleño accede a esta fase por el título como tercero del Grupo A, después de cerrar la primera fase con cinco victorias y dos derrotas.": "The draw for the second-phase calendar, held this Monday 21 December, has handed Amivel Reyes Gutiérrez the toughest possible start, as they will host BSR Amiab Albacete at the Paco Aguilar arena in the opening round of the Gold Group. The Vélez side enter this title phase in third place in Group A, after finishing the first phase with five wins and two defeats.",
    "El calendario completo, de 14 jornadas, se puede consultar en la sección Calendario de esta web y cerrará la fase regular el 15 de mayo en el Paco Aguilar ante el Menarini Joventut. Amivel iniciará así, ante su afición y frente a uno de los equipos más fuertes de la SuperLiga Fundación ONCE, una segunda fase en la que buscará seguir compitiendo por el título.": "The full 14-round calendar can be found in the Calendar section of this website and will close the regular phase on 15 May at Paco Aguilar against Menarini Joventut. Amivel will therefore begin, in front of their own fans and against one of the strongest teams in the SuperLiga Fundación ONCE, a second phase in which they will look to keep competing for the title.",
    "El entrenador del Amivel Reyes Gutiérrez, Jorge Borba, ha valorado la visita de este sábado al CD Ilunion en el Pabellón Canal Isabel II de Madrid (18:00 h), en el cierre de la primera fase de la SuperLiga Fundación ONCE. «Este tipo de partidos son los que motivan a todos los jugadores. Jugar contra uno de los mejores equipos de Europa es un reto», ha señalado el técnico veleño antes de un duelo por la segunda plaza del Grupo A.": "Amivel Reyes Gutiérrez head coach Jorge Borba has looked ahead to this Saturday's visit to CD Ilunion at the Pabellón Canal Isabel II in Madrid (18:00), in the final game of the first phase of the SuperLiga Fundación ONCE. “These are the kind of games that motivate every player. Playing one of the best teams in Europe is a challenge,” said the Vélez-born coach ahead of a clash for second place in Group A.",
    "Amivel llega a Madrid con cinco victorias y una derrota, los mismos números que Ilunion, aunque los madrileños marchan por delante en la clasificación por el basket average. El encuentro cierra la primera fase y decide la segunda plaza del Grupo A, en una visita de máxima exigencia para el conjunto veleño.": "Amivel travel to Madrid with five wins and one defeat, the same record as Ilunion, although the Madrid side are ahead in the standings on basket average. The game brings the first phase to a close and decides second place in Group A, in a demanding away fixture for the Vélez team.",
    "El equipo afronta la cita reforzado tras conquistar la Copa Andaluza el pasado fin de semana en Sevilla. Después de este partido, la atención se trasladará al sorteo del calendario de la segunda fase, previsto para el 21 de diciembre, antes de que la competición se reanude el 16 de enero con la fase por el título.": "The team go into the game strengthened by winning the Andalusian Cup last weekend in Seville. After this match, attention will turn to the draw for the second-phase calendar, scheduled for 21 December, before the competition resumes on 16 January with the title phase.",
    "Amivel llega a la cita después de proclamarse campeón de la Copa Andaluza en Sevilla, donde venció en la final a BSR Churriana por 75-46 y sumó el decimoquinto título andaluz de su historia. Un triunfo en Madrid permitiría al equipo veleño cerrar la primera fase en la segunda posición del Grupo A, por delante de uno de los conjuntos más potentes de la competición.": "Amivel go into the game after being crowned Andalusian Cup champions in Seville, where they beat BSR Churriana 75-46 in the final to claim the fifteenth Andalusian title in their history. A win in Madrid would allow the Vélez team to finish the first phase in second place in Group A, ahead of one of the strongest sides in the competition.",
    "Tras el encuentro, la atención se trasladará al sorteo del calendario de la segunda fase, previsto para el 21 de diciembre. La competición se reanudará el 16 de enero con el Grupo Oro, en el que Amivel buscará seguir compitiendo por el título de la SuperLiga Fundación ONCE.": "After the game, attention will turn to the draw for the second-phase calendar, scheduled for 21 December. The competition will resume on 16 January with the Gold Group, in which Amivel will look to keep competing for the SuperLiga Fundación ONCE title.",
    "El Amivel Reyes Gutiérrez perdió este sábado en el Pabellón Canal Isabel II ante el CD Ilunion (71-65) en el duelo directo por la segunda plaza del Grupo A de la SuperLiga Fundación ONCE.": "Amivel Reyes Gutiérrez lost on Saturday at the Pabellón Canal Isabel II against CD Ilunion (71-65) in the head-to-head for second place in Group A of the SuperLiga Fundación ONCE.",
    "El Amivel Reyes Gutiérrez perdió este sábado en el Pabellón Canal Isabel II ante el CD Ilunion (71-65) en el duelo directo por la segunda plaza del Grupo A de la SuperLiga Fundación ONCE. Los veleños llegaron por delante al descanso (32-35) y al último cuarto (48-51), pero Ilunion volteó el partido con un parcial final de 23-14. Ezequiel Jaime firmó un triple-doble y Carlos Martínez anotó 23 puntos. Amivel cierra tercero la primera fase y jugará el Grupo Oro.": "Amivel Reyes Gutiérrez lost on Saturday at the Pabellón Canal Isabel II against CD Ilunion (71-65) in the head-to-head for second place in Group A of the SuperLiga Fundación ONCE. The Vélez side led at half-time (32-35) and going into the final quarter (48-51), but Ilunion turned the game around with a closing 23-14 run. Ezequiel Jaime recorded a triple-double and Carlos Martínez scored 23 points. Amivel finish third in the first phase and will play in the Gold Group.",
    "Ilunion mandó en el primer cuarto y llegó a ponerse 12-4, aunque Amivel reaccionó con un parcial de 7-0 hasta el 12-11 antes de que los locales cerraran el periodo con un 5-0 (17-11). En el segundo, el conjunto veleño remontó con un 15-24: tras ir 32-29 abajo a 1:59 del descanso, firmó un 0-6 final con canastas de Julio Vilas, Ezequiel Jaime y Salvador Sandoval para marcharse por delante al intermedio (32-35). Jaime y Carlos Martínez, con ocho puntos cada uno en ese cuarto, impulsaron la reacción visitante.": "Ilunion controlled the first quarter and moved 12-4 ahead, although Amivel reacted with a 7-0 run to make it 12-11 before the hosts closed the period with a 5-0 run (17-11). In the second, the Vélez side turned the game around with a 15-24 quarter: after trailing 32-29 with 1:59 left before half-time, they produced a closing 0-6 run through baskets from Julio Vilas, Ezequiel Jaime and Salvador Sandoval to lead at the break (32-35). Jaime and Carlos Martínez, with eight points each in that quarter, drove the visitors' comeback.",
    "El tercer periodo mantuvo la igualdad y el marcador favorable a Amivel, con un parcial de 16-16 que dejó el 48-51 a falta de los últimos diez minutos. En el cuarto final, Ilunion impuso su acierto con un 23-14 y volteó el partido hasta el 71-65 definitivo. En el arranque local habían destacado Bill Latham, con seis puntos en el primer cuarto, y Oscar Knight, con cinco.": "The third period remained even and kept Amivel in front, with a 16-16 quarter that made it 48-51 going into the final ten minutes. In the last quarter, Ilunion's accuracy told with a 23-14 run as they turned the game around to seal the 71-65 final score. Bill Latham, with six points in the first quarter, and Oscar Knight, with five, had stood out in the hosts' start.",
    "En el apartado individual, Ezequiel Jaime firmó un triple-doble (11 puntos, 14 rebotes y 12 asistencias) y Carlos Martínez fue el máximo anotador del partido, con 23 puntos.": "Individually, Ezequiel Jaime recorded a triple-double (11 points, 14 rebounds and 12 assists) and Carlos Martínez was the game's top scorer, with 23 points.",
    "Con este resultado, Amivel cierra la primera fase con cinco victorias y dos derrotas, mientras que Ilunion se queda con la segunda plaza del Grupo A. El equipo veleño afrontará ahora la segunda fase en el Grupo Oro por el título de la SuperLiga Fundación ONCE.": "With this result, Amivel close the first phase with five wins and two defeats, while Ilunion take second place in Group A. The Vélez team will now face the second phase in the Gold Group, competing for the SuperLiga Fundación ONCE title.",
    "Jorge Borba: «Jugar contra uno de los mejores equipos de Europa es un reto»": "Jorge Borba: “Playing one of the best teams in Europe is a challenge”",
    "El entrenador del CD Amivel Reyes Gutiérrez, Jorge Borba, ha valorado la visita de este sábado al CD Ilunion en el Pabellón Canal Isabel II de Madrid (18:00 h), en el cierre de la primera fase de la SuperLiga Fundación ONCE. «Este tipo de partidos son los que motivan a todos los jugadores. Jugar contra uno de los mejores equipos de Europa es un reto», ha señalado el técnico veleño antes de un duelo directo por la segunda plaza del Grupo A.": "CD Amivel Reyes Gutiérrez head coach Jorge Borba has looked ahead to this Saturday's visit to CD Ilunion at the Pabellón Canal Isabel II in Madrid (18:00), in the final game of the first phase of the SuperLiga Fundación ONCE. “These are the kind of games that motivate every player. Playing one of the best teams in Europe is a challenge,” said the Vélez-born coach ahead of a head-to-head clash for second place in Group A.",
    "Previa: Amivel busca el segundo puesto en la pista del CD Ilunion": "Preview: Amivel chase second place on CD Ilunion's home court",
    "El CD Amivel Reyes Gutiérrez visita el sábado al CD Ilunion en el Pabellón madrileño Canal Isabel II (18:00 h), en la séptima jornada de la SuperLiga Fundación ONCE. Cierre de la primera fase y duelo directo por la segunda plaza del Grupo A: ambos llegan con cinco victorias y una derrota, aunque los madrileños aventajan a los veleños por el basket average. Amivel llega reforzado tras conquistar la Copa Andaluza y buscará un gran golpe de autoridad a domicilio.": "CD Amivel Reyes Gutiérrez visit CD Ilunion on Saturday at the Canal Isabel II arena in Madrid (18:00), in round seven of the SuperLiga Fundación ONCE. It is the end of the first phase and a head-to-head clash for second place in Group A: both teams arrive with five wins and one defeat, although the Madrid side are ahead of the Vélez team on basket average. Amivel come into the game strengthened by winning the Andalusian Cup and will look to make a real statement away from home.",
    "El sorteo de la segunda fase será el 21 de diciembre": "The second-phase draw will take place on 21 December",
    "El sorteo del calendario de la segunda fase se celebrará el próximo 21 de diciembre, y la competición arrancará el 16 de enero.": "The draw for the second-phase schedule will be held on 21 December, and the competition will get under way on 16 January.",
    "El sorteo del calendario de la segunda fase se celebrará el próximo 21 de diciembre, y la competición arrancará el 16 de enero. Antes, el BSR Amivel disputará el último partido de la primera fase, en la que ocupa la tercera posición de la clasificación, solo por detrás de CD Ilunion y Amiab Albacete. Precisamente Ilunion será su próximo rival, en un duelo exigente que servirá para cerrar esta primera parte de la temporada y medir el nivel del equipo de cara a lo que viene.": "The draw for the second-phase schedule will be held on 21 December, and the competition will get under way on 16 January. Before that, BSR Amivel will play the last game of the first phase, in which it sits third in the standings, behind only CD Ilunion and Amiab Albacete. Ilunion will be its next opponents, in a demanding clash that will close this first part of the season and test the team's level ahead of what is to come.",
    "Amivel arrolla al Econy Gran Canaria (88-59) con triple-doble de Esparza": "Amivel rout Econy Gran Canaria (88-59) with an Esparza triple-double",
    "Un parcial de salida de 25-6 en el Pabellón Paco Aguilar encarriló la quinta victoria liguera. Esparza firmó 29 puntos, 10 rebotes y 13 asistencias (43 de valoración).": "A 25-6 opening run at the Pabellón Paco Aguilar set up the fifth league win. Esparza recorded 29 points, 10 rebounds and 13 assists (43 efficiency rating).",
    "El conjunto veleño sentenció el duelo en el Pabellón Paco Aguilar desde el primer cuarto, con un parcial de 25-6 (incluyendo un 11-0 inicial). Cerró el partido con 33 asistencias colectivas y un 60 % en tiros de dos.": "The Vélez side settled the contest at the Pabellón Paco Aguilar from the first quarter, with a 25-6 run (including an opening 11-0). They finished the game with 33 team assists and 60% shooting from two-point range.",
    "Ezequiel Jaime Esparza firmó 29 puntos, 10 rebotes y 13 asistencias (43 de valoración), escoltado por Salvador Sandoval (20 pts y 5 reb) y Carlos «Cano» Martínez (13 pts). Fue la quinta victoria liguera del Amivel Reyes Gutiérrez en el Grupo A.": "Ezequiel Jaime Esparza recorded 29 points, 10 rebounds and 13 assists (43 efficiency rating), supported by Salvador Sandoval (20 pts and 5 reb) and Carlos “Cano” Martínez (13 pts). It was Amivel Reyes Gutiérrez's fifth league win in Group A.",
    "Amivel, campeón de la Copa Andaluza por decimoquinta vez": "Amivel, Andalusian Cup champions for the fifteenth time",
    "El BSR Amivel se proclamó campeón de la Copa Andaluza tras vencer 75-46 a": "BSR Amivel were crowned Andalusian Cup champions after beating",
    "en la final disputada en Sevilla. Es el decimoquinto título andaluz en la historia del club, que dominó el encuentro. Paco Aguilar, entrenador del equipo, valoró el triunfo: «El objetivo está cumplido y nos sirve para mejorar». Con la copa ya en las vitrinas, el equipo centra ahora su atención en la liga, donde le espera CD Ilunion el 12 de diciembre.": "75-46 in the final played in Seville. It is the fifteenth Andalusian title in the club's history, in a game they dominated. Paco Aguilar, the team's coach, reflected on the triumph: “The objective has been achieved and it helps us improve.” With the cup now in the trophy cabinet, the team now turns its attention to the league, where CD Ilunion await on 12 December.",
    "Amivel, a la final de la Copa Andaluza tras ganar 83-55 a Vistazul": "Amivel into the Andalusian Cup final after beating Vistazul 83-55",
    "El CD Amivel Reyes Gutiérrez ya está en la final de la XXXVIII Copa Andaluza tras vencer a BSR Vistazul por 83-55 en la semifinal disputada en Sevilla. El equipo veleño firmó un partido muy sólido ante el conjunto sevillano y selló su pase con una diferencia de 28 puntos. Mañana domingo, a las 12:00 horas, Amivel luchará por el título frente al ganador de la segunda semifinal, que enfrenta a": "CD Amivel Reyes Gutiérrez are through to the final of the XXXVIII Andalusian Cup after beating BSR Vistazul 83-55 in the semi-final played in Seville. The Vélez side produced a very solid performance against the Seville team and sealed their place with a 28-point margin. Tomorrow, Sunday at 12:00, Amivel will fight for the title against the winner of the second semi-final, between",
    "y Club Bahía de Cádiz.": "and Club Bahía de Cádiz.",
    "La Copa Andaluza espera a Amivel Reyes Gutiérrez en Sevilla": "The Andalusian Cup awaits Amivel Reyes Gutiérrez in Seville",
    "El conjunto veleño viaja a Sevilla para la XXXVIII Copa Andaluza, en el Centro Deportivo Alcosa. El equipo de Jorge Borba busca volver a ser campeón de esta competición.": "The Vélez side travel to Seville for the XXXVIII Andalusian Cup, at the Centro Deportivo Alcosa. Jorge Borba's team are looking to become champions of this competition once again.",
    "El sábado, a las 17:00 h, la semifinal enfrenta a Amivel Reyes Gutiérrez y a BSR Vistazul. A las 19:00 h juegan": "On Saturday at 17:00, the semi-final pits Amivel Reyes Gutiérrez against BSR Vistazul. At 19:00,",
    "y BSR San Fernando. Si Amivel pasa, la final es el domingo a las 12:00 h; si no, el puesto tercero y cuarto se juega a las 10:00 h.": "play BSR San Fernando. If Amivel go through, the final is on Sunday at 12:00; if not, the third-place game is played at 10:00.",
    "Triunfo de prestigio en Txurdinaga ante el BBK Bilbao BSR (64-71)": "Prestigious win in Txurdinaga against BBK Bilbao BSR (64-71)",
    "El Amivel Reyes Gutiérrez asaltó el Polideportivo Txurdinaga en la quinta jornada del Grupo A y sumó su cuarta victoria, 64-71 ante el BBK Bilbao BSR. El equipo de Jorge Borba se consolidó entre los tres primeros, con el pase al Grupo Oro encarrilado.": "Amivel Reyes Gutiérrez stormed the Polideportivo Txurdinaga in round five of Group A and claimed their fourth win, 64-71 against BBK Bilbao BSR. Jorge Borba's team consolidated their place in the top three, with qualification for the Gold Group on track.",
    "Los cinco primeros del Grupo A pasan al Grupo Oro por el título. Con ese triunfo visitante, Amivel siguió en la parte alta tras las jornadas ya disputadas en el Pabellón Paco Aguilar y a domicilio.": "The top five in Group A go through to the Gold Group to compete for the title. With that away win, Amivel stayed near the top after the rounds already played at the Pabellón Paco Aguilar and on the road.",
    "Un parcial de 18-0 tras el descanso doblega al Mideba Extremadura (70-41)": "An 18-0 run after the break overwhelms Mideba Extremadura (70-41)",
    "Tras una primera mitad equilibrada (30-23 al descanso), un tercer periodo de 26-7 en el Pabellón Paco Aguilar dejó sin opciones al Mideba Extremadura. El marcador final fue 70-41 para el Amivel Reyes Gutiérrez.": "After an even first half (30-23 at the break), a 26-7 third quarter at the Pabellón Paco Aguilar left Mideba Extremadura with no way back. The final score was 70-41 to Amivel Reyes Gutiérrez.",
    "Carlos «Cano» Martínez (16 pts, 6 reb y 4 asist.) y Chava Sandoval (14 pts y 12 reb) lideraron al equipo. El partido corresponde a la jornada 4 del Grupo A de la SuperLiga, disputada el 7 de noviembre de 2026.": "Carlos “Cano” Martínez (16 pts, 6 reb and 4 ast) and Chava Sandoval (14 pts and 12 reb) led the team. The game was round 4 of Group A in the SuperLiga, played on 7 November 2026.",
    "Victoria de carácter en Valladolid frente a Fundación Aliados (66-80)": "Character-filled win in Valladolid against Fundación Aliados (66-80)",
    "En el Pabellón Pilar Fernández Valderrama, un último cuarto de 15-23 decidió un choque igualado hasta el minuto 30. El Amivel Reyes Gutiérrez ganó 66-80 a Fundación Aliados en la jornada 3, el 31 de octubre de 2026.": "At the Pabellón Pilar Fernández Valderrama, a 15-23 final quarter decided a contest that was level until the 30th minute. Amivel Reyes Gutiérrez beat Fundación Aliados 66-80 in round 3, on 31 October 2026.",
    "Jaime Esparza firmó 36 puntos y 12 rebotes, acompañado por Salvador Sandoval (18 pts) y Carlos «Cano» Martínez (11 pts). Fue la jornada 3 del Grupo A, con Amivel como visitante en Valladolid.": "Jaime Esparza recorded 36 points and 12 rebounds, supported by Salvador Sandoval (18 pts) and Carlos “Cano” Martínez (11 pts). It was round 3 of Group A, with Amivel away in Valladolid.",
    "El CD Amivel recibe el galardón «Javier Imbroda» en la gala de la FAB Málaga": "CD Amivel receive the “Javier Imbroda” award at the FAB Málaga gala",
    "La Delegación en Málaga de la Federación Andaluza de Baloncesto distinguió al club por más de 45 años uniendo baloncesto de máximo nivel e inclusión. El galardón «Javier Imbroda» se entregó en septiembre de 2026.": "The Málaga delegation of the Andalusian Basketball Federation honoured the club for more than 45 years combining top-level basketball and inclusion. The “Javier Imbroda” award was presented in September 2026.",
    "Recogieron el premio la presidenta Cristina Quintero y el director deportivo Paco Aguilar, de manos del alcalde de Vélez-Málaga, Jesús Lupiáñez. Aguilar es el entrenador fundador del CD Amivel desde 1979 y figura como 2.º entrenador en las actas de 2026-27.": "The award was collected by president Cristina Quintero and sporting director Paco Aguilar, presented by the mayor of Vélez-Málaga, Jesús Lupiáñez. Aguilar has been CD Amivel's founding coach since 1979 and is listed as assistant coach on the 2026-27 match sheets.",
    "Continuidad de la base subcampeona y tres refuerzos mundialistas": "Continuity from the runners-up core and three World Championship signings",
    "Tras la marcha de Óscar Knight, el club mantuvo a nueve piezas —Esparza, Sandoval, Martínez, Marsh, Cristen, Tähti, Balcerowski, Bueno y Navarro— e incorporó a tres internacionales presentes en Ottawa 2026: Julio Vilas (campeón de Europa 2025), Juan Pablo Escobar y Loeiza Vari Le Roux.": "Following the departure of Óscar Knight, the club kept nine key players — Esparza, Sandoval, Martínez, Marsh, Cristen, Tähti, Balcerowski, Bueno and Navarro — and brought in three internationals who played at Ottawa 2026: Julio Vilas (European champion in 2025), Juan Pablo Escobar and Loeiza Vari Le Roux.",
    "El primer equipo sigue a las órdenes de Jorge Borba, que en 2025-26 llevó al Amivel a las finales de la SuperLiga y de la EuroCup 3. La plantilla 2026-27 reúne a doce jugadores más el cuerpo técnico confirmado en las actas.": "The first team remains under Jorge Borba, who in 2025-26 led Amivel to the SuperLiga and EuroCup 3 finals. The 2026-27 squad brings together twelve players plus the coaching staff confirmed on the match sheets.",

    /* Partidos históricos */
    "Los partidos más importantes del Amivel Reyes Gutiérrez en los últimos años, para revivirlos en nuestra televisión.": "The most important Amivel Reyes Gutiérrez games of recent years, to relive on our TV.",
    "Elige un partido de abajo y míralo aquí.": "Pick a game below and watch it here.",
    "Elige un partido": "Choose a game",
    "Pulsa en un partido y se reproducirá en la televisión de arriba.": "Tap a game and it will play on the TV above.",
    "Próximamente:": "Coming soon:",
    "estamos preparando la selección de partidos históricos del club.": "we are preparing the selection of the club's historic games.",
    "▶ Ver en la tele": "▶ Watch on TV",
    "Final EuroCup 3 · Yalova 2025": "EuroCup 3 final · Yalova 2025",
    "La final de la EuroCup 3 de Yalova 2025, con Amivel proclamándose campeón de Europa.": "The EuroCup 3 final in Yalova in 2025, with Amivel crowned European champions.",
    "Final EuroCup 3 · Estambul 2026 · Subcampeones": "EuroCup 3 final · Istanbul 2026 · Runners-up",
    "Final de la EuroCup 3 de Estambul 2026, con el subcampeonato europeo del Amivel Reyes Gutiérrez.": "The EuroCup 3 final in Istanbul in 2026, with Amivel Reyes Gutiérrez finishing as European runners-up.",
    "Semifinal de la Final Four de la SuperLiga Fundación ONCE 2025-2026 ante el Amiab Albacete.": "Semi-final of the 2025-2026 SuperLiga Fundación ONCE Final Four against Amiab Albacete.",
    "Lucha por el bronce · Copa del Rey 2026": "Bronze-medal game · King's Cup 2026",
    "Partido por el bronce de la Copa del Rey 2026 ante el Econy Gran Canaria.": "King's Cup 2026 bronze-medal game against Econy Gran Canaria.",

    /* Patrocinadores */
    "Patrocinadores y Colaboradores": "Sponsors and Partners",
    "El proyecto deportivo e inclusivo del CD Amivel es posible gracias al respaldo de nuestro patrocinador principal, empresas colaboradoras e instituciones públicas.": "CD Amivel's sporting and inclusive project is possible thanks to the support of our main sponsor, partner companies and public institutions.",
    "Impulsor principal del primer equipo bajo el nombre comercial Amivel Reyes Gutiérrez.": "Main backer of the first team under the commercial name Amivel Reyes Gutiérrez.",
    "Colaboradores e instituciones": "Partners and institutions",
    "Entidades que apoyan al CD Amivel, en el orden acordado con el club.": "Organisations supporting CD Amivel, in the order agreed with the club.",
    "¿Quieres sumarte como patrocinador del CD Amivel?": "Would you like to become a CD Amivel sponsor?",
    "Contacta con el club en Contacto:": "Contact the club via Contact:",
    "o en el teléfono": "or by phone on",
    ". Prensa:": ". Press:",

    /* Plantilla */
    "Plantilla 2026-27 y Cuerpo Técnico": "2026-27 Squad and Coaching Staff",
    "Equipo oficial del CD Amivel (Amivel Reyes Gutiérrez) para la SuperLiga Trofeo Fundación ONCE 2026-27: 9 renovaciones de la plantilla subcampeona y 3 fichajes internacionales.": "Official CD Amivel (Amivel Reyes Gutiérrez) team for the 2026-27 SuperLiga Trofeo Fundación ONCE: 9 renewals from the runners-up squad and 3 international signings.",
    "Jugadores primer equipo": "First-team players",
    "Dorsales y posiciones verificados a partir de las actas oficiales 2026-27 y comunicados del club.": "Squad numbers and positions verified from the official 2026-27 match sheets and club announcements.",
    "Sexta temporada en el club en dos etapas (2018-2021 y desde 2024). Potencia física, liderazgo y amenaza exterior desde el triple.": "Sixth season at the club across two spells (2018-2021 and since 2024). Physical power, leadership and an outside threat from three-point range.",
    "Fichaje 2026-27 procedente del Econy Gran Canaria. Campeón de Europa con España en Sarajevo 2025.": "2026-27 signing from Econy Gran Canaria. European champion with Spain in Sarajevo in 2025.",
    "Cuarta temporada en Vélez-Málaga tras llegar en 2023-24. Referente en la pintura y máximo anotador en múltiples jornadas.": "Fourth season in Vélez-Málaga after arriving in 2023-24. A reference point in the paint and top scorer in several rounds.",
    "Quinta temporada desde su llegada en octubre de 2022. Cuatro veces paralímpico (dos bronces y plata en París 2024).": "Fifth season since arriving in October 2022. Four-time Paralympian (two bronzes and silver at Paris 2024).",
    "Séptima temporada consecutiva como capitán del equipo. Internacional con España en el Mundial de Ottawa 2026.": "Seventh consecutive season as team captain. Spain international at the Ottawa 2026 World Championship.",
    "Veterano referente del BSR europeo incorporado en enero de 2025; jugador-seleccionador con Polonia y pieza clave en Turquía.": "Veteran figure in European wheelchair basketball who joined in January 2025; player-coach with Poland and a key piece in Türkiye.",
    "Octava campaña consecutiva en Vélez-Málaga. Líder ofensivo del equipo, autor de un triple-doble (29+10+13) ante Econy en J6.": "Eighth consecutive campaign in Vélez-Málaga. The team's offensive leader, author of a triple-double (29+10+13) against Econy in round 6.",
    "Histórico del club desde su primera etapa en 2011. Aporta velocidad, experiencia paralímpica y consistencia defensiva.": "A club great since his first spell in 2011. Brings speed, Paralympic experience and defensive consistency.",
    "Fichaje 2026-27 procedente del Mideba Extremadura. 25 años, campeón invicto con Colombia en Valledupar 2026 y mundialista en Ottawa.": "2026-27 signing from Mideba Extremadura. Aged 25, unbeaten champion with Colombia in Valledupar in 2026 and a World Championship player in Ottawa.",
    "Fichaje 2026-27 procedente de la Univ. de Alabama (5 títulos universitarios en EE. UU.) e internacional absoluta con Francia.": "2026-27 signing from the University of Alabama (5 university titles in the USA) and a senior France international.",
    "Canterano malagueño formado en la disciplina de Amivel. Joven promesa consolidada en la rotación de SuperLiga.": "Málaga-born academy product developed at Amivel. A young prospect now established in the SuperLiga rotation.",
    "Séptima temporada en el Paco Aguilar. Internacional con España (6.º puesto en el Mundial de Ottawa 2026).": "Seventh season at the Paco Aguilar. Spain international (6th place at the Ottawa 2026 World Championship).",
    "Cuerpo técnico y directiva": "Coaching staff and board",
    "Responsables deportivos y directivos confirmados en actas oficiales de la temporada 2026-27.": "Sporting and board officials confirmed on the official match sheets for the 2026-27 season.",
    "Primer entrenador": "Head coach",
    "Renovado al frente del banquillo veleño tras llevar al equipo a las finales de SuperLiga y EuroCup 3 en 2025-26. Elegido Mejor Entrenador de Enero y Febrero 2026 (Trofeo AEEB). Integrante también del staff de Reino Unido en el Mundial femenino de Ottawa 2026.": "Renewed in charge of the Vélez bench after leading the team to the SuperLiga and EuroCup 3 finals in 2025-26. Named Best Coach for January and February 2026 (AEEB Trophy). Also part of the Great Britain staff at the Ottawa 2026 Women's World Championship.",
    "Director deportivo y 2.º entrenador": "Sporting director and assistant coach",
    "Alma máter y entrenador fundador del club desde 1979. Figura en las actas oficiales 2026-27 como 2.º entrenador y ejerce como director deportivo de la entidad.": "The heart and soul of the club and its founding coach since 1979. Listed on the official 2026-27 match sheets as assistant coach and serves as the club's sporting director.",
    "Delegado de equipo": "Team delegate",
    "Delegado de equipo.": "Team delegate.",
    "Mecánico oficial": "Official mechanic",
    "Mecánico oficial del equipo (cofundador histórico del club).": "The team's official mechanic (historic co-founder of the club).",
    "Presidenta": "President",
    "Presidenta del CD Amivel y de la Asociación AMIVEL (delegada en acta oficial).": "President of CD Amivel and the AMIVEL Association (delegate on the official match sheet).",
    "Jefe de prensa": "Head of press",
    "Jefe de prensa del CD Amivel. Cinco temporadas en el equipo.": "CD Amivel head of press. Five seasons with the team.",

    /* Tienda */
    "Tienda Oficial del Club": "Official Club Shop",
    "Equipaciones de juego y merchandising oficial del CD Amivel — Amivel Reyes Gutiérrez.": "Official CD Amivel — Amivel Reyes Gutiérrez game kits and merchandise.",
    "Próximamente · Temporada 2026-27": "Coming soon · 2026-27 season",
    "Nueva tienda oficial en preparación": "New official shop in preparation",
    "Estamos preparando el nuevo catálogo para que la afición pueda adquirir las equipaciones y productos oficiales de la temporada 2026-27.": "We are preparing the new catalogue so fans can buy the official 2026-27 season kits and products.",
    "Muy pronto podrás ver aquí el catálogo completo 2026-27 con prendas, tallas y precios.": "Very soon you will be able to see the full 2026-27 catalogue here, with garments, sizes and prices.",
    "Consultar disponibilidad por correo": "Ask about availability by email",
    "Llamar al club: 952 506 799": "Call the club: 952 506 799",
    "Ver datos de contacto": "See contact details",
    "Próximo lanzamiento": "Coming next",
    "1.ª Equipación 2026-27": "2026-27 Home Kit",
    "Camiseta oficial de juego Amivel Reyes Gutiérrez.": "Official Amivel Reyes Gutiérrez game jersey.",
    "Muy pronto: foto, tallas y precio": "Coming soon: photo, sizes and price",
    "2.ª Equipación 2026-27": "2026-27 Away Kit",
    "Segunda equipación oficial del primer equipo.": "Official first-team away kit.",
    "Bufandas y ropa de afición": "Scarves and fan clothing",
    "Artículos de animación para llenar el Pabellón Paco Aguilar.": "Fan gear to fill the Pabellón Paco Aguilar.",
    "Muy pronto": "Coming soon",
    "Logotipo oficial de BSR España": "Official BSR España logo",
    "Sevilla": "Seville",
    "Prensa": "Press",
    "Todas las fotos del club están en Flickr.": "All the club's photos are on Flickr.",
    "AMIVEL Asociación": "AMIVEL Association",
    "Prensa: prensaamivelbsr@gmail.com": "Press: prensaamivelbsr@gmail.com",
    "Foto del CD Amivel Reyes Gutiérrez": "Photo of CD Amivel Reyes Gutiérrez",
  };

  var MONTHS = {
    "enero": "January", "febrero": "February", "marzo": "March", "abril": "April",
    "mayo": "May", "junio": "June", "julio": "July", "agosto": "August",
    "septiembre": "September", "octubre": "October", "noviembre": "November", "diciembre": "December",
    "ene": "Jan", "feb": "Feb", "mar": "Mar", "abr": "Apr", "may": "May", "jun": "Jun",
    "jul": "Jul", "ago": "Aug", "sep": "Sep", "sept": "Sep", "oct": "Oct", "nov": "Nov", "dic": "Dec"
  };
  var COUNTRIES = {
    "España": "Spain", "México": "Mexico", "Gran Bretaña": "Great Britain",
    "Polonia": "Poland", "Finlandia": "Finland", "Francia": "France"
  };
  var POSITIONS = {
    "Pívot": "Centre", "Alero": "Forward", "Base": "Point guard",
    "Escolta": "Shooting guard", "Interior": "Inside player", "Capitán": "Captain"
  };

  function translateDateParts(s) {
    var out = s;
    out = out.replace(/(\d{1,2}) de (enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre) de (\d{4})/gi,
      function (m, d, mon, y) { return d + " " + MONTHS[mon.toLowerCase()] + " " + y; });
    out = out.replace(/(\d{1,2}(?:, \d{1,2})?) y (\d{1,2}) de (enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre) de (\d{4})/gi,
      function (m, a, b, mon, y) { return a + " and " + b + " " + MONTHS[mon.toLowerCase()] + " " + y; });
    out = out.replace(/\b(enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre) de (\d{4})/gi,
      function (m, mon, y) { return MONTHS[mon.toLowerCase()] + " " + y; });
    out = out.replace(/\bSáb (\d{1,2}) (ene|feb|mar|abr|may|jun|jul|ago|sep|sept|oct|nov|dic) (\d{4})/g,
      function (m, d, mon, y) { return "Sat " + d + " " + MONTHS[mon] + " " + y; });
    out = out.replace(/\b(\d{1,2}) (ene|feb|mar|abr|may|jun|jul|ago|sep|sept|oct|nov|dic) (\d{4})/g,
      function (m, d, mon, y) { return d + " " + MONTHS[mon] + " " + y; });
    out = out.replace(/^Sábado, /, "Saturday, ");
    out = out.replace(/(\d{1,2}:\d{2}) h\b/g, "$1");
    return out;
  }

  var PATTERNS = [
    [/^Escudo de (.+)$/, "Crest of $1"],
    [/^Foto de (.+)$/, "Photo of $1"],
    [/^Logotipos de la (.+)$/, "Logos of $1"],
    [/^Logotipos del (.+)$/, "Logos of $1"],
    [/^Logotipo de la (.+)$/, "Logo of $1"],
    [/^Logotipo del (.+)$/, "Logo of $1"],
    [/^Logotipo de (.+)$/, "Logo of $1"],
    [/^SuperLiga · Jornada (\d+) \(Grupo ([A-Z])\)$/, "SuperLiga · Round $1 (Group $2)"],
    [/^SuperLiga J(\d+) · (.+)$/, function (m, n, rest) { return "SuperLiga R" + n + " · " + translateDateParts(rest); }],
    [/^SuperLiga · (.+)$/, function (m, rest) { return "SuperLiga · " + translateDateParts(rest); }],
    [/^Copa Andaluza · (.+)$/, function (m, rest) { return "Andalusian Cup · " + translateDateParts(rest); }],
    [/^Liga · (.+)$/, function (m, rest) { return "League · " + translateDateParts(rest); }],
    [/^Reconocimiento institucional · (.+)$/, function (m, rest) { return "Institutional recognition · " + translateDateParts(rest); }],
    [/^Pretemporada 2026-27 · (.+)$/, function (m, rest) { return "2026-27 pre-season · " + translateDateParts(rest); }],
    [/^Clasificación Grupo ([A-Z]) · Jornada (\d+)$/, "Group $1 standings · Round $2"],
    [/^(.+) · Clase ([\d.]+)\)$/, function (m, head, cls) { return head + " · Class " + cls + ")"; }]
  ];

  function translatePosition(s) {
    var m = s.match(/^(.+?) · (.+?) \(Clase ([\d.]+)\)$/);
    if (!m) return null;
    var roles = m[1].split(" / ").map(function (r) {
      return r.split(" · ").map(function (x) { return POSITIONS[x] || x; }).join(" · ");
    }).join(" / ");
    var country = m[2].split(" / ").map(function (c) { return COUNTRIES[c] || c; }).join(" / ");
    return roles + " · " + country + " (Class " + m[3] + ")";
  }

  function translateString(s) {
    if (Object.prototype.hasOwnProperty.call(DICT, s)) return DICT[s];
    var pos = translatePosition(s);
    if (pos !== null) return pos;
    for (var i = 0; i < PATTERNS.length; i++) {
      var m = s.match(PATTERNS[i][0]);
      if (m) {
        if (typeof PATTERNS[i][1] === "function") return PATTERNS[i][1].apply(null, m);
        return s.replace(PATTERNS[i][0], PATTERNS[i][1]);
      }
    }
    var dated = translateDateParts(s);
    if (dated !== s) return dated;
    return null;
  }

  var lang = "es";
  try {
    lang = localStorage.getItem("amivel-lang") === "en" ? "en" : "es";
  } catch (e) { /* sin almacenamiento: español por defecto */ }

  var originals = new WeakMap();
  var attrOriginals = new WeakMap();
  var ATTRS = ["alt", "aria-label", "title", "placeholder", "data-label", "data-lightbox-alt"];
  var applying = false;

  function translateTextNode(node) {
    var original = originals.get(node);
    if (original === undefined) {
      original = node.nodeValue;
      originals.set(node, original);
    }
    if (lang === "es") {
      if (node.nodeValue !== original) node.nodeValue = original;
      return;
    }
    var trimmed = original.replace(/\s+/g, " ").trim();
    if (!trimmed) return;
    var en = translateString(trimmed);
    if (en === null) return;
    var lead = original.match(/^\s*/)[0];
    var tail = original.match(/\s*$/)[0];
    var next = lead + en + tail;
    if (node.nodeValue !== next) node.nodeValue = next;
  }

  function translateAttrs(el) {
    var stored = attrOriginals.get(el);
    if (!stored) { stored = {}; attrOriginals.set(el, stored); }
    ATTRS.forEach(function (attr) {
      if (!el.hasAttribute || !el.hasAttribute(attr)) return;
      if (!(attr in stored)) stored[attr] = el.getAttribute(attr);
      if (lang === "es") {
        if (el.getAttribute(attr) !== stored[attr]) el.setAttribute(attr, stored[attr]);
        return;
      }
      var en = translateString(stored[attr].replace(/\s+/g, " ").trim());
      if (en !== null && el.getAttribute(attr) !== en) el.setAttribute(attr, en);
    });
    if (el.tagName === "META" && (el.getAttribute("name") === "description" ||
        el.getAttribute("property") === "og:title" || el.getAttribute("property") === "og:description")) {
      if (!("content" in stored)) stored.content = el.getAttribute("content");
      if (lang === "es") el.setAttribute("content", stored.content);
      else {
        var en2 = translateString(stored.content.trim());
        if (en2 !== null) el.setAttribute("content", en2);
      }
    }
  }

  function walk(root) {
    if (!root) return;
    if (root.nodeType === 3) { translateTextNode(root); return; }
    if (root.nodeType !== 1 && root.nodeType !== 9 && root.nodeType !== 11) return;
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, {
      acceptNode: function (n) {
        if (n.nodeType === 1 && (n.tagName === "SCRIPT" || n.tagName === "STYLE")) return NodeFilter.FILTER_REJECT;
        if (n.nodeType === 3 && n.parentNode && (n.parentNode.tagName === "SCRIPT" || n.parentNode.tagName === "STYLE")) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var node;
    while ((node = walker.nextNode())) {
      if (node.nodeType === 3) translateTextNode(node);
      else translateAttrs(node);
    }
    if (root.nodeType === 1) translateAttrs(root);
  }

  function applyLang() {
    applying = true;
    if (typeof observer !== "undefined") observer.disconnect();
    document.documentElement.lang = lang;
    walk(document);
    updateSelector();
    applying = false;
    if (typeof observer !== "undefined" && document.body) {
      observer.observe(document.documentElement, { childList: true, subtree: true, characterData: true });
    }
  }

  function setLang(next) {
    lang = next === "en" ? "en" : "es";
    try { localStorage.setItem("amivel-lang", lang); } catch (e) {}
    applyLang();
  }

  var selector = null;
  function buildSelector() {
    var inner = document.querySelector(".header-inner");
    if (!inner || selector) return;
    selector = document.createElement("div");
    selector.className = "lang-switch";
    selector.setAttribute("role", "group");
    selector.setAttribute("aria-label", "Idioma / Language");
    ["es", "en"].forEach(function (code) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "lang-btn";
      btn.dataset.lang = code;
      btn.innerHTML = '<span class="lang-flag" aria-hidden="true">' + (code === "es" ? "🇪🇸" : "🇬🇧") + '</span>' + code.toUpperCase();
      btn.setAttribute("aria-label", code === "es" ? "Español" : "English");
      btn.addEventListener("click", function () { setLang(code); });
      selector.appendChild(btn);
    });
    inner.appendChild(selector); /* esquina derecha de la cabecera */
    updateSelector();
  }

  function updateSelector() {
    if (!selector) return;
    selector.querySelectorAll(".lang-btn").forEach(function (btn) {
      var on = btn.dataset.lang === lang;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });
  }

  var observer = new MutationObserver(function (mutations) {
    if (applying) return;
    if (lang !== "en") {
      mutations.forEach(function (m) {
        if (m.type === "characterData") originals.set(m.target, m.target.nodeValue);
      });
      return;
    }
    applying = true;
    mutations.forEach(function (m) {
      if (m.type === "characterData") {
        originals.set(m.target, m.target.nodeValue);
        translateTextNode(m.target);
      }
      m.addedNodes.forEach(function (n) { walk(n); });
    });
    applying = false;
  });

  function start() {
    buildSelector();
    applyLang();
    observer.observe(document.documentElement, { childList: true, subtree: true, characterData: true });
  }

  document.documentElement.lang = lang;
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
    observer.observe(document.documentElement, { childList: true, subtree: true, characterData: true });
  } else {
    start();
  }

  window.AMIVEL_I18N = { setLang: setLang, getLang: function () { return lang; }, translate: translateString };
})();
