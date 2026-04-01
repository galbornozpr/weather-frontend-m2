// informacion
const ciudades = [
    {
        id: 1,
        nombre: "Gotham City",
        pais: "Estados Unidos",
        temperatura: 12,
        estado: "Tormenta",
        humedad: 89,
        viento: 45,
        sensacion: 8,
        icono: "fa-cloud-bolt",
        imagen: "https://picsum.photos/seed/gotham/400/250",
        descripcion:
            "La ciudad eterna de la oscuridad, donde el crimen nunca duerme y las nubes jamás se dispersan.",
        pronostico: [
            {
                dia: "Lunes",
                icono: "fa-cloud-bolt",
                temp: 12,
                estado: "Tormenta",
            },
            {
                dia: "Martes",
                icono: "fa-cloud-rain",
                temp: 10,
                estado: "Lluvia",
            },
            {
                dia: "Miércoles",
                icono: "fa-cloud",
                temp: 11,
                estado: "Nublado",
            },
            {
                dia: "Jueves",
                icono: "fa-cloud-bolt",
                temp: 9,
                estado: "Tormenta",
            },
            {
                dia: "Viernes",
                icono: "fa-cloud-rain",
                temp: 10,
                estado: "Lluvia",
            },
            { dia: "Sábado", icono: "fa-cloud", temp: 13, estado: "Nublado" },
            {
                dia: "Domingo",
                icono: "fa-cloud-bolt",
                temp: 11,
                estado: "Tormenta",
            },
        ],
    },
    {
        id: 2,
        nombre: "Metrópolis",
        pais: "Estados Unidos",
        temperatura: 24,
        estado: "Despejado",
        humedad: 45,
        viento: 12,
        sensacion: 26,
        icono: "fa-sun",
        imagen: "https://picsum.photos/seed/metropolis/400/250",
        descripcion:
            "La ciudad del mañana, brillante y optimista. Sede del Daily Planet y hogar de Superman.",
        pronostico: [
            { dia: "Lunes", icono: "fa-sun", temp: 24, estado: "Despejado" },
            { dia: "Martes", icono: "fa-sun", temp: 26, estado: "Soleado" },
            {
                dia: "Miércoles",
                icono: "fa-cloud-sun",
                temp: 23,
                estado: "Parcial",
            },
            { dia: "Jueves", icono: "fa-sun", temp: 25, estado: "Soleado" },
            {
                dia: "Viernes",
                icono: "fa-cloud-sun",
                temp: 22,
                estado: "Parcial",
            },
            { dia: "Sábado", icono: "fa-sun", temp: 27, estado: "Soleado" },
            { dia: "Domingo", icono: "fa-sun", temp: 25, estado: "Despejado" },
        ],
    },
    {
        id: 3,
        nombre: "Star City",
        pais: "Estados Unidos",
        temperatura: 18,
        estado: "Parcialmente nublado",
        humedad: 60,
        viento: 20,
        sensacion: 16,
        icono: "fa-cloud-sun",
        imagen: "https://picsum.photos/seed/starcity/400/250",
        descripcion:
            "Ciudad costera hogar de Green Arrow, conocida por su mezcla de industria y vida portuaria.",
        pronostico: [
            {
                dia: "Lunes",
                icono: "fa-cloud-sun",
                temp: 18,
                estado: "Parcial",
            },
            {
                dia: "Martes",
                icono: "fa-cloud-rain",
                temp: 15,
                estado: "Lluvia",
            },
            {
                dia: "Miércoles",
                icono: "fa-cloud",
                temp: 16,
                estado: "Nublado",
            },
            {
                dia: "Jueves",
                icono: "fa-cloud-sun",
                temp: 19,
                estado: "Parcial",
            },
            { dia: "Viernes", icono: "fa-sun", temp: 21, estado: "Soleado" },
            { dia: "Sábado", icono: "fa-sun", temp: 22, estado: "Soleado" },
            {
                dia: "Domingo",
                icono: "fa-cloud-sun",
                temp: 20,
                estado: "Parcial",
            },
        ],
    },
    {
        id: 4,
        nombre: "Central City",
        pais: "Estados Unidos",
        temperatura: 21,
        estado: "Ventoso",
        humedad: 52,
        viento: 60,
        sensacion: 17,
        icono: "fa-wind",
        imagen: "https://picsum.photos/seed/centralcity/400/250",
        descripcion:
            "Ciudad del Flash, famosa por sus vientos constantes y el laboratorio S.T.A.R. Labs.",
        pronostico: [
            { dia: "Lunes", icono: "fa-wind", temp: 21, estado: "Ventoso" },
            { dia: "Martes", icono: "fa-wind", temp: 19, estado: "Ventoso" },
            {
                dia: "Miércoles",
                icono: "fa-cloud-sun",
                temp: 22,
                estado: "Parcial",
            },
            { dia: "Jueves", icono: "fa-wind", temp: 20, estado: "Ventoso" },
            { dia: "Viernes", icono: "fa-sun", temp: 23, estado: "Soleado" },
            { dia: "Sábado", icono: "fa-cloud", temp: 18, estado: "Nublado" },
            { dia: "Domingo", icono: "fa-wind", temp: 20, estado: "Ventoso" },
        ],
    },
    {
        id: 5,
        nombre: "Smallville",
        pais: "Estados Unidos",
        temperatura: 16,
        estado: "Nublado",
        humedad: 70,
        viento: 15,
        sensacion: 14,
        icono: "fa-cloud",
        imagen: "https://picsum.photos/seed/smallville/400/250",
        descripcion:
            "Pequeño pueblo de Kansas donde Clark Kent descubrió sus poderes. Tranquilo y rural.",
        pronostico: [
            { dia: "Lunes", icono: "fa-cloud", temp: 16, estado: "Nublado" },
            {
                dia: "Martes",
                icono: "fa-cloud-rain",
                temp: 14,
                estado: "Lluvia",
            },
            {
                dia: "Miércoles",
                icono: "fa-cloud-sun",
                temp: 17,
                estado: "Parcial",
            },
            { dia: "Jueves", icono: "fa-sun", temp: 19, estado: "Soleado" },
            { dia: "Viernes", icono: "fa-sun", temp: 20, estado: "Soleado" },
            { dia: "Sábado", icono: "fa-cloud", temp: 15, estado: "Nublado" },
            {
                dia: "Domingo",
                icono: "fa-cloud-rain",
                temp: 13,
                estado: "Lluvia",
            },
        ],
    },
    {
        id: 6,
        nombre: "Amnesty Bay",
        pais: "Estados Unidos",
        temperatura: 27,
        estado: "Despejado",
        humedad: 80,
        viento: 25,
        sensacion: 29,
        icono: "fa-sun",
        imagen: "https://picsum.photos/seed/amnestybay/400/250",
        descripcion:
            "Ciudad costera hogar de Aquaman. Brisa marina constante y cielos abiertos sobre el Atlántico.",
        pronostico: [
            { dia: "Lunes", icono: "fa-sun", temp: 27, estado: "Despejado" },
            { dia: "Martes", icono: "fa-sun", temp: 28, estado: "Soleado" },
            {
                dia: "Miércoles",
                icono: "fa-cloud-sun",
                temp: 26,
                estado: "Parcial",
            },
            { dia: "Jueves", icono: "fa-sun", temp: 29, estado: "Soleado" },
            {
                dia: "Viernes",
                icono: "fa-cloud-rain",
                temp: 24,
                estado: "Lluvia",
            },
            { dia: "Sábado", icono: "fa-sun", temp: 28, estado: "Soleado" },
            { dia: "Domingo", icono: "fa-sun", temp: 27, estado: "Despejado" },
        ],
    },
    {
        id: 7,
        nombre: "Coast City",
        pais: "Estados Unidos",
        temperatura: 22,
        estado: "Soleado",
        humedad: 48,
        viento: 18,
        sensacion: 24,
        icono: "fa-sun",
        imagen: "https://picsum.photos/seed/coastcity/400/250",
        descripcion:
            "Ciudad natal de Green Lantern, Hal Jordan. Famosa por su industria aeroespacial y cielos despejados.",
        pronostico: [
            { dia: "Lunes", icono: "fa-sun", temp: 22, estado: "Soleado" },
            { dia: "Martes", icono: "fa-sun", temp: 23, estado: "Soleado" },
            {
                dia: "Miércoles",
                icono: "fa-cloud-sun",
                temp: 21,
                estado: "Parcial",
            },
            { dia: "Jueves", icono: "fa-sun", temp: 24, estado: "Soleado" },
            { dia: "Viernes", icono: "fa-sun", temp: 25, estado: "Soleado" },
            { dia: "Sábado", icono: "fa-cloud", temp: 20, estado: "Nublado" },
            { dia: "Domingo", icono: "fa-sun", temp: 22, estado: "Soleado" },
        ],
    },
    {
        id: 8,
        nombre: "Bludhaven",
        pais: "Estados Unidos",
        temperatura: 9,
        estado: "Lluvia",
        humedad: 92,
        viento: 35,
        sensacion: 5,
        icono: "fa-cloud-rain",
        imagen: "https://picsum.photos/seed/bludhaven/400/250",
        descripcion:
            "Ciudad vecina de Gotham, aún más corrupta. Ciudad de Nightwing, siempre bajo lluvia y niebla.",
        pronostico: [
            { dia: "Lunes", icono: "fa-cloud-rain", temp: 9, estado: "Lluvia" },
            {
                dia: "Martes",
                icono: "fa-cloud-bolt",
                temp: 7,
                estado: "Tormenta",
            },
            {
                dia: "Miércoles",
                icono: "fa-cloud-rain",
                temp: 8,
                estado: "Lluvia",
            },
            { dia: "Jueves", icono: "fa-cloud", temp: 10, estado: "Nublado" },
            {
                dia: "Viernes",
                icono: "fa-cloud-rain",
                temp: 9,
                estado: "Lluvia",
            },
            {
                dia: "Sábado",
                icono: "fa-cloud-bolt",
                temp: 6,
                estado: "Tormenta",
            },
            {
                dia: "Domingo",
                icono: "fa-cloud-rain",
                temp: 8,
                estado: "Lluvia",
            },
        ],
    },
    {
        id: 9,
        nombre: "Themyscira",
        pais: "Isla Oculta",
        temperatura: 28,
        estado: "Paraíso",
        humedad: 55,
        viento: 10,
        sensacion: 30,
        icono: "fa-sun",
        imagen: "https://picsum.photos/seed/themyscira/400/250",
        descripcion:
            "La isla oculta de las Amazonas, hogar de Wonder Woman. Clima eterno de verano mediterráneo.",
        pronostico: [
            { dia: "Lunes", icono: "fa-sun", temp: 28, estado: "Paraíso" },
            { dia: "Martes", icono: "fa-sun", temp: 29, estado: "Paraíso" },
            { dia: "Miércoles", icono: "fa-sun", temp: 28, estado: "Paraíso" },
            { dia: "Jueves", icono: "fa-sun", temp: 30, estado: "Paraíso" },
            { dia: "Viernes", icono: "fa-sun", temp: 29, estado: "Paraíso" },
            { dia: "Sábado", icono: "fa-sun", temp: 28, estado: "Paraíso" },
            { dia: "Domingo", icono: "fa-sun", temp: 29, estado: "Paraíso" },
        ],
    },
    {
        id: 10,
        nombre: "Fawcett City",
        pais: "Estados Unidos",
        temperatura: 15,
        estado: "Parcialmente nublado",
        humedad: 63,
        viento: 22,
        sensacion: 13,
        icono: "fa-cloud-sun",
        imagen: "https://picsum.photos/seed/fawcettcity/400/250",
        descripcion:
            "Ciudad hogar de Shazam (Captain Marvel). Un lugar entre lo ordinario y lo mágico.",
        pronostico: [
            {
                dia: "Lunes",
                icono: "fa-cloud-sun",
                temp: 15,
                estado: "Parcial",
            },
            { dia: "Martes", icono: "fa-cloud", temp: 13, estado: "Nublado" },
            { dia: "Miércoles", icono: "fa-sun", temp: 17, estado: "Soleado" },
            {
                dia: "Jueves",
                icono: "fa-cloud-sun",
                temp: 16,
                estado: "Parcial",
            },
            {
                dia: "Viernes",
                icono: "fa-cloud-rain",
                temp: 12,
                estado: "Lluvia",
            },
            {
                dia: "Sábado",
                icono: "fa-cloud-sun",
                temp: 15,
                estado: "Parcial",
            },
            { dia: "Domingo", icono: "fa-sun", temp: 18, estado: "Soleado" },
        ],
    },
];

// selectores
const header = document.querySelector("header");
const ciudadesContainer = document.querySelector("#ciudades-container");
const detalleContainer = document.querySelector("#detalle-container");
const vistaHome = document.querySelector("#vista-home");
const vistaDetalle = document.querySelector("#vista-detalle");
const btnVolver = document.querySelector("#btn-volver");
const linkHome = document.querySelector("#link-home");

// rederciudades
function renderCards() {
    let html = "";

    ciudades.forEach((ciudad) => {
        html += `
        <div class="col-12 col-sm-6 col-md-4 col-lg-3">
            <article class="card card-ciudad h-100" data-id="${ciudad.id}">
                <img
                    src="${ciudad.imagen}"
                    class="card-img-top object-fit-cover"
                    alt="Imagen de ${ciudad.nombre}"
                />
                <div class="card-body d-flex flex-column">
                    <h5 class="card-title">${ciudad.nombre}</h5>
                    <p class="card-text text-muted">
                        <small>${ciudad.pais}</small>
                    </p>
                    <div class="d-flex align-items-center gap-2 mb-2">
                        <i class="fa-solid ${ciudad.icono} fa-xl icono-clima"></i>
                        <span class="fs-4 fw-bold">${ciudad.temperatura}°C</span>
                    </div>
                    <div class="mt-auto">
                        <span class="badge bg-warning text-dark">
                            ${ciudad.estado}
                        </span>
                    </div>
                </div>
            </article>
        </div>`;
    });

    ciudadesContainer.innerHTML = html;
}

// renderdetalle
function renderDetalle(id) {
    const ciudad = ciudades.find(function (c) {
        return c.id === id;
    });

    if (!ciudad) {
        detalleContainer.innerHTML = "<p>Ciudad no encontrada</p>";
        return;
    }

    // pronosticos con foreach
    let pronosticoHtml = "";

    ciudad.pronostico.forEach((dia) => {
        pronosticoHtml += `
        <div class="col">
            <div class="card card-pronostico text-center p-3 h-100">
                <p class="fw-bold mb-1">${dia.dia}</p>
                <i class="fa-solid ${dia.icono} fa-2x icono-clima mb-2"></i>
                <p class="fs-5 fw-bold mb-0">${dia.temp}°C</p>
                <small class="text-muted">${dia.estado}</small>
            </div>
        </div>`;
    });

    detalleContainer.innerHTML = `
        <div class="row mb-4">
            <div class="col-12 col-md-5 mb-4">
                <img
                    src="${ciudad.imagen}"
                    alt="Imagen de ${ciudad.nombre}"
                    class="img-fluid rounded shadow w-100 object-fit-cover"
                />
            </div>
            <div class="col-12 col-md-7">
                <h2>${ciudad.nombre}</h2>
                <p class="text-muted">${ciudad.pais}</p>

                <div class="d-flex align-items-center gap-3 mb-3">
                    <i class="fa-solid ${ciudad.icono} fa-3x icono-clima"></i>
                    <span class="display-4 fw-bold">${ciudad.temperatura}°C</span>
                </div>

                <div class="mb-3">
                    <span class="badge bg-warning text-dark me-2">${ciudad.estado}</span>
                    <span class="badge bg-info me-2">Sensación ${ciudad.sensacion}°C</span>
                </div>

                <ul class="list-group list-group-flush mb-4">
                    <li class="list-group-item d-flex justify-content-between">
                        <span><i class="fa-solid fa-droplet me-2"></i>Humedad</span>
                        <strong>${ciudad.humedad}%</strong>
                    </li>
                    <li class="list-group-item d-flex justify-content-between">
                        <span><i class="fa-solid fa-wind me-2"></i>Viento</span>
                        <strong>${ciudad.viento} km/h</strong>
                    </li>
                    <li class="list-group-item d-flex justify-content-between">
                        <span><i class="fa-solid fa-temperature-half me-2"></i>Sensación térmica</span>
                        <strong>${ciudad.sensacion}°C</strong>
                    </li>
                </ul>

                <p class="fst-italic text-muted">${ciudad.descripcion}</p>
            </div>
        </div>

        <h4 class="mb-3"><i class="fa-solid fa-calendar-week me-2"></i>Pronóstico semanal</h4>
        <div class="row row-cols-2 row-cols-sm-4 row-cols-md-7 g-3">
            ${pronosticoHtml}
        </div>
    `;
}

// ── Navegación ───────────────────────────────────────────────
function mostrarHome() {
    vistaHome.classList.remove("d-none");
    header.classList.remove("d-none");
    vistaDetalle.classList.add("d-none");
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function mostrarDetalle(id) {
    renderDetalle(id);
    vistaHome.classList.add("d-none");
    header.classList.add("d-none");
    vistaDetalle.classList.remove("d-none");
    window.scrollTo({ top: 0, behavior: "smooth" });
}

btnVolver.addEventListener("click", () => {
    mostrarHome();
});

linkHome.addEventListener("click", (e) => {
    e.preventDefault();
    mostrarHome();
});

ciudadesContainer.addEventListener("click", (e) => {
    const card = e.target.closest(".card-ciudad");
    if (!card) {
        return;
    }
    const idCiudad = Number(card.dataset.id);
    mostrarDetalle(idCiudad);
});

renderCards();
