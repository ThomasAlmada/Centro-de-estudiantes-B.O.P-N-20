import { User, Role, NewsArticle, Document, Position, Downloadable, Election, ElectionStatus } from '../types';

export const mockUsers: User[] = [
    { id: 1, nombreCompleto: "Ana García", dni: "49993070", email: "presidente@cebop20.com", curso: "5°A", turno: "Mañana", modalidad: "Ciencias Sociales", role: Role.Presidente, asistencias: [] },
    { id: 2, nombreCompleto: "Juan Pérez", dni: "22333444", email: "vice@cebop20.com", curso: "5°B", turno: "Mañana", modalidad: "Ciencias Naturales", role: Role.Vicepresidente, asistencias: [] },
    { id: 3, nombreCompleto: "María Rodriguez", dni: "33444555", email: "secretario@cebop20.com", curso: "4°A", turno: "Mañana", modalidad: "Ciencias Sociales", role: Role.SecretarioGeneral, asistencias: [] },
    { id: 4, nombreCompleto: "Carlos López", dni: "44555666", email: "delegado5a@cebop20.com", curso: "5°A", turno: "Mañana", modalidad: "Ciencias Sociales", role: Role.Delegado, asistencias: [] },
    { id: 5, nombreCompleto: "Lucía Martinez", dni: "55666777", email: "estudiante@cebop20.com", curso: "3°C", turno: "Tarde", modalidad: "Ciencias Sociales", role: Role.Estudiante, asistencias: [] },
    { id: 6, nombreCompleto: "Jorge Fernandez", dni: "66777888", email: "profesor@cebop20.com", curso: "N/A", turno: "Mañana", modalidad: "N/A", role: Role.ProfesorAsesor, asistencias: [] },
    { id: 7, nombreCompleto: "Laura Sanchez", dni: "77888999", email: "tesorero@cebop20.com", curso: "4°B", turno: "Tarde", modalidad: "Ciencias Naturales", role: Role.Tesorero, asistencias: [] },
    { id: 8, nombreCompleto: "Pedro Gomez", dni: "88999000", email: "prensa@cebop20.com", curso: "5°C", turno: "Mañana", modalidad: "Ciencias Sociales", role: Role.SecretarioPrensa, asistencias: [] },
    { id: 9, nombreCompleto: "Martina Diaz", dni: "99000111", email: "cultura@cebop20.com", curso: "3°A", turno: "Mañana", modalidad: "Ciencias Naturales", role: Role.SecretarioCultura, asistencias: [] },
    { id: 10, nombreCompleto: "Sofia Romero", dni: "10111213", email: "delegado3c@cebop20.com", curso: "3°C", turno: "Tarde", modalidad: "Ciencias Sociales", role: Role.Delegado, asistencias: [] },
    { id: 11, nombreCompleto: "Diego Maradona", dni: "11111111", email: "delegado1a@cebop20.com", curso: "1°A", turno: "Mañana", modalidad: "Ciencias Sociales", role: Role.Delegado, asistencias: [] },
    { id: 12, nombreCompleto: "Lionel Messi", dni: "22222222", email: "delegado2b@cebop20.com", curso: "2°B", turno: "Mañana", modalidad: "Ciencias Naturales", role: Role.Delegado, asistencias: [] },
    { id: 13, nombreCompleto: "Julián Alvarez", dni: "33333333", email: "delegado4c@cebop20.com", curso: "4°C", turno: "Tarde", modalidad: "Ciencias Sociales", role: Role.Delegado, asistencias: [] },
    { id: 14, nombreCompleto: "Paula Pareto", dni: "44444444", email: "reemplazo1@cebop20.com", curso: "5°B", turno: "Mañana", modalidad: "Ciencias Naturales", role: Role.PrimerReemplazo, asistencias: [] },
    { id: 15, nombreCompleto: "Manu Ginobili", dni: "55555555", email: "reemplazo2@cebop20.com", curso: "5°C", turno: "Mañana", modalidad: "Ciencias Sociales", role: Role.SegundoReemplazo, asistencias: [] },
    { id: 16, nombreCompleto: "Luciana Aymar", dni: "66666666", email: "vocal1@cebop20.com", curso: "4°A", turno: "Mañana", modalidad: "Ciencias Sociales", role: Role.PrimerVocal, asistencias: [] },
    { id: 17, nombreCompleto: "Gabriela Sabatini", dni: "77777777", email: "vocal2@cebop20.com", curso: "3°B", turno: "Tarde", modalidad: "Ciencias Naturales", role: Role.SegundoVocal, asistencias: [] },
    ...Array.from({ length: 50 }, (_, i) => ({
        id: 18 + i,
        nombreCompleto: `Estudiante ${i + 1}`,
        dni: `${20000000 + i}`,
        email: `estudiante${i+1}@cebop20.com`,
        curso: `${Math.floor(Math.random() * 5) + 1}°${['A', 'B', 'C'][Math.floor(Math.random() * 3)]}`,
        turno: i % 2 === 0 ? 'Mañana' as const : 'Tarde' as const,
        modalidad: i % 2 === 0 ? "Ciencias Sociales" : "Ciencias Naturales",
        role: Role.Estudiante,
        asistencias: [],
    }))
];

export const mockNews: NewsArticle[] = [
    { id: 1, title: "Reunión General de Delegados", content: "El próximo viernes se realizará la reunión mensual de delegados para discutir las propuestas del mes. Es obligatoria la asistencia.", date: new Date("2024-08-15T10:00:00"), author: "Ana García", category: "Reuniones" },
    { id: 2, title: "Aprobación del Presupuesto para Eventos", content: "Se ha aprobado el presupuesto para la organización de la semana del estudiante. Pronto más detalles.", date: new Date("2024-08-12T15:30:00"), author: "Juan Pérez", category: "Decisiones" },
    { id: 3, title: "Inicio de los Torneos Deportivos", content: "A partir del lunes que viene, darán comienzo los torneos intercolegiales de fútbol y vóley. ¡Inscribí a tu equipo!", date: new Date("2024-08-10T09:00:00"), author: "Secretaría de Deportes", category: "Eventos" },
];

export const mockDocuments: Document[] = [
    { id: 1, name: "Estatuto del Centro de Estudiantes 2024", category: "Reglamentos", url: "/docs/estatuto.pdf" },
    { id: 2, name: "Acta de Asamblea N° 592", category: "Asamblea", url: "/docs/acta_592.pdf" },
    { id: 3, name: "Formulario de Propuesta de Actividad", category: "Formularios", url: "/docs/formulario_propuesta.pdf" },
    { id: 4, name: "Compromiso de Gestión Lista 001", category: "Compromisos", url: "/docs/compromiso_lista001.pdf" },
];

export const mockPositions: Position[] = [
    { cargo: Role.Presidente, user: mockUsers.find(u => u.role === Role.Presidente)!, tareas: ["Gestión general", "Representación institucional", "Toma de decisiones finales"] },
    { cargo: Role.Vicepresidente, user: mockUsers.find(u => u.role === Role.Vicepresidente)!, tareas: ["Soporte al presidente", "Coordinación de secretarías"] },
    { cargo: Role.SecretarioGeneral, user: mockUsers.find(u => u.role === Role.SecretarioGeneral)!, tareas: ["Redacción de actas", "Gestión de documentos"] },
    { cargo: Role.Tesorero, user: mockUsers.find(u => u.role === Role.Tesorero)!, tareas: ["Manejo de finanzas", "Elaboración de presupuestos"] },
    { cargo: Role.SecretarioPrensa, user: mockUsers.find(u => u.role === Role.SecretarioPrensa)!, tareas: ["Comunicación oficial", "Manejo de redes sociales"] },
    { cargo: Role.SecretarioCultura, user: mockUsers.find(u => u.role === Role.SecretarioCultura)!, tareas: ["Organización de eventos culturales", "Promoción del arte"] },
    { cargo: Role.PrimerReemplazo, user: mockUsers.find(u => u.role === Role.PrimerReemplazo)!, tareas: ["Asumir responsabilidades en ausencia del VP.", "Apoyo en la gestión."] },
    { cargo: Role.SegundoReemplazo, user: mockUsers.find(u => u.role === Role.SegundoReemplazo)!, tareas: ["Asumir responsabilidades en ausencia del 1er Reemplazo.", "Colaboración en proyectos."] },
    { cargo: Role.PrimerVocal, user: mockUsers.find(u => u.role === Role.PrimerVocal)!, tareas: ["Participar en debates.", "Votar en decisiones de asamblea."] },
    { cargo: Role.SegundoVocal, user: mockUsers.find(u => u.role === Role.SegundoVocal)!, tareas: ["Participar en debates.", "Votar en decisiones de asamblea."]},
];

export const mockDownloads: Downloadable[] = [
    { id: 1, name: "Logo Oficial - Color", description: "Logo del Centro de Estudiantes en versión a color (PNG).", type: "Imagen", url: "/downloads/logo-color.png" },
    { id: 2, name: "Afiche Semana del Estudiante", description: "Diseño oficial para la difusión del evento.", type: "Diseño", url: "/downloads/afiche-semana-estudiante.jpg" },
    { id: 3, name: "Cronograma de Actividades", description: "Documento PDF con todas las fechas importantes.", type: "Documento", url: "/downloads/cronograma.pdf" },
];


export const mockElections: Election[] = [
    {
        id: 1,
        ordenDelDia: "ORDEN DEL DIA 592/24: APROBACIÓN DEL PRESUPUESTO PARA EVENTOS",
        fecha: new Date("2024-08-20T10:00:00"),
        status: ElectionStatus.Active,
        requiredMajority: 47,
        votes: [],
        absentUserIds: [],
    }
];