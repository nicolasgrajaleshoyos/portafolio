import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import zlib from 'node:zlib';

const rootDir = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.join(rootDir, 'dist');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.pdf': 'application/pdf',
  '.txt': 'text/plain; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.woff2': 'font/woff2',
};

const ROUTE_META = {
  '/': {
    title: 'Nicolas Grajales Hoyos | Desarrollador Full Stack',
    description: 'Portafolio profesional de Nicolas Grajales Hoyos. Desarrollador Full Stack especializado en React, TypeScript, Node.js, Spring Boot y Laravel.',
    canonical: 'https://nicolasgrajaleshoyos.com/',
    mdFile: 'index.md',
  },
  '/about': {
    title: 'Sobre Mí | Nicolas Grajales Hoyos',
    description: 'Trayectoria, educación, experiencia (+3 años) y stack tecnológico de Nicolas Grajales Hoyos.',
    canonical: 'https://nicolasgrajaleshoyos.com/about',
    heading: 'Sobre Mí — Nicolas Grajales Hoyos',
    bodyHtml: '<p>Desarrollador Full Stack con más de 3 años de experiencia construyendo aplicaciones web con React, TypeScript, Node.js, Spring Boot, Laravel, PostgreSQL, MySQL, MongoDB y Docker en Popayán, Colombia.</p><p><a href="/">Inicio</a> | <a href="/projects">Proyectos</a> | <a href="/contact">Contacto</a> | <a href="/terms">Términos</a> | <a href="/privacy">Privacidad</a></p>',
    markdown: '# Sobre Mí — Nicolas Grajales Hoyos\n\nDesarrollador Full Stack con más de 3 años de experiencia en Popayán, Colombia.\n\n- **Frontend:** React, TypeScript, JavaScript, Next.js, Tailwind CSS, Vue.js, Angular\n- **Backend:** Node.js, Spring Boot (Java), Laravel (PHP), Python, REST APIs\n- **Bases de datos:** PostgreSQL, MySQL, MongoDB\n- **Herramientas:** Git, Docker, Figma\n',
  },
  '/projects': {
    title: 'Proyectos | Nicolas Grajales Hoyos',
    description: 'Proyectos destacados de desarrollo Full Stack, Backend y Frontend de Nicolas Grajales Hoyos.',
    canonical: 'https://nicolasgrajaleshoyos.com/projects',
    heading: 'Proyectos Destacados — Nicolas Grajales Hoyos',
    bodyHtml: '<ul><li><a href="https://github.com/nicolasgrajaleshoyos/DSS-Comparador-de-Pa-ses-Backend">DSS Comparador de Países Backend</a> (Spring Boot, PostgreSQL)</li><li><a href="https://github.com/nicolasgrajaleshoyos/DSS-Comparador-de-Pa-ses-Frontend">DSS Comparador de Países Frontend</a> (TypeScript, Tailwind CSS)</li><li><a href="https://github.com/nicolasgrajaleshoyos/portafolio">Sitio Web de Portafolio</a> (React 19, TypeScript, Vite)</li><li><a href="https://github.com/nicolasgrajaleshoyos/arpas_el_buen_sabor">Sistema para Empresa de Arepas</a> (Laravel, PHP, MySQL)</li></ul><p><a href="/">Inicio</a> | <a href="/about">Sobre mí</a> | <a href="/contact">Contacto</a></p>',
    markdown: '# Proyectos Destacados\n\n- [DSS Comparador de Países Backend](https://github.com/nicolasgrajaleshoyos/DSS-Comparador-de-Pa-ses-Backend) — Spring Boot, Java, PostgreSQL\n- [DSS Comparador de Países Frontend](https://github.com/nicolasgrajaleshoyos/DSS-Comparador-de-Pa-ses-Frontend) — TypeScript, Tailwind CSS\n- [Sitio Web de Portafolio](https://github.com/nicolasgrajaleshoyos/portafolio) — React 19, TypeScript, Vite\n- [Sistema para Empresa de Arepas](https://github.com/nicolasgrajaleshoyos/arpas_el_buen_sabor) — Laravel, PHP, MySQL\n',
  },
  '/contact': {
    title: 'Contacto | Nicolas Grajales Hoyos',
    description: 'Contacta a Nicolas Grajales Hoyos por correo electrónico, GitHub o LinkedIn.',
    canonical: 'https://nicolasgrajaleshoyos.com/contact',
    heading: 'Contacto — Nicolas Grajales Hoyos',
    bodyHtml: '<p>Correo electrónico: <a href="mailto:nicolasgrajaleshoyos@gmail.com">nicolasgrajaleshoyos@gmail.com</a></p><p><a href="https://github.com/nicolasgrajaleshoyos">GitHub</a> | <a href="https://www.linkedin.com/in/nicolas-grajales-hoyos-12182a353/">LinkedIn</a></p><p><a href="/">Inicio</a> | <a href="/about">Sobre mí</a> | <a href="/terms">Términos</a> | <a href="/privacy">Privacidad</a></p>',
    markdown: '# Contacto\n\n- **Email:** [nicolasgrajaleshoyos@gmail.com](mailto:nicolasgrajaleshoyos@gmail.com)\n- **GitHub:** https://github.com/nicolasgrajaleshoyos\n- **LinkedIn:** https://www.linkedin.com/in/nicolas-grajales-hoyos-12182a353/\n',
  },
  '/terms': {
    title: 'Términos y Condiciones | Nicolas Grajales Hoyos',
    description: 'Términos y condiciones de uso del portafolio profesional de Nicolas Grajales Hoyos.',
    canonical: 'https://nicolasgrajaleshoyos.com/terms',
    heading: 'Términos y Condiciones de Uso',
    bodyHtml: '<p>Este sitio web es el portafolio profesional de Nicolas Grajales Hoyos. Contacto: <a href="mailto:nicolasgrajaleshoyos@gmail.com">nicolasgrajaleshoyos@gmail.com</a>.</p><p><a href="/">Inicio</a> | <a href="/privacy">Privacidad</a> | <a href="/contact">Contacto</a></p>',
    markdown: '# Términos y Condiciones de Uso\n\nPortafolio profesional de Nicolas Grajales Hoyos (`nicolasgrajaleshoyos.com`). Contacto: nicolasgrajaleshoyos@gmail.com.\n',
  },
  '/privacy': {
    title: 'Política de Privacidad | Nicolas Grajales Hoyos',
    description: 'Política de privacidad y uso de datos en nicolasgrajaleshoyos.com.',
    canonical: 'https://nicolasgrajaleshoyos.com/privacy',
    heading: 'Política de Privacidad',
    bodyHtml: '<p>Este sitio no utiliza rastreadores publicitarios ni vende datos personales. Solo almacena la preferencia local de tema claro/oscuro. Contacto: <a href="mailto:nicolasgrajaleshoyos@gmail.com">nicolasgrajaleshoyos@gmail.com</a>.</p><p><a href="/">Inicio</a> | <a href="/terms">Términos</a> | <a href="/contact">Contacto</a></p>',
    markdown: '# Política de Privacidad\n\n`nicolasgrajaleshoyos.com` no utiliza rastreadores publicitarios ni vende datos personales. Contacto: nicolasgrajaleshoyos@gmail.com.\n',
  },
};

const COMPRESSIBLE = new Set(['.html', '.js', '.css', '.json', '.svg', '.txt', '.md', '.xml']);
// ponytail: caché en memoria sin límite; basta para un sitio pequeño (se vacía al reiniciar).
const compressedCache = new Map();

// Envía el cuerpo comprimido con brotli/gzip si el navegador lo acepta.
function sendBody(req, res, headers, body, cacheKey) {
  const accept = req.headers['accept-encoding'] || '';
  const encoding = /\bbr\b/.test(accept) ? 'br' : /\bgzip\b/.test(accept) ? 'gzip' : null;
  headers.Vary = headers.Vary ? `${headers.Vary}, Accept-Encoding` : 'Accept-Encoding';
  if (!encoding) {
    res.writeHead(200, headers);
    res.end(req.method === 'HEAD' ? '' : body);
    return;
  }
  const key = `${cacheKey}|${encoding}`;
  let out = compressedCache.get(key);
  if (!out) {
    out = encoding === 'br'
      ? zlib.brotliCompressSync(body, { params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 11 } })
      : zlib.gzipSync(body, { level: 9 });
    compressedCache.set(key, out);
  }
  headers['Content-Encoding'] = encoding;
  res.writeHead(200, headers);
  res.end(req.method === 'HEAD' ? '' : out);
}

const LINK_HEADER = '</llms.txt>; rel="alternate"; type="text/plain"; title="LLMs.txt", </index.md>; rel="alternate"; type="text/markdown"; title="Markdown"';

function getCacheControl(urlPath) {
  if (urlPath.startsWith('/assets/')) return 'public, max-age=31536000, immutable';
  if (urlPath.startsWith('/icons/') || urlPath === '/favicon.svg') return 'public, max-age=2592000';
  return 'no-cache';
}

function wantsMarkdown(req, normalizedPath) {
  if (normalizedPath.endsWith('.md')) return true;
  const accept = (req.headers.accept || '').toLowerCase();
  return accept.includes('text/markdown');
}

function renderRouteHtml(baseHtml, routePath, meta) {
  if (routePath === '/') return baseHtml;
  return baseHtml
    .replace(/<title>[^<]*<\/title>/, `<title>${meta.title}</title>`)
    .replace(/<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${meta.description}" />`)
    .replace(/<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${meta.canonical}" />`)
    .replace(
      /<div id="root" class="relative">[\s\S]*?<\/body>/,
      `<div id="root" class="relative"><main><h1>${meta.heading}</h1>${meta.bodyHtml}</main></div>\n  </body>`
    );
}

function handleMcpEndpoint(req, res) {
  if (req.method === 'GET' || req.method === 'HEAD') {
    const cardPath = path.join(distDir, '.well-known', 'mcp', 'server-card.json');
    const body = fs.existsSync(cardPath)
      ? fs.readFileSync(cardPath, 'utf8')
      : JSON.stringify({ name: 'com.nicolasgrajaleshoyos/portfolio', version: '1.0.0' });
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-cache' });
    res.end(req.method === 'HEAD' ? '' : body);
    return;
  }

  let raw = '';
  req.on('data', (chunk) => {
    raw += chunk;
    if (raw.length > 64 * 1024) req.destroy();
  });
  req.on('end', () => {
    let rpc = {};
    try {
      rpc = raw ? JSON.parse(raw) : {};
    } catch {
      res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ jsonrpc: '2.0', error: { code: -32700, message: 'Parse error' }, id: null }));
      return;
    }

    const id = rpc.id ?? null;
    let result = {};
    if (rpc.method === 'initialize') {
      result = {
        protocolVersion: '2025-11-25',
        capabilities: { resources: { subscribe: false, listChanged: false }, tools: { listChanged: false } },
        serverInfo: { name: 'com.nicolasgrajaleshoyos/portfolio', version: '1.0.0' },
      };
    } else if (rpc.method === 'tools/list') {
      result = { tools: [] };
    } else if (rpc.method === 'resources/list') {
      result = {
        resources: [
          { uri: 'https://nicolasgrajaleshoyos.com/llms.txt', name: 'llms.txt', mimeType: 'text/plain' },
          { uri: 'https://nicolasgrajaleshoyos.com/index.md', name: 'Portfolio Markdown', mimeType: 'text/markdown' },
        ],
      };
    }

    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ jsonrpc: '2.0', id, result }));
  });
}

const server = http.createServer((req, res) => {
  const reqPath = (req.url || '/').split('?')[0];
  let decodedPath = '/';
  try {
    decodedPath = decodeURIComponent(reqPath);
  } catch {
    res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Bad Request');
    return;
  }

  const normalizedPath = decodedPath.length > 1 ? decodedPath.replace(/\/+$/, '') : '/';

  if (normalizedPath === '/mcp') {
    handleMcpEndpoint(req, res);
    return;
  }

  const relativePath = normalizedPath === '/' ? 'index.html' : normalizedPath.replace(/^\/+/, '');
  const resolvedPath = path.resolve(distDir, relativePath);

  if (path.basename(resolvedPath).startsWith('.ht')) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Not Found');
    return;
  }

  if (resolvedPath !== distDir && !resolvedPath.startsWith(distDir + path.sep)) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Forbidden');
    return;
  }

  const routeMeta = ROUTE_META[normalizedPath];
  if (routeMeta) {
    if (wantsMarkdown(req, normalizedPath)) {
      const mdBody = routeMeta.mdFile && fs.existsSync(path.join(distDir, routeMeta.mdFile))
        ? fs.readFileSync(path.join(distDir, routeMeta.mdFile), 'utf8')
        : routeMeta.markdown;
      res.writeHead(200, {
        'Content-Type': 'text/markdown; charset=utf-8',
        'Cache-Control': 'no-cache',
        'Vary': 'Accept',
        'Link': LINK_HEADER,
        'Content-Signal': 'search=yes, ai-input=yes, ai-train=no',
      });
      res.end(req.method === 'HEAD' ? '' : mdBody);
      return;
    }

    const indexPath = path.join(distDir, 'index.html');
    const baseHtml = fs.readFileSync(indexPath, 'utf8');
    const html = renderRouteHtml(baseHtml, normalizedPath, routeMeta);
    sendBody(req, res, {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'no-cache',
      'Vary': 'Accept',
      'Link': LINK_HEADER,
      'Content-Signal': 'search=yes, ai-input=yes, ai-train=no',
    }, html, `${normalizedPath}|${fs.statSync(indexPath).mtimeMs}`);
    return;
  }

  if (!fs.existsSync(resolvedPath) || fs.statSync(resolvedPath).isDirectory()) {
    res.writeHead(404, {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'no-cache',
    });
    res.end(
      req.method === 'HEAD'
        ? ''
        : '<!DOCTYPE html><html lang="es"><head><meta charset="UTF-8"><title>404 | Página no encontrada</title></head><body><h1>404 — Página no encontrada</h1><p>El recurso solicitado no existe. <a href="/">Volver al inicio</a>.</p></body></html>'
    );
    return;
  }

  const ext = path.extname(resolvedPath).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';
  const headers = {
    'Content-Type': contentType,
    'Cache-Control': getCacheControl(normalizedPath),
  };

  if (COMPRESSIBLE.has(ext)) {
    const stat = fs.statSync(resolvedPath);
    sendBody(req, res, headers, fs.readFileSync(resolvedPath), `${resolvedPath}|${stat.mtimeMs}`);
    return;
  }

  res.writeHead(200, headers);

  if (req.method === 'HEAD') {
    res.end();
    return;
  }

  fs.createReadStream(resolvedPath).pipe(res);
});

const PORT = Number(process.env.PORT) || 3000;
server.listen(PORT, '0.0.0.0', () => {
  console.log(`Server listening on port ${PORT}`);
});
