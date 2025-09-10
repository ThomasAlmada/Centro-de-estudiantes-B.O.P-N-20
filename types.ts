export enum Role {
    Presidente = "Presidente",
    Vicepresidente = "Vicepresidente",
    SecretarioGeneral = "Secretario General",
    Delegado = "Delegado",
    Estudiante = "Estudiante",
    ProfesorAsesor = "Profesor Asesor",
    Tesorero = "Tesorero",
    SecretarioPrensa = "Secretario de Prensa",
    SecretarioCultura = "Secretario de Cultura",
    SecretarioDeportes = "Secretario de Deportes",
    Suplente = "Suplente",
    PrimerReemplazo = "Primer Reemplazo",
    SegundoReemplazo = "Segundo Reemplazo",
    PrimerVocal = "Primer Vocal",
    SegundoVocal = "Segundo Vocal",
    Vocal = "Vocal",
}

export interface User {
    id: number;
    nombreCompleto: string;
    dni: string;
    email: string;
    curso: string;
    turno: 'Mañana' | 'Tarde';
    modalidad: string;
    role: Role;
    asistencias: Date[];
}

export interface NewsArticle {
    id: number;
    title: string;
    content: string;
    date: Date;
    author: string;
    category: 'Reuniones' | 'Decisiones' | 'Eventos' | 'General';
}

export interface Document {
    id: number;
    name: string;
    category: 'Asamblea' | 'Reglamentos' | 'Formularios' | 'Compromisos';
    url: string; // path to the PDF
}

export interface Position {
    cargo: string;
    user: User | null;
    tareas: string[];
}

export interface Downloadable {
    id: number;
    name: string;
    description: string;
    type: 'Imagen' | 'Documento' | 'Diseño';
    url: string;
}

export enum VoteChoice {
    Affirmative = "AFIRMATIVO",
    Negative = "NEGATIVO",
    Abstention = "ABSTENCION",
    NotVoted = "NO HA VOTADO",
}

export interface Vote {
    userId: number;
    choice: VoteChoice;
}

export enum ElectionStatus {
    Active = "ACTIVA",
    Closed = "CERRADA",
}

export interface Election {
    id: number;
    ordenDelDia: string;
    fecha: Date;
    status: ElectionStatus;
    votes: Vote[];
    requiredMajority: number;
    absentUserIds: number[];
}

export interface Toast {
    id: number;
    message: string;
    type: 'success' | 'error';
}

export type VoterStatus = VoteChoice | 'AUSENTE' | 'VACANTE';


export type View = 'dashboard' | 'attendance' | 'students' | 'news' | 'documents' | 'elections' | 'positions' | 'downloads' | 'userManagement' | 'electionDetail';