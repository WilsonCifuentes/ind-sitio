// Textos fijos del sitio (menú, botones, pie). Agregar aquí la traducción al inglés en `en`.
export const contacto = {
  whatsapp: '50252030137',
  whatsappVisible: '+502 5203-0137',
  correo: 'wcifuentestigo@gmail.com',
  linkedin: 'https://www.linkedin.com/in/wilson-cifuentes-ind/',
  // Clave gratuita de https://web3forms.com (se crea con tu correo). Mientras diga PENDIENTE, el formulario no envía.
  web3formsKey: '22c9b593-2a6b-4a42-ab59-fd7ca837f328',
};

export const ui = {
  es: {
    nav: [
      { texto: 'Servicios', href: '#servicios' },
      { texto: 'Casos', href: '#casos' },
      { texto: 'Galería', href: '#galeria' },
      { texto: 'Paquetes', href: '#paquetes' },
      { texto: 'Sobre mí', href: '#sobre-mi' },
      { texto: 'Contacto', href: '#contacto' },
    ],
    ctaDiagnostico: 'Diagnóstico gratuito',
    ctaWhatsapp: 'Escríbeme por WhatsApp',
    mensajeWhatsapp: 'Hola Wilson, vi el sitio de iND y me interesa un diagnóstico gratuito.',
    pieDescripcion:
      'Consultoría en inteligencia de negocios, estrategia, procesos, ERP y activos fijos para pymes de Centroamérica.',
    derechos: 'Todos los derechos reservados.',
  },
  en: {
    nav: [
      { texto: 'Services', href: '#servicios' },
      { texto: 'Cases', href: '#casos' },
      { texto: 'Gallery', href: '#galeria' },
      { texto: 'Packages', href: '#paquetes' },
      { texto: 'About', href: '#sobre-mi' },
      { texto: 'Contact', href: '#contacto' },
    ],
    ctaDiagnostico: 'Free assessment',
    ctaWhatsapp: 'Message me on WhatsApp',
    mensajeWhatsapp: 'Hi Wilson, I saw the iND website and I am interested in a free assessment.',
    pieDescripcion:
      'Business intelligence, strategy, process, ERP and fixed-asset consulting for SMEs in Central America.',
    derechos: 'All rights reserved.',
  },
} as const;

export type Idioma = keyof typeof ui;

export function enlaceWhatsapp(idioma: Idioma = 'es') {
  return `https://wa.me/${contacto.whatsapp}?text=${encodeURIComponent(ui[idioma].mensajeWhatsapp)}`;
}
