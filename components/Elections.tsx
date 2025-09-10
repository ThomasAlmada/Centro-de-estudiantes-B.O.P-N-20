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
        <div>
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-slate-800">Elecciones y Encuestas</h1>
                    <p className="mt-1 text-slate-600">Gestiona y participa en las votaciones del Centro de Estudiantes.</p>
                </div>
                {isAdmin && (
                    <button onClick={() => setIsModalOpen(true)} className="px-4 py-2 font-medium text-white transition-colors duration-200 rounded-md shadow-sm bg-primary-600 hover:bg-primary-700">
                        Crear Votación
                    </button>
                )}
            </div>

            <div className="mt-8">
                <h2 className="text-2xl font-semibold text-slate-800">Votaciones Activas</h2>
                {activeElections.length > 0 ? (
                    <div className="mt-4 space-y-4">
                        {activeElections.map(election => {
                            const votersPresent = totalVoters - (election.absentUserIds?.length || 0);
                            const votesCast = election.votes.length;
                            const progress = votersPresent > 0 ? (votesCast / votersPresent) * 100 : 0;
                            return (
                                <div key={election.id} className="p-6 bg-white rounded-lg shadow-md">
                                    <div className="flex flex-col md:flex-row md:items-start md:justify-between">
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
                                                <div className="w-full bg-slate-200 rounded-full h-2.5">
                                                    <div className="bg-primary-600 h-2.5 rounded-full" style={{ width: `${progress}%` }}></div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="flex items-center flex-shrink-0 mt-4 space-x-2 md:mt-0 md:ml-6">
                                            <button onClick={() => onSelectElection(election)} className="px-4 py-2 text-sm font-medium text-white transition-colors duration-200 rounded-md bg-primary-600 hover:bg-primary-700">
                                                Ver / Votar
                                            </button>
                                            {isAdmin && (
                                                <>
                                                    <button onClick={() => handleCloseElection(election.id)} className="px-4 py-2 text-sm font-medium text-white transition-colors duration-200 bg-red-600 rounded-md hover:bg-red-700">Cerrar</button>
                                                    <button onClick={() => handleDeleteElection(election.id)} className="p-2 text-slate-500 hover:text-red-600 transition-colors">
                                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                                                    </button>
                                                </>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                ) : (
                    <div className="p-6 mt-4 text-center bg-white rounded-lg shadow-sm">
                        <p className="text-slate-500">No hay votaciones activas en este momento.</p>
                    </div>
                )}
            </div>

            <div className="mt-10">
                <h2 className="text-2xl font-semibold text-slate-800">Votaciones Archivadas (Cerradas)</h2>
                {archivedElections.length > 0 ? (
                    <div className="mt-4 space-y-4">
                        {archivedElections.map(election => (
                             <div key={election.id} className="p-6 bg-white rounded-lg shadow-md opacity-70">
                                <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                                    <div>
                                        <span className="px-3 py-1 text-xs font-semibold text-red-800 bg-red-100 rounded-full">CERRADA</span>
                                        <h3 className="mt-2 text-lg font-semibold text-slate-600">{election.ordenDelDia}</h3>
                                    </div>
                                    <div className="flex items-center mt-4 space-x-2 md:mt-0">
                                        <button onClick={() => onSelectElection(election)} className="px-4 py-2 text-sm font-medium text-white transition-colors duration-200 bg-slate-500 rounded-md hover:bg-slate-600">Ver Resultados</button>
                                        {isAdmin && (
                                            <button onClick={() => handleDeleteElection(election.id)} className="p-2 text-slate-400 hover:text-red-500 transition-colors">
                                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                     <div className="p-6 mt-4 text-center bg-white rounded-lg shadow-sm">
                        <p className="text-slate-500">No hay votaciones archivadas.</p>
                    </div>
                )}
            </div>

            {isModalOpen && (
                 <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
                    <div className="w-full max-w-lg p-6 bg-white rounded-lg">
                        <h2 className="text-2xl font-bold">Crear Nueva Votación</h2>
                        <form onSubmit={handleCreateElection} className="mt-4 space-y-4">
                            <div>
                                <label htmlFor="topic" className="block text-sm font-medium">Orden del día / Tema a votar</label>
                                <textarea id="topic" value={newElectionTopic} onChange={e => setNewElectionTopic(e.target.value)} rows={3} className="w-full p-2 mt-1 border rounded-md border-slate-300 focus:ring-primary-500 focus:border-primary-500" required />
                            </div>
                            <div className="flex justify-end space-x-4">
                                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-slate-700 bg-slate-200 rounded-md hover:bg-slate-300 transition-colors" disabled={isLoading}>Cancelar</button>
                                <button type="submit" className="flex items-center justify-center px-4 py-2 text-white bg-primary-600 rounded-md hover:bg-primary-700 transition-colors disabled:bg-primary-400" disabled={isLoading}>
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