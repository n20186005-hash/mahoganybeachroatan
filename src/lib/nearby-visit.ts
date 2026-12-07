import type { Locale, LocalText } from './nearby';

type Question = { q: LocalText; a: LocalText };
type VisitorProfile = {
  kind: LocalText;
  hours: LocalText;
  ticket: LocalText;
  arrival: LocalText;
  rules: LocalText;
  stay: LocalText;
  faq: [Question, Question];
};

const profiles = {
  shore: {
    kind: ['Beach or coastal bay', 'Playa o bahía costera', '海滩或海湾'],
    hours: ['Plan around daylight, the return ride and any hours posted at your chosen entrance.', 'Organiza la visita según la luz del día, el regreso y el horario indicado en el acceso elegido.', '按日照、回程车辆和所选入口的现场开放时间安排行程。'],
    ticket: ['Beach-club passes, rentals and boat trips are booked separately with the provider.', 'Los pases de clubes de playa, alquileres y paseos en lancha se contratan por separado.', '沙滩俱乐部日票、装备租赁和船游分别向服务商预订。'],
    arrival: ['Walk down from your chosen shore entrance and save the road pickup point before following the coast.', 'Baja por el acceso elegido y guarda el punto de recogida en carretera antes de recorrer la orilla.', '从选定入口走到海边，沿岸散步前先保存回程上车点。'],
    rules: ['Keep clear of boat lanes. On reef outings, give coral space and leave shells and other marine life in place.', 'Mantente fuera de las rutas de lanchas. En el arrecife, deja espacio al coral y no retires conchas ni fauna.', '避开小船航道。在礁区游览时给珊瑚留出距离，贝壳和海洋生物留在原处。'],
    stay: ['For a beach-first stay, choose lodging within walking distance of your intended access. If you plan to travel across the island, check that the host can arrange road pickup.', 'Para alojarte junto a la playa, busca hospedaje a pie del acceso que usarás. Si vas a cruzar la isla, pregunta si el alojamiento organiza traslados por carretera.', '想以海滩为主，可选步行能到计划使用的入口的住宿。若要跨岛游览，订房时可问住宿方能否安排车辆接送。'],
    faq: [
      { q: ['Where should a beach driver drop me off?', '¿Dónde conviene bajar para ir a la playa?', '打车到海滩应该在哪里下车？'], a: ['Name the public beach entrance or your booked club. Save the road-side pin so the return pickup does not depend on a beach landmark.', 'Indica el acceso público o el club reservado. Guarda el punto de la carretera para que la recogida no dependa de una referencia en la arena.', '告诉司机公共入口或已预订俱乐部的名称。下车时保存公路侧的定位，返程不用靠沙滩上的地标辨认。'] },
      { q: ['What should I pack for a shore stop?', '¿Qué llevo para una parada en la costa?', '海边短停要带什么？'], a: ['Bring water and sun protection. If you rent gear, check where to return it and when the rental desk closes.', 'Lleva agua y protección solar. Si alquilas equipo, consulta dónde devolverlo y a qué hora cierra el servicio.', '带饮水和遮阳用品。租装备时问清归还地点和租赁柜台的关闭时间。'] },
    ],
  },
  village: {
    kind: ['Town or coastal community', 'Pueblo o comunidad costera', '城镇或海滨村落'],
    hours: ['Plan the walk in daylight. Shops, docks and other visitor stops keep their own hours.', 'Haz el recorrido con luz natural. Los comercios, muelles y demás paradas tienen sus propios horarios.', '建议白天步行。商铺、码头和具体游览点各有开放时段。'],
    ticket: ['There is no general admission for walking on public streets. Boat trips and private venues use their own rates.', 'Pasear por las calles públicas no requiere entrada. Las lanchas y los recintos privados tienen sus propias tarifas.', '在公共街道步行无需门票，船游与私人场所按各自项目收费。'],
    arrival: ['Start on the public road or waterfront and pick a named landmark as your turnaround and meeting point.', 'Empieza en la vía pública o frente marítimo y elige un lugar con nombre para dar la vuelta y reunirte.', '从公共道路或开放滨水段开始，选一个有名称的地标作折返点和会合点。'],
    rules: ['Keep private docks and working areas clear. Ask permission before entering yards or photographing residents.', 'No bloquees muelles privados ni zonas de trabajo. Pide permiso antes de entrar a patios o fotografiar residentes.', '给私人码头和作业区留出通道，进院落或拍摄居民前先征得同意。'],
    stay: ['Choose accommodation near the road or the dock you will actually use. For a waterfront stay, agree on how to get luggage from the main road to the property.', 'Busca alojamiento cerca de la carretera o el muelle que vas a utilizar. Si te alojas junto al agua, acuerda cómo llevar el equipaje desde la vía principal.', '住宿优先选靠近实际使用的公路或码头的位置。住临水民宿时，可提前约好行李从主路到住处的接驳方式。'],
    faq: [
      { q: ['Is the waterfront continuous on foot?', '¿Se puede recorrer toda la orilla a pie?', '滨水地带能一路步行吗？'], a: ['Use the public stretch of road. Turn back at private docks, working wharves and residential entrances.', 'Usa el tramo de vía pública. Da la vuelta en muelles privados, zonas de trabajo y entradas de viviendas.', '沿公共道路走，遇到私人码头、作业区或民居入口就折返。'] },
      { q: ['How should I arrange a boat on the waterfront?', '¿Cómo contrato una lancha en la costa?', '在村落怎么安排小船？'], a: ['Agree on the landing, route, total fare and time back before boarding. Share the return dock with your driver.', 'Acuerda muelle, ruta, tarifa total y hora de regreso antes de embarcar. Comparte el muelle de vuelta con tu conductor.', '登船前约好登船点、路线、总价和返回时段，再把返程码头发给司机。'] },
    ],
  },
  venue: {
    kind: ['Visitor venue', 'Recinto de visita', '有运营方的游览场所'],
    hours: ['Choose a time through the visitor desk or booking page for your intended activity.', 'Elige una hora en recepción o en la página de reservas para la actividad que quieras hacer.', '按计划参加的项目，到访客接待处或预订页选择可预约时段。'],
    ticket: ['Use the operator’s booking page or contact to price the activity, transfers and any rentals together.', 'Consulta la reserva o el contacto del operador para sumar actividad, traslados y alquileres.', '通过运营方预订或咨询渠道，把项目、往返接送和可能的租赁费用一起核价。'],
    arrival: ['Start at the staffed check-in point. Ask where your activity begins and which parts of the grounds your booking covers.', 'Empieza en recepción. Pregunta dónde comienza tu actividad y qué zonas abarca tu reserva.', '先到有工作人员的报到处，问清项目起点和预约所包含的游览区域。'],
    rules: ['Follow the marked route and staff instructions. Keep the entrance clear when groups are checking in.', 'Sigue el recorrido marcado y las indicaciones del personal. Deja libre la entrada cuando lleguen grupos.', '沿标识路线游览并听从工作人员指引，团队报到时给入口留出通道。'],
    stay: ['If it is your first stop of the day, stay in the same part of the island or verify pickup from your accommodation when you reserve.', 'Si es tu primera parada, alójate en el mismo sector de la isla o consulta la recogida en tu alojamiento al reservar.', '若把这里安排为当天第一站，可选同一区域住宿，或在预订项目时确认住宿点能否接送。'],
    faq: [
      { q: ['What should I ask before booking transport?', '¿Qué pregunto antes de contratar el traslado?', '预约接送前要问哪些信息？'], a: ['Ask for the check-in entrance, activity start time and approximate finish. Share those details with the return driver.', 'Pregunta por la entrada de registro, el inicio y el final aproximado. Comparte los datos con el conductor de vuelta.', '问清报到入口、项目开始时段和预计结束时间，再把这些信息发给回程司机。'] },
      { q: ['Can I combine this visit with a second stop?', '¿Puedo combinar la visita con otra parada?', '能和第二处景点安排在同一天吗？'], a: ['Schedule the timed booking first. Put a nearby, flexible stop after it and leave room for the drive back to your terminal.', 'Programa primero la reserva con hora. Deja después una parada cercana y flexible y margen para regresar a la terminal.', '先确定有预约时间的项目，再把附近可弹性停留的地点放在后面，并留出回码头车程。'] },
    ],
  },
} satisfies Record<string, VisitorProfile>;

const shore = new Set(['west-bay-beach', 'half-moon-bay', 'camp-bay-beach']);
const village = new Set(['west-end', 'coxen-hole', 'french-harbour', 'punta-gorda', 'oak-ridge', 'calabash-bight', 'jonesville', 'santa-elena', 'sandy-bay', 'diamond-rock']);

type Details = Partial<Pick<VisitorProfile, 'kind' | 'hours' | 'ticket' | 'arrival' | 'rules' | 'stay'>> & {
  history?: LocalText;
  booking?: string;
};
const details: Record<string, Details> = {
  'gumbalimba-park': {
    kind: ['Nature and adventure park', 'Parque natural y de aventuras', '自然与探险公园'],
    hours: ['Daily 08:00–16:00, Roatán time.', 'Todos los días, 08:00–16:00, hora de Roatán.', '每日 08:00–16:00，罗阿坦当地时间。'],
    ticket: ['Park pass US$45 adult / US$25 age 12 and under. Park plus zipline US$65 / US$60. Round-trip port shuttle US$10 per person.', 'Pase del parque: 45 USD por adulto y 25 USD hasta 12 años. Parque y tirolesa: 65/60 USD. Traslado de ida y vuelta: 10 USD por persona.', '公园日票成人 45 美元，12 岁及以下 25 美元；公园加滑索成人 65 美元、儿童 60 美元；码头往返接驳每人 10 美元。'],
    booking: 'https://gumbalimbapark.com/about/pricing/',
    history: ['The Pirate Museum Cave interprets Bay Islands history. Pair it with the guided wildlife walk for two distinct parts of the park.', 'La cueva museo de piratas interpreta la historia de las Islas de la Bahía. Combínala con el recorrido guiado de fauna.', '海盗洞穴博物馆讲述湾群岛的历史，可与园内的野生动物导览安排在一起。'],
    arrival: ['Check in at admissions. Follow your guide through the garden paths and suspension bridge before heading to the beach or pool.', 'Regístrate en la entrada. Sigue al guía por los jardines y el puente colgante antes de ir a la playa o a la piscina.', '先在售票入口报到，跟向导走花园步道和吊桥，再去海滩或泳池。'],
  },
  'carambola-gardens': {
    kind: ['Botanical garden and hill trail', 'Jardín botánico y sendero de montaña', '植物园与登山步道'],
    hours: ['Monday–Saturday 08:00–17:00. The Saturday chocolate experience requires a reservation.', 'Lunes a sábado, 08:00–17:00. La experiencia de chocolate del sábado requiere reserva.', '周一至周六 08:00–17:00，周六的巧克力体验须预约。'],
    ticket: ['The garden publishes separate options for self-guided visits, tours and the chocolate experience.', 'El jardín publica opciones separadas para visitas libres, guiadas y la experiencia de chocolate.', '园方分别公布自主参观、导览及巧克力体验的价格。'],
    booking: 'https://experiencecarambola.com/prices/',
    history: ['The garden began in 1985. Bridges over Mahogany Creek connect paths through tropical hardwoods, fruit trees and orchids.', 'El jardín comenzó en 1985. Los puentes sobre Mahogany Creek enlazan senderos entre árboles tropicales, frutales y orquídeas.', '植物园始于 1985 年。桃花心木溪上的桥梁连接着硬木、果树和兰花种植区。'],
    arrival: ['Start with the lower streamside gardens. Decide at the trail junction whether to climb to the summit deck or return through the planted paths.', 'Empieza por el jardín bajo junto al arroyo. En el cruce decide si subes al mirador o vuelves por los senderos ajardinados.', '先走溪边低处的园区，到步道分岔口后选择继续登山至观景台，或从种植园步道折返。'],
  },
  'maya-key': {
    kind: ['Private island day retreat', 'Cayo privado para visitas de día', '私人离岸小岛日游'],
    hours: ['The operator lists Monday–Thursday 08:00–16:00 and Saturday 10:00–16:00. Use the booking contact for Sunday departure details.', 'El operador indica lunes a jueves, 08:00–16:00, y sábado, 10:00–16:00. Consulta la salida del domingo al reservar.', '运营方列出周一至周四 08:00–16:00、周六 10:00–16:00；周日接驳出发时段可通过预订渠道查询。'],
    booking: 'https://www.mayakey.com/booknow',
    history: ['The island’s garden paths showcase plants native to Roatán. The operator lists the paths as wheelchair accessible; ask about boarding the island shuttle separately.', 'Los jardines exhiben plantas de Roatán. El operador indica que los senderos son accesibles en silla de ruedas; pregunta aparte por el embarque.', '岛上的花园步道展示罗阿坦本地植物。园方标明步道可供轮椅通行，乘接驳船的登船条件可另外咨询。'],
    arrival: ['Meet the operator on the main island for the boat transfer. After landing, follow the garden walk and keep the return pier in mind.', 'Reúnete con el operador en la isla principal. Al desembarcar, sigue el paseo ajardinado y localiza el muelle de regreso.', '在罗阿坦主岛与运营方会合乘船，登岛后走花园步道，并记好返程栈桥的位置。'],
  },
  'camp-bay-beach': {
    ticket: ['The public beach has no entry ticket. Arrange transport and any private facilities separately.', 'La playa pública no requiere entrada. Contrata por separado el transporte y los servicios privados.', '公共海滩无需门票，车辆接送和私人设施另行安排。'],
    booking: 'https://roatantourismbureau.com/community-updates/best-beaches-roatan-easter',
    arrival: ['Walk onto the sand via the public beach entrance. Use the entry as your turnaround point and allow time to reach your car.', 'Entra en la arena por el acceso público. Usa la entrada como punto de regreso y deja tiempo para llegar al coche.', '从公共入口下到沙滩，沿岸散步后回到同一入口，预留从沙滩走回车辆的时间。'],
  },
  'west-bay-beach': {
    ticket: ['The public beach access is free. Private loungers, facilities and boat services are separate purchases.', 'El acceso público es gratuito. Las tumbonas privadas, instalaciones y servicios de lancha se pagan aparte.', '公共海滩入口免费，私人躺椅、设施和船只服务另行收费。'],
    arrival: ['For the public beach, use the access between Paradise Beach Club and Bananarama. Mark the exact return pickup or water-taxi pier.', 'Para el acceso público, entra entre Paradise Beach Club y Bananarama. Guarda el punto exacto de recogida o del taxi acuático.', '走公共通道可从 Paradise Beach Club 和 Bananarama 之间进入。保存回程上车点或水上出租船的码头定位。'],
    booking: 'https://roatanquebecois.ca/en/roatan/beaches/',
  },
  'half-moon-bay': {
    ticket: ['The public shore access is free. Dive-shop services and equipment are priced separately.', 'El acceso público a la orilla es gratuito. Los centros de buceo cobran sus servicios y equipo por separado.', '公共岸边通道免费，潜店项目与装备租赁另行收费。'],
    booking: 'https://roatanquebecois.ca/en/roatan/beaches/',
  },
  'port-of-roatan': {
    kind: ['Cruise terminal', 'Terminal de cruceros', '邮轮码头'],
    hours: ['Use the arrival and all-aboard times in your ship’s daily notice. The meeting point for shore excursions is on your booking.', 'Usa los horarios de llegada y embarque del aviso diario del barco. Tu reserva indica el punto de encuentro de la excursión.', '抵达和最晚登船时段以邮轮当日通知为准，岸上游集合点见预订信息。'],
    ticket: ['Use your cruise documents for port access. Shore excursions and taxi transfers are separate services.', 'Usa la documentación del crucero para el acceso al puerto. Las excursiones y taxis se contratan por separado.', '进出码头使用邮轮凭证，岸上游及出租车接送另行安排。'],
    arrival: ['Start at the ship’s passenger exit and follow signs toward the terminal’s town-side meeting area. Use your excursion instructions for the exact pickup point.', 'Empieza en la salida de pasajeros y sigue las señales hacia el punto de encuentro del lado del pueblo. Consulta el punto exacto en tu reserva.', '从邮轮旅客出口出发，按指示前往靠镇区一侧的集合区，确切接车位置请看岸上游预订。'],
    rules: ['Carry the ship card specified by your cruise line and allow time for the port’s return security checks.', 'Lleva la tarjeta que indique tu naviera y deja tiempo para los controles al regresar.', '带好船方要求的邮轮卡，并给返港安检预留时间。'],
  },
  'port-royal': {
    kind: ['Protected national park', 'Parque nacional protegido', '国家公园保护区'],
    hours: ['Schedule the entrance and turnaround before travelling, ideally with a local guide who knows the route.', 'Acordad la entrada y la vuelta antes de salir, preferiblemente con un guía local que conozca el recorrido.', '出发前与熟悉路线的当地向导商定入口、出发和折返时间。'],
    ticket: ['Ask for a quote covering the chosen guide, transport and any boat leg before setting out.', 'Pide un presupuesto que incluya guía, transporte y cualquier tramo en lancha antes de salir.', '出发前把向导、车辆和可能的乘船路段一起询价。'],
    rules: ['Follow the selected trail and turn back at the agreed time. Keep clear of fenced property and carry water for the route.', 'Sigue el sendero acordado y regresa a la hora prevista. Respeta las propiedades cercadas y lleva agua.', '按约定步道走，到折返时段及时返回。绕开有围栏的地块，带够路上饮水。'],
    history: ['Honduras established Port Royal National Park under the Bay Islands protected areas law (Decree 75-2010). The protected hills and harbor introduce the east end’s maritime landscape.', 'Honduras creó el Parque Nacional Port Royal mediante la ley de áreas protegidas de las Islas de la Bahía (Decreto 75-2010). Las colinas y el puerto muestran el paisaje marítimo del este.', '洪都拉斯通过湾群岛保护区法（第 75-2010 号法令）设立皇家港国家公园。林地山脊与港湾构成岛东的海事景观。'],
  },
  'diamond-rock': {
    arrival: ['Meet on the main road through the village. Walk only the public roadside stretch and use a separate drive to reach the public sand at Camp Bay.', 'Reúnete en la carretera principal del pueblo. Recorre a pie solo el tramo público y sigue en coche para llegar a la playa pública de Camp Bay.', '约在村内主路会合，只沿公共道路短走，再另乘车到坎普湾公共沙滩。'],
    stay: ['Look near Camp Bay for a beach-oriented overnight base, or choose a confirmed stay in Diamond Rock for a quieter inland stop.', 'Busca alojamiento cerca de Camp Bay si quieres pasar la noche cerca de la playa, o reserva en Diamond Rock para una estancia más tranquila tierra adentro.', '想住在沙滩附近可选坎普湾，偏好安静的内陆环境则可预订钻石岩村一带的住宿。'],
  },
  'jonesville-point-marina': {
    kind: ['Private marina and dive base', 'Marina privada y centro de buceo', '私人游艇码头与潜水据点'],
    arrival: ['From the road entrance, head to the marina restaurant or your dive check-in. Walk onto docks only with the marina’s permission.', 'Desde el acceso por carretera, ve al restaurante o al registro de buceo. Entra en los muelles con permiso de la marina.', '从公路入口到码头餐厅或潜水报到点，进入栈桥前向码头工作人员征得同意。'],
    stay: ['For an overnight visit, contact the marina about its accommodation and whether the stay includes any dive logistics.', 'Para pasar la noche, pregunta a la marina por su alojamiento y por la logística de buceo que pueda incluir.', '若计划过夜，可向码头咨询住宿，并了解潜水集合和装备安排是否包括在内。'],
  },
};

export function visitorProfile(slug: string) {
  const profile = shore.has(slug) ? profiles.shore : village.has(slug) ? profiles.village : profiles.venue;
  return { ...profile, ...details[slug] };
}

const areaTranslations: Record<string, [string, string]> = {
  'West Bay': ['West Bay', '西湾'], 'West End': ['West End', '西区'], 'Coxen Hole': ['Coxen Hole', '科克森霍尔'],
  'French Harbour': ['French Harbour', '弗伦奇港'], 'José Santos Guardiola': ['José Santos Guardiola', '何塞·桑托斯·瓜迪奥拉'],
  'Camp Bay': ['Camp Bay', '坎普湾'], 'Port Royal': ['Port Royal', '皇家港'], 'Santa Elena': ['Santa Elena', '圣埃莱娜'],
  'Sandy Bay': ['Sandy Bay', '沙湾'], 'Dixon Cove': ['Dixon Cove', '迪克森湾'], 'French Cay': ['French Cay', '弗伦奇礁'],
  'Palmetto Bay': ['Palmetto Bay', '帕尔梅托湾'], 'Mud Hole': ['Mud Hole', '马德霍尔'], 'Diamond Rock': ['Diamond Rock', '钻石岩'],
  'Jonesville Point': ['Jonesville Point', '琼斯维尔角'],
};

export function visitorArea(area: string, locale: Locale) {
  if (locale === 'en') return area;
  return areaTranslations[area]?.[locale === 'es' ? 0 : 1] ?? area;
}

export const visitorHeadings = {
  en: { explore: 'Explore the area', type: 'Type of place', name: 'Place name', location: 'Location', hours: 'Opening hours', tickets: 'Tickets and prices', transport: 'Transport options', highlights: 'What to see', history: 'History and character', rules: 'Visitor tips', photos: 'Photo viewpoints', stay: 'Where to stay', directions: 'Address and map', liveReviews: 'Read visitor reviews on Google Maps' },
  es: { explore: 'Explora la zona', type: 'Tipo de lugar', name: 'Nombre del lugar', location: 'Ubicación', hours: 'Horario', tickets: 'Entradas y precios', transport: 'Opciones de transporte', highlights: 'Qué ver', history: 'Historia y carácter', rules: 'Consejos para la visita', photos: 'Puntos para hacer fotos', stay: 'Dónde alojarse', directions: 'Dirección y mapa', liveReviews: 'Leer opiniones en Google Maps' },
  zh: { explore: '探索景点', type: '景点类型', name: '景点名称', location: '地理位置', hours: '开放时间', tickets: '门票与费用', transport: '交通方式', highlights: '景区特色', history: '历史、建筑与核心体验', rules: '游览须知', photos: '拍照机位', stay: '住宿建议', directions: '地址与地图', liveReviews: '在 Google 地图查看游客评价' },
} as const;
