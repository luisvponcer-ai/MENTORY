import { QuizQuestion } from '../types';

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    question: '¿Cuál es la fórmula fundamental que todo emprendedor debe dominar para saber si realmente está ganando dinero?',
    category: 'Finanzas',
    options: [
      'Ganancia = Ventas + Gastos',
      'Ganancia = Ventas - Gastos',
      'Ganancia = Precio x Cantidad de seguidores',
      'Ganancia = Total en la cuenta bancaria',
    ],
    correctIndex: 1,
    explanation: '¡Exacto! Ganancia = Ventas - Gastos. Si vendes $100 pero gastaste $80 en materiales, empaques y envíos, tu ganancia real son $20.',
    mentorTip: 'Nunca confundas "dinero que entra" con "ganancia limpia". Siempre resta todos los gastos.',
  },
  {
    id: 'q2',
    question: 'Un cliente en WhatsApp o Instagram te escribe únicamente: "¿Precio?". ¿Cuál es la MEJOR manera de responderle?',
    category: 'Ventas por Redes',
    options: [
      'Responder solo con el número: "$15".',
      'Saludar con calidez, indicar el precio destacando el beneficio principal y hacerle una pregunta abierta (ej. "¿Es para ti o para un regalo?").',
      'Decirle: "Toda la información está en el perfil, léela por favor".',
      'Preguntarle de mala gana por qué no vio la publicación.',
    ],
    correctIndex: 1,
    explanation: '¡Excelente! Si solo das el precio frío, el cliente se va con la cifra sin entender el valor. Conectar con calidez y una pregunta mantiene viva la conversación.',
    mentorTip: 'El que hace las preguntas guía la conversación hacia el cierre.',
  },
  {
    id: 'q3',
    question: 'Cuando un cliente te dice: "Tu producto está muy caro", ¿qué actitud debes tomar?',
    category: 'Manejo de Objeciones',
    options: [
      'Pelear o decirle que no sabe de calidad.',
      'Bajar el precio al instante al 50% para que no se vaya.',
      'Escuchar con empatía, validar su duda y explicar los beneficios únicos y la durabilidad que justifican el valor.',
      'Ignorarlo y esperar que otro cliente se acerque.',
    ],
    correctIndex: 2,
    explanation: '¡Brillante! "Caro" significa que aún no ha visto suficiente valor por lo que pagará. Al mostrarle la durabilidad, el ahorro o la garantía, el precio se vuelve justo.',
    mentorTip: 'Valida con empatía: "Entiendo totalmente que busques cuidar tu presupuesto. Déjame contarte por qué este producto te durará el triple..."',
  },
  {
    id: 'q4',
    question: '¿Qué es un beneficio y en qué se diferencia de una característica?',
    category: 'Técnicas de Venta',
    options: [
      'La característica es lo que el producto es/tiene (ej. tela de algodón), el beneficio es lo que hace por el cliente (ej. no sudas y te sientes cómodo todo el día).',
      'Son exactamente lo mismo con diferente nombre.',
      'La característica es el precio y el beneficio es el descuento.',
      'El beneficio solo se usa en negocios grandes.',
    ],
    correctIndex: 0,
    explanation: '¡Correctísimo! La gente no compra una botella de agua térmica (característica: acero inoxidable), compra poder tomar agua fría en un día caluroso sin que se caliente (beneficio).',
    mentorTip: 'Regla de oro: Traduce cada característica en un "¿Y a mí qué me aporta?".',
  },
  {
    id: 'q5',
    question: 'Para cerrar una venta sin sonar agresivo, ¿cuál de estas opciones es la "Técnica de Doble Opción"?',
    category: 'Cierre de Ventas',
    options: [
      '"¿Me compras o no me compras?"',
      '"¿Prefieres que te lo envíe a tu casa por la mañana o pasas a retirarlo por la tarde?"',
      '"Si no me compras hoy, mañana sube el precio al doble."',
      '"Piénsalo bien y me avisas en dos semanas."',
    ],
    correctIndex: 1,
    explanation: '¡Excelente técnica! Al darle a elegir entre opción A y opción B (horario, color, método de entrega), el cliente elige CÓMO comprar en lugar de SI comprar o no.',
    mentorTip: 'El cierre de doble opción elimina la fricción de la decisión.',
  },
];
