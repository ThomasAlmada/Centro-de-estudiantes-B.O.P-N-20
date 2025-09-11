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
                    <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Elecciones y Encuestas</h1>
                    <p className="mt-1 text-slate-500">Gestiona y participa en las votaciones del Centro de Estudiantes.</p>
                </div>
                {isAdmin && (
                    <button onClick={() => setIsModalOpen(true)} className="px-5 py-2.5 text-sm font-semibold text-white transition-all duration-200 rounded-lg shadow-md shadow-sky-500/30 bg-sky-600 hover:bg-sky-700 hover:-translate-y-px active:scale-95">
                        Crear Votación
                    </button>
                )}
            </div>

            <div>
                <h2 className="text-2xl font-semibold text-slate-800">Votaciones Activas</h2>
                {activeElections.length > 0 ? (
                    <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-6">
                        {activeElections.map(election => {
                            const votersPresent = totalVoters - (election.absentUserIds?.length || 0);
                            const votesCast = election.votes.length;
                            const progress = votersPresent > 0 ? (votesCast / votersPresent) * 100 : 0;
                            return (
                                <div key={election.id} className="p-6 bg-white/60 backdrop-blur-xl border border-white rounded-2xl shadow-lg flex flex-col">
                                    <div className="flex-1">
                                        <div className="flex items-center">
                                            <span className="px-3 py-1 text-xs font-semibold text-green-800 bg-green-100 rounded-full">ACTIVA</span>
                                            <p className="ml-3 text-sm text-slate-500">Creada: {new Date(election.fecha).toLocaleDateString()}</p>
                                        </div>
                                        <h3 className="mt-2 text-lg font-semibold text-slate-800">{election.ordenDelDia}</h3>
                                        <div className="mt-3">
                                            <div className="flex justify-between mb-1">
                                                <span className="text-sm font-medium text-slate-700">Participación</span>
                                                <span className="text-sm font-medium text-slate-500">{votesCast} / {votersPresent} han votado</span>
                                            </div>
                                            <div className="w-full bg-slate-200/80 rounded-full h-2.5">
                                                <div className="bg-sky-500 h-2.5 rounded-full" style={{ width: `${progress}%` }}></div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex items-center flex-shrink-0 mt-6 space-x-2">
                                        <button onClick={() => onSelectElection(election)} className="flex-1 px-4 py-2 text-sm font-medium text-white transition-all duration-200 rounded-lg shadow-md shadow-sky-500/30 bg-sky-600 hover:bg-sky-700 hover:-translate-y-px active:scale-95">
                                            Ver / Votar
                                        </button>
                                        {isAdmin && (
                                            <>
                                                <button onClick={() => handleCloseElection(election.id)} className="px-4 py-2 text-sm font-medium text-white transition-colors duration-200 bg-rose-500 hover:bg-rose-600 rounded-lg">Cerrar</button>
                                                <button onClick={() => handleDeleteElection(election.id)} className="p-2 text-slate-500 hover:text-rose-500 transition-colors rounded-md hover:bg-slate-100/70">
                                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                                                </button>
                                            </>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                ) : (
                    <div className="p-6 mt-4 text-center bg-white/60 backdrop-blur-xl border-2 border-dashed rounded-2xl text-slate-500 border-slate-200">
                        <p>No hay votaciones activas en este momento.</p>
                    </div>
                )}
            </div>
            
            <div>
                <h2 className="text-2xl font-semibold text-slate-800 mt-10">Votaciones Archivadas</h2>
                {archivedElections.length > 0 ? (
                     <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-6">
                        {archivedElections.map(election => {
                             const affirmativeVotes = election.votes.filter(v => v.choice === 'AFIRMATIVO').length;
                             const isApproved = affirmativeVotes >= election.requiredMajority;
                             return (
                                <div key={election.id} className="p-6 bg-white/60 backdrop-blur-xl border border-white rounded-2xl shadow-lg">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center">
                                            <span className="px-3 py-1 text-xs font-semibold text-red-800 bg-red-100 rounded-full">CERRADA</span>
                                            <p className="ml-3 text-sm text-slate-500">{new Date(election.fecha).toLocaleDateString()}</p>
                                        </div>
                                        <span className={`px-3 py-1 text-sm font-bold rounded-full ${isApproved ? 'bg-green-100 text-green-800' : 'bg-rose-100 text-rose-800'}`}>
                                            {isApproved ? 'APROBADO' : 'RECHAZADO'}
                                        </span>
                                    </div>
                                    <h3 className="mt-2 text-lg font-semibold text-slate-800">{election.ordenDelDia}</h3>
                                    <div className="flex justify-end mt-4">
                                        <button onClick={() => onSelectElection(election)} className="px-4 py-2 text-sm font-medium text-slate-700 transition-colors duration-200 bg-slate-200 hover:bg-slate-300 rounded-lg">
                                            Ver Resultados
                                        </button>
                                     </div>
                                </div>
                             )
                        })}
                    </div>
                ) : (
                    <div className="p-6 mt-4 text-center bg-white/60 backdrop-blur-xl border-2 border-dashed rounded-2xl text-slate-500 border-slate-200">
                        <p>No hay votaciones archivadas.</p>
                    </div>
                )}
            </div>
            
            {isModalOpen && (
                 <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm">
                    <div className="w-full max-w-lg p-6 bg-slate-50 rounded-2xl shadow-xl border border-slate-200">
                        <h2 className="text-2xl font-bold text-slate-900">Crear Nueva Votación</h2>
                        <form onSubmit={handleCreateElection} className="mt-4 space-y-4">
                            <div>
                                <label htmlFor="topic" className="block text-sm font-medium text-slate-700">Orden del Día</label>
                                <textarea id="topic" value={newElectionTopic} onChange={e => setNewElectionTopic(e.target.value)} rows={3} className="w-full p-2 mt-1 text-slate-900 border rounded-lg border-slate-300 focus:ring-2 focus:ring-sky-500 focus:border-transparent" required placeholder='Ej: ORDEN DEL DIA 593/24: APROBACIÓN DE...' />
                            </div>
                            <div className="flex justify-end pt-4 space-x-4 border-t border-slate-200">
                                <button type="button" onClick={() => setIsModalOpen(false)} className="px-5 py-2.5 text-sm font-semibold text-slate-700 bg-white rounded-lg hover:bg-slate-50 border border-slate-300 transition-colors active:scale-95" disabled={isLoading}>Cancelar</button>
                                <button type="submit" className="flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white transition-all duration-200 rounded-lg shadow-md shadow-sky-500/30 bg-sky-600 hover:bg-sky-700 hover:-translate-y-px active:scale-95 disabled:bg-sky-400" disabled={isLoading}>
                                     {isLoading && <svg className="w-5 h-5 mr-2 -ml-1 text-white animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>}
                                     {isLoading ? 'Creando...' : 'Crear'}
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
