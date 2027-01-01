// Personaliza estos datos. Deja vacíos los enlaces que aún no tengas.
const perfil = {
    nombre: "John Peralta Rojas",
    intro: "Actualmente soy estudiante de Ingeniería en Software, en la UNEMI. Destaco como una persona muy autodidacta y flexible para aprender. ",
    bio: "Me interesa el seguir desarrollando mis habilidades como desarrollador, por lo que constantemente trato de realizar proyectos pequeños y uno que otros grandes, deseo aportar gran valor a la empresa que me contrate. Las tecnologías que manejo son las siguientes:",
    habilidades: ["HTML", "CSS", "JavaScript", "Python", "Django", "Bootstrap"],
    correo: "",
    github: "",
    linkedin: "",
    cv: "./cv/CVJohnPeraltaRojas.pdf" // Ejemplo de ruta local para tu CV: "cv.pdf"
}

// Arreglo donde puedo agregar los proyectos que desee (en un futuro agregar más)
const proyectos = [
    {
        nombre: "Sistema Médico",
        tipo: "CRUD",
        resumen: "Un sistema médico como proyecto de curso y personal, donde se realizaron multiples cruds con el proposito de llevar registro estructurado, para que el médico particular ecuatoriano lleve una historia de paciente con información consistente.",
        aporte: "En este proyecto, desarrolle los cruds de pacientes • cruds para los roles y jerarquia de usuarios • conexión con la base de datos y tablas relacionales • diseño responsive del frontend",
        tecnologias: ["JavaScript", "Bootstrap", "HTML", "CSS", "Python", "Django", "PostgreSQL"],
        imagen: "",
        imagenes: [], // Ejemplo: ["img/inicio.jpg", "img/detalle.jpg"]
        demo: "",
        codigo: ""
    },
    {
        nombre: "Detector  ",
        tipo: "Sistema Detector de Billetes Falso",
        resumen: "Un sistema de detector de billetes falso mediante visión computacional e Inteligencia Artificial. Con el propósito de desarrollar una trinchera contra estafadores para los comerciantes ecuatorianos. Fue un proyecto de curso y personal.",
        aporte: "Mi aporte fue el diseño responsive del sistema • entrenamiento a un modelo pre-entrenado y validando los resultados mediante tablas para tener la menor cantidad de errores en predicciones futuras",
        tecnologias: ["HTML", "CSS", "JavaScript", "Django", "OpenCV", "Yolov11"],
        imagen: "",
        imagenes: ["./img/gappy.jpg"], // Ejemplo: ["img/inicio.jpg", "img/detalle.jpg"]
        demo: "",
        codigo: ""
    },
    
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

// Galería de proyectos
const gallery = $("#gallery")
const view = $(".gallery-view")
const counter = $(".gallery-controls span")
const [closeGallery, previous, next] = gallery.querySelectorAll("button")
let slides = []
let current = 0

function showSlide(index) {
    current = (index + slides.length) % slides.length
    const slide = slides[current]
    view.replaceChildren()
    if (typeof slide === "string") {
        const image = add(view, "img", "")
        image.alt = $("#gallery-title").textContent + " · Imagen " + (current + 1)
        image.onerror = () => {
            if (image.parentNode === view) view.textContent = "No se pudo cargar esta imagen."
        }
        image.src = slide
    } else {
        view.append(slide)
    }
    counter.textContent = (current + 1) + " de " + slides.length
    previous.hidden = next.hidden = slides.length === 1
}

function openGallery(project, cover) {
    $("#gallery-title").textContent = project.nombre.trim()
    slides = [...new Set([project.imagen, ...(project.imagenes || [])].filter(Boolean))]
    if (!slides.length) {
        // Sin capturas, muestra dos láminas con datos reales del proyecto.
        const artwork = cover.cloneNode(true)
        artwork.removeAttribute("aria-hidden")
        add(artwork, "small", "Portada ilustrativa")
        const stack = document.createElement("div")
        stack.className = "gallery-stack"
        add(stack, "small", "Tecnologías del proyecto")
        const tags = add(stack, "div", "", "tags")
        project.tecnologias.forEach((name) => add(tags, "span", name))
        slides = [artwork, stack]
    }
    showSlide(0)
    gallery.showModal()
}

closeGallery.onclick = () => gallery.close()
previous.onclick = () => showSlide(current - 1)
next.onclick = () => showSlide(current + 1)
gallery.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") previous.click()
    if (event.key === "ArrowRight") next.click()
})
gallery.addEventListener("click", (event) => {
    if (event.target !== gallery) return
    const rect = gallery.getBoundingClientRect()
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) gallery.close()
})
let touchStart
view.addEventListener("touchstart", (event) => {
    touchStart = event.touches.length === 1 ? event.touches[0] : null
}, { passive: true })
view.addEventListener("touchend", (event) => {
    if (!touchStart) return
    const dx = event.changedTouches[0].clientX - touchStart.clientX
    const dy = event.changedTouches[0].clientY - touchStart.clientY
    if (Math.abs(dx) > Math.max(45, Math.abs(dy))) showSlide(current + (dx < 0 ? 1 : -1))
    touchStart = null
})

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
        if (!i) {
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
    const button = add(links, "button", "Ver imágenes", "gallery-button")
    button.type = "button"
    button.setAttribute("aria-haspopup", "dialog")
    button.setAttribute("aria-label", "Ver imágenes de " + p.nombre.trim())
    button.onclick = () => openGallery(p, cover)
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
