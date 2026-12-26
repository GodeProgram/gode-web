export interface Servicio {
	slug: string;
	/** Nombre corto: menús, formulario y datos estructurados */
	nombre: string;
	/** Texto de la portada */
	resumen: string;
	/** <title> y meta description para Google */
	seoTitulo: string;
	seoDescripcion: string;
	h1: string;
	entrada: string;
	senales: { titulo: string; lista: string[] };
	incluye: { titulo: string; texto: string }[];
	preguntas: { p: string; r: string }[];
}

export const servicios: Servicio[] = [
	{
		slug: "pagina-web-para-autonomos",
		nombre: "Página web para autónomos y negocios",
		resumen:
			"Una web clara que explica qué haces, dónde estás y cómo contactarte. Para quien aún no tiene web o solo usa redes sociales.",
		seoTitulo: "Página web para autónomos y negocios locales | Gode",
		seoDescripcion:
			"Diseño páginas web para autónomos y negocios locales: claras, rápidas en el móvil y preparadas para Google. Trabajo en remoto en toda España. Presupuesto gratis.",
		h1: "Página web para autónomos y negocios locales",
		entrada:
			"Quien busca un fontanero, una peluquería o un sitio para cenar decide en segundos. Tu web tiene que responder rápido a tres cosas: qué ofreces, dónde estás y cómo contactarte.",
		senales: {
			titulo: "Te encaja si…",
			lista: [
				"Solo tienes Instagram, Facebook o la ficha de Google.",
				"Respondes una y otra vez a las mismas preguntas: horario, zona, servicios.",
				"Dependes del boca a boca y quieres otra vía para que te encuentren.",
				"Te buscan por tu nombre y no aparece nada tuyo.",
			],
		},
		incluye: [
			{ titulo: "Tus servicios, bien explicados", texto: "Ordenamos lo que ofreces con las palabras que usan tus clientes, no con jerga del sector." },
			{ titulo: "Contacto a un toque", texto: "Teléfono, correo, mapa o formulario siempre a mano, sobre todo en el móvil." },
			{ titulo: "Base para aparecer en Google", texto: "Títulos, descripciones y estructura pensados para tu servicio y tu zona." },
			{ titulo: "Diseño propio", texto: "Con tus colores, tus fotos y tu forma de hablar, para que se reconozca tu negocio." },
		],
		preguntas: [
			{ p: "¿Necesito una web si ya tengo Instagram?", r: "Se complementan. Instagram sirve para quien ya te sigue. Una web ayuda a que te encuentre quien busca tu servicio en Google y todavía no te conoce, y además no depende de los cambios de una red social." },
			{ p: "¿Qué tengo que darte para empezar?", r: "Lo básico: qué servicios ofreces, en qué zona trabajas y cómo quieres que te contacten. Si tienes logo y fotos, mejor. Si no, lo hablamos y buscamos una solución." },
		],
	},
	{
		slug: "rediseno-web",
		nombre: "Rediseño de páginas web",
		resumen:
			"Tu web actual, puesta al día: más rápida, cómoda en el móvil y con un camino claro para que te escriban.",
		seoTitulo: "Rediseño de páginas web para pequeños negocios | Gode",
		seoDescripcion:
			"¿Tu web va lenta, se ve mal en el móvil o no te trae contactos? La rediseño cuidando lo que ya funciona en Google. Cuéntame tu caso y pide presupuesto gratis.",
		h1: "Rediseño de páginas web que se han quedado antiguas",
		entrada:
			"Una web lenta o incómoda en el móvil hace que la gente se vaya antes de leer lo que ofreces. Reviso la tuya, vemos qué está fallando y la rehacemos sin perder lo que ya funciona.",
		senales: {
			titulo: "Puede que lo necesites si…",
			lista: [
				"En el móvil hay que ampliar la pantalla para leer.",
				"Tarda varios segundos en cargar.",
				"Tiene horarios, precios o servicios antiguos.",
				"Recibe visitas, pero casi nadie escribe ni llama.",
			],
		},
		incluye: [
			{ titulo: "Revisión de tu web actual", texto: "Velocidad, versión móvil, textos y enlaces, para decidir qué se queda y qué cambia." },
			{ titulo: "Un mensaje más claro", texto: "Lo importante primero y un siguiente paso evidente en cada página." },
			{ titulo: "Cuidado con las direcciones", texto: "Si alguna página cambia de dirección, se redirige para no perder las visitas que ya te llegan." },
			{ titulo: "Páginas ligeras", texto: "Solo se carga lo necesario, para que se abra rápido también con mala cobertura." },
		],
		preguntas: [
			{ p: "¿Perderé mi posición en Google al cambiar la web?", r: "Siempre puede haber movimientos tras un rediseño. Para reducir el riesgo se conservan las páginas que ya reciben visitas y se redirigen las direcciones que cambian." },
			{ p: "¿Puedo mantener mi dominio?", r: "Sí. Tu dominio sigue siendo tuyo y la nueva web se publica en la misma dirección." },
		],
	},
	{
		slug: "aplicaciones-web-a-medida",
		nombre: "Aplicaciones web a medida",
		resumen:
			"Una herramienta hecha para tu forma de trabajar: formularios, listados o paneles que sustituyen hojas de cálculo y tareas repetidas.",
		seoTitulo: "Aplicaciones web a medida para pequeñas empresas | Gode",
		seoDescripcion:
			"Desarrollo aplicaciones web a medida para pequeñas empresas: paneles, formularios y automatización de tareas repetidas. Cuéntame tu caso y pide presupuesto gratis.",
		h1: "Aplicaciones web a medida para pequeñas empresas",
		entrada:
			"Si una parte de tu trabajo consiste en copiar datos de un sitio a otro, quizá no necesitas más horas, sino una herramienta que lo haga por ti.",
		senales: {
			titulo: "Tiene sentido si…",
			lista: [
				"Llevas el negocio con varias hojas de cálculo que no cuadran entre sí.",
				"Repites a mano la misma tarea todas las semanas.",
				"Los programas que has probado sobran por un lado y faltan por otro.",
				"Varias personas necesitan ver la misma información al día.",
			],
		},
		incluye: [
			{ titulo: "Empezar por lo esencial", texto: "Primero una versión pequeña que resuelva el problema principal. Se amplía si compensa." },
			{ titulo: "Acceso desde el navegador", texto: "Funciona en el ordenador y en el móvil, sin instalar nada." },
			{ titulo: "Tus datos, organizados", texto: "Guardados en una base de datos, con la información en un solo sitio." },
			{ titulo: "Tareas automáticas", texto: "Avisos, documentos o cálculos que dejan de hacerse a mano." },
		],
		preguntas: [
			{ p: "¿Y si ya existe un programa que hace lo que necesito?", r: "Entonces suele salir más a cuenta usarlo, y te lo diré. Una herramienta a medida compensa cuando lo que hay no se adapta a tu forma de trabajar." },
			{ p: "¿Con qué tecnología trabajas?", r: "Principalmente JavaScript, Node.js, Python, MySQL y Docker. Elijo según el proyecto, buscando que sea sencillo de mantener." },
		],
	},
];
