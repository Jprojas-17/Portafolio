// Personaliza estos datos. Deja vacíos los enlaces que aún no tengas.
const perfil = {
    nombre: "John Peralta Rojas",
    intro: "Actualmente soy estudiante de Ingeniería en Software, en la UNEMI. Destaco como una persona muy autodidacta y flexible para aprender. ",
    bio: "Me interesa cómo se comporta una interfaz en el día a día, desde la primera carga hasta lo que ocurre cuando algo falla. Busco trabajar junto a diseño y desarrollo para resolver esos detalles.",
    habilidades: ["HTML", "CSS", "JavaScript"],
    correo: "",
    github: "",
    linkedin: "",
    cv: "" // Ejemplo de ruta local para tu CV: "cv.pdf"
}
// Sustituye los ejemplos y cambia este valor a false.
const ejemplos = true
const proyectos = [
    {
        nombre: "Pulso",
        tipo: "Panel financiero",
        resumen: "Un panel para entender de un vistazo cómo cambian los gastos de cada mes.",
        aporte: "Agrupé los movimientos por categoría y añadí un filtro por fechas. Al cambiar el periodo, se actualizan tanto el gráfico como el saldo.",
        tecnologias: ["JavaScript", "CSS Grid", "HTML"],
        imagen: "",
        demo: "",
        codigo: ""
    },
    {
        nombre: "Forma",
        tipo: "Tienda en línea",
        resumen: "Un catálogo de mobiliario que conserva la selección al cerrar la pestaña.",
        aporte: "Implementé el carrito con almacenamiento local y controles de cantidad que recalculan el total sin recargar la página.",
        tecnologias: ["HTML", "CSS", "JavaScript", "LocalStorage"],
        imagen: "",
        demo: "",
        codigo: ""
    }
]
const $ = (s) => document.querySelector(s)
function add(parent, tag, value, cls = "") {
    const el = document.createElement(tag)
    el.className = cls
    el.textContent = value
    parent.append(el)
    return el
}
function link(parent, label, url) {
    if (url) add(parent, "a", label + " ↗").href = url
}
document.title = perfil.nombre + " | Portafolio front-end"
document.querySelectorAll("[data-name]").forEach((el) => (el.textContent = perfil.nombre))
$("#intro").textContent = perfil.intro
$("#bio").textContent = perfil.bio
perfil.habilidades.forEach((t) => add($("#skills"), "span", t))
if (perfil.cv) {
    $("#cv").href = perfil.cv
    $("#cv").textContent = "Ver CV ↗"
}
link($("#contact"), perfil.correo, perfil.correo && "mailto:" + perfil.correo)
link($("#contact"), "GitHub", perfil.github)
link($("#contact"), "LinkedIn", perfil.linkedin)
if (!$("#contact").children.length)
    $("#contact").textContent = "Añade tu correo o tus perfiles en index.js antes de publicar."
$("#notice").hidden = !ejemplos
$("sup").textContent = String(proyectos.length).padStart(2, "0")
proyectos.forEach((p, i) => {
    const card = add($("#grid"), "article", "")
    const cover = add(card, "div", "", "cover " + (i % 2 ? "warm" : "cool"))
    if (p.imagen) {
        const img = add(cover, "img", "")
        img.src = p.imagen
        img.alt = "Vista de " + p.nombre
    } else {
        cover.setAttribute("aria-hidden", "true")
        add(cover, "strong", p.nombre)
        if (!i && ejemplos) {
            const bars = add(cover, "div", "", "bars")
            ;[35, 52, 39, 69, 54, 78, 65, 91, 76, 100].forEach(
                (h) => (add(bars, "b", "").style.height = h + "%")
            )
        }
    }
    add(card, "small", p.tipo)
    add(card, "h3", p.nombre)
    add(card, "p", p.resumen)
    const tags = add(card, "div", "", "tags")
    p.tecnologias.forEach((t) => add(tags, "span", t))
    if (p.aporte) {
        const details = add(card, "details", "")
        add(details, "summary", "Mi contribución")
        add(details, "p", p.aporte)
    }
    const links = add(card, "div", "", "links")
    link(links, "Ver demo", p.demo)
    link(links, "Código", p.codigo)
})
// Escultura de anillos proyectados en perspectiva.
const ctx = $("canvas").getContext("2d")
ctx.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue("--coral").trim()
ctx.lineWidth = 2.3
for (let j = 0; j < 88; j++) {
    const t = (j * Math.PI) / 44
    ctx.beginPath()
    for (let k = 0; k <= 120; k++) {
        const a = (k * Math.PI) / 60
        const r = 269 + (116 + 36 * Math.cos(3 * t)) * Math.cos(a)
        const x = r * Math.cos(t),
            y = r * Math.sin(t) * 0.68 - 105 * Math.sin(a) + 65 * Math.sin(2 * t)
        ctx.lineTo(460 + 0.89 * x + 0.45 * y, 400 - 0.45 * x + 0.89 * y)
    }
    ctx.stroke()
}

// Navegación móvil
const menuButton = document.querySelector(".menu-toggle")
const navigation = document.querySelector("#navegacion")

function closeMenu() {
    menuButton.setAttribute("aria-expanded", "false")
}

menuButton.addEventListener("click", () => {
    const expanded = menuButton.getAttribute("aria-expanded") === "true"
    menuButton.setAttribute("aria-expanded", String(!expanded))
})

document.addEventListener("click", (event) => {
    if (!menuButton.contains(event.target)) closeMenu()
})

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
        closeMenu()
        menuButton.focus()
    }
})

document.addEventListener("focusin", (event) => {
    if (!navigation.contains(event.target) && !menuButton.contains(event.target)) closeMenu()
})

window.matchMedia("(max-width: 760px)").addEventListener("change", closeMenu)
