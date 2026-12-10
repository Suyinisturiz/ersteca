// ============================================================================
// ARCHIVO CENTRAL DE CONTENIDO — ERSTECA
// Edita aquí teléfonos, correo, redes sociales y textos sin tocar el diseño.
// ============================================================================

export const COMPANY_INFO = {
  name: 'ERSTECA',
  fullName: 'ENERGY RED SOLUCIONES, TECNOLOGÍA Y ELECTRICIDAD, C.A.',
  rif: 'J-506738163',
  slogan: 'Conectamos el presente y aseguramos el futuro de tu empresa',
  location: 'Valencia, Estado Carabobo, Venezuela',
  shortLocation: 'Valencia, Carabobo · Cobertura Nacional',
  coordinates: "10°10'N 68°00'W · ZONA INDUSTRIAL VALENCIA",
  phoneDisplay: '+58 414-4346225',
  secondaryPhoneDisplay: '+58 424-4743541',
  phones: ['+58 414-4346225', '+58 424-4743541'],
  whatsappNumber: '584144346225', // Solo dígitos con código de país para wa.me
  email: 'energyredsoluciones@gmail.com',
  socials: {
    whatsapp: 'https://wa.me/584144346225',
    instagram: 'https://www.instagram.com/erste.ca/',
    instagramHandle: '@erste.ca',
    tiktok: 'https://www.tiktok.com/@erste.ca?_r=1&_t=ZS-9BXHxYG2PZp',
    tiktokHandle: '@erste.ca',
  },
};

export function buildWhatsAppUrl(customMessage?: string): string {
  const defaultMsg =
    'Hola equipo de ERSTECA, deseo solicitar asesoría técnica para un proyecto de infraestructura crítica en nuestra empresa.';
  const text = encodeURIComponent(customMessage || defaultMsg);
  return `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${text}`;
}

export const NAV_LINKS = [
  { label: 'Soluciones', href: '#soluciones' },
  { label: 'Equipamiento', href: '#equipamiento' },
  { label: 'Ecosistema', href: '#ecosistema' },
  { label: 'Metodología', href: '#metodologia' },
  { label: 'Nosotros', href: '#nosotros' },
];

export interface SilentRisk {
  code: string;
  riskTitle: string;
  riskImpact: string;
  shieldTitle: string;
  shieldSolution: string;
  metric: string;
  metricLabel: string;
}

export const SILENT_RISKS: SilentRisk[] = [
  {
    code: 'RIESGO // 01',
    riskTitle: 'Microcortes y tiempos de transferencia',
    riskImpact:
      'Los segundos que tarda una planta eléctrica en arrancar —o una fluctuación brusca de voltaje— bastan para detener líneas de producción, quemar tarjetas electrónicas y corromper bases de datos.',
    shieldTitle: 'Energía pura con 0 ms de interrupción',
    shieldSolution:
      'Sistemas UPS Online de doble conversión y bancos de baterías dimensionados bajo carga real que absorben cualquier anomalía eléctrica sin que tus equipos lo perciban.',
    metric: '0 ms',
    metricLabel: 'Tiempo de transferencia',
  },
  {
    code: 'RIESGO // 02',
    riskTitle: 'Caídas de red y cuartos de datos caóticos',
    riskImpact:
      'Enlaces inestables entre galpones o sedes, cableado sin certificar y racks sobrecalentados paralizan sistemas ERP, facturación, logística e inventario en horas críticas.',
    shieldTitle: 'Conectividad troncal de alta disponibilidad',
    shieldSolution:
      'Enlaces redundantes en fibra óptica, radioenlaces punto a punto de grado industrial y reingeniería ordenada de racks y cuartos de telecomunicaciones.',
    metric: '99.98%',
    metricLabel: 'Disponibilidad de enlace',
  },
  {
    code: 'RIESGO // 03',
    riskTitle: 'Puntos ciegos y accesos sin trazabilidad',
    riskImpact:
      'Cámaras convencionales que solo sirven después del incidente, perímetros extensos vulnerables de noche y falta de registro exacto de contratistas, personal y flotas.',
    shieldTitle: 'Perímetro activo con IA y autonomía propia',
    shieldSolution:
      'CCTV industrial con analítica de Inteligencia Artificial para alerta temprana humana/vehicular y control de acceso biométrico respaldado eléctricamente.',
    metric: '24/7',
    metricLabel: 'Analítica IA con respaldo',
  },
];

export interface ServicePillar {
  id: string;
  number: string;
  tag: string;
  title: string;
  summary: string;
  bullets: string[];
  visualType: 'ups' | 'connectivity' | 'security' | 'turnkey';
  whatsappPrompt: string;
}

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    id: 'respaldo-electrico',
    number: '01',
    tag: 'CONTINUIDAD ENERGÉTICA',
    title: 'Respaldo Eléctrico Industrial',
    summary:
      'Ingeniería, dimensionamiento e instalación de sistemas UPS industriales Online de doble conversión y bancos de baterías para cargas críticas.',
    bullets: [
      'Protección continua para servidores, PLC, maquinaria y tableros de control',
      'Eliminación total del hueco eléctrico durante transferencia de plantas',
      'Estudio de calidad de energía, balanceo de fases y autonomía a medida',
    ],
    visualType: 'ups',
    whatsappPrompt:
      'Hola ERSTECA, nos interesa evaluar un sistema de Respaldo Eléctrico Industrial (UPS Online / bancos de baterías) para nuestra operación.',
  },
  {
    id: 'conectividad-telecom',
    number: '02',
    tag: 'INFRAESTRUCTURA DE RED',
    title: 'Conectividad y Telecomunicaciones',
    summary:
      'Arquitectura de redes corporativas robustas para interconectar naves industriales, centros logísticos y oficinas ejecutivas sin cuellos de botella.',
    bullets: [
      'Tendido y fusión de fibra óptica empresarial e interconexión de galpones',
      'Radioenlaces punto a punto de alta capacidad y baja latencia',
      'Diseño, saneamiento y organización certificada de racks y cuartos de datos',
    ],
    visualType: 'connectivity',
    whatsappPrompt:
      'Hola ERSTECA, requerimos asesoría en Conectividad y Telecomunicaciones (fibra óptica / radioenlaces / cuartos de datos).',
  },
  {
    id: 'seguridad-inteligente',
    number: '03',
    tag: 'PROTECCIÓN DE ACTIVOS',
    title: 'Seguridad Electrónica e Industrial con IA',
    summary:
      'Prevención proactiva mediante visión artificial y trazabilidad total de accesos, integrados a respaldo energético autónomo para operar aún sin red eléctrica.',
    bullets: [
      'CCTV industrial con analítica IA: detección temprana humana y vehicular',
      'Control de acceso biométrico y vehicular para personal, visitas y flotas',
      'Integración directa con sistemas de respaldo eléctrico contra sabotajes o apagones',
    ],
    visualType: 'security',
    whatsappPrompt:
      'Hola ERSTECA, deseamos información sobre Seguridad Electrónica Industrial (CCTV con IA / control de acceso biométrico y vehicular).',
  },
  {
    id: 'llave-en-mano',
    number: '04',
    tag: 'EJECUCIÓN INTEGRAL',
    title: 'Ingeniería "Llave en Mano"',
    summary:
      'Un solo responsable técnico de principio a fin: desde el levantamiento en planta hasta la entrega certificada y el mantenimiento preventivo.',
    bullets: [
      'Diagnóstico técnico en sitio y evaluación rigurosa de cargas y riesgos',
      'Ingeniería de detalle, suministro de equipos, instalación y puesta en marcha',
      'Planes de mantenimiento preventivo para prolongar la vida útil de tu inversión',
    ],
    visualType: 'turnkey',
    whatsappPrompt:
      'Hola ERSTECA, buscamos desarrollar un proyecto integral Llave en Mano de infraestructura crítica y quisiéramos agendar un diagnóstico.',
  },
];

export interface EcosystemNode {
  id: string;
  code: string;
  label: string;
  zone: string;
  coords: { x: number; y: number };
  status: string;
  headline: string;
  description: string;
  specs: { label: string; value: string }[];
}

export const ECOSYSTEM_NODES: EcosystemNode[] = [
  {
    id: 'ups-core',
    code: 'NODO-A1',
    label: 'Cuarto Eléctrico & UPS Online',
    zone: 'Núcleo Energético',
    coords: { x: 26, y: 58 },
    status: 'DOBLE CONVERSIÓN ACTIVA',
    headline: 'Estabilidad eléctrica absoluta para toda la planta',
    description:
      'Filtra picos, caídas de tensión y armónicos mientras sostiene la carga crítica al 100% durante el arranque y transferencia del generador industrial.',
    specs: [
      { label: 'Topología', value: 'Online VFI (Doble Conversión)' },
      { label: 'Transferencia', value: '0.0 milisegundos' },
      { label: 'Protección', value: 'Tableros, PLC, TI y Seguridad' },
    ],
  },
  {
    id: 'data-center',
    code: 'NODO-B2',
    label: 'Rack Central & Fibra Troncal',
    zone: 'Centro de Datos / TI',
    coords: { x: 52, y: 34 },
    status: 'ENLACE REDUNDANTE OK',
    headline: 'Comunicaciones ordenadas, veloces y certificadas',
    description:
      'Cuarto de telecomunicaciones estructurado bajo estándares industriales, interconectado por anillos de fibra óptica y radioenlaces entre sedes.',
    specs: [
      { label: 'Medio Principal', value: 'Fibra Óptica + Radioenlace PtP' },
      { label: 'Arquitectura', value: 'Racks organizados y etiquetados' },
      { label: 'Respaldo', value: 'Alimentado desde línea UPS dedicada' },
    ],
  },
  {
    id: 'ai-perimeter',
    code: 'NODO-C3',
    label: 'Perímetro CCTV con Analítica IA',
    zone: 'Límite Perimetral Industrial',
    coords: { x: 78, y: 28 },
    status: 'VIGILANCIA IA EN LÍNEA',
    headline: 'Detección temprana antes de que ocurra la intrusión',
    description:
      'Algoritmos de visión artificial distinguen personas y vehículos reales frente a falsas alarmas ambientales, enviando alertas inmediatas en zonas restringidas.',
    specs: [
      { label: 'Analítica', value: 'Clasificación Humana / Vehicular' },
      { label: 'Transmisión', value: 'Fibra dedicada anti-interferencia' },
      { label: 'Continuidad', value: 'Operación ininterrumpida en apagones' },
    ],
  },
  {
    id: 'access-control',
    code: 'NODO-D4',
    label: 'Control Biométrico y Flotas',
    zone: 'Acceso Principal y Carga',
    coords: { x: 70, y: 68 },
    status: 'TRAZABILIDAD ACTIVA',
    headline: 'Registro auditable de cada ingreso humano y vehicular',
    description:
      'Terminales biométricas y barreras vehiculares sincronizadas con la red corporativa y respaldadas con baterías autónomas para evitar bloqueos o vulneraciones.',
    specs: [
      { label: 'Control', value: 'Biometría + Acceso Vehicular' },
      { label: 'Auditoría', value: 'Personal, contratistas y transporte' },
      { label: 'Autonomía', value: 'Respaldo eléctrico integrado' },
    ],
  },
];

export interface MethodologyStep {
  step: string;
  phase: string;
  title: string;
  description: string;
  deliverable: string;
}

export const METHODOLOGY_STEPS: MethodologyStep[] = [
  {
    step: '01',
    phase: 'FASE DE LEVANTAMIENTO',
    title: 'Diagnóstico Técnico en Sitio',
    description:
      'Visitamos tus instalaciones para inspeccionar condiciones reales, medir cargas eléctricas, evaluar enlaces actuales y detectar vulnerabilidades operativas.',
    deliverable: 'Informe de vulnerabilidades y perfil de carga',
  },
  {
    step: '02',
    phase: 'FASE DE DISEÑO',
    title: 'Ingeniería y Arquitectura a Medida',
    description:
      'Dimensionamos cada equipo, banco de baterías, ruta de fibra y ángulo de cobertura bajo criterios técnicos rigurosos, sin sobredimensionar ni improvisar.',
    deliverable: 'Propuesta de ingeniería llave en mano',
  },
  {
    step: '03',
    phase: 'FASE DE EJECUCIÓN',
    title: 'Suministro e Instalación Certificada',
    description:
      'Ejecutamos la obra con orden industrial, identificación clara de cada circuito y nodo, cumpliendo normas de seguridad en planta sin entorpecer tu operación.',
    deliverable: 'Infraestructura instalada, rotulada y probada',
  },
  {
    step: '04',
    phase: 'FASE DE CONTINUIDAD',
    title: 'Puesta en Marcha y Mantenimiento Preventivo',
    description:
      'Validamos protocolos bajo escenarios reales de fallo, capacitamos a tu personal responsable y acompañamos con mantenimiento preventivo programado.',
    deliverable: 'Protocolo de entrega y plan de continuidad',
  },
];

export interface DecisionMakerRole {
  id: string;
  role: string;
  sector: string;
  headline: string;
  painPoint: string;
  outcomes: string[];
  recommendedFocus: string;
}

export const DECISION_MAKER_ROLES: DecisionMakerRole[] = [
  {
    id: 'planta',
    role: 'Gerentes de Planta y Operaciones',
    sector: 'Manufactura · Agroindustria · Procesos Continuos',
    headline: 'Protege tus líneas de producción contra paradas imprevistas',
    painPoint:
      'Sabemos que un microcorte de medio segundo puede descalibrar maquinaria crítica, generar merma de materia prima y comprometer entregas.',
    outcomes: [
      'Respaldo UPS industrial dimensionado para tableros de control, PLC y líneas sensibles',
      'Transición transparente entre red comercial y planta eléctrica sin caída de tensión',
      'Visibilidad perimetral inteligente en áreas de alto riesgo operativo',
    ],
    recommendedFocus: 'Diagnóstico de Calidad de Energía + Respaldo UPS Industrial',
  },
  {
    id: 'ti',
    role: 'Directores y Coordinadores de TI',
    sector: 'Centros de Datos · Redes Corporativas · Sedes Múltiples',
    headline: 'Infraestructura limpia, documentada y siempre en línea',
    painPoint:
      'Elimina los llamados de emergencia por servidores apagados, enlaces lentos entre edificios o cuartos de telecomunicaciones imposibles de auditar.',
    outcomes: [
      'Saneamiento, ordenamiento y certificación de racks y cuartos de datos',
      'Enlaces de fibra óptica y radioenlaces punto a punto de alta disponibilidad',
      'Autonomía energética calculada con precisión para servidores y switches core',
    ],
    recommendedFocus: 'Reingeniería de Cuarto de Datos + Fibra / Radioenlace + UPS',
  },
  {
    id: 'logistica',
    role: 'Administradores Logísticos y Sedes',
    sector: 'Galpones · Centros de Distribución · Parques Industriales',
    headline: 'Control total de inventario, flotas y perímetros extensos',
    painPoint:
      'En grandes superficies y almacenes, la seguridad y el despacho no pueden depender de cámaras pasivas ni detenerse cuando falla la electricidad.',
    outcomes: [
      'Cobertura CCTV con IA para alerta temprana en linderos, patios de maniobra y muelles',
      'Control biométrico y vehicular para trazabilidad exacta de contratistas y transporte',
      'Conectividad robusta en todo el galpón y respaldo autónomo ante apagones',
    ],
    recommendedFocus: 'Seguridad Perimetral IA + Control de Acceso + Conectividad',
  },
];

export interface EquipmentItem {
  id: string;
  division: string;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  highlights: string[];
  specsTag: string;
  whatsappPrompt: string;
}

export const EQUIPMENT_CATALOG: EquipmentItem[] = [
  {
    id: 'ups-respaldo',
    division: 'DIVISIÓN I · RESPALDO ENERGÉTICO',
    title: 'UPS Industriales, Plantas y Tableros TTA',
    subtitle:
      'Suministro, ensamblaje e integración de sistemas de alimentación ininterrumpida Online, grupos electrógenos, bancos de baterías, tableros de transferencia automática y soluciones fotovoltaicas.',
    image: 'images/equipos/ups-energia.jpg',
    imageAlt:
      'Cuarto de respaldo eléctrico industrial con sistemas UPS Online, bancos de baterías y tablero TTA',
    highlights: [
      'UPS Online doble conversión e inversores de potencia',
      'Tableros de distribución, CCM y transferencia automática (TTA)',
      'Plantas eléctricas y sistemas fotovoltaicos de autonomía',
    ],
    specsTag: '0 ms · Doble Conversión',
    whatsappPrompt:
      'Hola ERSTECA, deseo cotizar suministro e instalación de sistemas UPS industriales, tableros TTA o respaldo energético.',
  },
  {
    id: 'transformadores-media-tension',
    division: 'DIVISIÓN I · POTENCIA ELÉCTRICA',
    title: 'Transformadores y Celdas de Protección',
    subtitle:
      'Comercialización, montaje, pruebas y puesta en servicio de transformadores de distribución y potencia, celdas de seccionamiento y materiales electromecánicos de Alta, Media y Baja Tensión.',
    image: 'images/equipos/transformadores-potencia.jpg',
    imageAlt:
      'Subestación eléctrica industrial con transformador de potencia y celdas de media tensión',
    highlights: [
      'Venta, alquiler y montaje de transformadores de potencia',
      'Pruebas y puesta en marcha de celdas de maniobra y protección',
      'Insumos y componentes para alta, media y baja tensión',
    ],
    specsTag: 'Alta · Media · Baja Tensión',
    whatsappPrompt:
      'Hola ERSTECA, requerimos cotización o soporte para transformadores eléctricos, celdas de protección o insumos electromecánicos.',
  },
  {
    id: 'datacenter-networking',
    division: 'DIVISIÓN II · REDES Y DATA CENTERS',
    title: 'Data Centers, Fibra Óptica y Networking',
    subtitle:
      'Equipamiento activo multimarca, cableado estructurado Cat6/Cat6A, tendido y fusión de fibra óptica SM/MM, servidores On-Premise, virtualización y climatización de precisión.',
    image: 'images/equipos/datacenter-redes.jpg',
    imageAlt:
      'Centro de datos corporativo con racks certificados, fibra óptica y switches empresariales',
    highlights: [
      'Switches, routers y radioenlaces Cisco, MikroTik y Ubiquiti',
      'Adecuación de salas MDF/IDF, servidores y aire de precisión',
      'Virtualización empresarial (Windows Server, Hyper-V, Proxmox VE)',
    ],
    specsTag: 'ANSI/TIA/EIA · ISO/IEC',
    whatsappPrompt:
      'Hola ERSTECA, nos interesa cotizar equipamiento de redes, fibra óptica, servidores o adecuación de Data Center.',
  },
  {
    id: 'seguridad-control-acceso',
    division: 'DIVISIÓN II · SEGURIDAD ELECTRÓNICA',
    title: 'CCTV con Analítica IA y Control de Acceso',
    subtitle:
      'Videovigilancia IP industrial, grabadores NVR/DVR, monitoreo corporativo integrado y sistemas biométricos de control peatonal y vehicular con respaldo autónomo.',
    image: 'images/equipos/seguridad-ia.jpg',
    imageAlt:
      'Cámara de videovigilancia IP industrial con analítica IA y terminal biométrico de control de acceso',
    highlights: [
      'Cámaras IP perimetrales con analítica inteligente 24/7',
      'Control de acceso biométrico peatonal y vehicular',
      'Supervisión remota corporativa e integración con respaldo UPS',
    ],
    specsTag: 'CCTV IP · Biometría 24/7',
    whatsappPrompt:
      'Hola ERSTECA, deseamos evaluar equipamiento de seguridad electrónica CCTV con IA y control de acceso para nuestras instalaciones.',
  },
];

export const LEADERSHIP_PHILOSOPHY = {
  eyebrow: 'Dirección General & Filosofía Corporativa',
  title: 'Ingeniería con criterio ejecutivo y compromiso absoluto con tu continuidad.',
  leaderRole: 'Dirección General · CEO',
  leaderOrg: 'ENERGY RED SOLUCIONES, TECNOLOGÍA Y ELECTRICIDAD, C.A.',
  portraitImage: 'images/ceo-ersteca.jpg',
  portraitAlt: 'Dirección General — CEO de ERSTECA',
  quote:
    'En ERSTECA no entregamos equipos aislados: diseñamos e integramos ecosistemas donde la potencia eléctrica y las telecomunicaciones trabajan en perfecta sincronía para que tu operación nunca se detenga.',
  manifesto:
    'Nacimos con la convicción de cerrar la brecha entre la ingeniería eléctrica de potencia y la infraestructura tecnológica moderna. Acompañamos a cada empresa desde el levantamiento técnico hasta la puesta en marcha llave en mano, respondiendo con rigor normativo, ética profesional y tiempos de respuesta medibles.',
  mission:
    'Ofrecer soluciones integrales en ingeniería eléctrica, telecomunicaciones, infraestructura TI y seguridad electrónica, proveyendo equipos de alta calidad, consultoría especializada y soporte técnico con excelencia operativa para garantizar la continuidad del negocio.',
  vision:
    'Consolidarnos como la firma líder en integración tecnológica y eléctrica a nivel nacional, reconocidos por nuestra versatilidad técnica, respuesta inmediata, competitividad comercial y alianzas sólidas en el sector privado y público.',
  values: [
    {
      title: 'Excelencia Técnica',
      description:
        'Cumplimiento estricto de normas nacionales e internacionales (ANSI/TIA/EIA e ISO/IEC) con planos as-built y certificación en cada obra.',
    },
    {
      title: 'Versatilidad e Innovación',
      description:
        'Integración multidisciplinaria que une alta, media y baja tensión con fibra óptica, servidores y seguridad inteligente.',
    },
    {
      title: 'Confiabilidad y Compromiso',
      description:
        'Enfoque total en la continuidad operativa, respaldo post-venta y capacidad de asistencia técnica nacional en un máximo de 36 horas.',
    },
    {
      title: 'Transparencia y Ética',
      description:
        'Relaciones comerciales claras, dimensionamiento honesto según carga real y acompañamiento directo desde la dirección técnica.',
    },
  ],
  guarantees: [
    { metric: '≤ 36 h', label: 'Asistencia técnica nacional' },
    { metric: '100%', label: 'Planos as-built y certificación' },
    { metric: '2 Divisiones', label: 'Potencia Eléctrica + TI & Redes' },
  ],
};
