import { PDFDocument, rgb, StandardFonts } from 'pdf-lib';
import fs from 'fs';
import path from 'path';

/**
 * Wraps text into lines that fit within `maxWidth` for the given font and size.
 */
function wrapText(text, font, fontSize, maxWidth) {
  const words = text.split(/\s+/);
  const lines = [];
  let current = '';

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (font.widthOfTextAtSize(candidate, fontSize) <= maxWidth) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

async function generateCV() {
  const pdfDoc = await PDFDocument.create();
  const page = pdfDoc.addPage([595.28, 841.89]); // A4
  const { width, height } = page.getSize();
  const marginX = 44;
  const contentWidth = width - marginX * 2;

  const fontRegular = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const fontOblique = await pdfDoc.embedFont(StandardFonts.HelveticaOblique);

  // Palette
  const colorPrimary = rgb(8 / 255, 145 / 255, 178 / 255); // #0891b2 Cyan 600
  const colorDark = rgb(15 / 255, 23 / 255, 42 / 255); // #0f172a Slate 900
  const colorText = rgb(51 / 255, 65 / 255, 85 / 255); // #334155 Slate 700
  const colorMuted = rgb(100 / 255, 116 / 255, 139 / 255); // #64748b Slate 500
  const colorBgBar = rgb(248 / 255, 250 / 255, 252 / 255); // #f8fafc Slate 50
  const colorCardBg = rgb(241 / 255, 245 / 255, 249 / 255); // #f1f5f9 Slate 100
  const colorLine = rgb(226 / 255, 232 / 255, 240 / 255); // #e2e8f0 Slate 200

  // Header background
  const headerHeight = 112;
  page.drawRectangle({
    x: 0,
    y: height - headerHeight,
    width,
    height: headerHeight,
    color: colorBgBar,
  });

  // Top accent bar
  page.drawRectangle({
    x: 0,
    y: height - 6,
    width,
    height: 6,
    color: colorPrimary,
  });

  // Bottom header border
  page.drawLine({
    start: { x: 0, y: height - headerHeight },
    end: { x: width, y: height - headerHeight },
    thickness: 1,
    color: colorLine,
  });

  // Name & Title
  page.drawText('NICOLAS GRAJALES HOYOS', {
    x: marginX,
    y: height - 42,
    size: 22,
    font: fontBold,
    color: colorDark,
  });

  page.drawText('INGENIERO EN INFORMATICA  |  DESARROLLADOR FULL STACK', {
    x: marginX,
    y: height - 62,
    size: 11,
    font: fontBold,
    color: colorPrimary,
  });

  // Contact Info
  page.drawText(
    'nicolasgrajaleshoyos@gmail.com   |   nicolasgrajaleshoyos.com   |   Pereira, Risaralda, Colombia',
    {
      x: marginX,
      y: height - 82,
      size: 9,
      font: fontRegular,
      color: colorText,
    }
  );
  page.drawText(
    'GitHub: github.com/nicolasgrajaleshoyos   |   LinkedIn: linkedin.com/in/nicolas-grajales-hoyos-12182a353',
    {
      x: marginX,
      y: height - 96,
      size: 8.5,
      font: fontRegular,
      color: colorMuted,
    }
  );

  let y = height - headerHeight - 26;

  function drawSectionTitle(title) {
    page.drawText(title.toUpperCase(), {
      x: marginX,
      y,
      size: 11,
      font: fontBold,
      color: colorDark,
    });

    page.drawLine({
      start: { x: marginX, y: y - 5 },
      end: { x: width - marginX, y: y - 5 },
      thickness: 1.5,
      color: colorPrimary,
    });

    y -= 20;
  }

  function drawWrappedText(text, x, fontSize, font, color, maxW, lineHeight) {
    const lines = wrapText(text, font, fontSize, maxW);
    for (const line of lines) {
      page.drawText(line, { x, y, size: fontSize, font, color });
      y -= lineHeight;
    }
  }

  // 1. PERFIL PROFESIONAL
  drawSectionTitle('Perfil Profesional');
  const profileText =
    'Desarrollador Full Stack apasionado por la construccion de aplicaciones web modernas, intuitivas y escalables. ' +
    'Solida experiencia en el ecosistema JavaScript / TypeScript (React, Node.js, Vite) asi como en backends robustos ' +
    'con Java (Spring Boot) y PHP (Laravel). Enfoque en buenas practicas, arquitectura limpia, resolucion de problemas ' +
    'reales de negocio y aprendizaje continuo en tecnologias emergentes y ciberseguridad.';

  drawWrappedText(profileText, marginX, 9.5, fontRegular, colorText, contentWidth, 14);
  y -= 14;

  // 2. HABILIDADES TÉCNICAS
  drawSectionTitle('Habilidades Tecnicas');
  const skills = [
    { cat: 'Frontend:', list: 'React, TypeScript, JavaScript (ES6+), Next.js, Vue.js, Angular, Tailwind CSS, HTML5, CSS3' },
    { cat: 'Backend & APIs:', list: 'Node.js, Spring Boot (Java), Laravel (PHP), Python, RESTful APIs, Microservicios' },
    { cat: 'Bases de Datos:', list: 'PostgreSQL, MySQL, MongoDB' },
    { cat: 'Herramientas & Otros:', list: 'Git, GitHub, Docker, Figma, VS Code, Notion, Metodologias Agiles' },
  ];

  const skillValueX = marginX + 122;
  const skillMaxW = width - marginX - skillValueX;

  for (const s of skills) {
    page.drawText(s.cat, {
      x: marginX,
      y,
      size: 9.2,
      font: fontBold,
      color: colorDark,
    });
    drawWrappedText(s.list, skillValueX, 9.2, fontRegular, colorText, skillMaxW, 13.5);
    y -= 4;
  }

  y -= 12;

  // 3. PROYECTOS & EXPERIENCIA
  drawSectionTitle('Proyectos & Experiencia');

  const projects = [
    {
      title: 'Portal Web Institucional FONCALDAS (Practica Profesional)',
      role: 'Ingeniero en Informatica (Practicante)  |  Fondo de Empleados FONCALDAS',
      period: 'Ago. 2026 - Dic. 2026',
      bullets: [
        'Administracion, analisis tecnico, optimizacion de rendimiento y mejora continua del sitio web institucional en Manizales.',
        'Implementacion de mejoras en accesibilidad, navegacion, seguridad y gestion de contenidos para asociados.',
      ],
    },
    {
      title: 'Sistema de Soporte a Decisiones (DSS) - Comparador de Paises',
      role: 'Desarrollador Full Stack  |  Spring Boot, PostgreSQL, React, TypeScript',
      period: '2023 - 2024',
      bullets: [
        'Desarrollo del Backend RESTful en Spring Boot y PostgreSQL para gestion y analisis de indicadores estadisticos.',
        'Implementacion de interfaz frontend interactiva con graficas dinamicas y filtros avanzados en TypeScript y Tailwind.',
        'Optimizacion de consultas SQL y arquitectura modular para entrega eficiente de datos analiticos.',
      ],
    },
    {
      title: 'Sistema de Gestion Comercial & Produccion - Empresa Familiar',
      role: 'Desarrollador de Software  |  Laravel, PHP, MySQL',
      period: '2022 - 2023',
      bullets: [
        'Diseno e implementacion de solucion a medida para control de inventarios, pedidos, facturacion y ventas.',
        'Optimizacion de procesos internos reduciendo tiempos operativos y errores manuales en un 70%.',
        'Modelado de base de datos relacional y panel de administracion con reportes.',
      ],
    },
    {
      title: 'Sitio Web de Portafolio Profesional',
      role: 'Desarrollador Frontend  |  React 19, TypeScript, Tailwind CSS, Vite',
      period: '2024 - 2026',
      bullets: [
        'Diseno responsive con modo oscuro dinamico, transiciones fluidas y microinteracciones.',
        'Implementacion de mejores practicas de rendimiento web, SEO tecnico, accesibilidad (100/100) y arquitectura por componentes.',
      ],
    },
  ];

  for (const proj of projects) {
    // Subtle left accent bar for each project
    const startY = y;
    page.drawText(proj.title, {
      x: marginX + 8,
      y,
      size: 10.2,
      font: fontBold,
      color: colorDark,
    });
    const periodWidth = fontBold.widthOfTextAtSize(proj.period, 8.8);
    page.drawText(proj.period, {
      x: width - marginX - periodWidth,
      y,
      size: 8.8,
      font: fontBold,
      color: colorPrimary,
    });
    y -= 13;

    page.drawText(proj.role, {
      x: marginX + 8,
      y,
      size: 8.8,
      font: fontOblique,
      color: colorMuted,
    });
    y -= 14;

    for (const b of proj.bullets) {
      page.drawText('•', {
        x: marginX + 10,
        y,
        size: 9.5,
        font: fontBold,
        color: colorPrimary,
      });
      drawWrappedText(b, marginX + 20, 8.9, fontRegular, colorText, contentWidth - 20, 12.8);
      y -= 2;
    }

    page.drawRectangle({
      x: marginX,
      y: y + 6,
      width: 2.5,
      height: startY - y + 4,
      color: colorCardBg,
    });
    page.drawRectangle({
      x: marginX,
      y: y + 6,
      width: 2.5,
      height: startY - y + 4,
      color: colorPrimary,
    });

    y -= 10;
  }

  y -= 6;

  // 4. EDUCACIÓN & FORMACIÓN
  drawSectionTitle('Educacion & Formacion');

  const eduList = [
    {
      title: 'Ingeniero en Informatica',
      institution: 'Universidad de Caldas  |  Manizales, Colombia',
      period: 'Graduado - Dic. 2026',
    },
    {
      title: 'Bachiller Tecnico Comercial',
      institution: 'Institucion Educativa "Maria Reina"  |  Guatica, Risaralda',
      period: 'Graduado - Dic. 2021',
    },
    {
      title: 'Uso de Herramientas de IA en la Gestion Estrategica y Operativa',
      institution: 'SENA & Universidad ECCI  |  40 horas',
      period: 'Dic. 2025',
    },
    {
      title: 'Programacion Orientada a Objetos y Principios SOLID',
      institution: 'Udemy  |  Certificado de finalizacion',
      period: 'Feb. 2026',
    },
    {
      title: 'Fundamentos de Programacion: Aprende a programar desde cero',
      institution: 'Udemy  |  Certificado de finalizacion',
      period: 'Feb. 2025',
    },
  ];

  for (const e of eduList) {
    page.drawText(e.title, {
      x: marginX,
      y,
      size: 9.8,
      font: fontBold,
      color: colorDark,
    });
    const periodW = fontBold.widthOfTextAtSize(e.period, 8.8);
    page.drawText(e.period, {
      x: width - marginX - periodW,
      y,
      size: 8.8,
      font: fontBold,
      color: colorPrimary,
    });
    y -= 12.5;
    page.drawText(e.institution, {
      x: marginX,
      y,
      size: 8.8,
      font: fontRegular,
      color: colorMuted,
    });
    y -= 18;
  }

  // Footer
  page.drawLine({
    start: { x: marginX, y: 38 },
    end: { x: width - marginX, y: 38 },
    thickness: 0.75,
    color: colorLine,
  });

  page.drawText('Nicolas Grajales Hoyos — Curriculum Vitae   |   https://nicolasgrajaleshoyos.com', {
    x: marginX,
    y: 24,
    size: 8,
    font: fontRegular,
    color: colorMuted,
  });

  const pdfBytes = await pdfDoc.save();
  const outputPath = path.resolve('public/cv.pdf');
  fs.writeFileSync(outputPath, pdfBytes);
  console.log('CV generado exitosamente en:', outputPath);
}

generateCV().catch(console.error);
