// Desvelarse · Tarea 02 "Un gesto, un verbo"
// Verbo: desvelarse. El scroll no ilustra que sigues despierto: es lo que te mantiene despierto.
// Fuerza constante: el sueño cierra los párpados. Velocidad del scroll: abre los ojos y alimenta la luz del teléfono.
//   scrolleas ↓  → el feed avanza, la luz te despierta, los ojos se abren
//   paras        → los párpados caen; si te duermes con el teléfono encendido, se te cae en la cara
//   inviertes ↑  → regresas por lo ya visto: también te mantiene despierto, pero rinde menos y el brillo baja despacio
// Extensión 1 (tiempo): el sueño pesa más cada segundo y el feed rinde menos (habituación).
// Extensión 2 (otro canal): la luz de la pantalla tiñe el cuarto y el sonido se apaga detrás de los párpados.

console.log("Desvelarse.");

// Referencias al DOM ---------------------------------------------------------------
const $ = (id) => document.getElementById(id);
const escena = $("escena"), sosten = $("sosten"), movil = $("movil"), feed = $("feed");
const velo = $("velo"), glows = $("glows"), niebla = $("niebla"), sup = $("sup"), inf = $("inf");
const sangre = $("sangre"), vineta = $("vineta"), negro = $("negro");
const horaEl = $("hora"), bateriaEl = $("bateria");
const final = $("final"), finalHora = $("final-hora"), finalTexto = $("final-texto"), finalDato = $("final-dato");
const otra = $("otra"), sonidoBtn = $("sonido");
// -------------------------------------------------------------------------


// Contenido del feed (inventado) ---------------------------------------------------------------
const POSTS = [
  { u: "mar.adentro", c: "el mar a las 6 a.m., por si nunca lo ves", l: "12,4 mil", g: "#4cc3e0",
    img: "radial-gradient(circle at 70% 30%,#fff6d8 0 7%,transparent 7.5%),linear-gradient(#ff9e7a,#ffd3a1 42%,#2a8fb5 42.5%,#0d3f63)" },
  { u: "insomnes.mx", t: "¿tú tampoco puedes dormir?", l: "48 mil", g: "#7b61ff",
    img: "linear-gradient(140deg,#7b61ff,#3a1fa8)" },
  { u: "cocina.en.30", c: "pasta de un solo sartén, sin lavar nada", l: "3 902", g: "#ff9f43",
    img: "radial-gradient(circle at 50% 54%,#ffcf5c 0 20%,#e8572a 20.5% 31%,#f4ede2 31.5% 46%,transparent 46.5%),linear-gradient(#3a2a22,#1d1411)" },
  { u: "neon.tokio", c: "3 a.m. en la ciudad que nunca duerme", l: "88 mil", g: "#ff4fa3",
    img: "radial-gradient(circle at 30% 38%,#ff4fa3 0 6%,transparent 32%),radial-gradient(circle at 74% 26%,#38e8ff 0 5%,transparent 26%),repeating-linear-gradient(90deg,rgba(20,10,46,.85) 0 12%,rgba(60,30,110,.6) 12% 13%),#140a2e" },
  { u: "gatos.de.cdmx", c: "POV: tu gato a las 2 a.m.", l: "201 mil", g: "#d9f26b",
    img: "radial-gradient(circle at 41% 47%,#120d06 0 2.6%,transparent 3%),radial-gradient(circle at 59% 47%,#120d06 0 2.6%,transparent 3%),radial-gradient(circle at 41% 47%,#d9f26b 0 7%,transparent 7.5%),radial-gradient(circle at 59% 47%,#d9f26b 0 7%,transparent 7.5%),linear-gradient(#141008,#2b2112)" },
  { u: "datos.inutiles", c: "los pulpos tienen tres corazones y ninguno descansa", l: "9 310", g: "#ff6b5a",
    img: "radial-gradient(circle at 44% 46%,#ffe2da 0 3%,transparent 3.5%),radial-gradient(ellipse 26% 22% at 50% 52%,#ff6b5a 0 98%,transparent 100%),linear-gradient(#0b4f6c,#052a3a)" },
  { u: "frases.de.noche", t: "cinco minutos más", l: "31 mil", g: "#ff8fb1",
    img: "linear-gradient(160deg,#ff8fb1,#e94672)" },
  { u: "bosque.lento", c: "lluvia en el bosque, 10 horas", l: "6 007", g: "#4fd18b",
    img: "repeating-linear-gradient(100deg,rgba(255,255,255,.08) 0 2px,transparent 2px 14px),linear-gradient(#0f3d2e,#1f7a4f 60%,#0a2a1f)" },
  { u: "astro.hoy", c: "esta noche se ve Saturno, sal a verlo", l: "15 mil", g: "#ffe08a",
    img: "radial-gradient(circle at 58% 46%,#ffe08a 0 9%,transparent 9.5%),radial-gradient(ellipse 30% 7% at 58% 46%,transparent 62%,#ffd27a 64% 72%,transparent 74%),radial-gradient(circle at 20% 20%,#fff 0 .5%,transparent .8%),radial-gradient(circle at 82% 76%,#fff 0 .5%,transparent .8%),radial-gradient(circle at 30% 80%,#fff 0 .4%,transparent .7%),linear-gradient(#050816,#1a1f4a)" },
  { u: "dormir.mejor", c: "cómo dormirte en 2 minutos (método militar)", l: "1,2 M", g: "#8fb8ff",
    img: "radial-gradient(circle at 70% 30%,#e8f0ff 0 13%,transparent 13.5%),radial-gradient(circle at 77% 25%,#1b2a52 0 13%,transparent 13.5%),linear-gradient(#1b2a52,#0d1530)" },
];
// La luz del cuarto: una capa por color de publicación. El color se pone una vez;
// lo que se anima cada frame es la opacidad de cada capa.
const LUCES = POSTS.map((p) => {
  const el = document.createElement("div");
  el.className = "glow";
  el.style.setProperty("--glow", p.g);
  glows.appendChild(el);
  return { el, peso: 0 };
});
const ICONOS = '<svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg><svg viewBox="0 0 24 24"><path d="M20 12a8 8 0 0 1-11.5 7.2L4 20l1-4.2A8 8 0 1 1 20 12z"/></svg><svg viewBox="0 0 24 24"><path d="M21 4 10 14M21 4l-7 17-4-7-7-4z"/></svg>';
// -------------------------------------------------------------------------


// Variables y constantes ---------------------------------------------------------------
let wheelData = {
  deltaY: 0,     // el último deltaY que llegó, ya en píxeles
  deltaMode: 0,  // 0 píxeles · 1 líneas · 2 páginas
  frame: 0       // lo acumulado desde el último frame: lo llena el evento, lo vacía el loop
};

let gesto = {
  pixeles: 0,    // todo lo scrolleado, con signo
  velocidad: 0,  // píxeles por segundo, suavizada
  direccion: 0   // 1 abajo · -1 arriba · 0 quieto
};

let ojos, telefono, noche, fin;

const SUENO_BASE = 0.08;      // apertura que pierdes por segundo al empezar (de 0 a 1)
const SUENO_CRECE = 0.0035;   // cuánto más pesa el sueño por cada segundo que pasa
const DESPIERTA = 0.5;        // apertura que gana un scroll de 1000 px/s sin habituación
const HABITUACION = 40;       // publicaciones vistas para que el feed rinda la mitad
const APAGA = 0.06;           // brillo que pierdes por segundo con 1000 px/s hacia arriba (lento: releer no te manda a dormir)
const RELEER = 0.7;           // cuánto te mantiene despierto releer (subir) frente a ver algo nuevo (bajar)
const INICIO = 107;           // 1:47 a.m. en minutos
const ALARMA = 420;           // 7:00 a.m.
const MIN_POR_SEG = 1;        // un segundo real es un minuto de la noche
// -------------------------------------------------------------------------


// Utilidades ---------------------------------------------------------------
function map(v, a1, b1, a2, b2) { return a2 + (b2 - a2) * ((v - a1) / (b1 - a1)); }
function clamp(v, min, max) { return Math.min(max, Math.max(min, v)); }
function suave(dt, rapidez) { return 1 - Math.exp(-rapidez * dt); }
function horaTexto(min) {
  const h = Math.floor(min / 60) % 12 || 12, m = Math.floor(min % 60);
  return `${h}:${String(m).padStart(2, "0")}`;
}
function duracion(min) {
  const h = Math.floor(min / 60), m = Math.round(min % 60);
  return h ? `${h} h ${m} min` : `${m} min`;
}
// -------------------------------------------------------------------------


// El feed: 6 publicaciones que se reciclan ---------------------------------------------------------------
const NODOS = [...Array(6)].map(() => {
  const el = document.createElement("article");
  el.className = "post";
  el.innerHTML = `<div class="who"><i></i><b></b><span>· 2 h</span></div><div class="foto"></div><div class="acc">${ICONOS}<em></em></div><p><b></b><span></span></p>`;
  feed.appendChild(el);
  return { el, k: null, i: el.querySelector(".who i"), u: el.querySelector(".who b"), foto: el.querySelector(".foto"), l: el.querySelector("em"), pu: el.querySelector("p b"), c: el.querySelector("p span") };
});
function llenar(n, k) {
  const p = POSTS[((k % POSTS.length) + POSTS.length) % POSTS.length];
  n.k = k;
  n.i.style.background = `linear-gradient(135deg,${p.g},#222)`;
  n.u.textContent = p.u;
  n.foto.style.background = p.img;
  n.foto.innerHTML = p.t ? `<q>${p.t}</q>` : "";
  n.l.textContent = `♥ ${p.l}`;
  n.pu.textContent = p.u;
  n.c.textContent = p.c || p.t;
}
let altoPost = 600, altoBarra = 90, altoVentana = innerHeight, altoParpado = 0;
function medir() {
  llenar(NODOS[0], 0);
  altoPost = NODOS[0].el.offsetHeight || 600;
  altoBarra = movil.querySelector(".barra").offsetHeight || 90;
  altoVentana = innerHeight;
  altoParpado = sup.offsetHeight;
  NODOS.forEach((n) => (n.k = null));
}
addEventListener("resize", medir);
// -------------------------------------------------------------------------


// Sonido (segundo canal) ---------------------------------------------------------------
// El audio solo puede empezar con un clic. Lo que oyes se ensordece cuando cierras los ojos.
let audio = null;
function iniciarAudio() {
  const ctx = new (window.AudioContext || window.webkitAudioContext)();
  const filtro = ctx.createBiquadFilter();
  filtro.type = "lowpass"; filtro.frequency.value = 8000;
  const master = ctx.createGain(); master.gain.value = 0.9;
  master.connect(filtro).connect(ctx.destination);
  // ruido café del cuarto
  const buf = ctx.createBuffer(1, ctx.sampleRate * 3, ctx.sampleRate), d = buf.getChannelData(0);
  let ult = 0;
  for (let i = 0; i < d.length; i++) { ult = (ult + 0.02 * (Math.random() * 2 - 1)) / 1.02; d[i] = ult * 3.2; }
  const ruido = ctx.createBufferSource(); ruido.buffer = buf; ruido.loop = true;
  const gRuido = ctx.createGain(); gRuido.gain.value = 0.14;
  ruido.connect(gRuido).connect(master); ruido.start();
  audio = { ctx, master, filtro, on: true };
}
function tic(vol, frec, dur = 0.04, tipo = "triangle") {
  if (!audio || !audio.on || vol <= 0.001) return;
  const { ctx, master } = audio, t = ctx.currentTime;
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.type = tipo; o.frequency.setValueAtTime(frec, t);
  if (tipo === "sine") o.frequency.exponentialRampToValueAtTime(frec * 0.45, t + dur);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(master); o.start(t); o.stop(t + dur + 0.02);
}
sonidoBtn.addEventListener("click", () => {
  try {
    if (!audio) iniciarAudio();
    else { audio.on = !audio.on; audio.on ? audio.ctx.resume() : audio.ctx.suspend(); }
    sonidoBtn.setAttribute("aria-pressed", String(audio.on));
    sonidoBtn.textContent = audio.on ? "Silenciar" : "Activar sonido";
  } catch (e) { sonidoBtn.textContent = "Sin sonido aquí"; }
});
// -------------------------------------------------------------------------


// Entrada: el evento solo guarda números ---------------------------------------------------------------
function sumar(px) {
  wheelData.deltaY = px;
  wheelData.frame += clamp(px, -500, 500);
}
addEventListener("wheel", (event) => {
  event.preventDefault();
  wheelData.deltaMode = event.deltaMode;
  const factor = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? innerHeight : 1;
  sumar(event.deltaY * factor);
}, { passive: false });

// táctil: pointermove con touch-action: none (en el CSS del body)
let toqueY = null;
addEventListener("pointerdown", (e) => { if (e.pointerType !== "mouse") toqueY = e.clientY; });
addEventListener("pointermove", (e) => {
  if (toqueY === null || e.pointerType === "mouse") return;
  sumar((toqueY - e.clientY) * 1.8);
  toqueY = e.clientY;
});
addEventListener("pointerup", () => { toqueY = null; });
addEventListener("pointercancel", () => { toqueY = null; });

addEventListener("keydown", (e) => {
  const paso = { ArrowDown: 90, PageDown: 260, " ": 160, ArrowUp: -90, PageUp: -260 }[e.key];
  if (paso && !fin) { e.preventDefault(); sumar(paso); }
});
otra.addEventListener("click", () => reiniciar());
// -------------------------------------------------------------------------


// Estado inicial: la escena abre a media noche, ya scrolleando ---------------------------------------------------------------
function reiniciar() {
  ojos = { apertura: 0.78, parpadeo: -1, durParpadeo: 0.16, siguiente: 2.5, sacudida: 0, rozo: false };
  telefono = { brillo: 1, feedY: altoPost * 3.4, feedVisible: altoPost * 3.4, vistos: 3 };
  noche = { t: 0, tic: 0 };
  fin = null;
  LUCES.forEach((luz, i) => (luz.peso = i === 3 ? 1 : 0));
  wheelData.frame = 0; gesto.velocidad = 0;
  final.hidden = true; document.body.classList.remove("fin");
  negro.style.opacity = 0;
  NODOS.forEach((n) => (n.k = null));
}
// -------------------------------------------------------------------------


// Loop: leer → normalizar → mapear → suavizar → dibujar ---------------------------------------------------------------
let previo = performance.now();
let horaPrevia = "", bateriaPrevia = -1;
const reducido = matchMedia("(prefers-reduced-motion: reduce)").matches;

function loop(ahora) {
  const dt = Math.min(0.05, (ahora - previo) / 1000) || 0.016;
  previo = ahora;

  // leer
  const d = fin ? 0 : wheelData.frame;
  wheelData.frame = 0;
  gesto.pixeles += d;
  gesto.velocidad += (d / dt - gesto.velocidad) * suave(dt, 8);
  if (Math.abs(gesto.velocidad) < 4) gesto.velocidad = 0;
  gesto.direccion = gesto.velocidad > 30 ? 1 : gesto.velocidad < -30 ? -1 : 0;
  const v = gesto.velocidad;

  if (!fin) jugar(dt, d, v);
  else terminar(dt);

  dibujar(dt, v);
  requestAnimationFrame(loop);
}

function jugar(dt, d, v) {
  noche.t += dt;

  // la fuerza constante, que crece con la noche
  const sueno = SUENO_BASE + SUENO_CRECE * noche.t;
  // el feed rinde menos cuanto más has visto
  const habituacion = 1 / (1 + telefono.vistos / HABITUACION);
  // bajar: ves publicaciones nuevas. subir: relees lo ya visto, que rinde menos, y solo si hay algo arriba
  const hayArriba = telefono.feedY > 0;
  const rinde = v > 0 ? 1 : (hayArriba ? RELEER : 0);
  const despierta = (Math.abs(v) / 1000) * DESPIERTA * rinde * habituacion * Math.sqrt(telefono.brillo);
  const cambio = despierta - sueno * (0.7 + (1 - ojos.apertura) * 0.8);

  // el brillo: bajar lo sube; subir (releer) lo apaga despacio, así que dormirte por releer toma tiempo
  if (gesto.direccion < 0) telefono.brillo = clamp(telefono.brillo + (v / 1000) * APAGA * dt, 0, 1);
  else if (gesto.direccion > 0) telefono.brillo = clamp(telefono.brillo + (v / 1000) * 0.25 * dt, 0, 1);
  ojos.apertura = clamp(ojos.apertura + cambio * dt, 0, 1);

  // sacudida hípnica: casi te dormiste y el teléfono te regresa
  if (ojos.apertura < 0.08) ojos.rozo = true;
  if (ojos.rozo && ojos.apertura > 0.3) { ojos.rozo = false; ojos.sacudida = 1; tic(0.25, 140, 0.18, "sine"); }

  // parpadeos: más lentos cuanto más sueño
  ojos.siguiente -= dt;
  if (ojos.siguiente <= 0 && ojos.parpadeo < 0) {
    ojos.parpadeo = 0;
    ojos.durParpadeo = map(ojos.apertura, 0, 1, 0.55, 0.15);
    ojos.siguiente = 1.2 + Math.random() * 4 * (0.3 + ojos.apertura);
  }

  // el feed avanza con el gesto (no hay nada antes de la primera publicación)
  telefono.feedY = Math.max(0, telefono.feedY + d);
  const visto = Math.floor(telefono.feedY / altoPost);
  if (visto > telefono.vistos) { telefono.vistos = visto; tic(clamp(v / 9000, 0.02, 0.12), 1100); }

  // el reloj de la noche
  if (Math.floor(noche.t) > noche.tic) { noche.tic = Math.floor(noche.t); tic(0.05, noche.tic % 2 ? 2300 : 1800, 0.03); }

  // finales
  if (telefono.brillo <= 0 || (ojos.apertura <= 0 && telefono.brillo < 0.25)) empezarFin("dormir");
  else if (ojos.apertura <= 0) empezarFin("caida");
}

function empezarFin(tipo) {
  fin = { tipo, t: 0, golpe: false, mostrado: false, apertura: ojos.apertura, brillo: telefono.brillo };
  document.body.classList.add("fin");
}

function terminar(dt) {
  fin.t += dt;
  if (fin.tipo === "caida") {
    ojos.apertura = 0;
    if (fin.t > 0.5 && !fin.golpe) {
      fin.golpe = true; negro.style.opacity = 1; ojos.sacudida = 1.4;
      tic(0.9, 90, 0.5, "sine"); tic(0.3, 220, 0.08, "square");
    }
    if (fin.t > 1.6 && !fin.mostrado) mostrarFinal();
  } else {
    const p = clamp(fin.t / 2.2, 0, 1);
    ojos.apertura = fin.apertura * (1 - p);
    telefono.brillo = fin.brillo * (1 - Math.min(1, p * 1.6));
    if (fin.t > 2.6 && !fin.mostrado) { negro.style.opacity = 1; mostrarFinal(); }
  }
}

function mostrarFinal() {
  fin.mostrado = true;
  const min = INICIO + noche.t * MIN_POR_SEG, quedan = ALARMA - min;
  finalHora.textContent = `${horaTexto(min)} a.m.`;
  finalTexto.textContent = fin.tipo === "caida"
    ? `Te ganó el sueño con el teléfono encendido y se te cayó en la cara. La alarma suena en ${duracion(quedan)}.`
    : `Soltaste el teléfono y te dormiste. La alarma suena en ${duracion(quedan)}.`;
  finalDato.textContent = `Viste ${telefono.vistos} publicaciones en ${Math.round(noche.t)} minutos de madrugada.`;
  final.hidden = false;
  otra.focus({ preventScroll: true });
}

function dibujar(dt, v) {
  // párpados: la apertura real por el parpadeo
  let parpadeo = 0;
  if (ojos.parpadeo >= 0) {
    ojos.parpadeo += dt;
    const p = ojos.parpadeo / ojos.durParpadeo;
    parpadeo = Math.sin(Math.PI * clamp(p, 0, 1));
    if (p >= 1) ojos.parpadeo = -1;
  }
  const a = ojos.apertura * (1 - parpadeo);
  const bordeSup = altoVentana * map(a, 0, 1, 0.53, -0.12);
  const bordeInf = altoVentana * map(a, 0, 1, 0.47, 1.1);
  sup.style.transform = `translate3d(0,${bordeSup - altoParpado}px,0)`;
  inf.style.transform = `translate3d(0,${bordeInf}px,0)`;

  const sueno = 1 - ojos.apertura;
  sangre.style.opacity = (1 - a) ** 2 * telefono.brillo * 0.55;
  vineta.style.opacity = 0.35 + sueno * 0.65;

  // desenfoque: la niebla aparece con el sueño (solo opacidad)
  niebla.style.opacity = clamp(sueno ** 1.3 * 1.15 + parpadeo * 0.25, 0, 1);

  // la cabeza se hunde y el brazo se cansa
  ojos.sacudida *= Math.exp(-6 * dt);
  const s = reducido ? 0 : ojos.sacudida * 14;
  const jx = (Math.random() - 0.5) * s, jy = (Math.random() - 0.5) * s;
  escena.style.transform = `translate3d(${jx}px,${jy + sueno * 2}vh,0) scale(${1 + sueno * 0.05})`;

  // el teléfono
  let mt;
  if (fin && fin.tipo === "caida") {
    const p = clamp(fin.t / 0.5, 0, 1) ** 2;
    mt = `translate3d(0,${-p * 6}vh,0) scale(${1 + p * 3.4}) rotateX(${9 + p * 38}deg) rotateZ(${p * 12}deg)`;
  } else if (fin) {
    const p = clamp(fin.t / 2.2, 0, 1);
    const e = p * p * (3 - 2 * p);
    mt = `translate3d(0,${e * 95}vh,0) rotateX(${9 + e * 30}deg) rotateZ(${-e * 8}deg)`;
  } else {
    const empuje = clamp(v / 260, -6, 6);
    mt = `translate3d(0,${sueno * 9}vh,0) translate3d(0,${empuje}px,0) rotateX(${9 + sueno * 14}deg) rotateZ(${-sueno * 5}deg)`;
  }
  movil.style.transform = mt;
  velo.style.opacity = 1 - telefono.brillo * 0.98;

  // el feed se desliza (suavizado para que el trackpad y la rueda se sientan igual)
  telefono.feedVisible += (telefono.feedY - telefono.feedVisible) * suave(dt, 16);
  const y = telefono.feedVisible, base = Math.floor(y / altoPost);
  NODOS.forEach((n, j) => {
    const k = base + j - 1;
    if (k < 0) { n.el.style.opacity = 0; return; }
    n.el.style.opacity = 1;
    if (n.k !== k) llenar(n, k);
    n.el.style.transform = `translate3d(0,${altoBarra + k * altoPost - y}px,0)`;
  });

  // la luz del cuarto toma el color de lo que estás viendo
  const centro = Math.floor((y + altoPost * 0.45) / altoPost);
  const actual = ((centro % POSTS.length) + POSTS.length) % POSTS.length;
  const pulso = telefono.brillo * (0.42 + 0.06 * Math.sin(performance.now() / 260));
  LUCES.forEach((luz, i) => {
    luz.peso += ((i === actual ? 1 : 0) - luz.peso) * suave(dt, 3);
    luz.el.style.opacity = luz.peso < 0.004 ? 0 : luz.peso * pulso;
  });

  // reloj y batería
  const min = INICIO + noche.t * MIN_POR_SEG;
  const h = horaTexto(min), bat = Math.max(1, Math.round(23 - noche.t / 6));
  if (h !== horaPrevia) { horaEl.textContent = h; horaPrevia = h; }
  if (bat !== bateriaPrevia) { bateriaEl.textContent = bat; bateriaPrevia = bat; }

  // el sonido se ensordece cuando cierras los ojos
  if (audio && audio.on) audio.filtro.frequency.setTargetAtTime(map(a, 0, 1, 260, 9000), audio.ctx.currentTime, 0.08);
}
// -------------------------------------------------------------------------

// Para revisar estados sin jugar (solo local): ?ojos=0.2 · ?fin=caida · ?fin=dormir
function prueba() {
  const q = new URLSearchParams(location.search);
  if (q.has("ojos")) ojos.apertura = clamp(+q.get("ojos"), 0, 1);
  if (q.has("fin")) { noche.t = 44; telefono.vistos = 61; empezarFin(q.get("fin") === "dormir" ? "dormir" : "caida"); fin.t = 3; fin.golpe = true; negro.style.opacity = 1; mostrarFinal(); }
}

medir();
reiniciar();
prueba();
document.fonts?.ready.then(() => { medir(); reiniciar(); prueba(); });
requestAnimationFrame(loop);
