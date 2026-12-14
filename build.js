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
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600;700&family=Marcellus&family=Figtree:wght@300;400;500;600;700&display=swap" rel="stylesheet">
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
<div class="olas"><span>Parte de</span><svg viewBox="0 0 200 40" aria-hidden="true"><path d="M4 22c10-9 22-9 32-2s24 9 40 2 30-18 52-17c14 1 22 8 20 15-1 5-8 5-9 0-1-6 6-9 12-6 5 3 5 9 12 9 6 0 8-4 14-4 6 0 9 4 18 3"/></svg><b>Las Olas</b><i>Group</i><em>Asesoría inmobiliaria y gestión patrimonial</em></div></footer>`;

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
  <div class="slides" id="slides">${marca.playas.map((p, i) => `<img src="assets/playas/${p.img}" alt="${p.alt}" data-l="${p.lugar}" data-c="${p.credito || ''}" style="object-position:${p.pos || '50% 58%'}"${i ? ' loading="lazy"' : ' class="on"'}>`).join('')}</div>
  <span class="place"><b id="place">${marca.playas[0].lugar}</b><small id="cred">${marca.playas[0].credito || ''}</small></span>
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
    <label class="f">Zona o comuna<input name="z" placeholder="Maitencillo, Zapallar, Vitacura…" autocomplete="off"></label>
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
${footer('Enraízate · Chile<br><small>Fotos de portada: ' + marca.playas.filter(p => p.fuente).map(p => `<a href="${p.fuente}" target="_blank" rel="noopener">${p.lugar}, ${p.credito}</a>`).join(' · ') + '</small>')}
<script>
{
  const sl=[...document.querySelectorAll('#slides img')],pl=document.getElementById('place');let k=0;
  if(sl.length>1&&!matchMedia('(prefers-reduced-motion:reduce)').matches)setInterval(()=>{sl[k].classList.remove('on');k=(k+1)%sl.length;sl[k].loading='eager';sl[k].classList.add('on');pl.textContent=sl[k].dataset.l;document.getElementById('cred').textContent=sl[k].dataset.c},6000);
  fetch('https://mindicador.cl/api').then(r=>r.json()).then(d=>{const n=(v,x)=>v.toLocaleString('es-CL',{minimumFractionDigits:x,maximumFractionDigits:x});
    for(const [k,x,p,src,m] of [['uf',2,1,'Banco Central'],['dolar',2,1,'Banco Central'],['tpm',2,0,'Banco Central'],['tasa_desempleo',2,0,'INE',1]]){const v=d[k];if(!v||typeof v.valor!=='number')continue;
      const f=new Date(v.fecha),dd=String(f.getUTCDate()).padStart(2,'0'),mm=String(f.getUTCMonth()+1).padStart(2,'0');
      document.getElementById('i-'+k).textContent=p?'$'+n(v.valor,x):n(v.valor,x).replace(/,?0+$/,'')+' %';
      document.getElementById('f-'+k).textContent=(m?'':dd+'-')+mm+'-'+f.getUTCFullYear()+' · '+src}}).catch(()=>{});
  document.getElementById('ask').onsubmit=e=>{e.preventDefault();const d=new FormData(e.target),z=d.get('z').trim(),x=d.get('d').trim();
    const m='Hola, escribo desde Enraízate. Quiero '+d.get('q').toLowerCase()+' · '+d.get('t')+(z?' · Zona: '+z:'')+(x?'. '+x:'');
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
