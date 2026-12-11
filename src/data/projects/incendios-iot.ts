import type { Project } from "@/types/content";

const dir = "projects/incendios-iot";

export const incendiosIot: Project = {
  slug: "incendios-iot",
  nombre: { es: "Sistema de Monitoreo de Incendios (IoT + IA)", en: "Fire Monitoring System (IoT + AI)" },
  resumen: {
    es: "Prototipo IoT de extremo a extremo que mide temperatura, humo y llama en dos bodegas, estima el riesgo de incendio con un modelo de IA y envía alertas por Telegram y ThingsBoard.",
    en: "End-to-end IoT prototype that measures temperature, smoke and flame in two warehouses, estimates fire risk with an AI model and sends alerts through Telegram and ThingsBoard.",
  },
  showcase: [
    { src: `${dir}/dashboard`, alt: { es: "Tablero de ThingsBoard con las lecturas", en: "ThingsBoard dashboard with the readings" } },
    { src: `${dir}/circuito`, alt: { es: "Circuito armado en protoboard", en: "Circuit assembled on a breadboard" } },
  ],
  heroVisual: {
    imagenes: [
      { src: `${dir}/dashboard`, alt: { es: "Tablero de ThingsBoard con las lecturas", en: "ThingsBoard dashboard with the readings" } },
      { src: `${dir}/circuito`, alt: { es: "Circuito armado en protoboard", en: "Circuit assembled on a breadboard" } },
    ],
    flujo: {
      titulo: { es: "Flujo de datos", en: "Data flow" },
      pasos: [
        { titulo: "ESP32E + sensores", detalle: { es: "Dos nodos: temperatura, llama y humo/gas", en: "Two nodes: temperature, flame and smoke/gas" } },
        { titulo: { es: "MQTT con TLS", en: "MQTT over TLS" }, detalle: { es: "Broker en la nube (EMQX Cloud)", en: "Cloud broker (EMQX Cloud)" } },
        { titulo: "API FastAPI", detalle: { es: "Se suscribe a los tópicos y consulta el modelo", en: "Subscribes to the topics and queries the model" } },
        { titulo: { es: "Modelo en Edge Impulse", en: "Edge Impulse model" }, detalle: { es: "Fuego, llama, humo/gas o normal + % de riesgo", en: "Fire, flame, smoke/gas or normal + risk %" } },
        { titulo: "ThingsBoard + Telegram", detalle: { es: "Histórico, alarmas y notificaciones", en: "History, alarms and notifications" } },
      ],
    },
  },
  meta: [
    {
      label: { es: "Mi rol", en: "My role" },
      value: {
        es: "Desarrollador IoT / Sistemas embebidos (hardware, electrónica y microcontroladores)",
        en: "IoT / Embedded systems developer (hardware, electronics and microcontrollers)",
      },
    },
    {
      label: { es: "Tipo", en: "Type" },
      value: { es: "Prototipo IoT de extremo a extremo: hardware, firmware, API y nube", en: "End-to-end IoT prototype: hardware, firmware, API and cloud" },
    },
    {
      label: { es: "Origen", en: "Origin" },
      value: { es: "Proyecto en equipo de cuatro · Desarrollo de Software VIII (UTP)", en: "Team project of four · Software Development VIII (UTP)" },
    },
    { label: { es: "Periodo", en: "Period" }, value: { es: "Ago 2025 – Dic 2025", en: "Aug 2025 – Dec 2025" } },
  ],
  miStack: ["ESP32E", "MicroPython", "DHT11", "KY-026", "MQ-2", { es: "Electrónica en protoboard", en: "Breadboard electronics" }],
  stackCompleto: [{ es: "MQTT con TLS", en: "MQTT over TLS" }, "FastAPI", "Edge Impulse", "ThingsBoard", "Docker", "DigitalOcean", "Telegram"],
  bloques: [
    {
      titulo: { es: "El problema", en: "The problem" },
      autoria: "equipo",
      texto: [
        {
          es: "Muchos sistemas tradicionales de detección de incendios no entregan información inmediata ni detallada sobre las variables ambientales del lugar, lo que retrasa la respuesta ante emergencias.",
          en: "Many traditional fire detection systems do not provide immediate or detailed information about the environmental variables of the site, which delays the emergency response.",
        },
        {
          es: "Tomando como referencia las necesidades operativas del Benemérito Cuerpo de Bomberos de la República de Panamá, el equipo propuso un prototipo capaz de capturar telemetría en tiempo real y alertar automáticamente cuando las condiciones requieren intervención.",
          en: "Taking the operational needs of Panama's Benemérito Cuerpo de Bomberos (fire department) as a reference, the team proposed a prototype able to capture real-time telemetry and automatically alert when conditions require intervention.",
        },
      ],
    },
    {
      titulo: { es: "Cómo viaja un dato", en: "How a data point travels" },
      autoria: "equipo",
      texto: [
        {
          es: "El sistema opera en tres capas conectadas: campo, procesamiento e IA, y visualización y alertas.",
          en: "The system works in three connected layers: field, processing and AI, and visualization and alerts.",
        },
      ],
      pasos: [
        {
          titulo: { es: "Los nodos leen el entorno", en: "The nodes read the environment" },
          detalle: {
            es: "Dos ESP32E capturan temperatura, llama y humo/gas y los publican por MQTT con TLS al broker en la nube (EMQX Cloud).",
            en: "Two ESP32E boards capture temperature, flame and smoke/gas and publish them over MQTT with TLS to the cloud broker (EMQX Cloud).",
          },
        },
        {
          titulo: { es: "La API recibe la telemetría", en: "The API receives the telemetry" },
          detalle: { es: "Una API en FastAPI se suscribe a los tópicos MQTT de cada nodo.", en: "A FastAPI service subscribes to the MQTT topics of each node." },
        },
        {
          titulo: { es: "El modelo clasifica", en: "The model classifies" },
          detalle: {
            es: "La API consulta por HTTP el modelo entrenado en Edge Impulse y obtiene fuego, llama, humo/gas o normal, con su porcentaje de riesgo.",
            en: "The API queries the model trained in Edge Impulse over HTTP and gets fire, flame, smoke/gas or normal, along with its risk percentage.",
          },
        },
        {
          titulo: { es: "Se visualiza y se alerta", en: "It is visualized and alerts go out" },
          detalle: {
            es: "Los resultados llegan a ThingsBoard (histórico y reglas de alarma) y, si el riesgo es crítico, se notifica por Telegram.",
            en: "Results reach ThingsBoard (history and alarm rules) and, if the risk is critical, a Telegram notification is sent.",
          },
        },
      ],
      imagenes: [
        {
          src: `${dir}/reglas-thingsboard`,
          alt: { es: "Cadena de reglas de ThingsBoard", en: "ThingsBoard rule chain" },
          caption: {
            es: "Cadena de reglas de ThingsBoard que procesa atributos y telemetría de los dispositivos.",
            en: "ThingsBoard rule chain that processes device attributes and telemetry.",
          },
        },
      ],
    },
    {
      titulo: { es: "Capa física: hardware y firmware", en: "Physical layer: hardware and firmware" },
      autoria: "mio",
      texto: [
        {
          es: "Me encargué de construir la capa física del prototipo y de lograr que los nodos adquirieran lecturas reales de forma estable.",
          en: "I was responsible for building the prototype's physical layer and getting the nodes to acquire real readings reliably.",
        },
      ],
      puntos: [
        {
          es: "Montaje en protoboard con 2 placas ESP32E, 6 sensores, LEDs indicadores, resistencias y 32 cables jumper, con un código de colores para alimentación (3.3 V y 5 V), tierra y señales.",
          en: "Breadboard assembly with 2 ESP32E boards, 6 sensors, indicator LEDs, resistors and 32 jumper wires, with a color code for power (3.3 V and 5 V), ground and signals.",
        },
        {
          es: "Cada ESP32E gestiona su propio conjunto de sensores para simular dos bodegas: DHT11 (pin G25, 3.3 V) para temperatura, KY-026 (pin G14, 3.3 V) para llama y MQ-2 (pin G35, 5 V) para humo y gases inflamables.",
          en: "Each ESP32E manages its own set of sensors to simulate two warehouses: DHT11 (pin G25, 3.3 V) for temperature, KY-026 (pin G14, 3.3 V) for flame and MQ-2 (pin G35, 5 V) for smoke and flammable gases.",
        },
        {
          es: "Código en MicroPython para la lectura continua de pines analógicos y digitales, filtrado básico de señales y control de LEDs indicadores.",
          en: "MicroPython code for continuous reading of analog and digital pins, basic signal filtering and control of indicator LEDs.",
        },
        {
          es: "Varios ciclos de depuración en entorno local (PC) hasta que ambos nodos dieron lecturas estables, antes de integrarlos con el broker MQTT y la nube.",
          en: "Several debugging cycles on a local setup (PC) until both nodes gave stable readings, before integrating them with the MQTT broker and the cloud.",
        },
      ],
      imagenes: [
        {
          src: `${dir}/circuito`,
          alt: { es: "Circuito armado en protoboard", en: "Circuit assembled on a breadboard" },
          caption: {
            es: "Montaje en protoboard de los nodos con ESP32E, sensores, LEDs y cables jumper.",
            en: "Breadboard assembly of the nodes with ESP32E, sensors, LEDs and jumper wires.",
          },
        },
      ],
    },
    {
      titulo: { es: "Qué incluye hoy", en: "What it includes today" },
      autoria: "equipo",
      puntos: [
        { es: "Dos nodos independientes con ESP32E, cada uno con sensores de temperatura (DHT11), llama (KY-026) y humo/gas (MQ-2).", en: "Two independent ESP32E nodes, each with temperature (DHT11), flame (KY-026) and smoke/gas (MQ-2) sensors." },
        { es: "Publicación por MQTT con TLS hacia un broker en la nube, con un tópico propio por nodo.", en: "Publishing over MQTT with TLS to a cloud broker, with its own topic per node." },
        { es: "API en FastAPI que consulta el modelo de Edge Impulse y obtiene la clase y el porcentaje de riesgo.", en: "FastAPI service that queries the Edge Impulse model and gets the class and risk percentage." },
        { es: "Clasificación en cuatro estados: fuego, llama, humo/gas o normal.", en: "Classification into four states: fire, flame, smoke/gas or normal." },
        { es: "Tablero con histórico y reglas de alarma en ThingsBoard.", en: "Dashboard with history and alarm rules in ThingsBoard." },
        { es: "Alertas automáticas por Telegram cuando el riesgo alcanza niveles críticos.", en: "Automatic Telegram alerts when the risk reaches critical levels." },
        { es: "Servicios aislados en contenedores Docker, desplegados en DigitalOcean.", en: "Services isolated in Docker containers, deployed on DigitalOcean." },
      ],
    },
    {
      titulo: { es: "Decisiones técnicas", en: "Technical decisions" },
      autoria: "equipo",
      decisiones: [
        {
          titulo: { es: "Aislamiento por nodo", en: "Per-node isolation" },
          detalle: {
            es: "Cada ESP32E alimenta sus sensores de forma independiente y publica en su propio tópico (incendios/esp32_N/data), lo que permite escalar a más bodegas sin cambiar la lógica central.",
            en: "Each ESP32E powers its sensors independently and publishes to its own topic (incendios/esp32_N/data), which makes it possible to scale to more warehouses without changing the core logic.",
          },
        },
        {
          titulo: { es: "Seguridad según NFPA 954", en: "Security following NFPA 954" },
          detalle: {
            es: "Comunicación cifrada con TLS desde los ESP32E hacia el broker, tokens firmados por dispositivo y servicios aislados en contenedores.",
            en: "TLS-encrypted communication from the ESP32E boards to the broker, per-device signed tokens and services isolated in containers.",
          },
        },
        {
          titulo: { es: "Investigación antes de construir", en: "Research before building" },
          detalle: {
            es: "Investigación descriptiva con revisión documental y encuestas para entender la gestión actual de respuesta ante incendios.",
            en: "Descriptive research with document review and surveys to understand how fire response is currently managed.",
          },
        },
        {
          titulo: { es: "Modelado previo", en: "Upfront modeling" },
          detalle: {
            es: "Arquitectura modelada con UML (casos de uso, despliegue y comunicación) y vistas 4+1 antes de ensamblar e integrar cada componente.",
            en: "Architecture modeled with UML (use case, deployment and communication) and 4+1 views before assembling and integrating each component.",
          },
        },
      ],
    },
    {
      titulo: { es: "Validación y pruebas", en: "Validation and testing" },
      autoria: "equipo",
      texto: [
        {
          es: "El prototipo se validó con simulaciones controladas de humo, aumento de temperatura y llama. Participé exponiendo los sensores a fuentes de calor, humo y llama para verificar los umbrales de respuesta del hardware y comprobar que el flujo completo hasta ThingsBoard reaccionara sin falsos negativos.",
          en: "The prototype was validated with controlled simulations of smoke, rising temperature and flame. I took part by exposing the sensors to heat, smoke and flame sources to verify the hardware's response thresholds and check that the full flow up to ThingsBoard reacted without false negatives.",
        },
      ],
      imagenes: [
        {
          src: `${dir}/dashboard`,
          alt: { es: "Tablero de ThingsBoard", en: "ThingsBoard dashboard" },
          caption: { es: "Tablero de ThingsBoard con las lecturas de los nodos.", en: "ThingsBoard dashboard with the nodes' readings." },
        },
        {
          src: `${dir}/alarmas`,
          alt: { es: "Alarmas en ThingsBoard", en: "ThingsBoard alarms" },
          caption: { es: "Alarmas registradas en ThingsBoard, con tipo y severidad.", en: "Alarms recorded in ThingsBoard, with type and severity." },
        },
      ],
    },
  ],
  aprendizajes: [
    { es: "En un proyecto IoT, el software en la nube depende de la estabilidad del hardware y de la calidad de los datos en origen.", en: "In an IoT project, cloud software depends on the stability of the hardware and the quality of the data at the source." },
    { es: "Aprendí a diagnosticar fallos eléctricos en protoboard y a manejar distintos voltajes de alimentación (3.3 V y 5 V) en ESP32E.", en: "I learned to diagnose electrical faults on a breadboard and to handle different supply voltages (3.3 V and 5 V) on ESP32E boards." },
    { es: "Escribí MicroPython capaz de leer varios sensores en tiempo real sin bloquearse.", en: "I wrote MicroPython able to read several sensors in real time without blocking." },
    { es: "Ver cómo mis lecturas se conectaban por MQTT con la API y ThingsBoard me dio una visión clara de cómo se integra un sistema de extremo a extremo.", en: "Seeing how my readings connected through MQTT to the API and ThingsBoard gave me a clear view of how an end-to-end system is integrated." },
  ],
};