
// ===== BASE DE DATOS ESTÁTICA DE TRABAJOS =====
// Aquí agregas/editas los trabajos como administrador
const jobs = [
    {
        id: 1,
        titulo: "Desarrollador Web Frontend",
        empresa: "TechCorp Bolivia",
        tipo: "Tiempo completo",
        ubicacion: "Santa Cruz - Equipetrol",
        salario: "Bs. 6,500",
        descripcion: "Buscamos desarrollador frontend con experiencia en React, JavaScript y CSS. Trabajo en equipo dinámico con proyectos internacionales.",
        fecha: "2024-01-15",
        foto:"diseño grafico.jpg", // Puedes agregar: "images/techcorp.jpg"
        requisitos: ["React", "JavaScript", "CSS", "Git"],
        contacto: "rrhh@techcorp.com",
        whatsapp: "59178945612" // Número de WhatsApp (código país + número)
    },
    {
        id: 2,
        titulo: "Repartidor de Delivery",
        empresa: "Food Express",
        tipo: "Medio tiempo",
        ubicacion: "Santa Cruz - Centro",
        salario: "Bs. 2,800 + propinas",
        descripcion: "Se busca repartidor con moto propia para delivery de comida. Horarios flexibles, ambiente joven y dinámico.",
        fecha: "2024-01-14",
        foto: "repartidor.jpg",
        requisitos: ["Moto propia", "Licencia de conducir", "Smartphone"],
        contacto: "delivery@foodexpress.com",
        whatsapp: "59179856423" // Número de WhatsApp
    },
    {
        id: 3,
        titulo: "Diseñador Gráfico",
        empresa: "Creative Studio",
        tipo: "Freelance",
        ubicacion: "Santa Cruz - Las Brisas",
        salario: "Bs. 180/hora",
        descripcion: "Diseñador gráfico para proyectos de marketing digital, branding y diseño web. Portfolio requerido.",
        fecha: "2024-01-13",
        foto: "computadora.jpeg",
        requisitos: ["Adobe Creative Suite", "Portfolio", "Experiencia 2+ años"],
        contacto: "info@creativestudio.com",
        whatsapp: "59172369841"
    },
    {
        id: 4,
        titulo: "Vendedor/a de Tienda",
        empresa: "Fashion Point",
        tipo: "Tiempo completo",
        ubicacion: "Santa Cruz - Mega Center",
        salario: "Bs. 3,200 + comisiones",
        descripcion: "Vendedor/a para tienda de ropa. Experiencia en atención al cliente y ventas. Disponibilidad fines de semana.",
        fecha: "2024-01-12",
        foto: "tiemda d ropa.jpg",
        requisitos: ["Experiencia en ventas", "Atención al cliente", "Disponibilidad fines de semana"],
        contacto: "ventas@fashionpoint.com",
        whatsapp: "59174125836"
    },
    {
        id: 5,
        titulo: "Contador",
        empresa: "Consultora ABC",
        tipo: "Tiempo completo",
        ubicacion: "Santa Cruz - Centro",
        salario: "Bs. 4,500",
        descripcion: "Contador para manejo de libros contables, declaraciones de impuestos y reportes financieros.",
        fecha: "2024-01-11",
        foto: "contaduria.jpg",
        requisitos: ["Título en Contaduría", "Conocimiento tributario", "Excel avanzado"],
        contacto: "contabilidad@consultoraabc.com",
        whatsapp: "59175892347"
    },
    {
        id: 6,
        titulo: "Marketing Digital Specialist",
        empresa: "Digital Agency",
        tipo: "Remoto",
        ubicacion: "Trabajo Remoto",
        salario: "Bs. 5,800",
        descripcion: "Especialista en marketing digital para manejo de redes sociales, campañas publicitarias y análisis de métricas.",
        fecha: "2024-01-10",
        foto: "diseño grafico.jpg",
        requisitos: ["Google Ads", "Facebook Ads", "Analytics", "Creatividad"],
        contacto: "marketing@digitalagency.com",
        whatsapp: "59176543298"
    },
    {
        id: 7,
        titulo: "Recepcionista Hotel",
        empresa: "Hotel Plaza",
        tipo: "Medio tiempo",
        ubicacion: "Santa Cruz - Centro",
        salario: "Bs. 2,900",
        descripcion: "Recepcionista para hotel 4 estrellas. Atención a huéspedes, reservas y servicios. Inglés intermedio requerido.",
        fecha: "2024-01-09",
        foto: "hotel.jpg",
        requisitos: ["Inglés intermedio", "Experiencia hotelera", "Buena presencia"],
        contacto: "recepcion@hotelplaza.com",
        whatsapp: "59177234856"
    },
    {
        id: 8,
        titulo: "Programador PHP",
        empresa: "WebSolutions",
        tipo: "Tiempo completo",
        ubicacion: "Santa Cruz - Equipetrol",
        salario: "Bs. 7,200",
        descripcion: "Programador PHP para desarrollo de sistemas web y APIs. Experiencia con Laravel y bases de datos MySQL.",
        fecha: "2024-01-08",
        foto:"php.jpg",
        requisitos: ["PHP", "Laravel", "MySQL", "Git", "3+ años experiencia"],
        contacto: "dev@websolutions.com",
        whatsapp: "59175656420"
    },
    {
        id:9,
        titulo:"ayudante d cocina",
        empresa:"pollo rocky",
        tipo:"Medio tiempo",
        ubicacion:"satelite nkrt",
        salario:"2500",
        descripcion:"se necesita cocinera q tenga experiencia",
        fecha:"2025-09-09",
        foto:"cocina.jpg",
        requisitos: ["experiencia"],
        contacto: "dev@websolutions.com",
        whatsapp: "59178456123",
    },

    {
    id:10,
    titulo:"ayudante de albañil",
    empresa:"pollo rocky",
    tipo:"turno noche",
    ubicacion:"satelite nkrt",
    salario:"2500",
    descripcion:"se necesita cocinera q tenga experiencia",
    fecha:"2025-09-09",
    foto:"cocina.jpg",
    requisitos: ["experiencia"],
    contacto: "dev@websolutions.com",
    whatsapp: "59178456123",
    }

];

// ===== VARIABLES GLOBALES =====
let filteredJobs = [...jobs];
let currentFilter = 'todos';

// ===== INICIALIZACIÓN =====
document.addEventListener('DOMContentLoaded', function() {
    displayJobs(jobs);
    updateJobCount(jobs.length);
});

// ===== FUNCIÓN PARA MOSTRAR TRABAJOS =====
function displayJobs(jobsToShow) {
    const container = document.getElementById('jobListings');
    
    if (jobsToShow.length === 0) {
        container.innerHTML = `
            <div class="no-results">
                <h3>😔 No se encontraron empleos</h3>
                <p>Intenta con otros términos de búsqueda o filtros diferentes</p>
            </div>
        `;
        return;
    }

    container.innerHTML = jobsToShow.map(job => `
        <div class="job-card" data-job-id="${job.id}">
            <div class="job-photo">
                ${job.foto ? 
                    `<img src="${job.foto}" alt="${job.empresa}">` : 
                    `<div class="job-photo-placeholder">🏢</div>`
                }
            </div>
            
            <div class="job-info">
                <div class="job-header">
                    <div>
                        <div class="job-title">${job.titulo}</div>
                        <div class="job-company">${job.empresa}</div>
                    </div>
                    <div class="job-type">${job.tipo}</div>
                </div>
                
                <div class="job-details">
                    <div class="job-detail">
                        <span class="job-detail-icon">📍</span>
                        ${job.ubicacion}
                    </div>
                    <div class="job-detail">
                        <span class="job-detail-icon">💰</span>
                        <span class="job-salary">${job.salario}</span>
                    </div>
                    <div class="job-detail">
                        <span class="job-detail-icon">📅</span>
                        <span class="job-date">${formatDate(job.fecha)}</span>
                    </div>
                </div>
                
                <div class="job-description">
                    ${job.descripcion}
                </div>
                
                <div class="job-actions">
                    <button class="apply-btn" onclick="openWhatsApp('${job.whatsapp}', '${job.titulo}', '${job.empresa}')">
                        📱 Contactar por WhatsApp
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// ===== FUNCIÓN DE BÚSQUEDA =====
function searchJobs() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    
    const filtered = jobs.filter(job => 
        job.titulo.toLowerCase().includes(searchTerm) ||
        job.empresa.toLowerCase().includes(searchTerm) ||
        job.ubicacion.toLowerCase().includes(searchTerm) ||
        job.descripcion.toLowerCase().includes(searchTerm)
    );

    // Aplicar filtro de tipo si hay uno activo
    const finalFiltered = currentFilter === 'todos' ? 
        filtered : 
        filtered.filter(job => job.tipo === currentFilter);

    filteredJobs = finalFiltered;
    displayJobs(finalFiltered);
    updateJobCount(finalFiltered.length);
}

// ===== FILTRAR POR TIPO DE TRABAJO =====
function filterByType(type) {
    currentFilter = type;
    
    // Actualizar botones activos
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');

    // Filtrar trabajos
    const filtered = type === 'todos' ? jobs : jobs.filter(job => job.tipo === type);
    
    // Si hay búsqueda activa, aplicar también
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    if (searchTerm) {
        const searchFiltered = filtered.filter(job => 
            job.titulo.toLowerCase().includes(searchTerm) ||
            job.empresa.toLowerCase().includes(searchTerm) ||
            job.ubicacion.toLowerCase().includes(searchTerm) ||
            job.descripcion.toLowerCase().includes(searchTerm)
        );
        filteredJobs = searchFiltered;
        displayJobs(searchFiltered);
        updateJobCount(searchFiltered.length);
    } else {
        filteredJobs = filtered;
        displayJobs(filtered);
        updateJobCount(filtered.length);
    }
}

// ===== MANEJAR ENTER EN BÚSQUEDA =====
function handleEnter(event) {
    if (event.key === 'Enter') {
        searchJobs();
    }
}

// ===== ACTUALIZAR CONTADOR =====
function updateJobCount(count) {
    document.getElementById('jobCount').textContent = count;
}

// ===== FORMATEAR FECHA =====
function formatDate(dateString) {
    const options = { day: 'numeric', month: 'short' };
    return new Date(dateString).toLocaleDateString('es-ES', options);
}

// ===== ABRIR WHATSAPP DIRECTO =====
function openWhatsApp(phoneNumber, jobTitle, company) {
    // Mensaje predefinido para WhatsApp
    const message = `Hola! 👋 Vi la oferta de trabajo de *${jobTitle}* en ${company} y me interesa mucho. ¿Podrían darme más información? Estoy disponible para una entrevista. ¡Gracias!`;
    
    // URL de WhatsApp con mensaje
    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    
    // Abrir en nueva ventana/pestaña
    window.open(whatsappURL, '_blank');
}

// ===== FUNCIONES DEL MODAL (por si las necesitas después) =====
function closeModal() {
    document.getElementById('applyModal').style.display = 'none';
    document.getElementById('applyForm').reset();
}

// Cerrar modal al hacer click fuera
window.onclick = function(event) {
    const modal = document.getElementById('applyModal');
    if (event.target === modal) {
        closeModal();
    }
}

// Manejar envío de aplicación
document.getElementById('applyForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Simular envío exitoso
    const modalContent = document.querySelector('.modal-content');
    modalContent.innerHTML = `
        <div style="text-align: center; padding: 2rem;">
            <div style="font-size: 4rem; margin-bottom: 1rem;">🎉</div>
            <h2 style="color: #34a853; margin-bottom: 1rem;">¡Aplicación Enviada!</h2>
            <p style="margin-bottom: 1rem; color: #666;">
                Tu aplicación ha sido enviada exitosamente. 
                La empresa se pondrá en contacto contigo pronto.
            </p>
            <button onclick="closeModal()" class="btn-submit">
                Continuar Buscando
            </button>
        </div>
    `;
    
    // Cerrar automáticamente después de 3 segundos
    setTimeout(() => {
        closeModal();
        // Restaurar contenido original del modal
        location.reload();
    }, 3000);
});
function  contactAdmin(){
    const adminNumber="59175656420";

    const url=
    "https://wa.me/${adminNumber}";
    window.open(url, "_blank");

}