import { User, NewsArticle, Document, Position, Downloadable, Election, Vote, VoteChoice, ElectionStatus, Role } from '../types';
import { mockUsers, mockNews, mockDocuments, mockPositions, mockDownloads, mockElections } from '../data/mockData';
import { DELEGATE_LAYOUT } from '../constants';

const DATA_KEYS = {
    USERS: 'cebop_users',
    NEWS: 'cebop_news',
    DOCUMENTS: 'cebop_documents',
    POSITIONS: 'cebop_positions',
    DOWNLOADS: 'cebop_downloads',
    ELECTIONS: 'cebop_elections',
};

const dataService = {
    // --- Initialization ---
    init() {
        if (!localStorage.getItem(DATA_KEYS.USERS)) {
            localStorage.setItem(DATA_KEYS.USERS, JSON.stringify(mockUsers));
        }
        if (!localStorage.getItem(DATA_KEYS.NEWS)) {
            localStorage.setItem(DATA_KEYS.NEWS, JSON.stringify(mockNews));
        }
        if (!localStorage.getItem(DATA_KEYS.DOCUMENTS)) {
            localStorage.setItem(DATA_KEYS.DOCUMENTS, JSON.stringify(mockDocuments));
        }
        if (!localStorage.getItem(DATA_KEYS.POSITIONS)) {
             localStorage.setItem(DATA_KEYS.POSITIONS, JSON.stringify(mockPositions));
        }
        if (!localStorage.getItem(DATA_KEYS.DOWNLOADS)) {
            localStorage.setItem(DATA_KEYS.DOWNLOADS, JSON.stringify(mockDownloads));
        }
        if (!localStorage.getItem(DATA_KEYS.ELECTIONS)) {
            localStorage.setItem(DATA_KEYS.ELECTIONS, JSON.stringify(mockElections));
        }
    },

    // --- Generic Getters and Setters ---
    _getData<T>(key: string): T[] {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : [];
    },

    _setData<T>(key: string, data: T[]): void {
        localStorage.setItem(key, JSON.stringify(data));
    },

    // --- Users ---
    getUsers: (): User[] => dataService._getData<User>(DATA_KEYS.USERS),
    addUser: (user: Partial<User>): void => {
        const users = dataService.getUsers();
        const newUser: User = {
            id: Date.now(),
            asistencias: [],
            ...user,
        } as User;
        dataService._setData(DATA_KEYS.USERS, [...users, newUser]);
    },
    updateUser: (userId: number, updatedData: Partial<User>): void => {
        const users = dataService.getUsers();
        const updatedUsers = users.map(u => u.id === userId ? { ...u, ...updatedData } : u);
        dataService._setData(DATA_KEYS.USERS, updatedUsers);
    },
    deleteUser: (userId: number): void => {
        const users = dataService.getUsers();
        dataService._setData(DATA_KEYS.USERS, users.filter(u => u.id !== userId));
    },
    addAttendance: (userId: number): void => {
        const users = dataService.getUsers();
        const updatedUsers = users.map(u => {
            if(u.id === userId) {
                return {...u, asistencias: [...(u.asistencias || []), new Date()]};
            }
            return u;
        });
        dataService._setData(DATA_KEYS.USERS, updatedUsers);
    },

    // --- News ---
    getNews: (): NewsArticle[] => dataService._getData<NewsArticle>(DATA_KEYS.NEWS).sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime()),
    addNews: (article: NewsArticle): void => {
        const news = dataService.getNews();
        dataService._setData(DATA_KEYS.NEWS, [article, ...news]);
    },

    // --- Documents ---
    getDocuments: (): Document[] => dataService._getData<Document>(DATA_KEYS.DOCUMENTS),
    addDocument: (doc: Document): void => {
        const docs = dataService.getDocuments();
        dataService._setData(DATA_KEYS.DOCUMENTS, [...docs, doc]);
    },
    
    getRecentActivity: (): (NewsArticle | Document)[] => {
        const news = dataService.getNews().slice(0, 3).map(n => ({...n, type: 'news'}));
        const docs = dataService.getDocuments().slice(0, 3).map(d => ({...d, type: 'document'}));
        
        const combined = [...news, ...docs];

        // Assuming docs don't have a date, we can sort news first, or just interleave.
        // For simplicity, showing latest news first. A proper implementation would need dates on docs.
        return combined.slice(0, 4); 
    },

    // --- Positions ---
    getPositions: (): Position[] => {
        const mainPositions = dataService._getData<Position>(DATA_KEYS.POSITIONS);
        const users = dataService.getUsers();
        
        const allDelegateCourses = DELEGATE_LAYOUT.flat();
        const delegatePositions: Position[] = allDelegateCourses.map(course => {
            const user = users.find(u => u.role === Role.Delegado && u.curso === course);
            return {
                cargo: `Delegado ${course}`,
                user: user || null,
                tareas: user ? ["Representar al curso", "Tomar asistencia"] : ["Posición vacante"],
            };
        });

        const updatedMainPositions = mainPositions.map(p => ({
            ...p, 
            user: users.find(u => u.role === p.cargo) || null 
        }));

        return [...updatedMainPositions, ...delegatePositions];
    },


    // --- Downloads ---
    getDownloads: (): Downloadable[] => dataService._getData<Downloadable>(DATA_KEYS.DOWNLOADS),
    
    // --- Elections ---
    getElections: (): Election[] => dataService._getData<Election>(DATA_KEYS.ELECTIONS).sort((a,b) => new Date(b.fecha).getTime() - new Date(a.fecha).getTime()),
    addElection: (election: Omit<Election, 'id'>): void => {
        const elections = dataService.getElections();
        const newElection: Election = { id: Date.now(), ...election };
        dataService._setData(DATA_KEYS.ELECTIONS, [newElection, ...elections]);
    },
    deleteElection: (electionId: number): void => {
        const elections = dataService.getElections();
        dataService._setData(DATA_KEYS.ELECTIONS, elections.filter(e => e.id !== electionId));
    },
    updateElectionStatus: (electionId: number, status: ElectionStatus): void => {
        const elections = dataService.getElections();
        const updatedElections = elections.map(e => e.id === electionId ? { ...e, status } : e);
        dataService._setData(DATA_KEYS.ELECTIONS, updatedElections);
    },
    addVote: (electionId: number, vote: Vote): void => {
        const elections = dataService.getElections();
        const electionToUpdate = elections.find(e => e.id === electionId);

        if (electionToUpdate && electionToUpdate.status === ElectionStatus.Closed) {
            console.error("Cannot vote in a closed election.");
            return; // Prevent voting in closed elections
        }

        const updatedElections = elections.map(e => {
            if (e.id === electionId) {
                const otherVotes = e.votes.filter(v => v.userId !== vote.userId);
                return { ...e, votes: [...otherVotes, vote] };
            }
            return e;
        });
        dataService._setData(DATA_KEYS.ELECTIONS, updatedElections);
    },
    toggleUserAbsence: (electionId: number, userId: number): void => {
        const elections = dataService.getElections();
        const updatedElections = elections.map(e => {
            if (e.id === electionId) {
                const absentUserIds = e.absentUserIds || [];
                const isAbsent = absentUserIds.includes(userId);
                const newAbsentUserIds = isAbsent
                    ? absentUserIds.filter(id => id !== userId)
                    : [...absentUserIds, userId];
                return { ...e, absentUserIds: newAbsentUserIds };
            }
            return e;
        });
        dataService._setData(DATA_KEYS.ELECTIONS, updatedElections);
    },
};

// Initialize data on first load
dataService.init();

export default dataService;