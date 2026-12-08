import type { Project } from "@/types/content";

const dir = "projects/incendios-iot";

export const incendiosIot: Project = {
  slug: "incendios-iot",
  nombre: "Sistema de Monitoreo de Incendios (IoT + IA)",
  resumen:
    "Prototipo IoT de extremo a extremo que mide temperatura, humo y llama en dos bodegas, estima el riesgo de incendio con un modelo de IA y envía alertas por Telegram y ThingsBoard.",
  showcase: [
    { src: `${dir}/dashboard`, alt: "Tablero de ThingsBoard con las lecturas" },
    { src: `${dir}/circuito`, alt: "Circuito armado en protoboard" },
  ],
  heroVisual: {
    imagenes: [
      { src: `${dir}/dashboard`, alt: "Tablero de ThingsBoard con las lecturas" },
      { src: `${dir}/circuito`, alt: "Circuito armado en protoboard" },
    ],
    flujo: {
      titulo: "Flujo de datos",
      pasos: [
        { titulo: "ESP32E + sensores", detalle: "Dos nodos: temperatura, llama y humo/gas" },
        { titulo: "MQTT con TLS", detalle: "Broker en la nube (EMQX Cloud)" },
        { titulo: "API FastAPI", detalle: "Se suscribe a los tópicos y consulta el modelo" },
        { titulo: "Modelo en Edge Impulse", detalle: "Fuego, llama, humo/gas o normal + % de riesgo" },
        { titulo: "ThingsBoard + Telegram", detalle: "Histórico, alarmas y notificaciones" },
      ],
    },
  },
  meta: [
    { label: "Mi rol", value: "Desarrollador IoT / Sistemas embebidos (hardware, electrónica y microcontroladores)" },
    { label: "Tipo", value: "Prototipo IoT de extremo a extremo: hardware, firmware, API y nube" },
    { label: "Origen", value: "Proyecto en equipo de cuatro · Desarrollo de Software VIII (UTP)" },
    { label: "Periodo", value: "Ago 2025 – Dic 2025" },
  ],
  miStack: ["ESP32E", "MicroPython", "DHT11", "KY-026", "MQ-2", "Electrónica en protoboard"],
  stackCompleto: ["MQTT con TLS", "FastAPI", "Edge Impulse", "ThingsBoard", "Docker", "DigitalOcean", "Telegram"],
  bloques: [
    {
      titulo: "El problema",
      autoria: "equipo",
      texto: [
        "Muchos sistemas tradicionales de detección de incendios no entregan información inmediata ni detallada sobre las variables ambientales del lugar, lo que retrasa la respuesta ante emergencias.",
        "Tomando como referencia las necesidades operativas del Benemérito Cuerpo de Bomberos de la República de Panamá, el equipo propuso un prototipo capaz de capturar telemetría en tiempo real y alertar automáticamente cuando las condiciones requieren intervención.",
      ],
    },
    {
      titulo: "Cómo viaja un dato",
      autoria: "equipo",
      texto: ["El sistema opera en tres capas conectadas: campo, procesamiento e IA, y visualización y alertas."],
      pasos: [
        { titulo: "Los nodos leen el entorno", detalle: "Dos ESP32E capturan temperatura, llama y humo/gas y los publican por MQTT con TLS al broker en la nube (EMQX Cloud)." },
        { titulo: "La API recibe la telemetría", detalle: "Una API en FastAPI se suscribe a los tópicos MQTT de cada nodo." },
        { titulo: "El modelo clasifica", detalle: "La API consulta por HTTP el modelo entrenado en Edge Impulse y obtiene fuego, llama, humo/gas o normal, con su porcentaje de riesgo." },
        { titulo: "Se visualiza y se alerta", detalle: "Los resultados llegan a ThingsBoard (histórico y reglas de alarma) y, si el riesgo es crítico, se notifica por Telegram." },
      ],
      imagenes: [{ src: `${dir}/reglas-thingsboard`, alt: "Cadena de reglas de ThingsBoard", caption: "Cadena de reglas de ThingsBoard que procesa atributos y telemetría de los dispositivos." }],
    },
    {
      titulo: "Capa física: hardware y firmware",
      autoria: "mio",
      texto: ["Me encargué de construir la capa física del prototipo y de lograr que los nodos adquirieran lecturas reales de forma estable."],
      puntos: [
        "Montaje en protoboard con 2 placas ESP32E, 6 sensores, LEDs indicadores, resistencias y 32 cables jumper, con un código de colores para alimentación (3.3 V y 5 V), tierra y señales.",
        "Cada ESP32E gestiona su propio conjunto de sensores para simular dos bodegas: DHT11 (pin G25, 3.3 V) para temperatura, KY-026 (pin G14, 3.3 V) para llama y MQ-2 (pin G35, 5 V) para humo y gases inflamables.",
        "Código en MicroPython para la lectura continua de pines analógicos y digitales, filtrado básico de señales y control de LEDs indicadores.",
        "Varios ciclos de depuración en entorno local (PC) hasta que ambos nodos dieron lecturas estables, antes de integrarlos con el broker MQTT y la nube.",
      ],
      imagenes: [
        { src: `${dir}/circuito`, alt: "Circuito armado en protoboard", caption: "Montaje en protoboard de los nodos con ESP32E, sensores, LEDs y cables jumper." },
      ],
    },
    {
      titulo: "Qué incluye hoy",
      autoria: "equipo",
      puntos: [
        "Dos nodos independientes con ESP32E, cada uno con sensores de temperatura (DHT11), llama (KY-026) y humo/gas (MQ-2).",
        "Publicación por MQTT con TLS hacia un broker en la nube, con un tópico propio por nodo.",
        "API en FastAPI que consulta el modelo de Edge Impulse y obtiene la clase y el porcentaje de riesgo.",
        "Clasificación en cuatro estados: fuego, llama, humo/gas o normal.",
        "Tablero con histórico y reglas de alarma en ThingsBoard.",
        "Alertas automáticas por Telegram cuando el riesgo alcanza niveles críticos.",
        "Servicios aislados en contenedores Docker, desplegados en DigitalOcean.",
      ],
    },
    {
      titulo: "Decisiones técnicas",
      autoria: "equipo",
      decisiones: [
        { titulo: "Aislamiento por nodo", detalle: "Cada ESP32E alimenta sus sensores de forma independiente y publica en su propio tópico (incendios/esp32_N/data), lo que permite escalar a más bodegas sin cambiar la lógica central." },
        { titulo: "Seguridad según NFPA 954", detalle: "Comunicación cifrada con TLS desde los ESP32E hacia el broker, tokens firmados por dispositivo y servicios aislados en contenedores." },
        { titulo: "Investigación antes de construir", detalle: "Investigación descriptiva con revisión documental y encuestas para entender la gestión actual de respuesta ante incendios." },
        { titulo: "Modelado previo", detalle: "Arquitectura modelada con UML (casos de uso, despliegue y comunicación) y vistas 4+1 antes de ensamblar e integrar cada componente." },
      ],
    },
    {
      titulo: "Validación y pruebas",
      autoria: "equipo",
      texto: [
        "El prototipo se validó con simulaciones controladas de humo, aumento de temperatura y llama. Participé exponiendo los sensores a fuentes de calor, humo y llama para verificar los umbrales de respuesta del hardware y comprobar que el flujo completo hasta ThingsBoard reaccionara sin falsos negativos.",
      ],
      imagenes: [
        { src: `${dir}/dashboard`, alt: "Tablero de ThingsBoard", caption: "Tablero de ThingsBoard con las lecturas de los nodos." },
        { src: `${dir}/alarmas`, alt: "Alarmas en ThingsBoard", caption: "Alarmas registradas en ThingsBoard, con tipo y severidad." },
      ],
    },
  ],
  aprendizajes: [
    "En un proyecto IoT, el software en la nube depende de la estabilidad del hardware y de la calidad de los datos en origen.",
    "Aprendí a diagnosticar fallos eléctricos en protoboard y a manejar distintos voltajes de alimentación (3.3 V y 5 V) en ESP32E.",
    "Escribí MicroPython capaz de leer varios sensores en tiempo real sin bloquearse.",
    "Ver cómo mis lecturas se conectaban por MQTT con la API y ThingsBoard me dio una visión clara de cómo se integra un sistema de extremo a extremo.",
  ],
};
