import type { Collection, Role } from "@/types"

export const categories = [
  {
    name: "Electricidad",
    icon: "bolt",
    color: "bg-amber-50 text-amber-700",
    desc: "Instalaciones y reparaciones",
    price: 1800,
  },
  {
    name: "Plomería",
    icon: "drop",
    color: "bg-blue-50 text-blue-700",
    desc: "Tuberías, fugas y sanitarios",
    price: 1600,
  },
  {
    name: "Aire acondicionado",
    icon: "snow",
    color: "bg-cyan-50 text-cyan-700",
    desc: "Instalación y mantenimiento",
    price: 2500,
  },
  {
    name: "Electrodomésticos",
    icon: "home",
    color: "bg-violet-50 text-violet-700",
    desc: "Tus equipos como nuevos",
    price: 1200,
  },
  {
    name: "Informática",
    icon: "screen",
    color: "bg-indigo-50 text-indigo-700",
    desc: "Computadoras y redes",
    price: 1500,
  },
  {
    name: "Cerrajería",
    icon: "key",
    color: "bg-emerald-50 text-emerald-700",
    desc: "Seguridad y acceso al hogar",
    price: 1400,
  },
]
export function collection(
  label: string,
  entity: string,
  fields: string[],
  values: string[][],
): Collection {
  return {
    label,
    entity,
    fields,
    rows: values.map((r, i) =>
      Object.fromEntries([
        ["id", `${entity}-${i + 1}`],
        ...fields.map((f, j) => [f, r[j] || "—"]),
      ]),
    ),
  }
}
export const initial: Record<string, Collection> = {
  users: collection(
    "Usuarios",
    "Usuario",
    ["Nombre", "Correo", "Rol", "Estado"],
    [
      ["María López", "maria@ejemplo.com", "Cliente", "Activo"],
      ["Carlos Méndez", "carlos@ejemplo.com", "Técnico", "Activo"],
      ["Ana Torres", "ana@ejemplo.com", "Administrador", "Activo"],
      ["Luis Martínez", "luis@ejemplo.com", "Técnico", "Pendiente"],
    ],
  ),
  roles: collection("Roles", "Rol", ["Nombre", "Permisos", "Estado"], [
    ["Cliente", "Solicitar y gestionar servicios propios", "Activo"],
    ["Técnico", "Gestionar trabajos y cotizaciones propios", "Activo"],
    ["Administrador", "Supervisar la plataforma", "Activo"],
  ]),
  technicians: collection(
    "Técnicos",
    "Tecnico",
    ["Nombre", "Especialidad", "Calificación", "Estado"],
    [
      ["Carlos Méndez", "Aire acondicionado", "4.9", "Validado"],
      ["Luis Martínez", "Electricidad", "4.8", "Pendiente"],
      ["Pedro Gómez", "Plomería", "4.7", "Validado"],
    ],
  ),
  documents: collection(
    "Documentos",
    "DocumentoTecnico",
    ["Técnico", "Tipo", "Archivo", "Estado"],
    [
      ["Carlos Méndez", "Identificación", "cedula_carlos.pdf", "Validado"],
      ["Luis Martínez", "Certificación", "certificado.pdf", "Pendiente"],
      ["Pedro Gómez", "Referencia", "referencia.pdf", "Validado"],
    ],
  ),
  categories: collection(
    "Categorías",
    "Categoria",
    ["Nombre", "Descripción", "Estado"],
    categories.map((c) => [c.name, c.desc, "Activo"]),
  ),
  services: collection(
    "Servicios",
    "Servicio",
    ["Nombre", "Categoría", "Precio", "Estado"],
    categories.map((c) => [c.desc, c.name, String(c.price), "Activo"]),
  ),
  specialties: collection(
    "Especialidades",
    "TecnicoCategoria",
    ["Técnico", "Categoría", "Experiencia", "Estado"],
    [
      ["Carlos Méndez", "Aire acondicionado", "8 años", "Activo"],
      ["Carlos Méndez", "Electricidad", "5 años", "Activo"],
      ["Pedro Gómez", "Plomería", "6 años", "Activo"],
    ],
  ),
  zones: collection("Zonas", "Zona", ["Nombre", "Municipio", "Estado"], [
    ["Piantini", "Santo Domingo", "Activo"],
    ["Naco", "Santo Domingo", "Activo"],
    ["Zona Colonial", "Santo Domingo", "Activo"],
    ["Santo Domingo Este", "Santo Domingo Este", "Activo"],
  ]),
  coverage: collection(
    "Cobertura",
    "TecnicoZona",
    ["Técnico", "Zona", "Estado"],
    [
      ["Carlos Méndez", "Piantini", "Activo"],
      ["Carlos Méndez", "Naco", "Activo"],
      ["Pedro Gómez", "Zona Colonial", "Activo"],
    ],
  ),
  addresses: collection(
    "Direcciones",
    "Direccion",
    ["Nombre", "Dirección", "Zona", "Estado"],
    [
      [
        "Mi casa",
        "Av. Winston Churchill 123, apto. 4B",
        "Piantini",
        "Principal",
      ],
      ["Oficina", "Calle Fantino Falco 18, local 2", "Naco", "Activo"],
    ],
  ),
  availability: collection(
    "Disponibilidad",
    "Disponibilidad",
    ["Técnico", "Día", "Inicio", "Fin", "Estado"],
    [
      ["Carlos Méndez", "Lunes", "08:00", "17:00", "Activo"],
      ["Carlos Méndez", "Martes", "08:00", "17:00", "Activo"],
      ["Carlos Méndez", "Miércoles", "09:00", "18:00", "Activo"],
      ["Carlos Méndez", "Viernes", "08:00", "16:00", "Activo"],
    ],
  ),
  requests: collection(
    "Solicitudes",
    "Solicitud",
    [
      "Código",
      "Cliente",
      "Servicio",
      "Dirección",
      "Fecha",
      "Horario",
      "Técnico",
      "Monto",
      "Estado",
    ],
    [
      [
        "TG-1024",
        "María López",
        "Aire acondicionado",
        "Av. Winston Churchill 123",
        "2026-07-24",
        "09:00 – 12:00",
        "Carlos Méndez",
        "2500",
        "En camino",
      ],
      [
        "TG-1023",
        "María López",
        "Plomería",
        "Calle Fantino Falco 18",
        "2026-07-20",
        "14:00 – 17:00",
        "Pedro Gómez",
        "1600",
        "Completada",
      ],
      [
        "TG-1022",
        "María López",
        "Electricidad",
        "Av. Winston Churchill 123",
        "2026-07-26",
        "09:00 – 12:00",
        "Carlos Méndez",
        "1800",
        "Cotización pendiente",
      ],
      [
        "TG-1021",
        "Ana García",
        "Aire acondicionado",
        "Calle Los Pinos 24",
        "2026-07-25",
        "14:00 – 17:00",
        "Sin asignar",
        "2500",
        "Disponible",
      ],
    ],
  ),
  assignments: collection(
    "Asignaciones",
    "Asignacion",
    ["Solicitud", "Técnico", "Puntaje", "Estado"],
    [
      ["TG-1024", "Carlos Méndez", "98", "Aceptada"],
      ["TG-1023", "Pedro Gómez", "95", "Completada"],
      ["TG-1022", "Carlos Méndez", "96", "Aceptada"],
    ],
  ),
  history: collection(
    "Historial de estados",
    "HistorialEstado",
    ["Solicitud", "Estado", "Responsable", "Fecha"],
    [
      ["TG-1024", "En camino", "Carlos Méndez", "24 jul, 08:30"],
      ["TG-1024", "Asignada", "Simulador local", "23 jul, 15:10"],
      ["TG-1023", "Completada", "Pedro Gómez", "20 jul, 16:00"],
    ],
  ),
  quotes: collection(
    "Cotizaciones",
    "Cotizacion",
    ["Solicitud", "Técnico", "Mano de obra", "Materiales", "Total", "Estado"],
    [
      ["TG-1022", "Carlos Méndez", "1200", "600", "1800", "Pendiente"],
      ["TG-1024", "Carlos Méndez", "2000", "500", "2500", "Aprobada"],
      ["TG-1023", "Pedro Gómez", "1200", "400", "1600", "Pagada"],
    ],
  ),
  payments: collection(
    "Pagos",
    "Pago",
    ["Solicitud", "Método", "Monto", "Fecha", "Estado"],
    [["TG-1023", "Efectivo", "1600", "20 jul 2026", "Pagado"]],
  ),
  ratings: collection(
    "Calificaciones",
    "Calificacion",
    ["Solicitud", "Técnico", "Puntuación", "Comentario"],
    [
      [
        "TG-1023",
        "Pedro Gómez",
        "5",
        "Muy puntual, resolvió la fuga rápidamente.",
      ],
      [
        "TG-1019",
        "Carlos Méndez",
        "5",
        "Excelente atención y profesionalidad.",
      ],
      ["TG-1015", "Carlos Méndez", "4", "Buen servicio, todo funcionando."],
    ],
  ),
  disputes: collection(
    "Disputas",
    "Disputa",
    ["Solicitud", "Cliente", "Motivo", "Resolución", "Estado"],
    [
      [
        "TG-1010",
        "María López",
        "El equipo presenta la misma falla",
        "Revisión técnica programada",
        "En revisión",
      ],
    ],
  ),
  audit: collection(
    "Auditoría",
    "Auditoria",
    ["Usuario", "Entidad", "Acción", "Fecha"],
    [
      ["Ana Torres", "Tecnico", "Validación de Carlos Méndez", "23 jul, 15:00"],
      ["María López", "Solicitud", "Creación de TG-1024", "23 jul, 14:50"],
    ],
  ),
  recovery: collection(
    "Recuperación de acceso",
    "RecuperacionPassword",
    ["Correo", "Solicitud", "Estado"],
    [["demo@ejemplo.com", "23 jul, 10:00", "Expirada"]],
  ),
}
export const menus: Record<Role, {
  title: string
  items: [string, string, string][]
}[]> = {
  cliente: [
    {
      title: "MI ESPACIO",
      items: [
        ["inicio", "Inicio", "grid"],
        ["catalogo", "Explorar servicios", "tool"],
        ["requests", "Mis solicitudes", "file"],
        ["quotes", "Cotizaciones", "file"],
        ["payments", "Mis pagos", "wallet"],
      ],
    },
    {
      title: "MI CUENTA",
      items: [
        ["historial", "Historial de servicios", "clock"],
        ["ratings", "Calificaciones", "star"],
        ["disputes", "Ayuda y disputas", "shield"],
        ["addresses", "Mis direcciones", "map"],
        ["perfil", "Mi perfil", "user"],
      ],
    },
  ],
  tecnico: [
    {
      title: "MI TRABAJO",
      items: [
        ["inicio", "Resumen", "grid"],
        ["disponibles", "Solicitudes disponibles", "search"],
        ["requests", "Mis servicios", "tool"],
        ["agenda", "Mi agenda", "calendar"],
        ["availability", "Disponibilidad", "clock"],
        ["quotes", "Cotizaciones", "file"],
        ["payments", "Mis ingresos", "wallet"],
        ["historial", "Historial de trabajos", "clock"],
      ],
    },
    {
      title: "MI PERFIL",
      items: [
        ["specialties", "Especialidades", "grid"],
        ["coverage", "Zonas de cobertura", "map"],
        ["documents", "Mis documentos", "shield"],
        ["perfil", "Mi perfil", "user"],
      ],
    },
  ],
  admin: [
    {
      title: "GENERAL",
      items: [
        ["inicio", "Dashboard", "grid"],
        ["users", "Usuarios", "users"],
        ["roles", "Roles y permisos", "shield"],
        ["technicians", "Técnicos", "tool"],
        ["documents", "Validar documentos", "file"],
      ],
    },
    {
      title: "OPERACIÓN",
      items: [
        ["requests", "Solicitudes", "file"],
        ["assignments", "Asignaciones", "users"],
        ["quotes", "Cotizaciones", "file"],
        ["payments", "Pagos", "wallet"],
        ["disputes", "Disputas", "shield"],
      ],
    },
    {
      title: "CATÁLOGO Y CONTROL",
      items: [
        ["categories", "Categorías", "grid"],
        ["services", "Servicios", "tool"],
        ["zones", "Zonas", "map"],
        ["specialties", "Especialidades", "star"],
        ["coverage", "Cobertura", "map"],
        ["availability", "Disponibilidad", "calendar"],
        ["addresses", "Direcciones", "home"],
        ["history", "Historial de estados", "clock"],
        ["ratings", "Calificaciones", "star"],
        ["reportes", "Reportes", "grid"],
        ["audit", "Auditoría", "file"],
        ["recovery", "Recuperación de acceso", "shield"],
      ],
    },
  ],
}
