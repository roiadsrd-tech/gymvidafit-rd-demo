import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, MapPin, Phone, Clock, ChevronDown, MessageCircle, Menu, X } from 'lucide-react';
import { TechnicalSchematic, BespokeServiceIcon } from './components/BrandVisuals';

const DATA = {
  "handle": "gymvidafit_rd",
  "businessName": "Gym Vida Fit",
  "legalOrFullTitle": "Gym Vida Fit | Centro de Entrenamiento Físico",
  "tagline": "Tu mejor versión",
  "industry": "fitness-sports",
  "followersEstimate": "3,053 seguidores",
  "hasWebsite": false,
  "leadScore": 95,
  "dossier": {
    "verifiedFacts": [
      {
        "label": "Nombre en Perfil",
        "value": "Gym-VidaFit/ Gym Vida Fit Elegant. 💜🏋🏻‍♀️",
        "source": "instagram_bio"
      },
      {
        "label": "Especialidades Declaradas",
        "value": "Entrenamiento físico, Zumba, Spinning",
        "source": "instagram_highlights"
      },
      {
        "label": "Sectores / Ubicaciones Detectadas",
        "value": "Higüey, La Altagracia",
        "source": "instagram_locations"
      },
      {
        "label": "Materiales o Detalles Técnicos Detectados",
        "value": "Equipamiento de última generación, mancuernas",
        "source": "instagram_captions"
      }
    ],
    "detectedLocations": [
      "Antiguo Montana frente a GAL",
      "Frente a la UASD",
      "La Zona"
    ],
    "detectedMaterials": [
      "Mancuernas",
      "Equipos de gimnasio"
    ],
    "detectedProjectsFromCaptions": [
      "Hybrid Experience",
      "Navidad de Chocolate"
    ],
    "verifiedClaims": {
      "acceptedInsurers": [],
      "businessHours": "Lunes a Viernes 5:00 AM - 11:00 PM, Sábado 6:00 AM - 7:00 PM (Sucursal Montana); Lunes a Viernes 5:00 AM - 9:30 PM, Sábado 6:00 AM - 3:00 PM (Sucursal UASD)",
      "branches": [
        "Antiguo Montana, frente a GAL",
        "Frente a la UASD",
        "La Zona"
      ],
      "teamMembers": [
        {
          "name": "Alleny Quezada",
          "role": "Instructora de Zumba"
        }
      ],
      "carriedBrandsOrTech": [],
      "certificationsOrAwards": [],
      "pricingOrPlans": [
        "Plan Menores de Edad 2026: RD$990",
        "Plan Anual: RD$12,000",
        "Plan Semestral: RD$6,600",
        "Plan Trimestral: RD$3,600"
      ]
    },
    "missingFields": [
      "Correo electrónico",
      "Teléfono directo",
      "WhatsApp oficial"
    ],
    "graphicFactsCount": 29,
    "acceptsInsurance": false,
    "acceptedInsurers": [],
    "clientLogos": []
  },
  "specialist": {
    "name": "Dirección de Diseño · Gym Vida Fit",
    "role": "Centro de Entrenamiento Físico",
    "bioParagraph1": "Gym Vida Fit es un centro de entrenamiento físico ubicado en Higüey, comprometido con la transformación personal y el bienestar de sus miembros. Con tres sucursales estratégicamente situadas, la marca se enfoca en ofrecer un espacio donde la disciplina y la superación personal son los pilares fundamentales de cada entrenamiento.",
    "bioParagraph2": "Nuestra metodología se basa en el acompañamiento constante y el uso de equipamiento de última generación. Fomentamos una cultura de comunidad donde el progreso individual se celebra en un ambiente familiar, apoyando el deporte y la unión entre nuestros atletas.",
    "quote": "Tú pones las ganas, nosotros el lugar.",
    "credentials": [
      "Fitness y Acondicionamiento Físico",
      "Comunidad Fitness",
      "Higüey, República Dominicana"
    ]
  },
  "stats": [
    {
      "num": "3",
      "label": "Sucursales",
      "source": "instagram_bio"
    },
    {
      "num": "3,053",
      "label": "Seguidores",
      "source": "instagram_profile"
    }
  ],
  "contact": {
    "address": "Higüey, La Altagracia, República Dominicana",
    "sector": "Fitness",
    "city": "Higüey, República Dominicana",
    "email": "",
    "phoneDisplay": "",
    "secondaryPhone": "",
    "whatsappNumber": "",
    "whatsappPrefill": "Hola, vi el portafolio web de Gym Vida Fit y me gustaría conversar sobre un proyecto.",
    "instagramUrl": "https://www.instagram.com/gymvidafit_rd/",
    "facebookUrl": "",
    "hours": "Lunes a Viernes 5:00 AM - 11:00 PM",
    "mapQuery": "Higüey, República Dominicana"
  },
  "hero": {
    "kicker": "Entrenamiento · Zumba · Spinning",
    "headlinePart1": "Alcanza tu mejor versión",
    "headlineAccent": "hoy mismo",
    "headlinePart2": "",
    "subtitle": "Centro de entrenamiento físico en Higüey con tres sucursales equipadas para llevar tus metas al siguiente nivel. Únete a nuestra familia y transforma tu disciplina.",
    "primaryCta": "Inscríbete ahora",
    "secondaryCta": "Explorar especialidades",
    "locationStamp": "HIGÜEY, R.D.",
    "heroSlides": []
  },
  "manifesto": {
    "kicker": "filosofía de entrenamiento",
    "quotePart1": "Donde el cansancio se convierte en disciplina y el dolor en",
    "quoteItalic": "progreso",
    "body": "Creemos en la superación personal constante. Cada entrenamiento es una oportunidad para desafiar tus límites en un entorno diseñado para el éxito.",
    "ctaText": "Explorar servicios",
    "ctaServiceSlug": "entrenamiento-funcional",
    "photo": ""
  },
  "dataSheet": {
    "projectName": "Gym Vida Fit",
    "location": "Higüey, La Altagracia",
    "area": "Fitness & Bienestar",
    "typology": [
      "Entrenamiento de fuerza",
      "Zumba",
      "Spinning"
    ],
    "scope": "Acondicionamiento físico integral",
    "materials": [
      "Mancuernas",
      "Equipos de pesas"
    ]
  },
  "services": [
    {
      "slug": "entrenamiento-funcional",
      "number": "01",
      "title": "Entrenamiento de Fuerza",
      "kicker": "acondicionamiento físico",
      "heroTitlePart1": "ENTRENAMIENTO DE",
      "heroTitleItalic": "ALTO RENDIMIENTO",
      "patientQuote": "Busco un lugar para entrenar con equipos de calidad.",
      "description": "Espacio equipado con tecnología de última generación para el desarrollo de fuerza y resistencia física.",
      "challengeTitle": "El enfoque en",
      "challengeItalic": "la disciplina",
      "challengeParagraph1": "Resolvemos la falta de motivación mediante un ambiente comunitario y profesional.",
      "challengeParagraph2": "Ejecutamos rutinas personalizadas en nuestras tres sucursales en Higüey.",
      "features": [
        {
          "title": "Equipamiento moderno",
          "desc": "Máquinas de última generación."
        },
        {
          "title": "Ambiente familiar",
          "desc": "Comunidad fitness unida."
        },
        {
          "title": "Tres sucursales",
          "desc": "Acceso flexible en toda la ciudad."
        }
      ],
      "deliverable": "Plan de entrenamiento personalizado",
      "imageCategory": "entrenamiento",
      "photos": []
    },
    {
      "slug": "comunidad",
      "number": "02",
      "title": "Comunidad",
      "kicker": "",
      "description": "Dos jóvenes sonriendo y mostrando sus bíceps dentro de las instalaciones del gimnasio.",
      "features": [],
      "photos": [
        "/clients/gymvidafit_rd/raw/post_31.jpg",
        "/clients/gymvidafit_rd/raw/post_32.jpg"
      ]
    },
    {
      "slug": "instructora-de-zumba",
      "number": "03",
      "title": "Instructora de Zumba",
      "kicker": "",
      "description": "Atención especializada liderada por Alleny Quezada (Instructora de Zumba).",
      "features": [],
      "photos": []
    }
  ],
  "cases": [],
  "process": [
    {
      "step": "01",
      "title": "Inscripción",
      "desc": "Visita cualquiera de nuestras sucursales para iniciar."
    },
    {
      "step": "02",
      "title": "Evaluación",
      "desc": "Define tus objetivos con nuestro equipo."
    },
    {
      "step": "03",
      "title": "Transformación",
      "desc": "Comienza tu rutina y alcanza tu mejor versión."
    }
  ],
  "testimonials": [],
  "faqs": [
    {
      "q": "¿Tienen sucursales en Higüey?",
      "a": "Sí, contamos con tres sucursales: Antiguo Montana, frente a la UASD y La Zona."
    }
  ],
  "humanQuestions": [
    {
      "id": "whatsapp_number",
      "field": "contact.whatsappNumber",
      "label": "WhatsApp directo (no estaba público en la bio)",
      "question": "En el perfil de Instagram no aparece un link directo a WhatsApp. Si lo tienes, escríbelo aquí (si lo dejas vacío, los botones abrirán su Instagram oficial)."
    }
  ],
  "brand": {
    "aestheticName": "Neon Pulse Athleticism",
    "visualDirection": "kinetic-bold",
    "themeMode": "dark",
    "designConcept": {
      "world": "Industrial concrete, neon violet tubes, and brushed steel equipment",
      "character": "Electric, Disciplined, Community-driven",
      "theMoment": "A dynamic branch-selector map that pulses with neon violet light when hovering over Higüey locations",
      "surfaceTreatment": "contrast",
      "displayWeight": 600,
      "restraint": "Strictly no pastel colors or delicate serif fonts"
    },
    "siteArchitecture": {
      "businessModelArchetype": "Multi-branch fitness center with group classes and personal training",
      "navigationStyle": "Sticky glassmorphism header with neon purple borders. Links: Sedes, Disciplinas, Coaches, Planes. CTA: 'Inscríbete Ahora'.",
      "heroComposition": "50/50 split: Left side features 'Tu Mejor Versión' in Bebas Neue with a violet text-shadow; right side features a high-contrast video loop of the gym floor.",
      "pages": [
        {
          "route": "#/",
          "navLabel": "Inicio",
          "title": "Experiencia Principal · Gym Vida Fit",
          "purpose": "Vista general completa con Hero, vitrina visual de especialidades (con enlace a cada subpágina), casos destacados, equipo, respaldo/ARS y ubicación."
        },
        {
          "route": "#/servicios",
          "navLabel": "Servicios",
          "title": "Oferta Completa & Subpáginas (#/servicios/:slug)",
          "purpose": "Catálogo visual profundo donde CADA servicio muestra su fotografía cohesiva de marca, beneficios clave y abre su vista dedicada #/servicios/:slug con información completa y CTA directo."
        },
        {
          "route": "#/casos",
          "navLabel": "Portafolio",
          "title": "Galería Completa de Casos y Resultados Reales",
          "purpose": "Página dedicada con todos los casos/proyectos reales verificados, comparador Before/After (si aplica) y fichas visuales."
        },
        {
          "route": "#/nosotros",
          "navLabel": "Nosotros",
          "title": "El Equipo y Espacio de Gym Vida Fit",
          "purpose": "Página dedicada a los especialistas/fundadores reales, fotografía del espacio/estudio, filosofía de trabajo y credenciales verificadas."
        },
        {
          "route": "#/contacto",
          "navLabel": "Visítanos",
          "title": "Ubicación, Cobertura & Contacto Directo",
          "purpose": "Página dedicada con dirección exacta, cómo llegar en Google Maps, directorio completo de seguros ARS / marcas verificadas, horarios y reserva inmediata por WhatsApp."
        }
      ],
      "sections": [
        {
          "id": "hero",
          "title": "Tu Mejor Versión",
          "contentFocus": "Value proposition + WhatsApp CTA for free trial class",
          "layoutGeometry": "Flexbox split-screen with 100vh height",
          "surfaceTone": "primary",
          "surfaceVariant": "contrast"
        },
        {
          "id": "sedes",
          "title": "Nuestras Sedes",
          "contentFocus": "Interactive branch cards for Montana, UASD, and La Zona with real-time status",
          "layoutGeometry": "CSS Grid 3-column mosaic with hover-triggered neon glow",
          "surfaceTone": "secondary",
          "surfaceVariant": "architectural"
        },
        {
          "id": "disciplinas",
          "title": "Entrena Sin Límites",
          "contentFocus": "Zumba, Spinning, and Strength training highlights with Coach Luis Mota",
          "layoutGeometry": "Horizontal marquee for text + alternating 60/40 image-text blocks",
          "surfaceTone": "primary",
          "surfaceVariant": "ambient"
        },
        {
          "id": "horarios",
          "title": "Tu Tiempo, Tu Ritmo",
          "contentFocus": "Filterable schedule by branch and day (5:00 AM - 11:00 PM)",
          "layoutGeometry": "Tabbed interface with a clean technical grid",
          "surfaceTone": "secondary",
          "surfaceVariant": "grain"
        },
        {
          "id": "planes",
          "title": "Planes de Membresía",
          "contentFocus": "Pricing tiers from RD$990 to RD$12,000 annual",
          "layoutGeometry": "Bento-style grid with the 'Plan Anual' highlighted as a featured card",
          "surfaceTone": "primary",
          "surfaceVariant": "mesh"
        }
      ],
      "footerStyle": "Three-column layout: Left (Logo + Socials), Center (Quick Links), Right (Direct WhatsApp contact + Branch addresses)."
    },
    "pairingId": "bebasneue-plusjakarta",
    "fontStyleClass": "condensed-bold",
    "fontDisplay": "Bebas Neue",
    "fontSans": "Plus Jakarta Sans",
    "fontMono": "JetBrains Mono",
    "googleFontsUrl": "https://fonts.googleapis.com/css2?family=Bebas+Neue&family=JetBrains+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@300;400;500;600&display=swap",
    "typographyForensics": {
      "logoHasText": true,
      "logoLetterformClass": "condensed-bold",
      "feedTextClass": "condensed-bold",
      "observedTraits": "Heavy, italicized geometric sans-serif for 'GYM' with sharp angular cuts. 'VIDA FIT' uses a wide, futuristic tech-inspired sans-serif with high horizontal expansion.",
      "casingStyle": "uppercase",
      "confidence": "high"
    },
    "webDetectedFonts": {
      "googleFontsUrls": [],
      "families": []
    },
    "heroArchetype": "split-immersive-frame",
    "tokens": {
      "radius": {
        "card": "10px",
        "media": "10px",
        "button": "8px",
        "badge": "4px"
      },
      "button": {
        "padding": "16px 34px",
        "fontSize": "0.98rem",
        "fontWeight": "700",
        "letterSpacing": "0.03em",
        "minHeight": "50px",
        "radius": "8px"
      },
      "spacing": {
        "sectionPyDesktop": "104px",
        "sectionPyMobile": "64px"
      }
    },
    "interactiveModule": {
      "needed": true,
      "type": "program-schedule",
      "reason": "The gym operates multiple branches with distinct morning and evening schedules that require a clear, filterable interface for users."
    },
    "logoAnalysis": {
      "dominantBgHex": "#0A0A0A",
      "primaryMarkHex": "#A855F7",
      "secondaryAccentHex": "#D4D4D8",
      "geometryStyle": "technical-emblem",
      "strokeWeight": "2px",
      "cornerRadius": "10px",
      "motifDescription": "Circular emblem with concentric neon rings, a stylized 'V' crest at the top, and heavy metallic typography with purple glow effects.",
      "iconDesignRule": "Trazos limpios fieles a la marca"
    },
    "palette": {
      "themeMode": "dark",
      "bgPrimary": "#0A0A0A",
      "bgSecondary": "#171717",
      "bgContrast": "#F4F1EA",
      "bgWarm": "#0A0A0A",
      "bgDark": "#090A0B",
      "textPrimary": "#FFFFFF",
      "textDark": "#FFFFFF",
      "textMuted": "#A1A1AA",
      "textLight": "#F6F4EF",
      "textOnContrast": "#121315",
      "accent": "#A855F7",
      "accentHover": "#C084FC",
      "accentSoft": "#2A2620",
      "goldAccent": "#D4D4D8",
      "borderHairline": "rgba(245, 243, 238, 0.12)"
    },
    "customVisualConcept": {
      "schematicType": "bespoke-geometry",
      "title": "",
      "subtitle": "",
      "annotations": []
    },
    "sectionRhythm": [
      "Tu Mejor Versión (primary/contrast): Flexbox split-screen with 100vh height",
      "Nuestras Sedes (secondary/architectural): CSS Grid 3-column mosaic with hover-triggered neon glow",
      "Entrena Sin Límites (primary/ambient): Horizontal marquee for text + alternating 60/40 image-text blocks",
      "Tu Tiempo, Tu Ritmo (secondary/grain): Tabbed interface with a clean technical grid",
      "Planes de Membresía (primary/mesh): Bento-style grid with the 'Plan Anual' highlighted as a featured card"
    ],
    "inspirationRefs": [
      "/inspiration/fitness-sports/g4.webp",
      "/inspiration/fitness-sports/g5.webp",
      "/inspiration/fitness-sports/g6.webp"
    ]
  },
  "templateId": "health-minimal",
  "photoCatalog": [
    {
      "filename": "post_1.jpg",
      "url": "/clients/gymvidafit_rd/raw/post_1.jpg",
      "source": "instagram",
      "width": 1347,
      "height": 1679,
      "orientation": "portrait",
      "postCode": "DOH0R4xjCpc",
      "slideIndex": 0,
      "caption": "🚨🚨🚨🚨",
      "location": "Higüey, La Altagracia, Dominican Republic",
      "realProjectName": "",
      "aestheticTier": "off_topic",
      "extractedFactsFromGraphic": "Con tu membresía Vida Fit, entrenas donde quieras. Visita cualquiera de nuestras sucursales.",
      "isQuoteOrTextGraphic": true,
      "hasBrandTypography": true,
      "isConstructionOrRough": false,
      "isEventOrOffTopic": false,
      "isRawIntraoralOrSurgical": false,
      "isCollage": false,
      "hasWatermark": false,
      "beforeAfterRole": "none",
      "recommendedSlot": "discard",
      "heroScore": 1,
      "qualityReason": "Es un flyer promocional con texto publicitario y un megas",
      "usableAs": [
        "discard"
      ],
      "categorySlug": "grafico-texto",
      "categoryLabel": "Gráfico con Texto",
      "subject": "Flyer informativo sobre membresía y sucursales de Gym Vida Fit.",
      "projectHint": ""
    },
    {
      "filename": "post_2.jpg",
      "url": "/clients/gymvidafit_rd/raw/post_2.jpg",
      "source": "instagram",
      "width": 1200,
      "height": 1312,
      "orientation": "square",
      "postCode": "DgagSAXSl3V",
      "slideIndex": 0,
      "caption": "Desde lunes 7 chocolate calientico para nuestros clientes",
      "location": "Higüey, La Altagracia, Dominican Republic",
      "realProjectName": "",
      "aestheticTier": "off_topic",
      "extractedFactsFromGraphic": "Navidad de Chocolate: ¡Ven a entrenar y disfruta con nosotros de un delicioso chocolate caliente! Lunes: Gym Montaña, Martes: Gym del Cure, Miércoles: Gym Zona. Ven con tu toque navideño (cintillo, gorrito o accesorio navideño). Desde lunes 7 chocolate calientico para nuestros clientes",
      "isQuoteOrTextGraphic": true,
      "hasBrandTypography": true,
      "isConstructionOrRough": false,
      "isEventOrOffTopic": false,
      "isRawIntraoralOrSurgical": false,
      "isCollage": false,
      "hasWatermark": false,
      "beforeAfterRole": "none",
      "recommendedSlot": "discard",
      "heroScore": 1,
      "qualityReason": "Es un flyer publicitario navideño con texto sobrepuesto.",
      "usableAs": [
        "discard"
      ],
      "categorySlug": "grafico-texto",
      "categoryLabel": "Gráfico con Texto",
      "subject": "Flyer promocional anunciando chocolate caliente por motivo de navidad en las sucursales.",
      "projectHint": ""
    },
    {
      "filename": "post_3.jpg",
      "url": "/clients/gymvidafit_rd/raw/post_3.jpg",
      "source": "instagram",
      "width": 1275,
      "height": 1318,
      "orientation": "square",
      "postCode": "Ddesl66y3qB",
      "slideIndex": 0,
      "caption": "",
      "location": "Higüey, La Altagracia, Dominican Republic",
      "realProjectName": "",
      "aestheticTier": "off_topic",
      "extractedFactsFromGraphic": "",
      "isQuoteOrTextGraphic": true,
      "hasBrandTypography": false,
      "isConstructionOrRough": false,
      "isEventOrOffTopic": false,
      "isRawIntraoralOrSurgical": false,
      "isCollage": false,
      "hasWatermark": false,
      "beforeAfterRole": "none",
      "recommendedSlot": "discard",
      "heroScore": 1,
      "qualityReason": "Es un meme humorístico con texto sobre una foto de un cachorro en una máquina de gimnasio.",
      "usableAs": [
        "discard"
      ],
      "categorySlug": "grafico-texto",
      "categoryLabel": "Gráfico con Texto",
      "subject": "Meme de un cachorro durmiendo en una máquina de prensa de piernas con texto humorístico.",
      "projectHint": ""
    },
    {
      "filename": "post_4.jpg",
      "url": "/clients/gymvidafit_rd/raw/post_4.jpg",
      "source": "instagram",
      "width": 1254,
      "height": 1254,
      "orientation": "square",
      "postCode": "Dcb2EyeS6bO",
      "slideIndex": 0,
      "caption": "👀",
      "location": "Higuey Rep. Dom",
      "realProjectName": "",
      "aestheticTier": "off_topic",
      "extractedFactsFromGraphic": "",
      "isQuoteOrTextGraphic": true,
      "hasBrandTypography": false,
      "isConstructionOrRough": false,
      "isEventOrOffTopic": false,
      "isRawIntraoralOrSurgical": false,
      "isCollage": false,
      "hasWatermark": false,
      "beforeAfterRole": "none",
      "recommendedSlot": "discard",
      "heroScore": 1,
      "qualityReason": "Es un meme humorístico con texto superior sobre una imagen generada de un mono con ropa deportiva.",
      "usableAs": [
        "discard"
      ],
      "categorySlug": "grafico-texto",
      "categoryLabel": "Gráfico con Texto",
      "subject": "Meme humorístico de un mono vestido para entrenar en el gimnasio.",
      "projectHint": ""
    },
    {
      "filename": "post_5.jpg",
      "url": "/clients/gymvidafit_rd/raw/post_5.jpg",
      "source": "instagram",
      "width": 1254,
      "height": 1254,
      "orientation": "square",
      "postCode": "DcWMxC8ukXD",
      "slideIndex": 0,
      "caption": "💜 ¡Tenemos buenas noticias para ti! 🏋️‍♀️🔥\n\nSi ya fuiste cliente de Gym Vida Fit, ahora puedes regresar SIN PAGAR REINSCRIPCIÓN. 🙌\n\n💥 Reinscripción: RD$0\n💪 Solo pagas tu mensualidad.\n\n¡Es hora de volver! Tu mejor versión te está esperando. 💜🔥",
      "location": "Higüey, La Altagracia, Dominican Republic",
      "realProjectName": "",
      "aestheticTier": "off_topic",
      "extractedFactsFromGraphic": "¡Adiós a la reactivación! Reactivación RD$ 0, solo pagas tu mensualidad. Si ya fuiste cliente, puedes volver. ¡Vuelve a entrenar, vuelve a tu mejor versión! 3 sucursales en Higüey: Antiguo Montana frente a gal, Frente a la UASD, La Zona.",
      "isQuoteOrTextGraphic": true,
      "hasBrandTypography": true,
      "isConstructionOrRough": false,
      "isEventOrOffTopic": false,
      "isRawIntraoralOrSurgical": false,
      "isCollage": false,
      "hasWatermark": false,
      "beforeAfterRole": "none",
      "recommendedSlot": "discard",
      "heroScore": 1,
      "qualityReason": "Es un flyer promocional corporativo con información de reactivación y sucursales.",
      "usableAs": [
        "discard"
      ],
      "categorySlug": "grafico-texto",
      "categoryLabel": "Gráfico con Texto",
      "subject": "Flyer anunciando reactivación gratuita para exclientes de Gym Vida Fit en sus tres sucursales.",
      "projectHint": ""
    },
    {
      "filename": "post_6.jpg",
      "url": "/clients/gymvidafit_rd/raw/post_6.jpg",
      "source": "instagram",
      "width": 1448,
      "height": 1931,
      "orientation": "portrait",
      "postCode": "DcCuNWztoro",
      "slideIndex": 0,
      "caption": "",
      "location": "Higüey, La Altagracia, Dominican Republic",
      "realProjectName": "",
      "aestheticTier": "off_topic",
      "extractedFactsFromGraphic": "Hoy viernes eres un campeón si llegaste a cumplir tu semana de entrenamiento. ¡Felicidades!",
      "isQuoteOrTextGraphic": true,
      "hasBrandTypography": true,
      "isConstructionOrRough": false,
      "isEventOrOffTopic": false,
      "isRawIntraoralOrSurgical": false,
      "isCollage": false,
      "hasWatermark": false,
      "beforeAfterRole": "none",
      "recommendedSlot": "discard",
      "heroScore": 1,
      "qualityReason": "Es un gráfico conmemorativo de fin de semana y texto tipográfico motivacional.",
      "usableAs": [
        "discard"
      ],
      "categorySlug": "grafico-texto",
      "categoryLabel": "Gráfico con Texto",
      "subject": "Afiche motivacional de felicitación por completar la semana de entrenamiento.",
      "projectHint": ""
    },
    {
      "filename": "post_7.jpg",
      "url": "/clients/gymvidafit_rd/raw/post_7.jpg",
      "source": "instagram",
      "width": 1254,
      "height": 1254,
      "orientation": "square",
      "postCode": "Db_wBF8yDSQ",
      "slideIndex": 0,
      "caption": "El verdadero ejercicio de paciencia en el gym: esperar que suelten la máquina 😂📱💀\n\n¿Te ha pasado? 👀 Etiqueta al que se adueña de la máquina para ver el celular 😂👇\n\n#GymVidaFit #GymHumor #VidaFit #Higuey #GymRD",
      "location": "Higüey, La Altagracia, Dominican Republic",
      "realProjectName": "",
      "aestheticTier": "off_topic",
      "extractedFactsFromGraphic": "",
      "isQuoteOrTextGraphic": true,
      "hasBrandTypography": true,
      "isConstructionOrRough": false,
      "isEventOrOffTopic": false,
      "isRawIntraoralOrSurgical": false,
      "isCollage": false,
      "hasWatermark": false,
      "beforeAfterRole": "none",
      "recommendedSlot": "discard",
      "heroScore": 1,
      "qualityReason": "Es un meme humorístico sobre situaciones cotidianas en el gimnasio con texto superpuesto.",
      "usableAs": [
        "discard"
      ],
      "categorySlug": "grafico-texto",
      "categoryLabel": "Gráfico con Texto",
      "subject": "Imagen humorística de un usuario esperando a que otro desocupe la máquina mientras usa el celular.",
      "projectHint": ""
    },
    {
      "filename": "post_8.jpg",
      "url": "/clients/gymvidafit_rd/raw/post_8.jpg",
      "source": "instagram",
      "width": 1254,
      "height": 1254,
      "orientation": "square",
      "postCode": "Db6dMBlSbyM",
      "slideIndex": 0,
      "caption": "🔥 ¡No lo pienses más! Etiqueta a tu compañero de entrenamiento y vengan juntos a aprovechar la promoción. 💪🏻💜\n\nO más directa:\n\n📲 Escríbenos ahora y asegura la promoción para ti y tu compañero. ¡Cupos por tiempo limitado! ⏳🔥",
      "location": "Higüey, La Altagracia, Dominican Republic",
      "realProjectName": "",
      "aestheticTier": "off_topic",
      "extractedFactsFromGraphic": "Ven con tu compañero, por 2 no pagas inscripción, solo el mes. Tiempo limitado.",
      "isQuoteOrTextGraphic": true,
      "hasBrandTypography": true,
      "isConstructionOrRough": false,
      "isEventOrOffTopic": false,
      "isRawIntraoralOrSurgical": false,
      "isCollage": false,
      "hasWatermark": false,
      "beforeAfterRole": "none",
      "recommendedSlot": "discard",
      "heroScore": 1,
      "qualityReason": "Es un flyer publicitario enfocado en una promoción de inscripción en pareja.",
      "usableAs": [
        "discard"
      ],
      "categorySlug": "grafico-texto",
      "categoryLabel": "Gráfico con Texto",
      "subject": "Flyer de oferta especial para entrenar en pareja sin pagar inscripción.",
      "projectHint": ""
    },
    {
      "filename": "post_9.jpg",
      "url": "/clients/gymvidafit_rd/raw/post_9.jpg",
      "source": "instagram",
      "width": 1402,
      "height": 1753,
      "orientation": "portrait",
      "postCode": "Db6cwuWSvlC",
      "slideIndex": 0,
      "caption": "🔥 ¡Entrenar acompañado es mejor! 💪🏻💜\n\nVen con tu compañero y los 2 no pagan inscripción, solo pagan el mes. 🏋️‍♀️🏋️‍♂️\n\n⏳ ¡Por tiempo limitado!\n\n📍 Gym Vida Fit",
      "location": "Higüey, La Altagracia, Dominican Republic",
      "realProjectName": "",
      "aestheticTier": "off_topic",
      "extractedFactsFromGraphic": "Gym Vida Fit: Promoción 'Ven con tu compañero y los 2 no pagan inscripción, solo pagan el mes. Por tiempo limitado'.",
      "isQuoteOrTextGraphic": true,
      "hasBrandTypography": true,
      "isConstructionOrRough": false,
      "isEventOrOffTopic": false,
      "isRawIntraoralOrSurgical": false,
      "isCollage": false,
      "hasWatermark": false,
      "beforeAfterRole": "none",
      "recommendedSlot": "discard",
      "heroScore": 1,
      "qualityReason": "Es un flyer promocional con texto publicitario encima y marca de agua del gimnasio, no es una foto limpia.",
      "usableAs": [
        "discard"
      ],
      "categorySlug": "grafico-texto",
      "categoryLabel": "Gráfico con Texto",
      "subject": "Flyer publicitario de Gym Vida Fit anunciando promoción por tiempo limitado.",
      "projectHint": ""
    },
    {
      "filename": "post_10.jpg",
      "url": "/clients/gymvidafit_rd/raw/post_10.jpg",
      "source": "instagram",
      "width": 1273,
      "height": 1236,
      "orientation": "square",
      "postCode": "Db6Zq0PyZQU",
      "slideIndex": 0,
      "caption": "Mentira no es 🤣🤣",
      "location": "Higüey, La Altagracia, Dominican Republic",
      "realProjectName": "",
      "aestheticTier": "off_topic",
      "extractedFactsFromGraphic": "El gimnasio es mi lugar feliz / Yo también en el gimnasio",
      "isQuoteOrTextGraphic": true,
      "hasBrandTypography": true,
      "isConstructionOrRough": false,
      "isEventOrOffTopic": false,
      "isRawIntraoralOrSurgical": false,
      "isCollage": false,
      "hasWatermark": false,
      "beforeAfterRole": "none",
      "recommendedSlot": "discard",
      "heroScore": 1,
      "qualityReason": "Es un meme de humor con texto y una muñeca entrenando, sin utilidad para la galería principal.",
      "usableAs": [
        "discard"
      ],
      "categorySlug": "grafico-texto",
      "categoryLabel": "Gráfico con Texto",
      "subject": "Meme humorístico sobre entrenar en el gimnasio utilizando una muñeca en la prensa de piernas.",
      "projectHint": ""
    },
    {
      "filename": "post_11.jpg",
      "url": "/clients/gymvidafit_rd/raw/post_11.jpg",
      "source": "instagram",
      "width": 1347,
      "height": 1679,
      "orientation": "portrait",
      "postCode": "DULm3kGDor1",
      "slideIndex": 0,
      "caption": "Porque el amor también se celebra… 💕\n👉 Inscripción GRATIS por el Mes del Amor y la Amistad",
      "location": "Higüey, La Altagracia, Dominican Republic",
      "realProjectName": "",
      "aestheticTier": "off_topic",
      "extractedFactsFromGraphic": "Gym Vida Fit: Mes del Amor y la Amistad - Inscripción GRATIS si vienes en pareja o con un amigo.",
      "isQuoteOrTextGraphic": true,
      "hasBrandTypography": true,
      "isConstructionOrRough": false,
      "isEventOrOffTopic": false,
      "isRawIntraoralOrSurgical": false,
      "isCollage": false,
      "hasWatermark": false,
      "beforeAfterRole": "none",
      "recommendedSlot": "discard",
      "heroScore": 1,
      "qualityReason": "Es un flyer con texto institucional y promocional del Mes del Amor y la Amistad.",
      "usableAs": [
        "discard"
      ],
      "categorySlug": "grafico-texto",
      "categoryLabel": "Gráfico con Texto",
      "subject": "Flyer promocional del mes del amor y la amistad con oferta de inscripción gratis en pareja.",
      "projectHint": ""
    },
    {
      "filename": "post_12.jpg",
      "url": "/clients/gymvidafit_rd/raw/post_12.jpg",
      "source": "instagram",
      "width": 1080,
      "height": 1080,
      "orientation": "square",
      "postCode": "DTsiSYvDg_Z",
      "slideIndex": 0,
      "caption": "",
      "location": "Higüey, La Altagracia, Dominican Republic",
      "realProjectName": "",
      "aestheticTier": "off_topic",
      "extractedFactsFromGraphic": "21 de Enero: Feliz día de Nuestra Virgen de la Altagracia, horario especial de 5:00 Am a 7:00 Pm.",
      "isQuoteOrTextGraphic": true,
      "hasBrandTypography": true,
      "isConstructionOrRough": false,
      "isEventOrOffTopic": false,
      "isRawIntraoralOrSurgical": false,
      "isCollage": false,
      "hasWatermark": false,
      "beforeAfterRole": "none",
      "recommendedSlot": "discard",
      "heroScore": 1,
      "qualityReason": "Es un aviso especial por día festivo local con texto superpuesto.",
      "usableAs": [
        "discard"
      ],
      "categorySlug": "grafico-texto",
      "categoryLabel": "Gráfico con Texto",
      "subject": "Flyer conmemorativo del Día de Nuestra Señora de la Altagracia con horario especial.",
      "projectHint": ""
    },
    {
      "filename": "post_13.jpg",
      "url": "/clients/gymvidafit_rd/raw/post_13.jpg",
      "source": "instagram",
      "width": 1440,
      "height": 1918,
      "orientation": "portrait",
      "postCode": "DPMVeYIjnbO",
      "slideIndex": 0,
      "caption": "🎉 ¡Estamos de fiesta en VIDA FIT! 🎉\nCumplimos 2 años y lo celebramos contigo 💪✨.\nPor tiempo limitado disfruta de inscripción y reinscripción GRATIS 🏋️‍♀️🔥.\n\nNo dejes pasar esta oportunidad de entrenar, crecer y ser parte de nuestra familia fit ❤️.\n\n📌 Válido solo durante el mes de Osctubre.",
      "location": "Higüey, La Altagracia, Dominican Republic",
      "realProjectName": "",
      "aestheticTier": "off_topic",
      "extractedFactsFromGraphic": "Gym Vida Fit: Celebra nuestro aniversario 2. Inscripción y reinscripción GRATIS todo el mes de octubre.",
      "isQuoteOrTextGraphic": true,
      "hasBrandTypography": true,
      "isConstructionOrRough": false,
      "isEventOrOffTopic": false,
      "isRawIntraoralOrSurgical": false,
      "isCollage": false,
      "hasWatermark": false,
      "beforeAfterRole": "none",
      "recommendedSlot": "discard",
      "heroScore": 1,
      "qualityReason": "Es un flyer de aniversario con superposición de texto y elementos gráficos festivos.",
      "usableAs": [
        "discard"
      ],
      "categorySlug": "grafico-texto",
      "categoryLabel": "Gráfico con Texto",
      "subject": "Flyer de celebración del segundo aniversario del gimnasio con inscripción y reinscripción gratis en octubre.",
      "projectHint": ""
    },
    {
      "filename": "post_14.jpg",
      "url": "/clients/gymvidafit_rd/raw/post_14.jpg",
      "source": "instagram",
      "width": 1080,
      "height": 1080,
      "orientation": "square",
      "postCode": "DOH0ZcjDFsS",
      "slideIndex": 0,
      "caption": "",
      "location": "Higüey, La Altagracia, Dominican Republic",
      "realProjectName": "",
      "aestheticTier": "off_topic",
      "extractedFactsFromGraphic": "Sucursales y Horarios Gym Vida Fit: 1) Bienvenidos Creales, Antiguo Montana frente al parque de la salud, Higüey RD. Lunes a Viernes 5:00 Am - 11:00 pm, Sábado 6:00 Am - 7:00 pm. 2) Jose Audilio, frente a la Universidad UASD, El Cure, Higüey RD. Lunes a Viernes 5:00 am - 9:30 pm, Sábado 6:00 am - 3:00 pm.",
      "isQuoteOrTextGraphic": true,
      "hasBrandTypography": true,
      "isConstructionOrRough": false,
      "isEventOrOffTopic": false,
      "isRawIntraoralOrSurgical": false,
      "isCollage": false,
      "hasWatermark": false,
      "beforeAfterRole": "none",
      "recommendedSlot": "discard",
      "heroScore": 1,
      "qualityReason": "Es una infografía informativa con los horarios y direcciones de las sucursales.",
      "usableAs": [
        "discard"
      ],
      "categorySlug": "grafico-texto",
      "categoryLabel": "Gráfico con Texto",
      "subject": "Infografía con horarios y direcciones detalladas de las sucursales del gimnasio.",
      "projectHint": ""
    },
    {
      "filename": "post_15.jpg",
      "url": "/clients/gymvidafit_rd/raw/post_15.jpg",
      "source": "instagram",
      "width": 1080,
      "height": 1080,
      "orientation": "square",
      "postCode": "DN8lwuHjqbV",
      "slideIndex": 0,
      "caption": "Ven y visita nuestras Instalaciones 💜",
      "location": "Higüey, La Altagracia, Dominican Republic",
      "realProjectName": "",
      "aestheticTier": "off_topic",
      "extractedFactsFromGraphic": "Direcciones de sucursales: - Bienvenidos Creales, Antiguo Montana – Frente al parque de la salud. - Jose Audilio, Frente a la Universidad UASD – El Cure",
      "isQuoteOrTextGraphic": true,
      "hasBrandTypography": true,
      "isConstructionOrRough": false,
      "isEventOrOffTopic": false,
      "isRawIntraoralOrSurgical": false,
      "isCollage": false,
      "hasWatermark": false,
      "beforeAfterRole": "none",
      "recommendedSlot": "discard",
      "heroScore": 1,
      "qualityReason": "Es un flyer institucional que muestra la ubicación geográfica en mapa y texto.",
      "usableAs": [
        "discard"
      ],
      "categorySlug": "grafico-texto",
      "categoryLabel": "Gráfico con Texto",
      "subject": "Flyer informativo sobre las ubicaciones y mapa de acceso de las sucursales.",
      "projectHint": ""
    },
    {
      "filename": "post_16.jpg",
      "url": "/clients/gymvidafit_rd/raw/post_16.jpg",
      "source": "instagram",
      "width": 1440,
      "height": 1866,
      "orientation": "portrait",
      "postCode": "DNoGlmZOCMS",
      "slideIndex": 0,
      "caption": "",
      "location": "Higüey, La Altagracia, Dominican Republic",
      "realProjectName": "",
      "aestheticTier": "off_topic",
      "extractedFactsFromGraphic": "Gym Vida Fit características y sucursales: Equipamiento de última generación, entrenadores capacitados. Sucursales: - Bienvenidos creales antiguo Montana, - Jose Audilio frente a la universidad UASD",
      "isQuoteOrTextGraphic": true,
      "hasBrandTypography": true,
      "isConstructionOrRough": false,
      "isEventOrOffTopic": false,
      "isRawIntraoralOrSurgical": false,
      "isCollage": false,
      "hasWatermark": false,
      "beforeAfterRole": "none",
      "recommendedSlot": "discard",
      "heroScore": 1,
      "qualityReason": "Es un flyer publicitario que detalla amenidades y sucursales con diseño gráfico superpuesto.",
      "usableAs": [
        "discard"
      ],
      "categorySlug": "grafico-texto",
      "categoryLabel": "Gráfico con Texto",
      "subject": "Flyer corporativo que destaca equipamiento, entrenadores y sucursales.",
      "projectHint": ""
    },
    {
      "filename": "post_17.jpg",
      "url": "/clients/gymvidafit_rd/raw/post_17.jpg",
      "source": "instagram",
      "width": 1080,
      "height": 1080,
      "orientation": "square",
      "postCode": "DNfvv08urH3",
      "slideIndex": 0,
      "caption": "Hoy es un buen dia para empezar .",
      "location": "Higüey, La Altagracia, Dominican Republic",
      "realProjectName": "",
      "aestheticTier": "off_topic",
      "extractedFactsFromGraphic": "Redes: @gymvidafit_rd. ¡Empeiza hoy! No busques excusas, busca resultados.",
      "isQuoteOrTextGraphic": true,
      "hasBrandTypography": true,
      "isConstructionOrRough": false,
      "isEventOrOffTopic": false,
      "isRawIntraoralOrSurgical": false,
      "isCollage": true,
      "hasWatermark": false,
      "beforeAfterRole": "none",
      "recommendedSlot": "discard",
      "heroScore": 1,
      "qualityReason": "Es una pieza gráfica publicitaria en formato collage con texto superpuesto.",
      "usableAs": [
        "discard"
      ],
      "categorySlug": "grafico-texto",
      "categoryLabel": "Gráfico con Texto",
      "subject": "Collage de tres imágenes de atletas entrenando en el gimnasio con texto promocional sobrepuesto.",
      "projectHint": ""
    },
    {
      "filename": "post_18.jpg",
      "url": "/clients/gymvidafit_rd/raw/post_18.jpg",
      "source": "instagram",
      "width": 1136,
      "height": 1261,
      "orientation": "square",
      "postCode": "DeXIzsSykzA",
      "slideIndex": 0,
      "caption": "¡PUERTAS ABIERTAS EN GYM VIDA FIT! 💪🏻\n\n📍 Sucursal La Zona\n\n¿Quieres conocer nuestro gimnasio? 🏋️‍♀️\n\n¡Puedes visitarnos! Ven a conocer nuestras instalaciones, nuestros equipos y el ambiente que tenemos preparado para ti.\n\n💜 ¡Te esperamos con las puertas abiertas!",
      "location": "",
      "realProjectName": "",
      "aestheticTier": "off_topic",
      "extractedFactsFromGraphic": "PUERTAS ABIERTAS EN GYM VIDA FIT! Sucursal La Zona. Si quieres venir a conocer nuestras instalaciones ¡Estás invitado!",
      "isQuoteOrTextGraphic": true,
      "hasBrandTypography": true,
      "isConstructionOrRough": false,
      "isEventOrOffTopic": false,
      "isRawIntraoralOrSurgical": false,
      "isCollage": false,
      "hasWatermark": false,
      "beforeAfterRole": "none",
      "recommendedSlot": "discard",
      "heroScore": 1,
      "qualityReason": "Es un flyer promocional con texto y diseño gráfico sobre las instalaciones.",
      "usableAs": [
        "discard"
      ],
      "categorySlug": "grafico-texto",
      "categoryLabel": "Gráfico con Texto",
      "subject": "Flyer publicitario de puertas abiertas en la sucursal La Zona de Gym Vida Fit.",
      "projectHint": ""
    },
    {
      "filename": "post_19.jpg",
      "url": "/clients/gymvidafit_rd/raw/post_19.jpg",
      "source": "instagram",
      "width": 1365,
      "height": 1820,
      "orientation": "portrait",
      "postCode": "Dd-ineyO3tl",
      "slideIndex": 0,
      "caption": "Estamos de aniversario 🔥",
      "location": "",
      "realProjectName": "",
      "aestheticTier": "off_topic",
      "extractedFactsFromGraphic": "Por motivo de aniversario premiamos a nuestros clientes. Trae un nuevo miembro y recibe un bono de RD$500.",
      "isQuoteOrTextGraphic": true,
      "hasBrandTypography": true,
      "isConstructionOrRough": false,
      "isEventOrOffTopic": false,
      "isRawIntraoralOrSurgical": false,
      "isCollage": false,
      "hasWatermark": false,
      "beforeAfterRole": "none",
      "recommendedSlot": "discard",
      "heroScore": 1,
      "qualityReason": "Es un flyer promocional de aniversario con oferta de referidos.",
      "usableAs": [
        "discard"
      ],
      "categorySlug": "grafico-texto",
      "categoryLabel": "Gráfico con Texto",
      "subject": "Flyer promocional anunciando bono de aniversario por referir un nuevo miembro.",
      "projectHint": ""
    },
    {
      "filename": "post_20.jpg",
      "url": "/clients/gymvidafit_rd/raw/post_20.jpg",
      "source": "instagram",
      "width": 1365,
      "height": 1820,
      "orientation": "portrait",
      "postCode": "Ddrll4sS8jc",
      "slideIndex": 0,
      "caption": "",
      "location": "",
      "realProjectName": "",
      "aestheticTier": "off_topic",
      "extractedFactsFromGraphic": "Día de las Mercedes hoy. Horario normal: 5:00 AM / 10:00 PM",
      "isQuoteOrTextGraphic": true,
      "hasBrandTypography": true,
      "isConstructionOrRough": false,
      "isEventOrOffTopic": false,
      "isRawIntraoralOrSurgical": false,
      "isCollage": false,
      "hasWatermark": false,
      "beforeAfterRole": "none",
      "recommendedSlot": "discard",
      "heroScore": 1,
      "qualityReason": "Es un aviso informativo de horario especial de feriado con texto superpuesto.",
      "usableAs": [
        "discard"
      ],
      "categorySlug": "grafico-texto",
      "categoryLabel": "Gráfico con Texto",
      "subject": "Flyer informativo sobre el horario del gimnasio por el Día de las Mercedes.",
      "projectHint": ""
    },
    {
      "filename": "post_21.jpg",
      "url": "/clients/gymvidafit_rd/raw/post_21.jpg",
      "source": "instagram",
      "width": 1254,
      "height": 1254,
      "orientation": "square",
      "postCode": "DdPr8o7yVhp",
      "slideIndex": 0,
      "caption": "✨ ¡Recuerden que tenemos esta oferta disponible durante todo el mes de septiembre! 🔥\n\n¡Aprovéchenla ! 💪🏽",
      "location": "",
      "realProjectName": "",
      "aestheticTier": "off_topic",
      "extractedFactsFromGraphic": "Ven con tu amigo y no paguen inscripción durante todo el mes de septiembre.",
      "isQuoteOrTextGraphic": true,
      "hasBrandTypography": true,
      "isConstructionOrRough": false,
      "isEventOrOffTopic": false,
      "isRawIntraoralOrSurgical": false,
      "isCollage": false,
      "hasWatermark": false,
      "beforeAfterRole": "none",
      "recommendedSlot": "discard",
      "heroScore": 1,
      "qualityReason": "Es una pieza gráfica publicitaria que anuncia una oferta para el mes de septiembre.",
      "usableAs": [
        "discard"
      ],
      "categorySlug": "grafico-texto",
      "categoryLabel": "Gráfico con Texto",
      "subject": "Flyer promocional ofreciendo cero costo de inscripción al venir con un amigo en septiembre.",
      "projectHint": ""
    },
    {
      "filename": "post_22.jpg",
      "url": "/clients/gymvidafit_rd/raw/post_22.jpg",
      "source": "instagram",
      "width": 1371,
      "height": 1639,
      "orientation": "portrait",
      "postCode": "Dc_YdUxuUHz",
      "slideIndex": 0,
      "caption": "Buenos Dias ya entrenaron???",
      "location": "",
      "realProjectName": "",
      "aestheticTier": "off_topic",
      "extractedFactsFromGraphic": "Cuando haces 3 sentadillas y ya buscas el cambio",
      "isQuoteOrTextGraphic": true,
      "hasBrandTypography": false,
      "isConstructionOrRough": false,
      "isEventOrOffTopic": false,
      "isRawIntraoralOrSurgical": false,
      "isCollage": false,
      "hasWatermark": false,
      "beforeAfterRole": "none",
      "recommendedSlot": "discard",
      "heroScore": 1,
      "qualityReason": "Es un meme humorístico con texto superpuesto sobre una imagen editada de gatos.",
      "usableAs": [
        "discard"
      ],
      "categorySlug": "grafico-texto",
      "categoryLabel": "Gráfico con Texto",
      "subject": "Imagen humorística de gatos parados frente a un espejo en un gimnasio con texto de broma.",
      "projectHint": ""
    },
    {
      "filename": "post_23.jpg",
      "url": "/clients/gymvidafit_rd/raw/post_23.jpg",
      "source": "instagram",
      "width": 1440,
      "height": 1914,
      "orientation": "portrait",
      "postCode": "DUO6h9wgFSF",
      "slideIndex": 1,
      "caption": "Regresé pero esta vez con más enfoque, más hambre y menos ruido. 🔥\n\nREY FITNESS 👑\n\nFotos @ycastillophotography 📸",
      "location": "Higüey, La Altagracia, Dominican Republic",
      "realProjectName": "",
      "aestheticTier": "catalog",
      "extractedFactsFromGraphic": "",
      "isQuoteOrTextGraphic": false,
      "hasBrandTypography": false,
      "isConstructionOrRough": false,
      "isEventOrOffTopic": false,
      "isRawIntraoralOrSurgical": false,
      "isCollage": false,
      "hasWatermark": false,
      "beforeAfterRole": "none",
      "recommendedSlot": "team",
      "heroScore": 7,
      "qualityReason": "Retrato profesional de un coach sosteniendo un plicómetro, ideal para la sección de equipo o entrenadores.",
      "usableAs": [
        "service",
        "project"
      ],
      "categorySlug": "coaches",
      "categoryLabel": "Coaches",
      "subject": "Retrato de estudio de un coach de fitness masculino sentado con mancuernas y un calibrador de grasa corporal.",
      "projectHint": ""
    },
    {
      "filename": "post_24.jpg",
      "url": "/clients/gymvidafit_rd/raw/post_24.jpg",
      "source": "instagram",
      "width": 1440,
      "height": 1914,
      "orientation": "portrait",
      "postCode": "DUO6h9wgFSF",
      "slideIndex": 2,
      "caption": "Regresé pero esta vez con más enfoque, más hambre y menos ruido. 🔥\n\nREY FITNESS 👑\n\nFotos @ycastillophotography 📸",
      "location": "Higüey, La Altagracia, Dominican Republic",
      "realProjectName": "",
      "aestheticTier": "catalog",
      "extractedFactsFromGraphic": "",
      "isQuoteOrTextGraphic": false,
      "hasBrandTypography": false,
      "isConstructionOrRough": false,
      "isEventOrOffTopic": false,
      "isRawIntraoralOrSurgical": false,
      "isCollage": false,
      "hasWatermark": false,
      "beforeAfterRole": "none",
      "recommendedSlot": "team",
      "heroScore": 7,
      "qualityReason": "Retrato profesional de un coach posando con mancuernas en estudio, ideal para la sección de equipo.",
      "usableAs": [
        "service",
        "project"
      ],
      "categorySlug": "coaches",
      "categoryLabel": "Coaches",
      "subject": "Retrato de estudio de un coach de fitness masculino posando junto a mancuernas sobre cubos blancos.",
      "projectHint": ""
    },
    {
      "filename": "post_25.jpg",
      "url": "/clients/gymvidafit_rd/raw/post_25.jpg",
      "source": "instagram",
      "width": 940,
      "height": 788,
      "orientation": "landscape",
      "postCode": "DTVddNmjvaw",
      "slideIndex": 0,
      "caption": "Plan Menores de Edad 2026\n\nDiseñado especialmente para jóvenes entre 13 y 17 años.\nUn plan accesible, seguro y pensado para su bienestar.\n\n💰 Inversión: RD$990\n📞 Solicita información hoy",
      "location": "Higüey, La Altagracia, Dominican Republic",
      "realProjectName": "",
      "aestheticTier": "off_topic",
      "extractedFactsFromGraphic": "Plan Menores de Edad 2026 para jóvenes entre 13 y 17 años. Inversión: RD$990. Promoción válida para nuevos miembros.",
      "isQuoteOrTextGraphic": true,
      "hasBrandTypography": true,
      "isConstructionOrRough": false,
      "isEventOrOffTopic": false,
      "isRawIntraoralOrSurgical": false,
      "isCollage": false,
      "hasWatermark": false,
      "beforeAfterRole": "none",
      "recommendedSlot": "discard",
      "heroScore": 1,
      "qualityReason": "Es un flyer promocional con texto superpuesto sobre fondo oscuro, no es una foto real de servicio.",
      "usableAs": [
        "discard"
      ],
      "categorySlug": "grafico-texto",
      "categoryLabel": "Gráfico con Texto",
      "subject": "Flyer informativo sobre el Plan Menores de Edad 2026 con costo de RD$990.",
      "projectHint": ""
    },
    {
      "filename": "post_26.jpg",
      "url": "/clients/gymvidafit_rd/raw/post_26.jpg",
      "source": "instagram",
      "width": 1347,
      "height": 1679,
      "orientation": "portrait",
      "postCode": "DS5TNkZjhX6",
      "slideIndex": 0,
      "caption": "",
      "location": "",
      "realProjectName": "",
      "aestheticTier": "off_topic",
      "extractedFactsFromGraphic": "Nuevo horario 2026: Lunes a viernes de 5:00 am a 10:00 pm, Sábado de 6:00 am a 7:00 pm.",
      "isQuoteOrTextGraphic": true,
      "hasBrandTypography": true,
      "isConstructionOrRough": false,
      "isEventOrOffTopic": false,
      "isRawIntraoralOrSurgical": false,
      "isCollage": false,
      "hasWatermark": false,
      "beforeAfterRole": "none",
      "recommendedSlot": "discard",
      "heroScore": 1,
      "qualityReason": "Es un gráfico de texto e información de horarios sobre fondo oscuro.",
      "usableAs": [
        "discard"
      ],
      "categorySlug": "grafico-texto",
      "categoryLabel": "Gráfico con Texto",
      "subject": "Infografía con los nuevos horarios del gimnasio para el año 2026.",
      "projectHint": ""
    },
    {
      "filename": "post_27.jpg",
      "url": "/clients/gymvidafit_rd/raw/post_27.jpg",
      "source": "instagram",
      "width": 1347,
      "height": 1679,
      "orientation": "portrait",
      "postCode": "DSShIdxDi4y",
      "slideIndex": 0,
      "caption": "Nuestro Horario para esta navidad 🕣🎄",
      "location": "",
      "realProjectName": "",
      "aestheticTier": "off_topic",
      "extractedFactsFromGraphic": "Horario navideño: 24 de diciembre de 05:00 a.m. - 05:00 p.m., 25 de diciembre no laborable, 31 de diciembre de 05:00 a.m. - 05:00 p.m., 1 de enero no laborable.",
      "isQuoteOrTextGraphic": true,
      "hasBrandTypography": true,
      "isConstructionOrRough": false,
      "isEventOrOffTopic": false,
      "isRawIntraoralOrSurgical": false,
      "isCollage": false,
      "hasWatermark": false,
      "beforeAfterRole": "none",
      "recommendedSlot": "discard",
      "heroScore": 1,
      "qualityReason": "Es un flyer festivo con información de horarios navideños.",
      "usableAs": [
        "discard"
      ],
      "categorySlug": "grafico-texto",
      "categoryLabel": "Gráfico con Texto",
      "subject": "Flyer temático de navidad con los horarios especiales de operación.",
      "projectHint": ""
    },
    {
      "filename": "post_28.jpg",
      "url": "/clients/gymvidafit_rd/raw/post_28.jpg",
      "source": "instagram",
      "width": 1347,
      "height": 1679,
      "orientation": "portrait",
      "postCode": "DRSJi7_Dn3Y",
      "slideIndex": 0,
      "caption": "Si no pudiste aprovechar las inscripciones gratis, esta es tu oportunidad. ¡No la dejes pasar!",
      "location": "",
      "realProjectName": "",
      "aestheticTier": "off_topic",
      "extractedFactsFromGraphic": "Black Friday: Inscripción gratis.",
      "isQuoteOrTextGraphic": true,
      "hasBrandTypography": true,
      "isConstructionOrRough": false,
      "isEventOrOffTopic": false,
      "isRawIntraoralOrSurgical": false,
      "isCollage": false,
      "hasWatermark": false,
      "beforeAfterRole": "none",
      "recommendedSlot": "discard",
      "heroScore": 1,
      "qualityReason": "Es un diseño publicitario de Black Friday con texto e ilustración.",
      "usableAs": [
        "discard"
      ],
      "categorySlug": "grafico-texto",
      "categoryLabel": "Gráfico con Texto",
      "subject": "Anuncio promocional de Black Friday ofreciendo inscripción gratuita.",
      "projectHint": ""
    },
    {
      "filename": "post_29.jpg",
      "url": "/clients/gymvidafit_rd/raw/post_29.jpg",
      "source": "instagram",
      "width": 1185,
      "height": 1580,
      "orientation": "portrait",
      "postCode": "DQ0APVUjrf5",
      "slideIndex": 0,
      "caption": "Estaremos laborando en nuestro horario habitual .\nLos esperamos 🫶🏻💜",
      "location": "",
      "realProjectName": "",
      "aestheticTier": "off_topic",
      "extractedFactsFromGraphic": "Este lunes gym abierto, horario normal.",
      "isQuoteOrTextGraphic": true,
      "hasBrandTypography": true,
      "isConstructionOrRough": false,
      "isEventOrOffTopic": false,
      "isRawIntraoralOrSurgical": false,
      "isCollage": false,
      "hasWatermark": false,
      "beforeAfterRole": "none",
      "recommendedSlot": "discard",
      "heroScore": 1,
      "qualityReason": "Es un comunicado con texto superpuesto sobre foto de fondo.",
      "usableAs": [
        "discard"
      ],
      "categorySlug": "grafico-texto",
      "categoryLabel": "Gráfico con Texto",
      "subject": "Aviso de apertura en horario normal para el próximo lunes.",
      "projectHint": ""
    },
    {
      "filename": "post_30.jpg",
      "url": "/clients/gymvidafit_rd/raw/post_30.jpg",
      "source": "instagram",
      "width": 1080,
      "height": 1080,
      "orientation": "square",
      "postCode": "DQhsjUyjiim",
      "slideIndex": 0,
      "caption": "Aprovecha nuestros planes 🔥🔥",
      "location": "",
      "realProjectName": "",
      "aestheticTier": "off_topic",
      "extractedFactsFromGraphic": "Plan Anual 12 meses $12,000. Plan Semestral 6 meses $6,600. Plan Trimestral 3 meses $3,600. Inscripción 100% gratis.",
      "isQuoteOrTextGraphic": true,
      "hasBrandTypography": true,
      "isConstructionOrRough": false,
      "isEventOrOffTopic": false,
      "isRawIntraoralOrSurgical": false,
      "isCollage": false,
      "hasWatermark": false,
      "beforeAfterRole": "none",
      "recommendedSlot": "discard",
      "heroScore": 1,
      "qualityReason": "Es una tabla de precios e infografía de planes del gimnasio.",
      "usableAs": [
        "discard"
      ],
      "categorySlug": "grafico-texto",
      "categoryLabel": "Gráfico con Texto",
      "subject": "Listado de tarifas e inversión para planes anual, semestral y trimestral.",
      "projectHint": ""
    },
    {
      "filename": "post_31.jpg",
      "url": "/clients/gymvidafit_rd/raw/post_31.jpg",
      "source": "instagram",
      "width": 1440,
      "height": 1920,
      "orientation": "portrait",
      "postCode": "DPT_FW8jvxN",
      "slideIndex": 1,
      "caption": "Aquí no solo entrenamos, ¡disfrutamos el proceso juntos! 💜💪 Ven y sé parte de la familia gym Vida Fit elegant💜#gym #fitfamily",
      "location": "Higüey, La Altagracia, Dominican Republic",
      "realProjectName": "",
      "aestheticTier": "catalog",
      "extractedFactsFromGraphic": "",
      "isQuoteOrTextGraphic": false,
      "hasBrandTypography": false,
      "isConstructionOrRough": false,
      "isEventOrOffTopic": false,
      "isRawIntraoralOrSurgical": false,
      "isCollage": false,
      "hasWatermark": false,
      "beforeAfterRole": "none",
      "recommendedSlot": "service",
      "heroScore": 7,
      "qualityReason": "Fotografía limpia y real de clientas posando en las instalaciones del gimnasio, ideal para la sección de comunidad.",
      "usableAs": [
        "service",
        "project"
      ],
      "categorySlug": "comunidad",
      "categoryLabel": "Comunidad",
      "subject": "Dos jóvenes sonriendo y mostrando sus bíceps dentro de las instalaciones del gimnasio.",
      "projectHint": ""
    },
    {
      "filename": "post_32.jpg",
      "url": "/clients/gymvidafit_rd/raw/post_32.jpg",
      "source": "instagram",
      "width": 1440,
      "height": 1914,
      "orientation": "portrait",
      "postCode": "DPT_FW8jvxN",
      "slideIndex": 2,
      "caption": "Aquí no solo entrenamos, ¡disfrutamos el proceso juntos! 💜💪 Ven y sé parte de la familia gym Vida Fit elegant💜#gym #fitfamily",
      "location": "Higüey, La Altagracia, Dominican Republic",
      "realProjectName": "",
      "aestheticTier": "catalog",
      "extractedFactsFromGraphic": "",
      "isQuoteOrTextGraphic": false,
      "hasBrandTypography": true,
      "isConstructionOrRough": false,
      "isEventOrOffTopic": false,
      "isRawIntraoralOrSurgical": false,
      "isCollage": false,
      "hasWatermark": false,
      "beforeAfterRole": "none",
      "recommendedSlot": "service",
      "heroScore": 7,
      "qualityReason": "Fotografía casual de la comunidad mostrando la indumentaria y ambiente del gimnasio.",
      "usableAs": [
        "service",
        "project"
      ],
      "categorySlug": "comunidad",
      "categoryLabel": "Comunidad",
      "subject": "Dos clientas interactuando y señalando la espalda de la playera con el logotipo del gimnasio.",
      "projectHint": ""
    },
    {
      "filename": "post_33.jpg",
      "url": "/clients/gymvidafit_rd/raw/post_33.jpg",
      "source": "instagram",
      "width": 1200,
      "height": 1312,
      "orientation": "square",
      "postCode": "DgALzeeyCVp",
      "slideIndex": 0,
      "caption": "🔥💜 ¡SE ACABARON LAS EXCUSAS! 💪🏽🏋️‍♀️\n\n🚨 ¡INSCRIPCIÓN TOTALMENTE GRATIS! 🚨\n\nEn GYM VIDA FIT queremos verte alcanzar tu mejor versión. 💜\n\n😍 ¡Aprovecha esta oportunidad y comienza tu transformación HOY!\n\n📍 Promoción disponible en nuestras 3 sucursales:\n\n✅ Antiguo Montana, frente a GAL.\n✅ Frente a la UASD.\n✅ La Zona.\n\n💜 ¡TÚ PONES LAS GANAS, NOSOTROS EL LUGAR! 💪🔥\n\n📲 Escríbenos para más información.\n\n#GymVidaFit #InscripcionGratis #Higuey #FitnessRD #VidaSaludable GymMotivation",
      "location": "Higüey, La Altagracia, Dominican Republic",
      "realProjectName": "",
      "aestheticTier": "off_topic",
      "extractedFactsFromGraphic": "¡INCRIPCIÓN TOTALMENTE GRATIS! En GYM VIDA FIT. Promoción en todas nuestras sucursales: Antiguo Montana (frente a GAL), Frente a la UASD, La Zona.",
      "isQuoteOrTextGraphic": true,
      "hasBrandTypography": true,
      "isConstructionOrRough": false,
      "isEventOrOffTopic": false,
      "isRawIntraoralOrSurgical": false,
      "isCollage": false,
      "hasWatermark": false,
      "beforeAfterRole": "none",
      "recommendedSlot": "discard",
      "heroScore": 1,
      "qualityReason": "Es un flyer promocional con texto publicitario sobre fondo de gimnasio y tipografía de la marca.",
      "usableAs": [
        "discard"
      ],
      "categorySlug": "grafico-texto",
      "categoryLabel": "Gráfico con Texto",
      "subject": "Flyer promocional anunciando inscripción gratis en las sucursales de Gym Vida Fit.",
      "projectHint": ""
    },
    {
      "filename": "post_34.jpg",
      "url": "/clients/gymvidafit_rd/raw/post_34.jpg",
      "source": "instagram",
      "width": 1365,
      "height": 1820,
      "orientation": "portrait",
      "postCode": "DeXJLtwy7zi",
      "slideIndex": 0,
      "caption": "🔥🔥🔥🔥",
      "location": "",
      "realProjectName": "",
      "aestheticTier": "off_topic",
      "extractedFactsFromGraphic": "Sucursal La Zona. Inscripciones abiertas. Puedes inscribirte a partir del lunes.",
      "isQuoteOrTextGraphic": true,
      "hasBrandTypography": true,
      "isConstructionOrRough": false,
      "isEventOrOffTopic": false,
      "isRawIntraoralOrSurgical": false,
      "isCollage": false,
      "hasWatermark": false,
      "beforeAfterRole": "none",
      "recommendedSlot": "discard",
      "heroScore": 1,
      "qualityReason": "Es un flyer institucional con texto superpuesto anunciando inscripciones abiertas en la sucursal La Zona.",
      "usableAs": [
        "discard"
      ],
      "categorySlug": "grafico-texto",
      "categoryLabel": "Gráfico con Texto",
      "subject": "Flyer publicitario que anuncia inscripciones abiertas para la sucursal La Zona.",
      "projectHint": ""
    },
    {
      "filename": "post_35.jpg",
      "url": "/clients/gymvidafit_rd/raw/post_35.jpg",
      "source": "instagram",
      "width": 1254,
      "height": 1254,
      "orientation": "square",
      "postCode": "DfId66AyZvv",
      "slideIndex": 0,
      "caption": "Gym Vida Fit 🔥\n\nGym Vida Fit, gracias por apoyar el deporte, la disciplina y la unión entre comunidades fitness.\n\n#GymVidaFit #RFExperience #Fitness #Higüey",
      "location": "Higüey",
      "realProjectName": "",
      "aestheticTier": "off_topic",
      "extractedFactsFromGraphic": "Patrocinador Oficial de RF Experience. 5K temático ¡Vamos al Flow!",
      "isQuoteOrTextGraphic": true,
      "hasBrandTypography": true,
      "isConstructionOrRough": false,
      "isEventOrOffTopic": false,
      "isRawIntraoralOrSurgical": false,
      "isCollage": false,
      "hasWatermark": false,
      "beforeAfterRole": "none",
      "recommendedSlot": "discard",
      "heroScore": 1,
      "qualityReason": "Es una pieza gráfica publicitaria e informativa sobre patrocinio de un evento deportivo.",
      "usableAs": [
        "discard"
      ],
      "categorySlug": "grafico-texto",
      "categoryLabel": "Gráfico con Texto",
      "subject": "Flyer anunciando a Gym Vida Fit como patrocinador oficial del evento RF Experience 5K.",
      "projectHint": ""
    },
    {
      "filename": "post_36.jpg",
      "url": "/clients/gymvidafit_rd/raw/post_36.jpg",
      "source": "instagram",
      "width": 1328,
      "height": 1760,
      "orientation": "portrait",
      "postCode": "DfzW69QSYpD",
      "slideIndex": 0,
      "caption": "Te esperamos",
      "location": "",
      "realProjectName": "",
      "aestheticTier": "off_topic",
      "extractedFactsFromGraphic": "Zumba con Alleny Quezada en Gym Vida Fit La Zona. Martes 8:00 A.M., Jueves 8:00 P.M.",
      "isQuoteOrTextGraphic": true,
      "hasBrandTypography": true,
      "isConstructionOrRough": false,
      "isEventOrOffTopic": false,
      "isRawIntraoralOrSurgical": false,
      "isCollage": false,
      "hasWatermark": false,
      "beforeAfterRole": "none",
      "recommendedSlot": "discard",
      "heroScore": 1,
      "qualityReason": "Es un flyer de horarios y clases grupales con texto publicitario incrustado.",
      "usableAs": [
        "discard"
      ],
      "categorySlug": "grafico-texto",
      "categoryLabel": "Gráfico con Texto",
      "subject": "Flyer informativo con los horarios de las clases de Zumba en la sucursal La Zona.",
      "projectHint": ""
    }
  ],
  "websiteUrl": "",
  "beforeAfterPairs": [],
  "visualAssets": {
    "logoPath": "raw/logo_real.jpg",
    "originalLogoFilename": "logo_real.jpg",
    "cleanLogoFilename": "",
    "width": 1080,
    "height": 1080,
    "dominantBgHex": "#000000",
    "hasTransparentCutout": false,
    "isLowRes": false,
    "logoPresentation": {
      "filename": "logo_real.jpg",
      "hasTransparentAlpha": false,
      "dominantBgHex": "#000000",
      "bgIsDark": true,
      "aspectRatio": 1,
      "recommendedFrame": "circle-avatar",
      "presentationHint": "Logo oficial cuadrado (`./media/logo_real.jpg`) con su fondo original #000000 (oscuro). Muéstralo SIEMPRE intacto dentro de un emblema limpio de 40–44px (`border-radius: 9999px` o `10px`, `object-fit: cover`, `overflow: hidden`, borde hairline sutil `1px solid var(--border-hairline)`) junto al nombre comercial de la marca. PROHIBIDO aplicar `mix-blend-mode`, filtros invertidos o intentar borrar su fondo."
    },
    "aiGeneratedCount": 0
  },
  "blueprint": {
    "architectureMode": "multi-page",
    "architectureReason": "Se detectaron 3 líneas de servicio reales con evidencia visual propia (Entrenamiento de Fuerza, Comunidad, Instructora de Zumba). Se crea una página principal editorial más 3 subpáginas dedicadas por servicio.",
    "heroMode": "typographic",
    "heroCandidates": [],
    "discardedPhotosCount": 32,
    "discardedPhotos": [
      {
        "filename": "post_1.jpg",
        "url": "/clients/gymvidafit_rd/raw/post_1.jpg",
        "reason": "Es un flyer promocional con texto publicitario y un megas"
      },
      {
        "filename": "post_2.jpg",
        "url": "/clients/gymvidafit_rd/raw/post_2.jpg",
        "reason": "Es un flyer publicitario navideño con texto sobrepuesto."
      },
      {
        "filename": "post_3.jpg",
        "url": "/clients/gymvidafit_rd/raw/post_3.jpg",
        "reason": "Es un meme humorístico con texto sobre una foto de un cachorro en una máquina de gimnasio."
      },
      {
        "filename": "post_4.jpg",
        "url": "/clients/gymvidafit_rd/raw/post_4.jpg",
        "reason": "Es un meme humorístico con texto superior sobre una imagen generada de un mono con ropa deportiva."
      },
      {
        "filename": "post_5.jpg",
        "url": "/clients/gymvidafit_rd/raw/post_5.jpg",
        "reason": "Es un flyer promocional corporativo con información de reactivación y sucursales."
      },
      {
        "filename": "post_6.jpg",
        "url": "/clients/gymvidafit_rd/raw/post_6.jpg",
        "reason": "Es un gráfico conmemorativo de fin de semana y texto tipográfico motivacional."
      },
      {
        "filename": "post_7.jpg",
        "url": "/clients/gymvidafit_rd/raw/post_7.jpg",
        "reason": "Es un meme humorístico sobre situaciones cotidianas en el gimnasio con texto superpuesto."
      },
      {
        "filename": "post_8.jpg",
        "url": "/clients/gymvidafit_rd/raw/post_8.jpg",
        "reason": "Es un flyer publicitario enfocado en una promoción de inscripción en pareja."
      },
      {
        "filename": "post_9.jpg",
        "url": "/clients/gymvidafit_rd/raw/post_9.jpg",
        "reason": "Es un flyer promocional con texto publicitario encima y marca de agua del gimnasio, no es una foto limpia."
      },
      {
        "filename": "post_10.jpg",
        "url": "/clients/gymvidafit_rd/raw/post_10.jpg",
        "reason": "Es un meme de humor con texto y una muñeca entrenando, sin utilidad para la galería principal."
      },
      {
        "filename": "post_11.jpg",
        "url": "/clients/gymvidafit_rd/raw/post_11.jpg",
        "reason": "Es un flyer con texto institucional y promocional del Mes del Amor y la Amistad."
      },
      {
        "filename": "post_12.jpg",
        "url": "/clients/gymvidafit_rd/raw/post_12.jpg",
        "reason": "Es un aviso especial por día festivo local con texto superpuesto."
      },
      {
        "filename": "post_13.jpg",
        "url": "/clients/gymvidafit_rd/raw/post_13.jpg",
        "reason": "Es un flyer de aniversario con superposición de texto y elementos gráficos festivos."
      },
      {
        "filename": "post_14.jpg",
        "url": "/clients/gymvidafit_rd/raw/post_14.jpg",
        "reason": "Es una infografía informativa con los horarios y direcciones de las sucursales."
      },
      {
        "filename": "post_15.jpg",
        "url": "/clients/gymvidafit_rd/raw/post_15.jpg",
        "reason": "Es un flyer institucional que muestra la ubicación geográfica en mapa y texto."
      },
      {
        "filename": "post_16.jpg",
        "url": "/clients/gymvidafit_rd/raw/post_16.jpg",
        "reason": "Es un flyer publicitario que detalla amenidades y sucursales con diseño gráfico superpuesto."
      },
      {
        "filename": "post_17.jpg",
        "url": "/clients/gymvidafit_rd/raw/post_17.jpg",
        "reason": "Es una pieza gráfica publicitaria en formato collage con texto superpuesto."
      },
      {
        "filename": "post_18.jpg",
        "url": "/clients/gymvidafit_rd/raw/post_18.jpg",
        "reason": "Es un flyer promocional con texto y diseño gráfico sobre las instalaciones."
      },
      {
        "filename": "post_19.jpg",
        "url": "/clients/gymvidafit_rd/raw/post_19.jpg",
        "reason": "Es un flyer promocional de aniversario con oferta de referidos."
      },
      {
        "filename": "post_20.jpg",
        "url": "/clients/gymvidafit_rd/raw/post_20.jpg",
        "reason": "Es un aviso informativo de horario especial de feriado con texto superpuesto."
      },
      {
        "filename": "post_21.jpg",
        "url": "/clients/gymvidafit_rd/raw/post_21.jpg",
        "reason": "Es una pieza gráfica publicitaria que anuncia una oferta para el mes de septiembre."
      },
      {
        "filename": "post_22.jpg",
        "url": "/clients/gymvidafit_rd/raw/post_22.jpg",
        "reason": "Es un meme humorístico con texto superpuesto sobre una imagen editada de gatos."
      },
      {
        "filename": "post_25.jpg",
        "url": "/clients/gymvidafit_rd/raw/post_25.jpg",
        "reason": "Es un flyer promocional con texto superpuesto sobre fondo oscuro, no es una foto real de servicio."
      },
      {
        "filename": "post_26.jpg",
        "url": "/clients/gymvidafit_rd/raw/post_26.jpg",
        "reason": "Es un gráfico de texto e información de horarios sobre fondo oscuro."
      },
      {
        "filename": "post_27.jpg",
        "url": "/clients/gymvidafit_rd/raw/post_27.jpg",
        "reason": "Es un flyer festivo con información de horarios navideños."
      },
      {
        "filename": "post_28.jpg",
        "url": "/clients/gymvidafit_rd/raw/post_28.jpg",
        "reason": "Es un diseño publicitario de Black Friday con texto e ilustración."
      },
      {
        "filename": "post_29.jpg",
        "url": "/clients/gymvidafit_rd/raw/post_29.jpg",
        "reason": "Es un comunicado con texto superpuesto sobre foto de fondo."
      },
      {
        "filename": "post_30.jpg",
        "url": "/clients/gymvidafit_rd/raw/post_30.jpg",
        "reason": "Es una tabla de precios e infografía de planes del gimnasio."
      },
      {
        "filename": "post_33.jpg",
        "url": "/clients/gymvidafit_rd/raw/post_33.jpg",
        "reason": "Es un flyer promocional con texto publicitario sobre fondo de gimnasio y tipografía de la marca."
      },
      {
        "filename": "post_34.jpg",
        "url": "/clients/gymvidafit_rd/raw/post_34.jpg",
        "reason": "Es un flyer institucional con texto superpuesto anunciando inscripciones abiertas en la sucursal La Zona."
      },
      {
        "filename": "post_35.jpg",
        "url": "/clients/gymvidafit_rd/raw/post_35.jpg",
        "reason": "Es una pieza gráfica publicitaria e informativa sobre patrocinio de un evento deportivo."
      },
      {
        "filename": "post_36.jpg",
        "url": "/clients/gymvidafit_rd/raw/post_36.jpg",
        "reason": "Es un flyer de horarios y clases grupales con texto publicitario incrustado."
      }
    ],
    "activeSections": [
      {
        "id": "hero",
        "title": "Portada Editorial (Hero)",
        "included": true,
        "why": "Usa composición tipográfica arquitectónica porque no hay fotografías de alta resolución aptas para portada."
      },
      {
        "id": "services",
        "title": "Índice de Servicios Reales (3)",
        "included": true,
        "why": "3 categorías deducidas directamente de su biografía, highlights y portafolio fotográfico."
      },
      {
        "id": "about",
        "title": "Manifiesto y Perfil del Estudio",
        "included": true,
        "why": "Incluye narrativa real del estudio y 2 datos verificados de su perfil."
      },
      {
        "id": "process",
        "title": "Metodología de Trabajo",
        "included": true,
        "why": "Explica los pasos reales de trabajo desde el levantamiento hasta la entrega."
      },
      {
        "id": "faq",
        "title": "Preguntas Frecuentes",
        "included": true,
        "why": "Resuelve dudas operativas reales antes de pasar a WhatsApp."
      },
      {
        "id": "contact",
        "title": "Contacto Directo & Pie Editorial",
        "included": true,
        "why": "Enlace directo al Instagram oficial de la marca (pendiente confirmar número de WhatsApp)."
      }
    ],
    "omittedSections": [
      {
        "id": "projects",
        "title": "Obras y Proyectos Reales (0)",
        "included": false,
        "why": "Se omite porque no hay suficientes fotografías de proyectos terminados."
      },
      {
        "id": "testimonials",
        "title": "Testimonios de Clientes",
        "included": false,
        "why": "Omitido automáticamente: no se inventan reseñas falsas cuando no existen testimonios públicos verificables."
      }
    ]
  }
};
const MEDIA = {
  "heroMain": "./media/post_23.jpg",
  "heroDetail": "./media/post_24.jpg",
  "specialist": "./media/post_31.jpg",
  "services": [
    "./media/post_32.jpg",
    "https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&w=1200&q=85&fm=webp",
    "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=1200&q=85&fm=webp",
    "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?auto=format&fit=crop&w=1200&q=85&fm=webp"
  ],
  "beforeImg": "./media/post_24.jpg",
  "afterImg": "./media/post_23.jpg",
  "hasVerifiedBeforeAfter": false,
  "gallery": [
    "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=1100&q=85&fm=webp",
    "https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&w=1100&q=85&fm=webp",
    "https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&w=1100&q=85&fm=webp"
  ]
};
const IS_HEALTH = false;

export default function App() {
  const [activeService, setActiveService] = useState(0);
  const [sliderPos, setSliderPos] = useState(52);
  const [openFaq, setOpenFaq] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const waNumber = DATA.contact?.whatsappNumber || '';
  const waUrl = waNumber
    ? `https://wa.me/${waNumber}?text=${encodeURIComponent(DATA.contact?.whatsappPrefill || '')}`
    : (DATA.contact?.instagramUrl || '#');

  const handleSliderMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const pct = Math.max(8, Math.min(92, ((clientX - rect.left) / rect.width) * 100));
    setSliderPos(pct);
  };

  return (
    <div>
      {/* NAVBAR FIJO EDITORIAL */}
      <header className="site-navbar">
        <div className="container nav-inner">
          <a href="#" className="brand-mark" style={{ display: 'flex', alignItems: 'center', gap: '14px', flexDirection: 'row' }}>
            <img src="./media/logo_real.jpg" alt="Gym Vida Fit" style={{ width: '48px', height: '48px', borderRadius: '50%', objectFit: 'cover', border: '1.5px solid var(--accent)' }} />
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span className="brand-name">{DATA.businessName}</span>
              <span className="brand-sub">{DATA.tagline}</span>
            </div>
          </a>

          <nav className="nav-links">
            <a href="#especialidades">Especialidades</a>
            <a href="#casos">Resultados</a>
            <a href="#especialista">{(DATA.specialist?.name || DATA.businessName || '').split(' ').slice(0, 2).join(' ')}</a>
            <a href="#ubicacion">Ubicación</a>
          </nav>

          <a href={waUrl} target="_blank" rel="noopener noreferrer" className="btn-brand nav-cta-btn" style={{ padding: '12px 24px', fontSize: '0.92rem' }}>
            Agendar Cita <ArrowUpRight size={17} />
          </a>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      {mobileMenuOpen && (
        <div className="mobile-drawer">
          <a href="#especialidades" onClick={() => setMobileMenuOpen(false)}>Especialidades</a>
          <a href="#casos" onClick={() => setMobileMenuOpen(false)}>Resultados</a>
          <a href="#especialista" onClick={() => setMobileMenuOpen(false)}>{(DATA.specialist?.name || DATA.businessName || '').split(' ').slice(0, 2).join(' ')}</a>
          <a href="#ubicacion" onClick={() => setMobileMenuOpen(false)}>Ubicación</a>
          <a href={waUrl} target="_blank" rel="noopener noreferrer" className="btn-brand" style={{ width: '100%', marginTop: '6px' }} onClick={() => setMobileMenuOpen(false)}>
            Agendar Cita <ArrowUpRight size={17} />
          </a>
        </div>
      )}

      {/* 1. HERO EDITORIAL ASIMÉTRICO */}
      <section className="hero-section">
        <div className="container hero-grid">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          >
            <h1 className="hero-title">
              {DATA.hero?.headlinePart1 || DATA.businessName}{' '}
              <span className="hero-title-accent">{DATA.hero?.headlineAccent || ''}</span>{' '}
              {DATA.hero?.headlinePart2 || ''}
            </h1>

            <p className="hero-subtitle">{DATA.hero?.subtitle || DATA.tagline}</p>

            <div className="hero-actions">
              <a href={waUrl} target="_blank" rel="noopener noreferrer" className="btn-brand">
                {DATA.hero?.primaryCta || 'Agendar Cita'} <ArrowUpRight size={19} />
              </a>
              <a href="#especialidades" className="btn-outline-editorial">
                {DATA.hero?.secondaryCta || 'Especialidades'}
              </a>
            </div>

            <div className="hero-meta-row">
              <div>
                <div className="hero-stat-num">{DATA.hero?.highlightStatNumber || DATA.stats?.[0]?.num || ''}</div>
                <div className="hero-stat-label">{DATA.hero?.highlightStatLabel || DATA.stats?.[0]?.label || ''}</div>
              </div>
              <div style={{ borderLeft: '1px solid rgba(15,23,42,0.12)', paddingLeft: '28px' }}>
                <div style={{ fontWeight: 700, color: 'var(--text-dark)', fontSize: '1.02rem' }}>
                  {DATA.specialist?.name || DATA.businessName}
                </div>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                  {DATA.contact?.sector || DATA.contact?.city || 'Santo Domingo'}
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="hero-stage"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="hero-main-frame">
              <img src={MEDIA.heroMain} alt={DATA.businessName} />
            </div>
            <div className="hero-floating-photo">
              <img src={MEDIA.heroDetail} alt={DATA.tagline} />
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. FRANJA DE RESPALDO / SEGUROS MÉDICOS VERIFICADOS */}
      {((IS_HEALTH && DATA.dossier?.acceptsInsurance && (DATA.dossier?.acceptedInsurers || []).length > 0) || (!IS_HEALTH && (DATA.authorityStrip?.items || []).length > 0)) && (
      <section className="authority-strip">
        <div className="container">
          <div className="authority-label">{DATA.authorityStrip?.title || (IS_HEALTH ? 'Seguros Médicos Aceptados' : 'Respaldo & Especialidades')}</div>
          <div className="marquee-track-wrap">
            <div className="marquee-track">
              {IS_HEALTH ? (
                [...Array(2)].map((_, idx) => (
                  <React.Fragment key={idx}>
                    {(DATA.dossier?.acceptedInsurers || []).map((ins, i) =>
                      ins?.logoFile ? (
                        <img key={idx + '-' + i} src={'/logos-seguros/' + ins.logoFile} alt={ins.name} className="insurance-logo" />
                      ) : (
                        <span key={idx + '-' + i} style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', fontWeight: 500, color: 'var(--text-dark)' }}>
                          {ins?.name || ins}
                        </span>
                      )
                    )}
                  </React.Fragment>
                ))
              ) : (
                [...(DATA.authorityStrip?.items || []), ...(DATA.authorityStrip?.items || [])].map((item, i) => (
                  <span key={i} style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 600, color: 'var(--text-dark)' }}>
                    {item}
                  </span>
                ))
              )}
            </div>
          </div>
        </div>
      </section>
      )}

      {/* 3. ÍNDICE EDITORIAL NUMERADO INTERACTIVO (CERO TARJETAS) */}
      <section id="especialidades" className="editorial-services-section">
        <div className="container">
          <div style={{ maxWidth: '680px' }}>
            <h2 style={{ fontSize: 'clamp(2.4rem, 4.4vw, 3.8rem)', color: 'var(--text-light)' }}>
              Especialidades diseñadas alrededor de lo que deseas lograr.
            </h2>
          </div>

          <div className="services-layout">
            <div>
              {(DATA.services || []).map((srv, idx) => {
                const isActive = activeService === idx;
                return (
                  <div
                    key={idx}
                    className={`service-row-item ${isActive ? 'active' : ''}`}
                    onMouseEnter={() => setActiveService(idx)}
                    onClick={() => setActiveService(idx)}
                  >
                    <div className="service-row-header">
                      <span className="service-num">{srv.number}</span>
                      <h3 className="service-title">{srv.title}</h3>
                      <ArrowUpRight size={22} color={isActive ? 'var(--accent)' : 'rgba(255,255,255,0.4)'} />
                    </div>

                    {isActive && (
                      <motion.div
                        className="service-expand"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.25 }}
                      >
                        <div className="service-quote">“{srv.patientQuote || srv.description}”</div>
                        <p className="service-desc">{srv.description}</p>
                        <div className="service-meta-bar">
                          <span>Protocolo: <strong style={{ color: '#FFFFFF' }}>{srv.deliverable || 'Atención Especializada'}</strong></span>
                          <span>•</span>
                          <span>Tiempo: <strong style={{ color: '#FFFFFF' }}>{srv.duration || 'Previa Cita'}</strong></span>
                        </div>
                        <div style={{ marginTop: '10px' }}>
                          <a
                            href={waNumber ? `https://wa.me/${waNumber}?text=${encodeURIComponent('Hola, me interesa información sobre ' + srv.title)}` : (DATA.contact?.instagramUrl || '#')}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{ color: 'var(--accent)', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '6px', fontFamily: 'var(--font-ui)' }}
                          >
                            Consultar sobre {srv.title} por WhatsApp <ArrowUpRight size={16} />
                          </a>
                        </div>
                      </motion.div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="service-visual-stage">
              <img
                src={MEDIA.services[activeService % MEDIA.services.length]}
                alt={(DATA.services || [])[activeService]?.title || DATA.businessName}
              />
              <div className="service-visual-caption">
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.75rem', fontWeight: 600 }}>
                  {(DATA.services || [])[activeService]?.title}
                </div>
                <div style={{ fontSize: '0.95rem', opacity: 0.85, marginTop: '4px' }}>
                  {(DATA.services || [])[activeService]?.deliverable}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. TRANSFORMACIÓN REAL & CASOS DESTACADOS */}
      <section id="casos" className="transformation-section">
        <div className="container trans-grid">
          <div>
            {MEDIA.hasVerifiedBeforeAfter ? (
              <>
                <div
                  className="ba-slider-container"
                  onMouseMove={handleSliderMove}
                  onTouchMove={handleSliderMove}
                >
                  <img src={MEDIA.afterImg} alt="Resultado final" className="ba-img" />
                  <div
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      bottom: 0,
                      width: `${sliderPos}%`,
                      overflow: 'hidden'
                    }}
                  >
                    <img
                      src={MEDIA.beforeImg}
                      alt="Estado inicial"
                      style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'saturate(0.75) brightness(0.92)' }}
                    />
                  </div>
                  <div className="ba-divider" style={{ left: `${sliderPos}%` }}>
                    <div className="ba-handle">↔</div>
                  </div>
                </div>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginTop: '14px', textAlign: 'center' }}>
                  Desliza horizontalmente sobre la imagen para comparar el antes y el acabado estético.
                </p>
              </>
            ) : (
              <div className="ba-slider-container">
                <img src={MEDIA.gallery[0] || MEDIA.afterImg} alt={DATA.businessName} className="ba-img" />
              </div>
            )}
          </div>

          <div>
            <h2 style={{ fontSize: 'clamp(2.3rem, 4vw, 3.5rem)', color: 'var(--text-dark)', marginBottom: '20px' }}>
              Resultados que hablan por su proporción y naturalidad.
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.12rem' }}>
              Cada caso en {DATA.businessName} se planifica de forma individualizada, respetando la armonía y estructura propia de cada persona.
            </p>

            <div className="cases-editorial-list">
              {(DATA.cases || []).map((c, idx) => (
                <div key={idx} className="case-strip">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '6px' }}>
                    <h3 style={{ fontSize: '1.45rem', color: 'var(--text-dark)' }}>{c.title}</h3>
                    <span style={{ fontFamily: 'var(--font-ui)', fontSize: '0.86rem', color: 'var(--accent)', fontWeight: 600 }}>
                      {c.time}
                    </span>
                  </div>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.98rem' }}>
                    <strong style={{ color: 'var(--text-dark)' }}>Diagnóstico:</strong> {c.challenge}{' '}
                    <strong style={{ color: 'var(--text-dark)' }}>Resultado:</strong> {c.solution}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. EL ESPECIALISTA / DIRECCIÓN CLÍNICA */}
      <section id="especialista" className="specialist-section">
        <div className="container specialist-grid">
          <div className="specialist-portrait">
            <img src={MEDIA.specialist} alt={DATA.specialist?.name || DATA.businessName} />
          </div>

          <div>
            <h2 style={{ fontSize: 'clamp(2.5rem, 4.4vw, 3.9rem)', color: 'var(--text-dark)', marginBottom: '12px' }}>
              {DATA.specialist?.name || DATA.businessName}
            </h2>
            <div style={{ fontFamily: 'var(--font-ui)', fontSize: '1.08rem', color: 'var(--accent)', fontWeight: 600, marginBottom: '28px' }}>
              {DATA.specialist?.role || ''}
            </div>

            <p style={{ color: 'var(--text-dark)', fontSize: '1.16rem', marginBottom: '20px', lineHeight: 1.68 }}>
              {DATA.specialist?.bioParagraph1 || ''}
            </p>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.08rem', lineHeight: 1.68 }}>
              {DATA.specialist?.bioParagraph2 || ''}
            </p>

            <div className="credentials-row">
              {(DATA.specialist?.credentials || []).map((cred, idx) => (
                <div key={idx} className="credential-item">
                  {cred}
                </div>
              ))}
            </div>

            <a href={waUrl} target="_blank" rel="noopener noreferrer" className="btn-brand">
              Agendar Consulta con {(DATA.specialist?.name || DATA.businessName || '').split(' ').slice(0, 2).join(' ')} <ArrowUpRight size={18} />
            </a>
          </div>
        </div>
      </section>

      {/* 6. MOSAICO DE INSTALACIONES & PROCESO EN 4 ETAPAS */}
      <section className="experience-section">
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '24px', marginBottom: '48px' }}>
            <h2 style={{ fontSize: 'clamp(2.3rem, 4vw, 3.5rem)', color: 'var(--text-dark)', maxWidth: '640px' }}>
              Un espacio pensado para tu calma desde que cruzas la puerta.
            </h2>
            <p style={{ color: 'var(--text-muted)', maxWidth: '420px' }}>
              Ubicados en {DATA.contact?.address || DATA.contact?.city || 'Santo Domingo'}, combinamos tecnología de última generación con un ambiente privado y relajado.
            </p>
          </div>

          <div className="mosaic-gallery">
            <div className="mosaic-item tall">
              <img src={MEDIA.gallery[0]} alt="Instalaciones principales" />
            </div>
            <div className="mosaic-item">
              <img src={MEDIA.gallery[1]} alt="Equipamiento especializado" />
            </div>
            <div className="mosaic-item">
              <img src={MEDIA.gallery[2]} alt="Detalle clínico" />
            </div>
          </div>

          <div style={{ margin: '48px 0' }}>
            <TechnicalSchematic />
          </div>

          <div className="process-horizontal">
            {(DATA.process || []).map((p, idx) => (
              <div key={idx}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
                  <div className="process-col-num" style={{ marginBottom: 0 }}>{p.step}</div>
                  <BespokeServiceIcon index={idx} size={38} />
                </div>
                <h3 style={{ fontSize: '1.35rem', color: 'var(--text-dark)', marginBottom: '10px', fontFamily: 'var(--font-ui)', fontWeight: 700 }}>
                  {p.title}
                </h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.98rem' }}>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. UBICACIÓN EN SANTO DOMINGO + FAQ + CONTACTO */}
      <section id="ubicacion" className="location-faq-section">
        <div className="container">
          <div className="location-split">
            <div>
              <h2 style={{ fontSize: 'clamp(2.4rem, 4.2vw, 3.6rem)', color: '#FFFFFF', marginBottom: '24px' }}>
                Visítanos en Santo Domingo o agenda tu evaluación hoy.
              </h2>

              <div style={{ display: 'grid', gap: '22px', margin: '36px 0' }}>
                <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                  <MapPin size={22} color="var(--accent)" style={{ flexShrink: 0, marginTop: '4px' }} />
                  <div>
                    <div style={{ fontWeight: 700, color: '#FFFFFF' }}>Dirección en Santo Domingo</div>
                    <div style={{ color: 'rgba(248,250,252,0.8)' }}>{DATA.contact?.address || DATA.contact?.city || 'Santo Domingo, RD'}</div>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                  <Phone size={22} color="var(--accent)" style={{ flexShrink: 0, marginTop: '4px' }} />
                  <div>
                    <div style={{ fontWeight: 700, color: '#FFFFFF' }}>Líneas Directas & WhatsApp</div>
                    <div style={{ color: 'rgba(248,250,252,0.8)' }}>
                      {DATA.contact?.phoneDisplay || '@' + DATA.handle} {DATA.contact?.secondaryPhone ? ` / ${DATA.contact.secondaryPhone}` : ''}
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                  <Clock size={22} color="var(--accent)" style={{ flexShrink: 0, marginTop: '4px' }} />
                  <div>
                    <div style={{ fontWeight: 700, color: '#FFFFFF' }}>Horario de Atención</div>
                    <div style={{ color: 'rgba(248,250,252,0.8)' }}>{DATA.contact?.hours || 'Lunes a Sábado — Previa Cita'}</div>
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
                <a href={waUrl} target="_blank" rel="noopener noreferrer" className="btn-brand">
                  Escribir por WhatsApp Ahora <ArrowUpRight size={18} />
                </a>
                <a
                  href={DATA.contact?.instagramUrl || `https://www.instagram.com/${DATA.handle}/`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline-editorial"
                  style={{ color: '#FFFFFF', borderColor: 'rgba(255,255,255,0.28)' }}
                >
                  Ver Instagram @{DATA.handle}
                </a>
              </div>

              <div className="map-frame" style={{ marginTop: '40px' }}>
                <iframe
                  title="Ubicación en Santo Domingo"
                  src={`https://www.google.com/maps?q=${encodeURIComponent(DATA.contact?.mapQuery || DATA.contact?.address || 'Santo Domingo')}&output=embed`}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                />
              </div>
            </div>

            <div>
              <h3 style={{ fontSize: '2rem', color: '#FFFFFF', marginBottom: '28px' }}>
                Preguntas Frecuentes
              </h3>
              <div>
                {(DATA.faqs || []).map((f, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div key={idx} className="faq-item-row" onClick={() => setOpenFaq(isOpen ? -1 : idx)}>
                      <div className="faq-question">
                        <span>{f.q}</span>
                        <ChevronDown
                          size={20}
                          style={{
                            transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                            transition: 'transform 0.25s ease',
                            color: 'var(--accent)'
                          }}
                        />
                      </div>
                      {isOpen && <div className="faq-answer">{f.a}</div>}
                    </div>
                  );
                })}
              </div>

              {/* Testimonios integrados sin tarjetas pesadas */}
              <div style={{ marginTop: '56px', paddingTop: '40px', borderTop: '1px solid rgba(255,255,255,0.14)' }}>
                <div style={{ fontFamily: 'var(--font-ui)', fontSize: '0.85rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: '20px' }}>
                  LO QUE DICEN NUESTROS PACIENTES EN SANTO DOMINGO
                </div>
                {(DATA.testimonials || []).slice(0, 2).map((t, idx) => (
                  <blockquote key={idx} style={{ marginBottom: '24px' }}>
                    <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.35rem', fontStyle: 'italic', color: '#FFFFFF', lineHeight: 1.4 }}>
                      “{t.quote}”
                    </p>
                    <footer style={{ fontSize: '0.9rem', color: 'rgba(248,250,252,0.7)', marginTop: '6px' }}>
                      — {t.name} ({t.context})
                    </footer>
                  </blockquote>
                ))}
              </div>
            </div>
          </div>

          <footer style={{ paddingTop: '42px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px', fontSize: '0.9rem', color: 'rgba(248,250,252,0.6)' }}>
            <div>© {new Date().getFullYear()} {DATA.businessName}. Todos los derechos reservados.</div>
            <div>{DATA.contact.address} • {DATA.contact.city}</div>
          </footer>
        </div>
      </section>

      {/* BOTÓN FLOTANTE DE WHATSAPP */}
      <a href={waUrl} target="_blank" rel="noopener noreferrer" className="whatsapp-float">
        <MessageCircle size={20} /> Agendar por WhatsApp
      </a>
    </div>
  );
}
