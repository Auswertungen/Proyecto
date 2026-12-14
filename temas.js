// Temario oficial exclusivo de Física I - Bachillerato UNAM
const physicsData = {
  "title": "Física I — Bachillerato UNAM",
  "description": "Contenido completo del programa de Física I (CCH / ENP UNAM): Introducción a la Física, Mecánica de la Partícula y Energía.",
  "modules": [
    {
      "id": "fis1-u1",
      "title": "Unidad 1: Introducción a la Física",
      "subtitle": "Metodología científica, sistemas físicos, medición y vectores",
      "topics": [
        {
          "id": "fis1-u1-t1",
          "title": "1.1 Importancia de la Física y Metodología Experimental",
          "theory": "La Física es la ciencia natural que estudia las propiedades fundamentales de la materia, la energía, el espacio y el tiempo, así como las interacciones entre ellos.\n\n• Ramas de la Física Clásica: Mecánica, Termodinámica, Acústica, Óptica y Electromagnetismo.\n• Ramas de la Física Moderna: Relatividad, Mecánica Cuántica, Física Atómica y Nuclear.\n• Relación Teoría-Experimento: El conocimiento físico se construye mediante la observación sistemática, el planteamiento de hipótesis, la experimentación controlada, el análisis de gráficas y la modelización matemática.\n• Sistema Físico: Porción del universo que se aísla para su estudio, caracterizada por variables (independiente y dependiente), parámetros y constantes físicas (ej. g ≈ 9.81 m/s², c ≈ 3 × 10⁸ m/s).",
          "infographic": {
            "src": "watermarked_img_6508031890753647050.jpeg",
            "alt": "Infografía 1.1 Importancia de la Física y Metodología Experimental",
            "caption": "Infografía — 1.1 Importancia de la Física y Metodología Experimental"
          },
          "tableHeaders": ["Elemento Metodológico", "Descripción en el Estudio de la Física"],
          "table": [
            {
              "col1": "Variable Independiente",
              "col2": "Magnitud que el experimentador modifica o controla deliberadamente (ej. tiempo t)."
            },
            {
              "col1": "Variable Dependiente",
              "col2": "Magnitud cuyo valor cambia en respuesta a la variable independiente (ej. posición x)."
            },
            {
              "col1": "Hipótesis",
              "col2": "Suposición fundamentada que establece una relación verificable entre variables."
            },
            {
              "col1": "Modelo Matemático",
              "col2": "Ecuación o función que sintetiza el comportamiento cuantitativo de un fenómeno."
            }
          ],
          "example": {
            "problem": "En un experimento para determinar cómo influye la longitud de un péndulo simple en su periodo de oscilación (manteniendo constante la masa y el ángulo inicial), identifica las variables y parámetros.",
            "steps": [
              "1. Variable independiente: Longitud del hilo (L), ya que es el factor que se varía intencionalmente.",
              "2. Variable dependiente: Periodo de oscilación (T), que se mide para cada longitud.",
              "3. Parámetros controlados: Masa de la esfera (m) y amplitud angular (θ₀), que se mantienen fijos.",
              "4. Constante física involucrada: Aceleración de la gravedad local (g ≈ 9.81 m/s²)."
            ]
          },
          "exercises": [
            {
              "question": "¿Cuál es la diferencia principal entre una ley física y una teoría científica?",
              "answer": "La ley describe de forma concisa y matemática qué ocurre en un fenómeno bajo ciertas condiciones; la teoría explica el porqué y el mecanismo profundo detrás de un conjunto amplio de fenómenos."
            },
            {
              "question": "Si se mide la temperatura del agua cada minuto mientras se calienta con una parrilla constante, ¿cuál es la variable dependiente?",
              "answer": "La temperatura del agua (depende del tiempo transcurrido)."
            },
            {
              "question": "¿A qué rama de la Física clásica pertenece el estudio del movimiento de los cuerpos y las fuerzas que lo producen?",
              "answer": "A la Mecánica."
            },
            {
              "question": "¿Cuál es la rama de la Física clásica que estudia el calor, la temperatura y la transferencia de energía térmica?",
              "answer": "La Termodinámica."
            },
            {
              "question": "¿Qué rama de la Física clásica se encarga del estudio de las ondas sonoras y su propagación?",
              "answer": "La Acústica."
            },
            {
              "question": "¿Qué rama de la Física clásica estudia el comportamiento de la luz, la reflexión, la refracción y los instrumentos ópticos?",
              "answer": "La Óptica."
            },
            {
              "question": "¿A qué rama pertenece el análisis de cargas eléctricas, campos magnéticos y ondas electromagnéticas?",
              "answer": "Al Electromagnetismo."
            },
            {
              "question": "Menciona dos ramas de la Física moderna que surgieron principalmente en el siglo XX.",
              "answer": "Mecánica Cuántica y Relatividad (también Física Atómica y Física Nuclear)."
            },
            {
              "question": "¿Qué se entiende por sistema físico en el estudio experimental?",
              "answer": "Es una porción del universo que se aísla mental o experimentalmente para analizar sus interacciones y cambios."
            },
            {
              "question": "En un experimento donde se varía la masa colgante de un resorte para medir su elongación, ¿cuál es la variable independiente?",
              "answer": "La masa colgante (m), porque es la magnitud que modifica el experimentador."
            },
            {
              "question": "En el mismo experimento del resorte y la masa, ¿cuál es la variable dependiente?",
              "answer": "La elongación o estiramiento del resorte (Δx), ya que cambia en respuesta a la masa aplicada."
            },
            {
              "question": "¿Qué función cumplen los parámetros o variables de control durante un experimento?",
              "answer": "Se mantienen constantes para asegurar que los cambios observados en la variable dependiente se deban únicamente a la variable independiente."
            },
            {
              "question": "¿Cuál es el valor aproximado de la aceleración de la gravedad en la superficie terrestre y el de la rapidez de la luz en el vacío?",
              "answer": "g ≈ 9.81 m/s² y c ≈ 3 × 10⁸ m/s."
            },
            {
              "question": "¿Qué es una hipótesis científica en metodología experimental?",
              "answer": "Es una suposición fundamentada y comprobable que propone una relación entre variables antes o durante la experimentación."
            },
            {
              "question": "¿Por qué es importante la experimentación controlada en la Física?",
              "answer": "Porque permite aislar factores, repetir mediciones, reducir errores y verificar si una hipótesis se cumple en condiciones reproducibles."
            },
            {
              "question": "¿Qué papel juegan las gráficas y tablas en el análisis de datos experimentales?",
              "answer": "Organizan las mediciones y permiten visualizar patrones o tendencias entre variables para formular leyes o modelos."
            },
            {
              "question": "¿Qué es un modelo matemático en Física?",
              "answer": "Es una expresión algebraica, ecuación o función que representa y predice cuantitativamente el comportamiento de un fenómeno físico."
            },
            {
              "question": "Si al graficar distancia (d) contra tiempo (t) en un experimento se obtiene una línea recta que pasa por el origen, ¿qué tipo de relación existe entre ambas variables?",
              "answer": "Una relación directamente proporcional (d es proporcional a t)."
            },
            {
              "question": "¿Por qué la observación cotidiana por sí sola no basta para construir modelos físicos confiables?",
              "answer": "Porque puede verse afectada por percepciones subjetivas o factores no controlados; requiere mediciones precisas y pruebas sistemáticas."
            },
            {
              "question": "En una prueba de frenado donde se cambia la velocidad inicial de un auto y se mide la distancia de frenado manteniendo el mismo pavimento y neumáticos, identifica variable independiente, dependiente y control.",
              "answer": "Variable independiente: velocidad inicial; Variable dependiente: distancia de frenado; Variables de control: tipo de pavimento y estado de los neumáticos."
            },
            {
              "question": "¿Cómo se relaciona la teoría con el experimento en el avance de la Física?",
              "answer": "Los experimentos aportan datos que ponen a prueba las teorías, y las teorías orientan nuevos experimentos y predicciones verificables."
            },
            {
              "question": "Si un experimento muestra resultados que contradicen repetidamente una hipótesis, ¿qué debe hacerse según la metodología científica?",
              "answer": "Revisar el procedimiento experimental y modificar, ajustar o rechazar la hipótesis planteada."
            }
          ]
        },
        {
          "id": "fis1-u1-t2",
          "title": "1.2 Magnitudes Físicas, Sistema Internacional (SI) y Notación Científica",
          "theory": "Medir es comparar una magnitud física con otra de la misma especie tomada como patrón o unidad.\n\n• Magnitudes Fundamentales: No se definen en función de otras (longitud, masa, tiempo, temperatura, corriente eléctrica, intensidad luminosa y cantidad de sustancia).\n• Magnitudes Derivadas: Resultan de combinar magnitudes fundamentales (velocidad, aceleración, fuerza, trabajo, potencia, densidad).\n• Notación Científica: Expresión de números muy grandes o muy pequeños en la forma a × 10ⁿ, donde 1 ≤ |a| < 10 y n ∈ ℤ.\n• Conversión de Unidades: Se realiza multiplicando por factores de conversión unitarios equivalentes.",
          "tableHeaders": ["Magnitud Física", "Unidad en el SI (Símbolo)"],
          "table": [
            {
              "col1": "Longitud (fundamental)",
              "col2": "metro (m)"
            },
            {
              "col1": "Masa (fundamental)",
              "col2": "kilogramo (kg)"
            },
            {
              "col1": "Tiempo (fundamental)",
              "col2": "segundo (s)"
            },
            {
              "col1": "Velocidad (derivada)",
              "col2": "metro por segundo (m/s)"
            },
            {
              "col1": "Aceleración (derivada)",
              "col2": "metro por segundo al cuadrado (m/s²)"
            },
            {
              "col1": "Fuerza (derivada)",
              "col2": "newton (N = kg·m/s²)"
            },
            {
              "col1": "Trabajo y Energía (derivada)",
              "col2": "joule (J = N·m = kg·m²/s²)"
            },
            {
              "col1": "Potencia (derivada)",
              "col2": "watt (W = J/s)"
            }
          ],
          "example": {
            "problem": "Convierte una rapidez de 90 km/h a unidades del Sistema Internacional (m/s).",
            "steps": [
              "1. Identificar equivalencias: 1 km = 1000 m y 1 h = 3600 s.",
              "2. Multiplicar por factores de conversión: 90 km/h × (1000 m / 1 km) × (1 h / 3600 s).",
              "3. Simplificar: (90 × 1000) / 3600 = 90 000 / 3600 = 25 m/s."
            ]
          },
          "exercises": [
            {
              "question": "Expresa en notación científica la distancia media Tierra-Sol: 149 600 000 000 m.",
              "answer": "1.496 × 10¹¹ m"
            },
            {
              "question": "Convierte 72 km/h a m/s.",
              "answer": "20 m/s"
            }
          ]
        },
        {
          "id": "fis1-u1-t3",
          "title": "1.3 Magnitudes Escalares y Vectoriales",
          "theory": "• Magnitud Escalar: Queda completamente definida por un número y su unidad de medida (ej. masa, tiempo, distancia, rapidez, temperatura, energía).\n• Magnitud Vectorial: Requiere magnitud (módulo), dirección (ángulo o línea de acción) y sentido (punta de flecha) (ej. desplazamiento, velocidad, aceleración, fuerza).\n\nDescomposición Rectangular de un Vector F con ángulo θ respecto al eje +x:\n• Componente horizontal: Fx = F · cos(θ)\n• Componente vertical: Fy = F · sen(θ)\n• Magnitud resultante: R = √(Rx² + Ry²)\n• Dirección resultante: θ = arctan(Ry / Rx)",
          "example": {
            "problem": "Una fuerza de 50 N actúa sobre un bloque formando un ángulo de 37° respecto a la horizontal. Calcula sus componentes rectangulares Fx y Fy (usa cos 37° ≈ 0.80, sen 37° ≈ 0.60).",
            "steps": [
              "1. Componente horizontal: Fx = 50 N × cos(37°) = 50 × 0.80 = 40 N.",
              "2. Componente vertical: Fy = 50 N × sen(37°) = 50 × 0.60 = 30 N.",
              "3. Verificación: √(40² + 30²) = √(1600 + 900) = √2500 = 50 N."
            ]
          },
          "exercises": [
            {
              "question": "Un móvil se desplaza 6 km al Este y luego 8 km al Norte. ¿Cuál es la magnitud de su desplazamiento resultante y cuál es su distancia total recorrida?",
              "answer": "Desplazamiento resultante = 10 km; Distancia total recorrida = 14 km."
            },
            {
              "question": "Calcula las componentes Fx y Fy de un vector de 100 N a 60°.",
              "answer": "Fx = 50 N, Fy ≈ 86.6 N"
            }
          ]
        }
      ]
    },
    {
      "id": "fis1-u2",
      "title": "Unidad 2: Mecánica de la Partícula y Leyes de Newton",
      "subtitle": "Cinemática, Dinámica, Gravitación Universal, Trabajo y Energía Mecánica",
      "topics": [
        {
          "id": "fis1-u2-t1",
          "title": "2.1 Movimiento Rectilíneo Uniforme (MRU) y Representación Gráfica",
          "theory": "Una partícula describe un MRU cuando se mueve en línea recta con velocidad constante (aceleración nula, a = 0), recorriendo desplazamientos iguales en intervalos de tiempo iguales.\n\n• Sistema de Referencia Inercial: Aquel que está en reposo o se mueve con velocidad constante.\n• Ecuación fundamental del MRU: v = Δx / Δt = (x - x₀) / t  ⇒  x = x₀ + v · t\n• Diferencia clave: La rapidez media (d/t) es escalar; la velocidad media (Δx/t) es vectorial.\n\nInterpretación Gráfica en MRU:\n• Gráfica Posición vs Tiempo (x-t): Línea recta inclinada cuya pendiente representa la velocidad (m = v).\n• Gráfica Velocidad vs Tiempo (v-t): Línea recta horizontal; el área bajo la curva representa el desplazamiento (Δx).",
          "example": {
            "problem": "Un automóvil viaja en línea recta con rapidez constante de 20 m/s. Si pasa por el kilómetro 5 (x₀ = 5000 m) en t = 0, ¿en qué posición estará después de 3 minutos?",
            "steps": [
              "1. Convertir tiempo al SI: t = 3 min × 60 s/min = 180 s.",
              "2. Aplicar ecuación de posición: x = x₀ + v · t",
              "3. Sustituir: x = 5000 m + (20 m/s)(180 s) = 5000 m + 3600 m = 8600 m (8.6 km)."
            ]
          },
          "exercises": [
            {
              "question": "¿Cuánto tiempo tarda la luz del Sol (c = 3 × 10⁸ m/s) en llegar a la Tierra si la distancia es 1.5 × 10¹¹ m?",
              "answer": "500 s (8 minutos con 20 segundos)"
            },
            {
              "question": "En una gráfica posición-tiempo (x-t), ¿qué indica una recta horizontal?",
              "answer": "Que la partícula está en reposo (v = 0)."
            }
          ]
        },
        {
          "id": "fis1-u2-t2",
          "title": "2.2 Movimiento Rectilíneo Uniformemente Acelerado (MRUA)",
          "theory": "En el MRUA la velocidad cambia de manera uniforme en el tiempo, por lo que la aceleración es constante (a = cte).\n\n• Definición de aceleración: a = (vf - v₀) / t\n\nFórmulas del MRUA:\n1. vf = v₀ + a · t\n2. x = x₀ + v₀ · t + ½ a · t²\n3. vf² = v₀² + 2 · a · Δx\n4. Δx = [(v₀ + vf) / 2] · t\n\nCasos particulares verticales (a = -g, con g ≈ 9.81 m/s² hacia abajo):\n• Caída Libre: Parte del reposo (v₀ = 0) bajo la acción exclusiva de la gravedad.\n• Tiro Vertical: Lanzamiento hacia arriba (v₀ > 0); en la altura máxima vf = 0 y el tiempo de subida equivale al tiempo de bajada.",
          "example": {
            "problem": "Un tren parte del reposo y acelera uniformemente a razón de 1.5 m/s² durante 20 s. Calcula su velocidad final y la distancia recorrida.",
            "steps": [
              "1. Datos: v₀ = 0 m/s, a = 1.5 m/s², t = 20 s.",
              "2. Velocidad final: vf = v₀ + a·t = 0 + (1.5 m/s²)(20 s) = 30 m/s.",
              "3. Distancia recorrida: Δx = v₀·t + ½ a·t² = 0 + ½(1.5)(20)² = 0.75 × 400 = 300 m."
            ]
          },
          "exercises": [
            {
              "question": "Se deja caer una piedra desde un puente y tarda 3 s en tocar el agua. Calcula la altura del puente (usa g = 9.8 m/s²).",
              "answer": "h = ½(9.8)(3)² = 44.1 m"
            },
            {
              "question": "Un auto que viaja a 24 m/s frena uniformemente hasta detenerse en 4 s. ¿Cuál es su aceleración?",
              "answer": "a = -6 m/s²"
            }
          ]
        },
        {
          "id": "fis1-u2-t3",
          "title": "2.3 Leyes de Newton de la Dinámica",
          "theory": "La Dinámica estudia las causas del movimiento (fuerzas) y su relación con la masa.\n\n• Primera Ley de Newton (Ley de la Inercia): Todo cuerpo permanece en estado de reposo o de movimiento rectilíneo uniforme a menos que una fuerza neta externa actúe sobre él (ΣF = 0 ⇔ v = constante).\n• Segunda Ley de Newton (Ley Fundamental de la Dinámica): La aceleración de un cuerpo es directamente proporcional a la fuerza neta que actúa sobre él e inversamente proporcional a su masa (para masa constante): ΣF = m · a.\n• Tercera Ley de Newton (Acción y Reacción): A toda fuerza de acción corresponde una fuerza de reacción de igual magnitud y dirección, pero de sentido contrario, aplicadas sobre cuerpos distintos (F₁₂ = -F₂₁).\n\nFuerzas mecánicas comunes:\n• Peso: W = m · g\n• Fuerza de fricción cinética: fk = μk · N",
          "example": {
            "problem": "Sobre una caja de 15 kg en reposo sobre una superficie horizontal sin fricción se aplica una fuerza horizontal neta de 45 N. ¿Qué aceleración adquiere y qué distancia recorre en 4 s?",
            "steps": [
              "1. Segunda Ley de Newton: a = ΣF / m = 45 N / 15 kg = 3 m/s².",
              "2. Cinemática (MRUA con v₀ = 0): Δx = ½ a·t² = ½(3 m/s²)(4 s)² = 1.5 × 16 = 24 m."
            ]
          },
          "exercises": [
            {
              "question": "¿Cuál es el peso en la Tierra de un astronauta de 70 kg de masa (g = 9.81 m/s²)?",
              "answer": "W = 686.7 N (su masa sigue siendo 70 kg en cualquier lugar)"
            },
            {
              "question": "Si duplicas la fuerza neta sobre un objeto manteniendo su masa constante, ¿qué ocurre con su aceleración?",
              "answer": "Su aceleración también se duplica."
            }
          ]
        },
        {
          "id": "fis1-u2-t4",
          "title": "2.4 Ley de la Gravitación Universal",
          "theory": "Formulada por Isaac Newton, establece que dos cuerpos cualesquiera en el universo se atraen con una fuerza directamente proporcional al producto de sus masas e inversamente proporcional al cuadrado de la distancia que separa sus centros:\n\n• Fórmula: F = G · (m₁ · m₂) / r²\n• Constante de Gravitación Universal: G = 6.67 × 10⁻¹¹ N·m²/kg²\n\nConsecuencias fundamentales:\n• Explica la caída de los cuerpos en la Tierra y el movimiento orbital de planetas y satélites.\n• La intensidad del campo gravitacional en la superficie de un planeta es g = G · M / R².",
          "example": {
            "problem": "Calcula la fuerza de atracción gravitacional entre dos esferas de 100 kg y 200 kg cuyos centros están separados por una distancia de 2 m.",
            "steps": [
              "1. Datos: m₁ = 100 kg, m₂ = 200 kg, r = 2 m, G = 6.67 × 10⁻¹¹ N·m²/kg².",
              "2. Sustituir en la fórmula: F = (6.67 × 10⁻¹¹)(100)(200) / (2)².",
              "3. Operar: F = (6.67 × 10⁻¹¹)(20 000) / 4 = (6.67 × 10⁻¹¹)(5000) = 3.335 × 10⁻⁷ N."
            ]
          },
          "exercises": [
            {
              "question": "Si la distancia entre dos masas se duplica, ¿qué sucede con la fuerza gravitacional entre ellas?",
              "answer": "Se reduce a la cuarta parte (1/4 de la fuerza original)."
            },
            {
              "question": "Si la distancia entre dos cuerpos se reduce a la mitad, ¿en qué factor cambia la fuerza gravitacional?",
              "answer": "Aumenta 4 veces."
            }
          ]
        },
        {
          "id": "fis1-u2-t5",
          "title": "2.5 Trabajo, Energía Mecánica, Conservación y Potencia",
          "theory": "• Trabajo Mecánico (W): Producto de la componente de la fuerza en dirección del desplazamiento por la magnitud del desplazamiento: W = F · d · cos(θ). Unidad: Joule (J).\n• Energía Cinética (Ec o K): Energía asociada al movimiento: Ec = ½ m · v².\n• Energía Potencial Gravitacional (Ep o U): Energía asociada a la posición respecto a un nivel de referencia: Ep = m · g · h.\n• Energía Mecánica Total (Em): Em = Ec + Ep.\n• Principio de Conservación de la Energía Mecánica: En ausencia de fuerzas no conservativas (como la fricción), la energía mecánica total permanece constante: Ec₁ + Ep₁ = Ec₂ + Ep₂.\n• Potencia Mecánica (P): Rapidez con la que se realiza un trabajo o se transfiere energía: P = W / t = F · v. Unidad: Watt (W = J/s).",
          "example": {
            "problem": "Una esfera de 2 kg se suelta desde el reposo a una altura de 5 m sobre el suelo. Despreciando la resistencia del aire, calcula su energía mecánica inicial y su rapidez justo antes de tocar el suelo (g = 9.8 m/s²).",
            "steps": [
              "1. Energía mecánica inicial (v₁ = 0, h₁ = 5 m): Em₁ = 0 + m·g·h₁ = (2 kg)(9.8 m/s²)(5 m) = 98 J.",
              "2. Por conservación de energía mecánica (h₂ = 0): Em₂ = Ec₂ = 98 J.",
              "3. Despejar rapidez: ½ m·v₂² = 98  ⇒  ½(2)v₂² = 98  ⇒  v₂ = √98 ≈ 9.9 m/s."
            ]
          },
          "exercises": [
            {
              "question": "¿Cuánto trabajo realiza una fuerza constante de 40 N paralela al desplazamiento al mover un bloque 6 m?",
              "answer": "W = 240 J"
            },
            {
              "question": "Una grúa realiza un trabajo de 12 000 J para elevar una carga en 8 s. ¿Cuál es su potencia desarrollada?",
              "answer": "P = 1500 W (1.5 kW)"
            }
          ]
        }
      ]
    },
    {
      "id": "fis1-u3",
      "title": "Unidad 3: Energía, Fenómenos Térmicos, Tecnología y Sociedad",
      "subtitle": "Calor, temperatura, leyes de la termodinámica y aprovechamiento energético",
      "topics": [
        {
          "id": "fis1-u3-t1",
          "title": "3.1 Temperatura, Escalas Termométricas y Calor",
          "theory": "• Temperatura: Medida macroscópica proporcional a la energía cinética traslacional promedio de las partículas de un sistema.\n• Equilibrio Térmico y Ley Cero de la Termodinámica: Si dos sistemas están en equilibrio térmico con un tercero, están en equilibrio térmico entre sí (tienen la misma temperatura).\n• Calor (Q): Energía en tránsito que se transfiere espontáneamente de un cuerpo de mayor temperatura a otro de menor temperatura.\n• Calor Específico (c): Cantidad de calor necesaria para elevar en 1 °C (o 1 K) la temperatura de 1 kg de una sustancia: Q = m · c · ΔT.\n• Mecanismos de Transferencia de Calor: Conducción (contacto directo en sólidos), Convección (movimiento de fluidos) y Radiación (ondas electromagnéticas, incluso en el vacío).",
          "tableHeaders": ["Conversión de Escalas", "Fórmula Matemática"],
          "table": [
            {
              "col1": "Celsius (°C) a Kelvin (K)",
              "col2": "T(K) = T(°C) + 273.15"
            },
            {
              "col1": "Kelvin (K) a Celsius (°C)",
              "col2": "T(°C) = T(K) - 273.15"
            },
            {
              "col1": "Celsius (°C) a Fahrenheit (°F)",
              "col2": "T(°F) = 1.8 · T(°C) + 32"
            },
            {
              "col1": "Fahrenheit (°F) a Celsius (°C)",
              "col2": "T(°C) = [T(°F) - 32] / 1.8"
            }
          ],
          "example": {
            "problem": "Calcula la cantidad de calor necesaria para elevar la temperatura de 2 kg de agua desde 20 °C hasta 80 °C (calor específico del agua c = 4186 J/kg·°C).",
            "steps": [
              "1. Datos: m = 2 kg, c = 4186 J/kg·°C, ΔT = 80 °C - 20 °C = 60 °C.",
              "2. Aplicar ecuación de calorimetría: Q = m · c · ΔT.",
              "3. Sustituir: Q = (2 kg)(4186 J/kg·°C)(60 °C) = 502 320 J ≈ 502.32 kJ."
            ]
          },
          "exercises": [
            {
              "question": "Convierte la temperatura corporal normal de 37 °C a grados Fahrenheit y a Kelvin.",
              "answer": "98.6 °F y 310.15 K"
            },
            {
              "question": "¿Por qué mecanismo llega el calor del Sol a la Tierra a través del espacio vacío?",
              "answer": "Por radiación."
            }
          ]
        },
        {
          "id": "fis1-u3-t2",
          "title": "3.2 Transformación, Aprovechamiento y Degradación de la Energía",
          "theory": "• Primera Ley de la Termodinámica (Conservación de la Energía): El cambio en la energía interna (ΔU) de un sistema es igual al calor añadido (Q) menos el trabajo realizado por el sistema (W): ΔU = Q - W.\n• Segunda Ley de la Termodinámica y Degradación: Ninguna máquina térmica cíclica puede convertir el 100% del calor absorbido en trabajo mecánico útil; siempre existe energía disipada al ambiente (aumento de entropía).\n• Eficiencia Energética (η): η = (Energía útil obtenida / Energía total suministrada) × 100%.\n• Impacto Social y Ambiental: Las fuentes renovables (solar, eólica, hidroeléctrica, geotérmica) reducen las emisiones de gases de efecto invernadero frente a los combustibles fósiles, promoviendo un desarrollo sustentable.",
          "example": {
            "problem": "Una máquina térmica absorbe 8000 J de calor de una fuente caliente y realiza 2400 J de trabajo mecánico en cada ciclo. Calcula su eficiencia térmica y el calor cedido al ambiente.",
            "steps": [
              "1. Calor cedido a la fuente fría: Qc = Qh - W = 8000 J - 2400 J = 5600 J.",
              "2. Eficiencia térmica: η = (W / Qh) × 100% = (2400 J / 8000 J) × 100% = 0.30 × 100% = 30%."
            ]
          },
          "exercises": [
            {
              "question": "Un motor eléctrico consume 500 J de energía eléctrica y entrega 400 J de energía mecánica útil. ¿Cuál es su eficiencia?",
              "answer": "80%"
            },
            {
              "question": "Si un sistema recibe 600 J de calor y realiza un trabajo de 250 J, ¿cuál es la variación de su energía interna (ΔU)?",
              "answer": "ΔU = 350 J"
            }
          ]
        }
      ]
    }
  ]
};
