import { QuickSalesTip } from '../types';

export const QUICK_SALES_TIPS: QuickSalesTip[] = [
  {
    id: 'tip-1',
    title: 'Cuando dicen "Está muy caro"',
    situation: 'El cliente compara el precio o duda de pagar el valor.',
    phraseToSay: '"Te entiendo perfectamente, cuidar el dinero es importante. La razón de este precio es que te dura el doble y no vas a tener que comprar otro en meses. Además incluye garantía directa conmigo."',
    phraseToAvoid: '"No está caro, lo que pasa es que es de marca / no sabes de calidad."',
    whyItWorks: 'Validas su emoción en lugar de ponerte a la defensiva y cambias el foco de "gasto" a "inversión duradera".',
    category: 'objeciones',
  },
  {
    id: 'tip-2',
    title: 'Cuando preguntan "¿Precio?" en WhatsApp o DM',
    situation: 'Llegan mensajes fríos que pueden enfriarse si solo mandas un número.',
    phraseToSay: '"¡Hola! 👋 Qué gusto saludarte. El pack completo está en $18 e incluye [beneficio clave]. ¿Es para ti o para sorprender a alguien especial en una fecha cercana?"',
    phraseToAvoid: '"$18."',
    whyItWorks: 'Respondes rápido a su duda, destacas el valor y dejas una pregunta abierta para continuar la charla.',
    category: 'redes_sociales',
  },
  {
    id: 'tip-3',
    title: 'Cómo iniciar la conversación en persona',
    situation: 'El cliente se acerca a mirar tu producto y se siente tímido.',
    phraseToSay: '"¡Bienvenido/a! Pasa con total confianza. Si buscas algo fresco para este calor / un regalo especial, avísame y te muestro mis favoritos sin compromiso."',
    phraseToAvoid: '"¿Va a comprar algo o solo mira?" o quedarse callado mirando fijamente.',
    whyItWorks: 'Le quitas la presión de compra inmediata, creando un ambiente agradable y seguro.',
    category: 'primer_contacto',
  },
  {
    id: 'tip-4',
    title: 'El Cierre de Doble Opción',
    situation: 'El cliente ya vio el producto, le gusta, pero no da el paso final de pagar.',
    phraseToSay: '"¿Te gustaría que te lo envuelva para regalo o prefieres en su bolsita ecológica para llevarlo de una vez? ¿Pagas con transferencia o efectivo?"',
    phraseToAvoid: '"¿Entonces qué... te animas o no?"',
    whyItWorks: 'Le das a elegir entre dos opciones positivas. Ambas llevan a la concretación de la venta.',
    category: 'cierre',
  },
  {
    id: 'tip-5',
    title: 'Cuando dicen "Lo voy a pensar"',
    situation: 'El cliente duda y está a punto de marcharse sin comprar.',
    phraseToSay: '"¡Claro que sí, es una buena decisión para pensar! Solo para asegurarme de que tengas toda la info clara, ¿hay alguna duda sobre el tamaño, el material o la forma de pago que te gustaría que revisemos?"',
    phraseToAvoid: '"No lo pienses tanto, cómpralo ya."',
    whyItWorks: 'Descubre la objeción real escondida detrás del "lo voy a pensar" sin sonar insistente.',
    category: 'objeciones',
  },
];
