// Genera index.html (portada) y propiedades/<slug>/index.html a partir de propiedades.js
// Uso: node build.js
const fs = require('fs'), path = require('path');
const { marca, propiedades } = require('./propiedades.js');
const out = (f, html) => { const p = path.join(__dirname, f); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, html); console.log('ok', f); };
const txt = s => s.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
const wa = `https://wa.me/${marca.telefono.replace('+', '')}`;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

const LOGO = 'enr<u>a<span class="i">ı<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 19 12 7l10 12"/></svg></span></u>zate';
const logo = (href) => `<a class="lg" href="${href}" aria-label="Enraízate Propiedades, inicio"><b>${LOGO}</b></a>`;
const casita = (c = '') => `<span class="ico ${c}" aria-hidden="true"><svg viewBox="0 0 64 64"><path class="r" d="M10 31 32 11l22 20"/><path class="m" d="M17 35v17h30V35"/><path class="p" d="M32 40v12"/></svg></span>`;
const eye = t => `<span class="eye">${t}</span>`;

const head = (title, desc, root, img) => `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title>
<meta name="description" content="${desc}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta property="og:type" content="website">
${img ? `<meta property="og:image" content="${img}">\n` : ''}<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600;700&family=Bellefair&family=Quicksand:wght@400&family=Figtree:wght@300;400;500;600;700&display=swap" rel="stylesheet">
<link rel="icon" href="${root}assets/icono.svg" type="image/svg+xml">
<link rel="stylesheet" href="${root}assets/estilo.css">
</head>`;

const contacto = (titulo, texto) => `
<section class="band contact" id="contacto"><div class="in">
  ${casita('big')}
  ${eye('Contacto')}
  <h2>${titulo}</h2>
  <p>${texto}</p>
  <a class="big" href="tel:${marca.telefono}">${marca.telefonoVisible}</a>
  <p>${marca.contacto.join(' · ')}</p>
  <div class="row">
    <a class="btn" href="${wa}" target="_blank" rel="noopener">Escribir por WhatsApp</a>
    <button class="btn ghost" id="copy" type="button">Copiar número</button>
  </div>
</div></section>`;

const footer = (linea) => `
<footer><div class="lg" role="img" aria-label="Enraízate Propiedades"><b>${LOGO}</b><small>Propiedades</small></div>${linea}
<div class="olas"><svg viewBox="1780 960 2440 900" role="img" aria-label="Las Olas"><path transform="matrix(6.0381608 0 0 6.025599 -4796.8271 -3408.6074)" d="M1140.71 764.7C1143.26 764.7 1146.36 765.63 1150.02 767.48L1150.02 767.48C1153.23 769.13 1156.36 771.06 1159.41 773.28L1159.4 773.28C1167.77 780.42 1174.49 785.89 1179.58 789.67C1171.83 788.82 1164.82 787.45 1158.54 785.58L1158.54 785.58C1149.79 782.91 1143.55 780.07 1139.8 777.06C1135.23 773.38 1134.59 769.41 1137.89 765.16L1137.87 765.16C1138.73 764.85 1139.67 764.7 1140.71 764.7ZM1383.53 731.75C1381.62 731.75 1379.77 731.83 1377.98 731.98L1377.97 731.98C1367.96 732.56 1356.02 735.6 1342.16 741.11L1342.16 741.11C1335.2 743.87 1327.55 747.42 1319.19 751.75L1319.17 751.76L1319.17 751.76L1319.15 751.77C1288.16 769.45 1271.31 778.52 1268.59 779.01C1268.51 779.02 1268.44 779.04 1268.37 779.07C1257.1 783.95 1244.9 787.25 1231.77 788.98L1231.77 788.98C1220.49 790.15 1210.06 790.73 1200.47 790.73C1194.48 790.73 1188.83 790.51 1183.5 790.05L1183.49 790.05C1178.25 786.37 1170.64 780.26 1160.64 771.72L1160.58 771.67C1157.45 769.39 1154.23 767.4 1150.92 765.7L1150.92 765.7C1146.99 763.71 1143.58 762.71 1140.69 762.71C1139.31 762.71 1138.05 762.94 1136.91 763.39C1136.75 763.46 1136.61 763.56 1136.51 763.69C1132.19 769.06 1132.87 774.04 1138.56 778.61C1142.5 781.78 1148.97 784.74 1157.96 787.48L1157.96 787.48C1165.27 789.67 1173.55 791.17 1182.8 791.99L1182.79 791.99C1184.93 793.48 1186.67 794.56 1188.02 795.23L1188.01 795.23C1198.03 801.15 1208.3 805.07 1218.83 806.96C1218.89 806.97 1218.95 806.98 1219.01 806.98C1219.48 806.98 1219.9 806.64 1219.99 806.16C1220.08 805.62 1219.73 805.1 1219.18 805C1208.87 803.15 1198.79 799.31 1188.97 793.48L1188.91 793.45C1188.31 793.15 1187.64 792.77 1186.87 792.3L1186.89 792.3C1191.22 792.58 1195.75 792.72 1200.48 792.72C1210.15 792.72 1220.66 792.13 1232 790.96L1232.03 790.95C1245.3 789.21 1257.64 785.87 1269.05 780.95L1269.04 780.95C1272.26 780.24 1289.29 771.1 1320.12 753.51L1320.12 753.51L1320.12 753.51L1320.12 753.51C1328.41 749.21 1336 745.7 1342.89 742.96L1342.89 742.96C1356.57 737.52 1368.32 734.53 1378.12 733.97L1378.15 733.96C1379.89 733.82 1381.68 733.74 1383.53 733.74C1390.02 733.74 1397.2 734.65 1405.07 736.46L1405.05 736.46C1388.68 738.03 1375.85 743.43 1366.55 752.66L1366.54 752.67C1351.45 768.25 1348.11 780.11 1356.51 788.24C1356.57 788.3 1356.63 788.36 1356.7 788.42C1356.73 788.45 1356.76 788.48 1356.8 788.51C1358.69 789.86 1360.8 790.54 1363.13 790.54C1364.4 790.54 1365.74 790.34 1367.14 789.93L1367.15 789.93C1367.17 789.93 1367.19 789.93 1367.21 789.93C1367.23 789.93 1367.24 789.93 1367.26 789.93C1369.1 789.89 1374.81 785.78 1384.39 777.62L1384.38 777.62C1386.27 776.36 1388.38 775.23 1390.7 774.22L1390.72 774.21C1395.16 772.15 1401.1 771.12 1408.54 771.11L1408.56 771.11C1400.8 779.02 1399.51 785.76 1404.69 791.32L1404.69 791.32C1405.38 792.06 1406.2 792.78 1407.13 793.47C1407.17 793.51 1407.22 793.53 1407.27 793.56C1408.8 794.35 1410.6 794.74 1412.67 794.74C1413.66 794.74 1414.71 794.65 1415.82 794.47C1415.88 794.46 1415.94 794.45 1415.99 794.43C1426.61 790.73 1433.33 788.88 1436.13 788.88C1436.3 788.88 1436.45 788.89 1436.59 788.9C1436.62 788.91 1436.66 788.91 1436.69 788.91C1436.7 788.91 1436.71 788.91 1436.72 788.91C1437.13 788.89 1437.53 788.88 1437.93 788.88C1442.57 788.88 1446.99 789.86 1451.18 791.81C1451.32 791.88 1451.46 791.91 1451.6 791.91C1451.97 791.91 1452.33 791.69 1452.5 791.33C1452.73 790.83 1452.52 790.24 1452.02 790.01C1447.56 787.93 1442.87 786.89 1437.93 786.89C1437.53 786.89 1437.12 786.9 1436.71 786.91C1436.56 786.9 1436.4 786.9 1436.22 786.9C1433.13 786.9 1426.19 788.77 1415.41 792.52L1415.39 792.52C1414.43 792.67 1413.52 792.75 1412.67 792.75C1410.98 792.75 1409.52 792.45 1408.29 791.85L1408.27 791.85C1407.46 791.24 1406.75 790.61 1406.15 789.96L1406.15 789.96C1401.51 784.98 1403.34 778.62 1411.65 770.88C1411.95 770.61 1412.05 770.18 1411.9 769.8C1411.76 769.42 1411.4 769.17 1411 769.16C1410.18 769.14 1409.38 769.12 1408.59 769.12C1400.83 769.12 1394.59 770.22 1389.88 772.41L1389.88 772.41C1387.46 773.46 1385.26 774.64 1383.28 775.96L1383.19 776.03C1373.95 783.9 1368.63 787.87 1367.23 787.94C1367.17 787.93 1367.11 787.93 1367.05 787.93C1366.95 787.93 1366.86 787.94 1366.76 787.97C1365.49 788.35 1364.29 788.54 1363.16 788.54C1361.27 788.54 1359.57 788.01 1358.06 786.96L1358.04 786.96C1357.99 786.91 1357.95 786.86 1357.89 786.81L1357.89 786.81C1350.45 779.6 1353.8 768.69 1367.95 754.07L1367.95 754.07C1378.05 744.06 1392.55 738.71 1411.46 738.04C1411.95 738.02 1412.35 737.65 1412.41 737.16C1412.47 736.67 1412.16 736.21 1411.68 736.08C1401.22 733.2 1391.83 731.75 1383.53 731.75Z"/><text class="t1" x="3000" y="1809" textLength="2330" text-anchor="middle">LAS OLAS</text></svg></div></footer>`;

const copyJs = `const copy=document.getElementById('copy');
  copy.onclick=async()=>{try{await navigator.clipboard.writeText('${marca.telefono}');copy.textContent='Número copiado'}catch{copy.textContent='${marca.telefonoVisible}'}};`;

/* ---------- Página de propiedad ---------- */
function plano(m) {
  const k = 3.2, r = m.ancho / m.alto;           // la vista de acercamiento muestra el plano al 320 %
  const l = clamp(50 - k * m.x, -(k * 100 - 100), 0);
  const v = ar => { const h = k * 100 / r * ar; const t = clamp(50 - h * m.y / 100, -(h - 100), 0); return [t, t + h * m.y / 100]; };
  const [t, my] = v(1), [t2, my2] = v(4 / 3);
  const f = n => n.toFixed(1) + '%';
  return `
  <div class="map" style="--x:${m.x}%;--y:${m.y}%;--l:${f(l)};--mx:${f(l + k * m.x)};--t:${f(t)};--my:${f(my)};--t2:${f(t2)};--my2:${f(my2)}">
    <figure><img src="img/${m.img}" alt="${m.alt}"><i></i><b>${m.etiqueta}</b></figure>
    <figure class="zoom"><img src="img/${m.img}" alt="${m.altZoom}"><i></i><b>${m.etiqueta}</b></figure>
  </div>
  <p class="note">${m.nota}</p>`;
}

function propiedad(p) {
  const menu = [
    p.lote && ['#sitio', p.lote.menu], p.entorno && ['#condominio', p.entorno.menu], p.ubicacion && ['#ubicacion', 'Ubicación'],
    p.tour && ['#tour', 'Tour 360°'], ['#fotos', 'Fotos'], ['#contacto', 'Contacto'],
  ].filter(Boolean);
  let alt = false; const band = () => (alt = !alt, alt ? '' : ' alt');
  return `${head(`${p.nombre} | Enraízate Propiedades`, `${p.tipo} ${p.operacion.toLowerCase()} en ${p.lugar}: ${txt(p.resumen)} ${p.precio}.`, '../../', `img/${p.portada.img}`)}
<body>
<nav><div class="in">
  ${logo('../../')}
  <div class="scroll">
    ${menu.map(([h, t]) => `<a href="${h}">${t}</a>`).join('')}
  </div>
</div></nav>

<header>
  <img src="img/${p.portada.img}" alt="${p.portada.alt}">
  <div class="hero"><div class="in">
    ${eye(`${p.operacion} · ${p.lugar}`)}
    <h1>${p.titulo}</h1>
    <p>${p.resumen}</p>
    <p class="price">${p.precio}</p>
    <div class="row">
      <a class="btn" href="${wa}" target="_blank" rel="noopener">Escribir por WhatsApp</a>
      <a class="btn ghost" href="#fotos">Ver fotos</a>
    </div>
  </div></div>
</header>

<section class="band facts"><div class="in">
  ${p.datos.map(([a, b]) => `<div><strong>${a}</strong><span>${b}</span></div>`).join('\n  ')}
</div></section>
${p.lote ? `
<section class="band${band()}" id="sitio"><div class="in">
  ${eye(p.lote.menu)}
  <h2>${p.lote.titulo}</h2>
  <p>${p.lote.texto}</p>
  <div class="site">
    ${p.lote.fotos.map(([f, a, t]) => `<figure><img src="img/${f}" alt="${a}"><figcaption>${t}</figcaption></figure>`).join('\n    ')}
  </div>${p.lote.plano ? plano(p.lote.plano) : ''}
</div></section>` : ''}
${p.entorno ? `
<section class="band view${band()}" id="condominio">
  <img src="img/${p.entorno.img}" alt="${p.entorno.alt}">
  <div class="in"><div class="txt">
    ${eye(p.entorno.menu)}
    <h2>${p.entorno.titulo}</h2>
    <p>${p.entorno.texto}</p>
    <ul class="feat">
      ${p.entorno.lista.map(x => `<li>${x}</li>`).join('\n      ')}
    </ul>
  </div></div>
</section>` : ''}
${p.ubicacion ? `
<section class="band${band()}" id="ubicacion"><div class="in two">
  <img src="img/${p.ubicacion.img}" alt="${p.ubicacion.alt}">
  <div>
    ${eye('Ubicación')}
    <h2>${p.ubicacion.titulo}</h2>
    <ul class="times">
      ${p.ubicacion.tiempos.map(([a, b]) => `<li><b>${a}</b><span>${b}</span></li>`).join('\n      ')}
    </ul>
    <p style="margin-top:18px">${p.ubicacion.texto}</p>
  </div>
</div></section>` : ''}
${p.tour ? `
<section class="band${band()}" id="tour"><div class="in">
  ${eye('Tour virtual')}
  <h2>${p.tour.titulo}</h2>
  <div class="cards">
    <a class="card" href="${p.tour.url}" target="_blank" rel="noopener">
      <img src="img/${p.tour.img}" alt="${p.tour.alt}"><i></i>
      <div><b>Tour virtual 360°</b>${p.tour.texto}</div>
    </a>
  </div>
</div></section>` : ''}

<section class="band${band()}" id="fotos"><div class="in">
  ${eye('Galería')}
  <h2>${p.galeria.titulo}</h2>
  <div class="grid" id="grid">
    ${p.galeria.fotos.map(([f, a, t], i) => `<button type="button" data-i="${i}" aria-label="Ampliar: ${a}"><img src="img/${f}" alt="${a}" loading="lazy"><span>${t}</span></button>`).join('\n    ')}
  </div>
</div></section>
${contacto('Información y visitas', 'Contactar para más información y coordinar visitas.')}
${footer(`${p.nombre} · <a href="../../">Ver todas las propiedades</a>`)}

<dialog id="box"><img id="big" alt=""><button id="prev" aria-label="Foto anterior">‹</button><button id="next" aria-label="Foto siguiente">›</button><button id="shut" aria-label="Cerrar">×</button></dialog>

<script>
{
  const grid=document.getElementById('grid'),box=document.getElementById('box'),big=document.getElementById('big');
  const imgs=[...grid.querySelectorAll('img')];
  let n=0;
  const show=i=>{n=(i+imgs.length)%imgs.length;big.src=imgs[n].src;big.alt=imgs[n].alt};
  grid.onclick=e=>{const b=e.target.closest('button');if(b){show(+b.dataset.i);box.showModal()}};
  document.getElementById('prev').onclick=()=>show(n-1);
  document.getElementById('next').onclick=()=>show(n+1);
  document.getElementById('shut').onclick=()=>box.close();
  box.onclick=e=>{if(e.target===big)box.close()};
  box.onkeydown=e=>{if(e.key==='ArrowLeft')show(n-1);if(e.key==='ArrowRight')show(n+1)};
  ${copyJs}
}
</script>
</body>
</html>
`;
}

/* ---------- Portada ---------- */
function portada() {
  const tarjeta = p => `
    <a class="prop" href="propiedades/${p.slug}/">
      <figure><img src="propiedades/${p.slug}/img/${p.tarjeta || p.portada.img}" alt="${p.nombre}"><figcaption>${p.tipo} · ${p.operacion}</figcaption></figure>
      <div class="pt">
        <span class="where">${p.lugar} · ${p.superficie}</span>
        <h3>${p.nombre}</h3>
        <p>${p.resumen}</p>
        <div class="foot"><b>${p.precio}</b><span>Ver propiedad →</span></div>
      </div>
    </a>`;
  return `${head('Enraízate | Asesoría inmobiliaria y gestión patrimonial en Chile', 'Enraízate, parte de Las Olas Group: asesoría inmobiliaria y gestión patrimonial en Chile. Conectamos a quienes buscan terrenos y departamentos con propietarios e inmobiliarias, con datos del mercado e inteligencia artificial.', '', 'assets/playas/' + marca.playas[0].img)}
<body class="home">
<nav><div class="in">
  ${logo('#')}
  <span class="desc">Asesoría inmobiliaria y gestión patrimonial</span>
  <div class="scroll">
    <a href="#buscar">Qué buscas</a><a href="#propiedades">Propiedades</a><a href="#cifras">Mercado</a><a href="#como">Cómo trabajamos</a><a href="#vender">Vender</a><a href="#contacto">Contacto</a>
  </div>
</div></nav>

<header>
  <div class="slides" id="slides">${marca.playas.map((p, i) => `<img src="assets/playas/${p.img}" alt="${p.alt}" data-l="${p.lugar || ''}" data-c="${p.credito || ''}"${p.soloAncho ? ' data-w' : ''} style="object-position:${p.pos || '50% 58%'}"${i ? ' loading="lazy"' : ' class="on"'}>`).join('')}</div>
  <span class="place"><b id="place">${marca.playas[0].lugar || ''}</b></span>
  <div class="hero"><div class="in">
    <h1 aria-label="Raíces propias">Ra<span class="i">ı<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 19 12 7l10 12"/></svg></span>ces prop<em><span class="i">ı<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 19 12 7l10 12"/></svg></span>a</em>s</h1>
    <p>Un lugar para vivir. Una cartera para crecer. Conectamos a quienes buscan con propietarios e inmobiliarias, con los datos del mercado sobre la mesa.</p>
    <div class="row">
      <a class="btn" href="#buscar">Dinos qué buscas</a>
      <a class="btn ghost" href="#propiedades">Ver propiedades</a>
    </div>
  </div></div>
</header>

<section class="band" id="buscar"><div class="in two" style="align-items:start">
  <div>
    ${eye('Qué buscas')}
    <h2>Cuéntanos qué necesitas</h2>
    <p class="lead">Escríbelo como se lo dirías a un amigo. Con eso salimos a buscar entre propietarios e inmobiliarias, y te respondemos con opciones y precios de referencia del sector.</p>
  </div>
  <form class="ask" id="ask">
    <fieldset><legend>Quiero</legend>${['Comprar', 'Invertir', 'Vender'].map((t, i) => `<label><input type="radio" name="q" value="${t}"${i ? '' : ' checked'}><span>${t}</span></label>`).join('')}</fieldset>
    <fieldset><legend>Tipo</legend>${['Terreno', 'Departamento', 'Casa'].map((t, i) => `<label><input type="radio" name="t" value="${t}"${i ? '' : ' checked'}><span>${t}</span></label>`).join('')}</fieldset>
    <div class="two">
      <label class="f">Localidad<select name="z" id="zona"><option value="">Elige una zona</option>${Object.keys(marca.zonas).map(z => `<option>${z}</option>`).join('')}<option value="otra">Otra</option></select></label>
      <label class="f">Sector o comuna<select name="s" id="sector" disabled><option value="">Primero elige la localidad</option></select></label>
    </div>
    <label class="f" id="otraf" hidden>Cuál<input name="o" placeholder="Escribe la zona, comuna o barrio" autocomplete="off"></label>
    <div class="two">
      <label class="f">Rango de precio<select name="p"><option value="">Sin definir</option>${['Hasta 2.000 UF', '2.000 a 4.000 UF', '4.000 a 7.000 UF', '7.000 a 12.000 UF', '12.000 a 20.000 UF', 'Más de 20.000 UF'].map(r => `<option>${r}</option>`).join('')}</select></label>
      <label class="f">Superficie<select name="m"><option value="">Sin definir</option>${['Hasta 100 m²', '100 a 300 m²', '300 a 1.000 m²', '1.000 a 5.000 m²', 'Más de 5.000 m²'].map(r => `<option>${r}</option>`).join('')}</select></label>
    </div>
    <label class="f">Qué estás buscando<textarea name="d" rows="3" placeholder="Un terreno de unos 1.000 m² cerca de la playa, hasta 3.500 UF…"></textarea></label>
    <button class="btn dark-btn" type="submit">Enviar por WhatsApp</button>
    <p class="note">Se abre WhatsApp con tu mensaje listo para enviar. No guardamos tus datos en esta página.</p>
  </form>
</div></section>

<section class="band alt" id="propiedades"><div class="in">
  ${eye('Propiedades')}
  <h2>Propiedades disponibles</h2>
  <div class="props">${propiedades.map(tarjeta).join('')}
    <a class="prop sell" href="#vender">
      <div class="pt">
        <span class="where">¿Tienes una propiedad?</span>
        <h3>La próxima puede ser la tuya</h3>
        <p>Publicamos tu terreno o departamento con una página propia como esta.</p>
        <div class="foot"><span>Quiero vender →</span></div>
      </div>
    </a>
  </div>
</div></section>

<section class="band contact figs" id="cifras"><div class="in">
  ${eye('El mercado en cifras')}
  <h2>Plantar hoy, cosechar mañana</h2>
  <p>Más de la mitad de los hogares chilenos es dueño de su vivienda. Estos son los números que miramos todos los días.</p>
  <div class="nums">
    <div><strong id="i-uf">$41.533,99</strong><span>Valor de la UF</span><small id="f-uf">13-12-2026 · Banco Central</small></div>
    <div><strong id="i-dolar">$1.029,09</strong><span>Dólar observado</span><small id="f-dolar">11-12-2026 · Banco Central</small></div>
    <div><strong id="i-tpm">4,5 %</strong><span>Tasa de política monetaria</span><small id="f-tpm">11-12-2026 · Banco Central</small></div>
    <div><strong id="i-tasa_desempleo">9,98 %</strong><span>Tasa de desempleo</span><small id="f-tasa_desempleo">10-2026 · INE</small></div>
    <div><strong>52,1 %</strong><span>De los hogares es dueño de su vivienda principal</span><small>2024 · Encuesta Financiera de Hogares, Banco Central</small></div>
    <div><strong>14,4 %</strong><span>De los hogares tiene además otras propiedades</span><small>2024 · Encuesta Financiera de Hogares, Banco Central</small></div>
  </div>
  <p class="src">Indicadores diarios y mensuales del Banco Central de Chile y del INE, actualizados automáticamente vía mindicador.cl. Datos de hogares: <a href="https://www.bcentral.cl/es/areas/encuestas-economicas/encuesta-financiera-de-hogares" target="_blank" rel="noopener">Encuesta Financiera de Hogares 2024</a>, Banco Central de Chile. Información referencial; no constituye una recomendación de inversión.</p>
</div></section>

<section class="band" id="como"><div class="in">
  ${eye('Cómo trabajamos')}
  <h2>Asesores, no vitrinas</h2>
  <div class="steps">
    <div><i>01</i><h3>Conectamos las puntas</h3><p>Trabajamos con propietarios e inmobiliarias. Tú nos dices qué buscas y nosotros encontramos quién lo tiene.</p></div>
    <div><i>02</i><h3>Sabemos del mercado</h3><p>Miramos precios y movimientos por sector para decirte si algo está caro, barato o en su punto.</p></div>
    <div><i>03</i><h3>Pensamos en plusvalía</h3><p>Antes de recomendar un sector miramos accesos, servicios y lo que viene. Una propiedad también es una raíz que crece.</p></div>
  </div>
  <div class="soon">
    ${casita('b')}
    <span class="eye">En desarrollo</span>
    <h3>Asesor Enraízate con inteligencia artificial</h3>
    <p>Estamos construyendo un asesor al que le puedas preguntar lo que necesites, a cualquier hora, y que responda con precios de referencia por sector tomados de registros públicos. Mientras tanto, te respondemos nosotros.</p>
  </div>
</div></section>

<section class="band alt" id="vender"><div class="in two">
  <img src="propiedades/sitio-81-las-brisas/img/4.jpg" alt="Jardines y calle interior de un condominio" loading="lazy">
  <div>
    ${eye('Vende con Enraízate')}
    <h2>Tu propiedad merece más que un aviso</h2>
    <p>Armamos una página dedicada para tu terreno o departamento, con sus fotos, plano, ubicación y recorrido virtual si lo tiene, lista para compartir por WhatsApp y redes sociales.</p>
    <p style="margin-top:26px"><a class="btn dark-btn" href="${wa}?text=${encodeURIComponent('Hola, quiero vender mi propiedad con Enraízate.')}" target="_blank" rel="noopener">Quiero vender mi propiedad</a></p>
  </div>
</div></section>
${contacto('Hablemos', 'Para consultar por una propiedad, coordinar una visita o publicar la tuya.')}
${footer('Enraízate · Chile · <a href="creditos/">Créditos</a>')}

<script>
{
  if(innerWidth<760)document.querySelectorAll('#slides img[data-w]').forEach(e=>e.remove());const sl=[...document.querySelectorAll('#slides img')],pl=document.getElementById('place');let k=0;
  if(sl.length>1&&!matchMedia('(prefers-reduced-motion:reduce)').matches)setInterval(()=>{sl[k].classList.remove('on');k=(k+1)%sl.length;sl[k].loading='eager';sl[k].classList.add('on');pl.textContent=sl[k].dataset.l},6000);
  fetch('https://mindicador.cl/api').then(r=>r.json()).then(d=>{const n=(v,x)=>v.toLocaleString('es-CL',{minimumFractionDigits:x,maximumFractionDigits:x});
    for(const [k,x,p,src,m] of [['uf',2,1,'Banco Central'],['dolar',2,1,'Banco Central'],['tpm',2,0,'Banco Central'],['tasa_desempleo',2,0,'INE',1]]){const v=d[k];if(!v||typeof v.valor!=='number')continue;
      const f=new Date(v.fecha),dd=String(f.getUTCDate()).padStart(2,'0'),mm=String(f.getUTCMonth()+1).padStart(2,'0');
      document.getElementById('i-'+k).textContent=p?'$'+n(v.valor,x):n(v.valor,x).replace(/,?0+$/,'')+' %';
      document.getElementById('f-'+k).textContent=(m?'':dd+'-')+mm+'-'+f.getUTCFullYear()+' · '+src}}).catch(()=>{});
  const ZN=${JSON.stringify(marca.zonas)},zs=document.getElementById('zona'),sc=document.getElementById('sector'),of=document.getElementById('otraf');
  const otra=()=>{of.hidden=!(zs.value==='otra'||sc.value==='otro');if(of.hidden)of.querySelector('input').value=''};
  zs.onchange=()=>{const l=ZN[zs.value];sc.disabled=!l;sc.innerHTML=l?'<option value="">Todos los sectores</option>'+l.map(x=>'<option>'+x+'</option>').join('')+'<option value="otro">Otro</option>':'<option value="">'+(zs.value?'—':'Primero elige la localidad')+'</option>';otra()};
  sc.onchange=otra;
  document.getElementById('ask').onsubmit=e=>{e.preventDefault();const d=new FormData(e.target),zz=d.get('z'),ss=d.get('s')||'',oo=(d.get('o')||'').trim(),z=zz==='otra'?oo:[zz,ss==='otro'?oo:ss].filter(Boolean).join(', '),x=d.get('d').trim();
    const m='Hola, escribo desde Enraízate. Quiero '+d.get('q').toLowerCase()+' · '+d.get('t')+(z?' · Zona: '+z:'')+(d.get('p')?' · Precio: '+d.get('p'):'')+(d.get('m')?' · Superficie: '+d.get('m'):'')+(x?'. '+x:'');
    window.open('${wa}?text='+encodeURIComponent(m),'_blank','noopener')};
  ${copyJs}
}
</script>
</body>
</html>
`;
}

out('index.html', portada());
for (const p of propiedades) out(`propiedades/${p.slug}/index.html`, propiedad(p));
out('creditos/index.html', head('Créditos de fotos | Enraízate', 'Créditos de las fotografías del sitio.', '../') + `<body class="cred"><main><p><a href="../">← Volver a Enraízate</a></p><h1>Créditos de fotos</h1><p>Esta fotografía de la portada viene de Wikimedia Commons y se usa bajo su licencia. Las demás son propias.</p><ul>${marca.playas.filter(p => p.fuente).map(p => `<li>${p.lugar}: <a href="${p.fuente}" target="_blank" rel="noopener">${p.credito}</a></li>`).join('')}</ul></main></body></html>`);
