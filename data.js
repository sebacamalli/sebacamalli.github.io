/* CONTENIDO DE LA WEB. Casi todo se cambia acá.
   Textos en dos idiomas: { en: "...", es: "..." }. Un texto simple se usa igual en los dos.

   REEL: cuando esté, poné el link (YouTube, Vimeo o un .mp4) en "reel" y aparece solo el botón en la portada.
   HERRAMIENTAS: se nombran por su clave de "tools" (abajo de todo). El ícono está en media/icons/.
   BLOQUES de cada proyecto:
     { title, note }                 título de una parte de la página
     { text: { en: [...], es: [...] } } párrafos
     { roles: [[rol, [[título, texto], ...]], ...] } tareas separadas por rol, un panel cada uno
     { list: [[título, texto], ...] } tareas, en dos columnas parejas
     { steps: [[título, texto], ...] } etapas numeradas, en orden
     { stats: [[número, texto], ...] } datos
     { sequence: "a", ... }          media/a.mp4 con storyboard, layout y final apilados, y dónde empieza cada plano
     { compare: "a", caption }       media/a.mp4 con el layout arriba y el final abajo (se ve con el divisor)
     { video: "a", caption }         video con controles, media/a.mp4 con su póster media/a.jpg
     { clips: ["a", "b"], cols: 2 }  videos en bucle y mudos
     { images: ["a", "b"], cols: 2 } imágenes media/a.jpg */
window.SITE = {
  name: "Sebastián Camalli",
  role: "Layout & Technical Artist",
  intro: { en: "From storyboard to shot, and from shot to engine", es: "Del storyboard al plano, y del plano al motor" },
  hero: "portada-nevatars",
  available: { en: "Available for work · Remote or on-site · Open to relocate · EU citizen", es: "Disponible · Remoto o presencial · Puedo mudarme · Ciudadanía europea" },
  heroSeal: { image: "sello-venecia", alt: { en: "Official Selection, Venice Immersive 2026", es: "Selección Oficial, Venice Immersive 2026" } },
  heroCredit: { en: "Nevatars, 3dar · Layout and Technical Art", es: "Nevatars, 3dar · Layout y Technical Art" },
  photo: "foto",
  reel: "",
  email: "scamalli@hotmail.com",
  links: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/sebacamalli/" },
  ],
  cv: { en: "cv/CV_Sebastian_Camalli_EN.pdf", es: "cv/CV_Sebastian_Camalli_ES.pdf" },

  projects: [
    {
      slug: "nevatars", title: "Nevatars",
      line: { en: "Mixed reality animated film", es: "Película animada de realidad mixta" },
      card: { en: "Mixed reality film directed by Andy Serkis and Josh Nelson Youssef, made with Google. Official Selection, Venice Immersive 2026.", es: "Película de realidad mixta dirigida por Andy Serkis y Josh Nelson Youssef, hecha con Google. Selección Oficial, Venice Immersive 2026." },
      mine: { en: "I did the full layout of two of its sequences.", es: "Hice el layout completo de dos de las secuencias." },
      stages: { video: "nev-etapas", board: 1106 / 1440 },
      /* la misma película, en la sección Technical Art */
      tech: { cover: "nev-tecnico", tools: ["maya", "unity"], card: { en: "Scenes prepared for the animation team, and characters, props and hand-painted animation integrated in Unity.", es: "Preparación de escenas para el equipo de animación, e integración en Unity de personajes, objetos y animación pintada a mano." } },
      facts: [[{ en: "Role", es: "Rol" }, "Layout Artist, Technical Artist"], [{ en: "Studio", es: "Estudio" }, "3dar"], [{ en: "Platform", es: "Plataforma" }, "Android XR / Xreal Aura"], [{ en: "Year", es: "Año" }, "2025 – 2026"]],
      tools: ["maya", "unity", "github"],
      text: {
        en: ["A 31-minute film directed by Andy Serkis and Josh Nelson Youssef, produced by The Imaginarium and Boona with Google. 3dar made the visuals, the animation and the real-time experience. Official Selection, Venice Immersive 2026.",
             "I had two roles. As a Layout Artist I did the layout of sequences 180 and 220 in full, from storyboard to 3D shot: cameras and scene setup. For 180 I also did the environment blocking. As a Technical Artist I worked across most of the film, preparing scenes for the animation team and integrating characters, props and hand-painted animation in Unity."],
        es: ["Una película de 31 minutos dirigida por Andy Serkis y Josh Nelson Youssef, producida por The Imaginarium y Boona con Google. 3dar hizo los visuales, la animación y la experiencia en tiempo real. Selección Oficial, Venice Immersive 2026.",
             "Tuve dos roles. Como Layout Artist hice el layout completo de las secuencias 180 y 220, del storyboard al plano en 3D: cámaras y armado de las escenas. En la 180 también construí el escenario. Como Technical Artist trabajé en casi toda la película: preparé escenas para el equipo de animación e integré en Unity los personajes, los objetos y la animación pintada a mano."],
      },
      link: { label: { en: "Nevatars at 3dar.com", es: "Nevatars en 3dar.com" }, url: "https://www.3dar.com/p/nevatars" },
      blocks: [
        { title: { en: "Sequence 180, from storyboard to final", es: "Secuencia 180, del storyboard al final" }, note: { en: "The whole sequence in its three stages, playing in sync. Drag over the image to compare my layout with the finished shot", es: "La secuencia completa en sus tres etapas, sincronizadas. Arrastrá sobre la imagen para comparar mi layout con el plano terminado" } },
        { sequence: "sq180", board: 1106 / 1440, end: 47.7083, shots: [["SH010", 0], ["SH020", 1.8333], ["SH030", 14.0833], ["SH040", 17.375], ["SH050", 21.9583], ["SH060", 24.875], ["SH070", 38.5833], ["SH080", 42.9583], ["SH090", 45.0833]],
          boards: [0,1.83,3.71,5.08,6.6,7.85,8.82,9.77,11.33,14.08,16.05,17.38,18.97,20.33,21.96,23.4,24.88,26.02,27.17,28.08,29.58,31.5,34.15,35.92,36.67,37.55,38.58,39.58,42.96,45.04],
          caption: { en: "Some shots kept evolving afterwards, as animation, lighting and set design moved forward.", es: "Algunos planos siguieron evolucionando después, a medida que avanzaron la animación, la iluminación y los escenarios." },
          credit: { en: "Storyboards: Fernando Baldo, Erica Villar, Ulises Diaz Lopez and Martin Santos.", es: "Storyboards: Fernando Baldo, Erica Villar, Ulises Diaz Lopez y Martin Santos." } },
        { title: { en: "What I did", es: "Qué hice" } },
        { roles: [
          ["Layout Artist", [
            [{ en: "Environment blocking", es: "Construcción del escenario" }, { en: "For sequence 180, building the set with simple volumes to define scale, path and composition.", es: "En la secuencia 180, volúmenes simples para definir escala, recorrido y composición." }],
            [{ en: "Cameras and shots", es: "Cámaras y planos" }, { en: "Camera placement and movement, framing, timing and character blocking in Maya, starting from the storyboards.", es: "Posición y movimiento de cámara, encuadre, ritmo y ubicación de los personajes en Maya, a partir de los storyboards." }],
          ]],
          ["Technical Artist", [
            [{ en: "Scene prep for animation", es: "Preparación de escenas para animación" }, { en: "In several sequences I set up the scenes with referenced environment, characters and props before they went to the animators, also when the layout was by another artist.", es: "En varias secuencias armé las escenas con escenario, personajes y objetos referenciados antes de que pasaran al equipo de animación, también cuando el layout era de otro artista." }],
            [{ en: "Cleanup to a shared standard", es: "Limpieza bajo un mismo criterio" }, { en: "I cleaned up scenes from many sequences to follow the project's technical guide, so animators received all of them prepared the same way.", es: "Limpié escenas de muchas secuencias según la guía técnica del proyecto, para que al equipo de animación le llegaran todas preparadas de la misma forma." }],
            [{ en: "Unity integration", es: "Integración en Unity" }, { en: "Importing characters, props and hand-painted animation, and assembling them in the sequence timelines.", es: "Importación de personajes, objetos y animación pintada a mano, y armado en las líneas de tiempo de cada secuencia." }],
            [{ en: "Animation fixes", es: "Corrección de animaciones" }, { en: "Finding and correcting problems that showed up in the engine, going back to Maya when needed.", es: "Detección y corrección de los problemas que aparecían en el motor, volviendo a Maya cuando hacía falta." }],
          ]],
        ] },
        { title: { en: "Sequence 220", es: "Secuencia 220" }, note: { en: "I did the layout of the whole sequence. These are two of the shots that changed the least on the way to the final", es: "Hice el layout de toda la secuencia. Estos son dos de los planos que menos cambiaron hasta el final" } },
        { compare: "nev-sh020", caption: { en: "Shot 020", es: "Plano 020" } },
        { compare: "nev-goggles", caption: { en: "Shot 040", es: "Plano 040" } },
        { title: { en: "Trailer", es: "Tráiler" } },
        { video: "nev-trailer", caption: { en: "Official trailer, by 3dar and The Imaginarium.", es: "Tráiler oficial, de 3dar y The Imaginarium." } },
      ],
    },
    {
      slug: "video-to-animation", title: "Mocap Tool", cover: "mocap-cover",
      line: { en: "Motion capture from ordinary video", es: "Captura de movimiento a partir de un video" },
      card: { en: "Turns ordinary video into editable 3D animation in Maya, with no suit and no studio.", es: "Convierte un video común en animación 3D editable en Maya, sin traje ni estudio." },
      facts: [[{ en: "Role", es: "Rol" }, { en: "R&D, co-developer", es: "I+D, co-desarrollador" }], [{ en: "Studio", es: "Estudio" }, "3dar"], [{ en: "Type", es: "Tipo" }, { en: "Internal R&D prototype", es: "Prototipo interno de I+D" }], [{ en: "Year", es: "Año" }, "2026"]],
      tools: ["maya", "python", "claude", "github", "unity"],
      text: {
        en: ["An internal tool that reads a person's movement from a video and transfers it to a 3D character, so an animator can keep working on it in Maya. It works even with low-quality footage.",
             "I developed it in collaboration with another member of the 3dar team, with AI assistance: researching, prototyping and testing in short rounds until it worked on the studio's character rigs."],
        es: ["Una herramienta interna que lee el movimiento de una persona en un video y lo pasa a un personaje 3D, para que quien anima lo siga trabajando en Maya. Funciona incluso con videos de baja calidad.",
             "La desarrollé en forma colaborativa junto a otra integrante del equipo de 3dar, con asistencia de IA: investigando, prototipando y probando en rondas cortas hasta que funcionó sobre los rigs de personajes del estudio."],
      },
      blocks: [
        { video: "mocap-paso-a-paso", caption: { en: "The whole process step by step, from the reference video to Unity.", es: "El proceso completo paso a paso, del video de referencia a Unity." } },
        { title: { en: "How it works", es: "Cómo funciona" }, note: { en: "The same moment of the dance at every stage, and what each one solves", es: "El mismo momento del baile en cada etapa, y qué resuelve cada una" } },
        { steps: [
          ["Video", { en: "A phone clip can arrive rotated, with an uneven frame rate or with the framing moved in an editor. This stage turns it into a clean master, so everything that follows reads exactly the same frames. The artist only marks where the take starts and ends.", es: "Un video de celular puede llegar girado, con una velocidad de cuadros irregular o con el encuadre movido en un editor. Esta etapa lo convierte en una copia maestra prolija, para que todo lo que sigue lea exactamente los mismos cuadros. Quien anima solo marca dónde empieza y dónde termina la toma." }, "mocap-etapa-video"],
          [{ en: "Person tracking", es: "Seguimiento" }, { en: "In every frame it locates 26 points of the body. They include heels and toes, which help to know later when a foot is really on the floor. It keeps following the same person when others are in the shot, and suggests the range where the whole body is visible.", es: "En cada cuadro ubica 26 puntos del cuerpo. Entre ellos están los talones y los dedos de los pies, que ayudan a saber después cuándo un pie está de verdad en el piso. Sigue a la misma persona aunque haya otras en la toma y propone el tramo en el que se ve el cuerpo entero." }, "mocap-etapa-seguimiento"],
          [{ en: "3D pose", es: "Pose 3D" }, { en: "A single camera doesn't record depth, so an AI model estimates it from the movement of the body. The tool also works out the lens and which way is up, because with the wrong lens the character ends up leaning. The result is a neutral skeleton, not tied to any character.", es: "Una sola cámara no registra la profundidad, así que un modelo de IA la estima a partir del movimiento del cuerpo. La herramienta también calcula el lente y hacia dónde queda arriba, porque con el lente equivocado el personaje sale inclinado. El resultado es un esqueleto neutro, que no depende de ningún personaje." }, "mocap-etapa-pose"],
          [{ en: "Cleanup", es: "Limpieza" }, { en: "The raw motion trembles and the feet slide. Here the planted feet are locked to the floor and the path is checked against the video. The filtering depends on the action, since a fight can't be smoothed like a walk. The rest is adjusted by eye, comparing with the reference.", es: "El movimiento en crudo tiembla y los pies patinan. Acá se fijan al piso los pies apoyados y se corrige el recorrido comparándolo con el video. El filtrado depende de la acción, porque una pelea no se puede suavizar como una caminata. El resto se ajusta a ojo, mirando la referencia." }, "mocap-etapa-limpieza"],
          ["Maya", { en: "A profile for each character says which control follows each part of the skeleton, so the keys land on the controls the animator already uses and not on the bones. If an arm goes into the body, it is pushed out using the character's own geometry. Those corrections stay on separate layers.", es: "Un perfil por personaje indica qué control sigue a cada parte del esqueleto. Así la animación queda en los controles que ya usa quien anima, y no en los huesos. Si un brazo se mete en el cuerpo, se lo empuja hacia afuera según la geometría del propio personaje. Esas correcciones quedan en capas aparte." }, "mocap-etapa-maya"],
          ["Unity", { en: "The character comes out as an FBX, with the export settings each project needs. A review scene in Unity plays the takes next to their reference video, to check timing and poses before using them in other scenes.", es: "El personaje sale en FBX, con los ajustes de exportación que necesita cada proyecto. Una escena de revisión en Unity reproduce las tomas al lado de su video de referencia, para controlar tiempos y poses antes de llevarlas a otras escenas." }, "mocap-etapa-unity"],
        ] },
        { title: { en: "Limits", es: "Límites" }, note: { en: "Tracking gets confused when two people overlap, small hands and faces lose detail, and a moving camera makes it harder to know how far the person really travelled", es: "El seguimiento se confunde cuando dos personas se tapan, las manos y las caras chicas pierden detalle, y con la cámara en movimiento es más difícil saber cuánto se desplazó la persona" } },
      ],
    },
    {
      slug: "cute-animal-rescue", title: "Cute Animal Rescue", cover: "car-fx",
      line: { en: "Game for Meta Horizon Worlds", es: "Juego para Meta Horizon Worlds" },
      card: { en: "Animation, character rigs and real-time FX for a cozy VR game.", es: "Animación, rigs de personajes y FX en tiempo real para un juego de VR." },
      facts: [[{ en: "Role", es: "Rol" }, "VFX & Animation Specialist"], [{ en: "Studio", es: "Estudio" }, "3dar"], [{ en: "Platform", es: "Plataforma" }, "Meta Horizon Worlds"], [{ en: "Year", es: "Año" }, "2025"]],
      tools: ["maya", "unity", "popcornfx", "horizon"],
      text: {
        en: ["A shared world for VR and mobile where players look after a forest: they get rescue alerts, find hurt or lost baby animals and nurse them back to health.",
             "Each animal has two or three minigames, one for each need the player has to solve. My work was about bringing the world to life: I made character rigs, animations and real-time FX."],
        es: ["Un mundo compartido para VR y celular en el que hay que cuidar un bosque: llegan alertas de rescate, se buscan crías lastimadas o perdidas y se las cura.",
             "Cada animal tiene dos o tres minijuegos, uno por cada necesidad que hay que resolver. Mi trabajo consistió en darle vida al mundo: hice rigs de personajes, animaciones y FX en tiempo real."],
      },
      link: { label: { en: "Play it in Horizon Worlds", es: "Jugalo en Horizon Worlds" }, url: "https://horizon.meta.com/world/756646737403969/" },
      blocks: [
        { video: "car-trailer", caption: { en: "Game trailer.", es: "Tráiler del juego." } },
        { title: { en: "What I did", es: "Qué hice" } },
        { list: [
          [{ en: "Animation", es: "Animación" }, { en: "Beyond the idles, mood changes that show what each animal needs, reactions during the minigame and a final one that tells the player the need was met.", es: "Además de las animaciones de reposo, cambios de ánimo que muestran qué necesita cada animal, reacciones durante el minijuego y una final que avisa que la necesidad quedó resuelta." }],
          [{ en: "Rigging", es: "Rigging" }, { en: "Rigs for several of the characters. The models were heavily optimized for VR, so the challenge was getting expression out of very limited geometry.", es: "Rigs de varios de los personajes. Los modelos estaban muy optimizados para VR, así que el desafío fue lograr expresión con una geometría muy limitada." }],
          [{ en: "FX for the minigames", es: "FX para los minijuegos" }, { en: "PopcornFX effects that make each action and its result easier to read, such as the completed quest stars.", es: "Efectos en PopcornFX para que cada acción y su resultado se lean más claro, como las estrellas de misión completa." }],
          [{ en: "FX for the world", es: "FX para el mundo" }, { en: "Ambient effects that bring more life to the environment.", es: "Efectos de ambiente que le suman vida al entorno." }],
        ] },
        { title: { en: "Characters", es: "Personajes" } },
        { clips: ["car-bat", "car-turtle", "car-monkey", "car-grandma"], cols: 4 },
        { title: { en: "In the game", es: "En el juego" } },
        { clips: ["car-capybara", "car-fx"], cols: 2 },
      ],
    },
    {
      slug: "zaku", title: "Mobile Suit Gundam", cover: "zaku-cover",
      line: { en: "MS-06F Zaku II for a video game cinematic", es: "MS-06F Zaku II para una cinemática de videojuego" },
      card: { en: "MS-06F Zaku II modelled for a video game cinematic at Waypoint, later textured and rigged.", es: "MS-06F Zaku II modelado para una cinemática de videojuego en Waypoint, después con texturas y rig." },
      facts: [[{ en: "Role", es: "Rol" }, "3D Artist"], [{ en: "Studio", es: "Estudio" }, "Waypoint"], [{ en: "Project", es: "Proyecto" }, { en: "Video game cinematic", es: "Cinemática de videojuego" }], [{ en: "Year", es: "Año" }, "2023"]],
      tools: ["maya", "substance", "arnold", "fusion"],
      text: {
        en: ["Hard-surface model of the MS-06F Zaku II for a Mobile Suit Gundam cinematic made in Unreal Engine, for the studio Waypoint. My work there covered the high-poly model, the low-poly retopology, the UVs and the texture baking.",
             "To present it better, I later went on to texture it and rig it, leaving it ready to animate and bring into an engine."],
        es: ["Modelo de superficies duras del MS-06F Zaku II para una cinemática de Mobile Suit Gundam hecha en Unreal Engine, para el estudio Waypoint. Ahí hice el modelo en alta resolución, la retopología en baja, los UVs y el bakeo de texturas.",
             "Para presentarlo mejor, después seguí con el texturizado y el rig, y lo dejé listo para animar e implementar en un motor."],
      },
      link: { label: { en: "Full post on ArtStation", es: "Publicación completa en ArtStation" }, url: "https://www.artstation.com/artwork/P4GaoL" },
      blocks: [
        { video: "zaku-rig", caption: { en: "Rig demo: body, IK and FK limbs, skirt, hoses, armor, hands and head.", es: "Demostración del rig: cuerpo, brazos y piernas en IK y FK, falda, mangueras, armadura, manos y cabeza." } },
        { clips: ["zaku-turntable"], cols: 1 },
        { stats: [["435,596", { en: "triangles", es: "triángulos" }], ["15", { en: "UDIM tiles at 4K", es: "UDIM de 4K" }], ["288", { en: "joints", es: "articulaciones" }], ["93", { en: "rig controls", es: "controles de rig" }]] },
        { title: { en: "Poses", es: "Poses" } },
        { images: ["zaku-front", "zaku-side"], cols: 2 },
        { images: ["zaku-pose"], cols: 1 },
        { title: { en: "Breakdown", es: "Desglose" } },
        { images: ["zaku-sheet"], cols: 1 },
        { images: ["zaku-breakdown", "zaku-uv"], cols: 2 },
      ],
    },
    {
      slug: "fauno-rig", title: "Fauno", cover: "fauno-cover",
      line: { en: "Facial rig", es: "Rig facial" },
      card: { en: "Facial rig in Maya, with a control panel for eyelids, eyebrows and mouth.", es: "Rig facial en Maya, con un panel de controles para párpados, cejas y boca." },
      facts: [[{ en: "Role", es: "Rol" }, "Rigger"], [{ en: "Model", es: "Modelo" }, "Julieta Spoleti"], [{ en: "Type", es: "Tipo" }, { en: "Personal project", es: "Proyecto personal" }], [{ en: "Year", es: "Año" }, "2022"]],
      tools: ["maya"],
      text: {
        en: ["Facial rig for a faun character, a personal project. The model is by Julieta Spoleti.", "Blend shapes drive the expressions, with correctives for the jaw, and everything is handled from a panel next to the face."],
        es: ["Rig facial para un fauno, un proyecto personal. El modelo es de Julieta Spoleti.", "Las expresiones funcionan con blend shapes, con correctivos para la mandíbula, y todo se maneja desde un panel al lado de la cara."],
      },
      link: { label: { en: "Post on ArtStation", es: "Publicación en ArtStation" }, url: "https://www.artstation.com/artwork/EvqPPN" },
      blocks: [
        { video: "fauno-rig" },
        { list: [
          [{ en: "Eyes", es: "Ojos" }, { en: "Aim control for both eyes, plus one control for each eye.", es: "Control de mirada para los dos ojos y un control para cada uno." }],
          [{ en: "Jaw", es: "Mandíbula" }, { en: "Rotation and side movement, with corrective shapes.", es: "Rotación y movimiento lateral, con formas correctivas." }],
          [{ en: "Eyelids and eyebrows", es: "Párpados y cejas" }, { en: "Separate controls for left and right.", es: "Controles separados para izquierda y derecha." }],
          [{ en: "Mouth", es: "Boca" }, { en: "One control for the whole mouth and one for each corner.", es: "Un control para toda la boca y uno para cada comisura." }],
        ] },
      ],
    },
    {
      slug: "isetta-rig", title: "Isetta", cover: "isetta-cover",
      line: { en: "Vehicle rig", es: "Rig de vehículo" },
      card: { en: "Vehicle rig in Maya, with steering, wheels, mirrors and working lights.", es: "Rig de vehículo en Maya, con dirección, ruedas, espejos y luces que funcionan." },
      facts: [[{ en: "Role", es: "Rol" }, { en: "Modelling, texturing, rigging", es: "Modelado, texturas, rigging" }], [{ en: "Vehicle", es: "Vehículo" }, "BMW Isetta 300"], [{ en: "Type", es: "Tipo" }, { en: "Personal project", es: "Proyecto personal" }], [{ en: "Year", es: "Año" }, "2022"]],
      tools: ["maya", "arnold", "substance", "marmoset"],
      text: {
        en: ["Rig for a BMW Isetta 300, a personal project. I also modelled and textured the car.", "Wheel rotation and every light are handled from attributes on the body control, so the animator does not have to look for them across the scene."],
        es: ["Rig de una BMW Isetta 300, un proyecto personal. El modelado y las texturas también son míos.", "La rotación de las ruedas y todas las luces se manejan con atributos del control del cuerpo, así no hay que buscarlas por la escena."],
      },
      link: { label: { en: "Post on ArtStation", es: "Publicación en ArtStation" }, url: "https://www.artstation.com/artwork/8bW3Ax" },
      blocks: [
        { video: "isetta-rig" },
        { list: [
          [{ en: "Steering and wheels", es: "Dirección y ruedas" }, { en: "Steering control, plus a control on each front wheel.", es: "Control de dirección y un control en cada rueda delantera." }],
          [{ en: "Body and chassis", es: "Cuerpo y chasis" }, { en: "Separate controls to give the car weight.", es: "Controles separados para darle peso al auto." }],
          [{ en: "Mirrors", es: "Espejos" }, { en: "One control for each side.", es: "Un control por lado." }],
          [{ en: "Lights", es: "Luces" }, { en: "Headlights, brake lights and turn signals, switched one by one.", es: "Luces delanteras, de freno y de giro, que se prenden por separado." }],
        ] },
        { title: { en: "Modelling and textures", es: "Modelado y texturas" }, note: { en: "The car before the rig, from the first curves to the final textures", es: "El auto antes del rig, desde las primeras curvas hasta las texturas finales" } },
        { video: "isetta-turntable", caption: { en: "Clay, high and low poly wireframe, UV checker and textures.", es: "Modelo sin texturas, malla en alta y en baja resolución, control de UVs y texturas." } },
        { images: ["isetta-curvas-lateral", "isetta-nurbs-lateral"], cols: 2, caption: { en: "First curves and NURBS surfaces.", es: "Primeras curvas y superficies NURBS." } },
        { images: ["isetta-wire-cuerpo", "isetta-wire-rueda"], cols: 2, caption: { en: "Polygon wireframe: full car and wheels.", es: "Malla poligonal: auto completo y ruedas." } },
        { images: ["isetta-conjunto", "isetta-render-3"], cols: 2, caption: { en: "Body with accessories, and final textures.", es: "Carrocería con accesorios y texturas finales." } },
      ],
    },
  ],

  /* También trabajé en: otros mundos de 3dar para Meta Horizon Worlds y proyectos personales. */
  more: [
    { slug: "fauno-rig" }, // los que tienen página propia toman los datos de "projects"
    { slug: "isetta-rig" },
    { title: "Cosmic Theater", image: "w-cosmic", role: "FX Artist", url: "https://www.3dar.com/p/cosmic-theater",
      text: { en: "Neon sci-fi cinema in Venues, Meta's space for live events. I made real-time FX, imported and built 3D assets inside Horizon Worlds, and animated in Unity.", es: "Cine de ciencia ficción y neón en Venues, el espacio de Meta para eventos en vivo. Hice FX en tiempo real, importé y armé elementos 3D dentro de Horizon Worlds, y animé en Unity." }, tools: ["horizon", "popcornfx", "unity"] },
    { title: "Whisper Island", image: "w-whisper", role: "FX & Technical Artist",
      text: { en: "Fantasy island. I imported, updated and built 3D assets inside Horizon Worlds, made the effects in PopcornFX and some of the animations.", es: "Isla de fantasía. Importé, actualicé y armé elementos 3D dentro de Horizon Worlds, hice los efectos en PopcornFX y algunas animaciones." }, tools: ["horizon", "popcornfx", "unity"] },
  ],

  about: {
    en: ["I'm a layout and technical artist. I like the moment when a drawing becomes a space: deciding where the camera goes, what the shot shows and how the scene moves.",
         "I came to 3D from architecture, and that way of reading space and composition still shapes my work. For the last three years I worked at 3dar on real-time productions for Google and Meta, going from layout to animation, effects, engine integration and pipeline tools.",
         "Knowing the stages before and after mine helps me hand over scenes that are clear for the next person and catch problems early."],
    es: ["Soy layout y technical artist. Me gusta el momento en que un dibujo se vuelve un espacio: decidir dónde va la cámara, qué muestra el plano y cómo se mueve la escena.",
         "Llegué al 3D desde la arquitectura, y esa manera de leer el espacio y la composición sigue en mi trabajo. Los últimos tres años trabajé en 3dar en producciones en tiempo real para Google y Meta, pasando del layout a la animación, los efectos, la integración en el motor y las herramientas de pipeline.",
         "Conocer las etapas anteriores y posteriores a la mía me ayuda a entregar escenas claras para quien sigue y a detectar problemas a tiempo."],
  },

  skills: [
    [{ en: "Layout and camera", es: "Layout y cámara" }, { en: "Shots, staging and timing in Maya, from storyboard or animatic.", es: "Planos, puesta en escena y ritmo en Maya, a partir de storyboard o animatic." }],
    [{ en: "Scene preparation", es: "Preparación de escenas" }, { en: "Clean, organized Maya scenes, ready for the animation team.", es: "Escenas de Maya limpias y ordenadas, listas para el equipo de animación." }],
    [{ en: "Engine integration", es: "Integración en el motor" }, { en: "Characters, props, animation and assets, assembled in the timelines of each sequence inside the engine.", es: "Personajes, objetos, animaciones y otros recursos, armados en las líneas de tiempo de cada secuencia dentro del motor." }],
    [{ en: "Animation and rigging", es: "Animación y rigging" }, { en: "Characters, creatures and props for real time.", es: "Personajes, criaturas y objetos para tiempo real." }],
    [{ en: "Real-time FX", es: "FX en tiempo real" }, { en: "FX optimized to run in real time, for VR worlds and games.", es: "FX optimizados para correr en tiempo real, para mundos de VR y juegos." }],
    [{ en: "AI-assisted tools", es: "Herramientas con IA" }, { en: "Research, prototyping and testing of tools for artists.", es: "Investigación, prototipado y prueba de herramientas para artistas." }],
  ],
  toolsOften: ["maya", "unity", "horizon", "popcornfx", "github", "claude"],
  toolsSometimes: ["unreal", "houdini", "substance", "marmoset", "arnold", "nuke", "fusion", "aftereffects", "premiere", "photoshop", "python"],
  languages: [[{ en: "Spanish", es: "Español" }, { en: "Native", es: "Nativo" }], [{ en: "English", es: "Inglés" }, { en: "Technical", es: "Técnico" }], [{ en: "German", es: "Alemán" }, { en: "Basic", es: "Básico" }]],

  experience: [
    { when: { en: "Dec 2023 – Dec 2026", es: "Dic 2023 – dic 2026" }, where: "3dar", meta: { en: "Full-time, Buenos Aires", es: "Tiempo completo, Buenos Aires" },
      text: { en: "Real-time productions for Google and Meta: a mixed reality film, VR worlds and games, and in-house tools.", es: "Producciones en tiempo real para Google y Meta: una película de realidad mixta, mundos y juegos de VR, y herramientas internas." },
      /* los puestos dentro de la misma empresa, el último primero */
      path: [
        { role: "Layout & Technical Artist", when: { en: "Nov 2025 – Dec 2026", es: "Nov 2025 – dic 2026" }, parts: [
          { title: "Nevatars", role: "Layout Artist, Technical Artist", slug: "nevatars", items: { en: ["Full layout of two sequences in Maya, with environment blocking for one of them", "Scene setup with references, also for sequences laid out by other artists", "Import of characters, props and hand-painted animation, and timeline assembly in Unity", "Animation fixes between Maya and the engine"], es: ["Layout completo de dos secuencias en Maya, con la construcción del escenario en una de ellas", "Armado de escenas con referencias, también en secuencias con layout de otros artistas", "Importación de personajes, objetos y animación pintada a mano, y armado de líneas de tiempo en Unity", "Corrección de animaciones entre Maya y el motor"] } },
          { title: "Mocap Tool", role: { en: "R&D, co-developer", es: "I+D, co-desarrollador" }, slug: "video-to-animation", items: { en: ["Research and development of a video to 3D animation pipeline, with AI assistance", "Transfer of the motion to character rigs in Maya and export to Unity"], es: ["Investigación y desarrollo de un flujo de trabajo de video a animación 3D, con asistencia de IA", "Paso del movimiento a rigs de personajes en Maya y exportación a Unity"] } },
        ] },
        { role: "FX & Technical Artist", when: { en: "Dec 2023 – Nov 2025", es: "Dic 2023 – nov 2025" }, parts: [
          { title: "Cute Animal Rescue", role: "VFX & Animation Specialist", slug: "cute-animal-rescue", items: { en: ["Character and prop animation", "Rigs for several of the characters", "Real-time FX in PopcornFX"], es: ["Animación de personajes y objetos", "Rigs de varios de los personajes", "FX en tiempo real en PopcornFX"] } },
          { title: "Cosmic Theater, Whisper Island", role: "FX Artist, FX & Technical Artist", items: { en: ["Import, update and creation of 3D assets inside Horizon Worlds", "Real-time FX in PopcornFX", "Animation in Unity"], es: ["Importación, actualización y creación de elementos 3D dentro de Horizon Worlds", "FX en tiempo real en PopcornFX", "Animación en Unity"] } },
        ] },
      ] },
    { when: { en: "May – Jul 2023", es: "May – jul 2023" }, where: "Waypoint", meta: { en: "Freelance, remote (Los Angeles)", es: "Freelance, remoto (Los Ángeles)" },
      text: { en: "Hard-surface mech character for a cinematic made in Unreal Engine.", es: "Personaje mecha de superficies duras para una cinemática hecha en Unreal Engine." },
      path: [{ role: "3D Artist", parts: [{ title: "Mobile Suit Gundam", role: "3D Artist", slug: "zaku", items: { en: ["High-poly model", "Low-poly retopology", "UVs and texture baking"], es: ["Modelo en alta resolución", "Retopología en baja resolución", "UVs y bakeo de texturas"] } }] }] },
  ],
  education: [
    { when: { en: "2021 – 2025, coursework", es: "2021 – 2025, cursada" }, role: { en: "3D Animation and Visual Effects (university technical degree)", es: "Tecnicatura Universitaria en Animación 3D y Efectos Visuales" }, where: { en: "National University of San Martín (UNSAM)", es: "Universidad Nacional de San Martín (UNSAM)" } },
    { when: { en: "2014 – 2018, not completed", es: "2014 – 2018, sin finalizar" }, role: { en: "Architecture", es: "Arquitectura" }, where: { en: "University of Buenos Aires (UBA)", es: "Universidad de Buenos Aires (UBA)" } },
  ],

  contact: {
    title: { en: "Let's plan the next shot", es: "Pensemos el próximo plano" },
    facts: [
      [{ en: "Based in", es: "Dónde estoy" }, { en: "Buenos Aires, Argentina (GMT-3). Open to relocate (EU citizenship).", es: "Buenos Aires, Argentina (GMT-3). Con disponibilidad para mudarme (ciudadanía europea)." }],
      [{ en: "Available for", es: "Disponible para" }, { en: "Freelance, contract or full-time. On-site, hybrid or remote.", es: "Freelance, por contrato o tiempo completo. Presencial, híbrido o remoto." }],
    ],
  },

  /* clave: [nombre, archivo en media/icons/, "mono" si es de un solo color y sigue al texto] */
  tools: {
    maya: ["Maya", "maya.png"], unity: ["Unity", "unity.svg", "mono"], unreal: ["Unreal Engine", "unreal.png", "mono"], horizon: ["Horizon Worlds", "meta.svg"], popcornfx: ["PopcornFX", "popcornfx.png", "mono"],
    github: ["GitHub", "github.svg", "mono"], claude: ["Claude Code", "claude.svg"], python: ["Python", "python.svg"], houdini: ["Houdini", "houdini.svg"],
    substance: ["Substance Painter", "substance.svg"], marmoset: ["Marmoset Toolbag", "marmoset.png"], arnold: ["Arnold", "arnold.png"], nuke: ["Nuke", "nuke.png"],
    fusion: ["Fusion", "fusion.png"], aftereffects: ["After Effects", "aftereffects.png"], premiere: ["Premiere", "premiere.png"], photoshop: ["Photoshop", "photoshop.png"],
  },
};
