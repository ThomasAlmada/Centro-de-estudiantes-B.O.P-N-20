import React, { useState, useEffect, useMemo } from 'react';
import dataService from '../services/dataService';
import { Election, ElectionStatus, Role } from '../types';
import { useToast } from '../context/ToastContext';
import { useAuth } from '../context/AuthContext';
import { ADMIN_ROLES } from '../constants';

interface ElectionsProps {
    onSelectElection: (election: Election) => void;
}

const Elections: React.FC<ElectionsProps> = ({ onSelectElection }) => {
    const { addToast } = useToast();
    const { currentUser } = useAuth();
    const [elections, setElections] = useState<Election[]>([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newElectionTopic, setNewElectionTopic] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const isAdmin = currentUser && ADMIN_ROLES.includes(currentUser.role);
    const totalVoters = useMemo(() => dataService.getUsers().filter(u => u.role !== Role.Estudiante && u.role !== Role.ProfesorAsesor).length, []);

    useEffect(() => {
        setElections(dataService.getElections());
    }, []);

    const handleCreateElection = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newElectionTopic.trim()) {
            addToast('El orden del día no puede estar vacío', 'error');
            return;
        }
        setIsLoading(true);
        setTimeout(() => {
            const requiredMajority = Math.ceil((totalVoters / 3) * 2);

            const newElection: Omit<Election, 'id'> = {
                ordenDelDia: newElectionTopic,
                fecha: new Date(),
                status: ElectionStatus.Active,
                votes: [],
                requiredMajority: requiredMajority,
                absentUserIds: [],
            };
            dataService.addElection(newElection);
            setElections(dataService.getElections());
            setIsModalOpen(false);
            setNewElectionTopic('');
            addToast('Votación creada con éxito', 'success');
            setIsLoading(false);
        }, 500);
    };

    const handleCloseElection = (electionId: number) => {
        if(window.confirm('¿Estás seguro de que quieres cerrar esta votación? Los resultados serán definitivos.')) {
            dataService.updateElectionStatus(electionId, ElectionStatus.Closed);
            setElections(dataService.getElections());
            addToast('Votación cerrada y archivada', 'success');
        }
    };
    
    const handleDeleteElection = (electionId: number) => {
        if(window.confirm('¿Estás seguro de que quieres eliminar esta votación? Esta acción no se puede deshacer.')) {
            dataService.deleteElection(electionId);
            setElections(dataService.getElections());
            addToast('Votación eliminada', 'success');
        }
    };

    const activeElections = elections.filter(e => e.status === ElectionStatus.Active);
    const archivedElections = elections.filter(e => e.status === ElectionStatus.Closed);

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-slate-100">Elecciones y Encuestas</h1>
                    <p className="mt-1 text-slate-400">Gestiona y participa en las votaciones del Centro de Estudiantes.</p>
                </div>
                {isAdmin && (
                    <button onClick={() => setIsModalOpen(true)} className="px-4 py-2 font-medium text-white transition-transform duration-200 rounded-md shadow-sm bg-accent-green hover:bg-green-500 active:scale-95">
                        Crear Votación
                    </button>
                )}
            </div>

            <div>
                <h2 className="text-2xl font-semibold text-slate-200">Votaciones Activas</h2>
                {activeElections.length > 0 ? (
                    <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-6">
                        {activeElections.map(election => {
                            const votersPresent = totalVoters - (election.absentUserIds?.length || 0);
                            const votesCast = election.votes.length;
                            const progress = votersPresent > 0 ? (votesCast / votersPresent) * 100 : 0;
                            return (
                                <div key={election.id} className="p-6 bg-slate-800 rounded-lg ring-1 ring-white/10 flex flex-col">
                                    <div className="flex-1">
                                        <div className="flex items-center">
                                            <span className="px-3 py-1 text-xs font-semibold text-green-300 bg-green-500/20 rounded-full border border-green-500/30">ACTIVA</span>
                                            <p className="ml-3 text-sm text-slate-400">Creada: {new Date(election.fecha).toLocaleDateString()}</p>
                                        </div>
                                        <h3 className="mt-2 text-lg font-semibold text-slate-200">{election.ordenDelDia}</h3>
                                        <div className="mt-3">
                                            <div className="flex justify-between mb-1">
                                                <span className="text-sm font-medium text-slate-300">Participación</span>
                                                <span className="text-sm font-medium text-slate-400">{votesCast} / {votersPresent} han votado</span>
                                            </div>
                                            <div className="w-full bg-slate-700 rounded-full h-2.5">
                                                <div className="bg-accent-green h-2.5 rounded-full" style={{ width: `${progress}%` }}></div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex items-center flex-shrink-0 mt-6 space-x-2">
                                        <button onClick={() => onSelectElection(election)} className="flex-1 px-4 py-2 text-sm font-medium text-white transition-colors duration-200 rounded-md bg-accent-green hover:bg-green-500">
                                            Ver / Votar
                                        </button>
                                        {isAdmin && (
                                            <>
                                                <button onClick={() => handleCloseElection(election.id)} className="px-4 py-2 text-sm font-medium text-white transition-colors duration-200 bg-accent-red hover:bg-rose-500 rounded-md">Cerrar</button>
                                                <button onClick={() => handleDeleteElection(election.id)} className="p-2 text-slate-400 hover:text-accent-red transition-colors rounded-md hover:bg-slate-700">
                                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                                                </button>
                                            </>
                                        )}
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                ) : (
                    <div className="p-6 mt-4 text-center bg-slate-800 rounded-lg ring-1 ring-white/10">
                        <p className="text-slate-400">No hay votaciones activas en este momento.</p>
                    </div>
                )}
            </div>

            <div className="mt-10">
                <h2 className="text-2xl font-semibold text-slate-200">Votaciones Archivadas (Cerradas)</h2>
                {archivedElections.length > 0 ? (
                    <div className="mt-4 space-y-4">
                        {archivedElections.map(election => (
                             <div key={election.id} className="p-6 bg-slate-800 rounded-lg ring-1 ring-white/10 opacity-70">
                                <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                                    <div>
                                        <span className="px-3 py-1 text-xs font-semibold text-red-300 bg-red-500/20 rounded-full border border-red-500/30">CERRADA</span>
                                        <h3 className="mt-2 text-lg font-semibold text-slate-400">{election.ordenDelDia}</h3>
                                    </div>
                                    <div className="flex items-center mt-4 space-x-2 md:mt-0">
                                        <button onClick={() => onSelectElection(election)} className="px-4 py-2 text-sm font-medium text-white transition-colors duration-200 bg-slate-600 rounded-md hover:bg-slate-500">Ver Resultados</button>
                                        {isAdmin && (
                                            <button onClick={() => handleDeleteElection(election.id)} className="p-2 text-slate-500 hover:text-accent-red transition-colors rounded-md hover:bg-slate-700">
                                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                     <div className="p-6 mt-4 text-center bg-slate-800 rounded-lg ring-1 ring-white/10">
                        <p className="text-slate-400">No hay votaciones archivadas.</p>
                    </div>
                )}
            </div>

            {isModalOpen && (
                 <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-75 backdrop-blur-sm">
                    <div className="w-full max-w-lg p-6 bg-slate-800 rounded-lg ring-1 ring-white/10">
                        <h2 className="text-2xl font-bold text-slate-100">Crear Nueva Votación</h2>
                        <form onSubmit={handleCreateElection} className="mt-4 space-y-4">
                            <div>
                                <label htmlFor="topic" className="block text-sm font-medium text-slate-300">Orden del día / Tema a votar</label>
                                <textarea id="topic" value={newElectionTopic} onChange={e => setNewElectionTopic(e.target.value)} rows={3} className="w-full p-2 mt-1 bg-slate-700 text-slate-200 border rounded-md border-slate-600 focus:ring-accent-green focus:border-accent-green" required />
                            </div>
                            <div className="flex justify-end pt-4 space-x-4 border-t border-slate-700">
                                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 font-medium text-slate-200 bg-slate-600 rounded-md hover:bg-slate-500 transition-colors" disabled={isLoading}>Cancelar</button>
                                <button type="submit" className="flex items-center justify-center px-4 py-2 font-medium text-white bg-accent-green rounded-md hover:bg-green-500 transition-colors disabled:bg-green-400/50" disabled={isLoading}>
                                     {isLoading && <svg className="w-5 h-5 mr-2 -ml-1 text-white animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>}
                                     {isLoading ? 'Creando...' : 'Crear Votación'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Elections;