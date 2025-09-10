import React, { useState, useEffect, useMemo } from 'react';
import dataService from '../services/dataService';
import { Election, User, Role, VoteChoice, ElectionStatus, VoterStatus } from '../types';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { bop20Logo } from '../assets/logo';
import { ADMIN_ROLES, DELEGATE_LAYOUT } from '../constants';

interface ElectionViewProps {
    election: Election;
    onBack: () => void;
}

const Seat: React.FC<{ label: string; user: User | null; status: VoterStatus; className?: string; type?: 'delegate' | 'officer' }> = ({ label, user, status, className = '', type = 'delegate' }) => {
    const baseStyle = "relative flex items-center justify-center font-bold rounded-full transition-all duration-300 text-center";
    let typeStyle = "w-16 h-16 text-sm p-1";

    if (type === 'officer') typeStyle = "w-24 h-24 text-sm p-1 shadow-lg";

    const stateColorClass: Record<string, string> = {
        [VoteChoice.Affirmative]: 'bg-accent-green text-white shadow-lg ring-2 ring-white/50',
        [VoteChoice.Negative]: 'bg-accent-red text-white shadow-lg ring-2 ring-white/50',
        [VoteChoice.Abstention]: 'bg-accent-amber text-slate-800 shadow-lg ring-2 ring-white/50',
        [VoteChoice.NotVoted]: 'bg-slate-600 text-slate-200 cursor-pointer hover:bg-slate-500 ring-1 ring-white/10',
        'AUSENTE': 'bg-slate-700 text-slate-500 line-through decoration-2 cursor-not-allowed',
        'VACANTE': 'bg-slate-800 text-slate-500 border-2 border-dashed border-slate-600 cursor-not-allowed'
    };
    
    const stateStyle = stateColorClass[status];

    const tooltipContent = user ? (
      <div className="absolute bottom-full mb-2 w-48 bg-slate-900 text-white text-xs rounded-lg shadow-lg p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-10 ring-1 ring-white/10">
          <p className="font-bold">{user.nombreCompleto}</p>
          <p className="text-slate-400">{user.role}</p>
          <p className="mt-1 font-semibold">Estado: {status}</p>
          <div className="absolute left-1/2 -translate-x-1/2 bottom-[-8px] w-0 h-0 border-l-8 border-l-transparent border-r-8 border-r-transparent border-t-8 border-t-slate-900"></div>
      </div>
    ) : null;
    
    return (
        <div className={`group ${baseStyle} ${typeStyle} ${stateStyle} ${className}`}>
            <span>{status === 'VACANTE' ? 'Vacante' : label}</span>
            {tooltipContent}
        </div>
    );
};

const ElectionView: React.FC<ElectionViewProps> = ({ election: initialElection, onBack }) => {
    const { currentUser } = useAuth();
    const { addToast } = useToast();
    const [election, setElection] = useState<Election>(initialElection);
    const [allUsers, setAllUsers] = useState<User[]>([]);
    const [adminTab, setAdminTab] = useState<'pending' | 'absent'>('pending');
    
    const isAdmin = currentUser && ADMIN_ROLES.includes(currentUser.role);
    
    const eligibleVoters = useMemo(() => allUsers.filter(u => u.role !== Role.Estudiante && u.role !== Role.ProfesorAsesor), [allUsers]);

    useEffect(() => {
        setAllUsers(dataService.getUsers());
    }, []);
    
    const refreshElection = () => {
        const updatedElection = dataService.getElections().find(e => e.id === election.id);
        if (updatedElection) setElection(updatedElection);
    };

    const userVote = useMemo(() => {
        return election.votes.find(v => v.userId === currentUser!.id)?.choice || null;
    }, [election, currentUser]);

    const handleVote = (choice: VoteChoice) => {
        if (election.status === ElectionStatus.Closed || election.absentUserIds?.includes(currentUser!.id)) return;
        
        dataService.addVote(election.id, { userId: currentUser!.id, choice });
        refreshElection();
        addToast(`Tu voto ha sido registrado como: ${choice}`, 'success');
    };
    
    const handleToggleAbsence = (userId: number) => {
        dataService.toggleUserAbsence(election.id, userId);
        refreshElection();
    }
    
    const getVoterStatus = (user: User | null): VoterStatus => {
        if (!user) return 'VACANTE';
        if (election.absentUserIds?.includes(user.id)) return 'AUSENTE';
        return election.votes.find(v => v.userId === user.id)?.choice || VoteChoice.NotVoted;
    }

    const results = useMemo(() => {
        return election.votes.reduce((acc, vote) => {
            if (vote.choice === VoteChoice.Affirmative) acc.affirmative++;
            if (vote.choice === VoteChoice.Negative) acc.negative++;
            if (vote.choice === VoteChoice.Abstention) acc.abstention++;
            return acc;
        }, { affirmative: 0, negative: 0, abstention: 0 });
    }, [election.votes]);

    const isApproved = results.affirmative >= election.requiredMajority;
    const resultText = election.status === ElectionStatus.Closed ? (isApproved ? 'APROBADO' : 'RECHAZADO') : 'EN CURSO';
    
    const pendingVoters = eligibleVoters.filter(v => getVoterStatus(v) === VoteChoice.NotVoted);

    return (
        <div className="space-y-6">
             <button onClick={onBack} className="flex items-center text-sm font-medium text-accent-green hover:text-green-400 transition-colors">
                <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
                Volver a la lista de votaciones
            </button>
            <div className="p-6 bg-slate-800 rounded-lg ring-1 ring-white/10">
                <h1 className="text-xl font-bold text-slate-100">{election.ordenDelDia}</h1>
                <div className="flex items-center mt-2">
                    <span className={`px-3 py-1 text-xs font-semibold rounded-full ${election.status === ElectionStatus.Active ? 'bg-green-500/20 text-green-300 border border-green-500/30' : 'bg-red-500/20 text-red-300 border border-red-500/30'}`}>
                        {election.status}
                    </span>
                    <p className="ml-4 text-sm text-slate-400">Mayoría Requerida: <span className="font-bold text-slate-200">{election.requiredMajority} votos afirmativos</span></p>
                </div>
            </div>

            {election.status === ElectionStatus.Closed && (
                <div className={`p-4 text-2xl font-bold text-center text-white rounded-lg shadow-2xl ${isApproved ? 'bg-accent-green shadow-accent-green/20' : 'bg-accent-red shadow-accent-red/20'}`}>
                    RESULTADO FINAL: {resultText}
                </div>
            )}
            
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-4">
                <div className="p-4 bg-slate-800 rounded-lg ring-1 ring-white/10 lg:col-span-3">
                    <div className="flex flex-col items-center justify-center p-4 bg-slate-900 rounded-lg shadow-inner overflow-x-auto min-w-full">
                         <div className="relative w-full max-w-5xl mx-auto flex flex-col items-center">
                            <div className="absolute inset-0 flex flex-col items-center justify-center opacity-10 pointer-events-none z-0">
                                <img src={bop20Logo} alt="Logo B.O.P. N.º 20" className="w-48 h-48" />
                            </div>
                            <div className="relative z-10 space-y-4 w-full flex flex-col items-center">
                                {DELEGATE_LAYOUT.map((row, rowIndex) => (
                                    <div key={rowIndex} className="flex justify-center items-center gap-3 flex-wrap">
                                        {row.map(course => {
                                            const delegateUser = allUsers.find(u => u.role === Role.Delegado && u.curso === course) || null;
                                            return <Seat key={course} label={course} user={delegateUser} status={getVoterStatus(delegateUser)} />
                                        })}
                                    </div>
                                ))}
                            </div>
                             <div className="relative z-10 flex justify-center items-end gap-6 w-full max-w-2xl mx-auto mt-8 pt-8 border-t-2 border-slate-700">
                                {[Role.SecretarioGeneral, Role.Presidente, Role.Vicepresidente].map(role => {
                                    const user = eligibleVoters.find(u => u.role === role);
                                    if(!user) return null;
                                    return <Seat key={user.id} label={user.role} user={user} status={getVoterStatus(user)} type="officer" />
                                })}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="p-4 bg-slate-800 rounded-lg ring-1 ring-white/10 lg:col-span-1">
                    <div className="sticky top-24 space-y-6">
                        <div>
                             <h3 className="text-lg font-semibold text-slate-200">Resultados en Vivo</h3>
                              <div className="mt-2 space-y-2">
                                <div className="flex items-center justify-between p-3 rounded-md bg-green-500/20 border border-green-500/30">
                                    <span className="font-bold text-green-300">AFIRMATIVOS</span>
                                    <span className="text-2xl font-bold text-green-300">{results.affirmative}</span>
                                </div>
                                <div className="flex items-center justify-between p-3 rounded-md bg-red-500/20 border border-red-500/30">
                                    <span className="font-bold text-red-300">NEGATIVOS</span>
                                    <span className="text-2xl font-bold text-red-300">{results.negative}</span>
                                </div>
                                <div className="flex items-center justify-between p-3 rounded-md bg-yellow-500/20 border border-yellow-500/30">
                                    <span className="font-bold text-yellow-300">ABSTENCIONES</span>
                                    <span className="text-2xl font-bold text-yellow-300">{results.abstention}</span>
                                </div>
                            </div>
                        </div>
                        
                        <div>
                             <h3 className="text-lg font-semibold text-slate-200">Mi Voto</h3>
                             {election.status === ElectionStatus.Closed ? (
                                <div className="p-3 mt-2 text-center text-red-300 bg-red-500/20 rounded-lg border border-red-500/30">Votación Cerrada</div>
                             ) : getVoterStatus(currentUser!) === 'AUSENTE' ? (
                                <div className="p-3 mt-2 text-center text-slate-400 bg-slate-700 rounded-lg border border-slate-600">Has sido marcado como ausente.</div>
                             ) : (
                                <div className="mt-2 space-y-2">
                                    {[VoteChoice.Affirmative, VoteChoice.Negative, VoteChoice.Abstention].map(choice => (
                                        <button key={choice} onClick={() => handleVote(choice)} className={`w-full px-4 py-3 font-bold text-white transition-all rounded-md flex items-center justify-center
                                            ${choice === VoteChoice.Affirmative ? 'bg-accent-green hover:bg-green-500' : ''}
                                            ${choice === VoteChoice.Negative ? 'bg-accent-red hover:bg-rose-500' : ''}
                                            ${choice === VoteChoice.Abstention ? 'bg-accent-amber hover:bg-amber-500 text-slate-900' : ''}
                                            ${userVote === choice ? 'ring-4 ring-offset-2 ring-offset-slate-800 ring-white' : ''}`}>
                                            {userVote === choice && <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>}
                                            {choice}
                                        </button>
                                    ))}
                                </div>
                             )}
                        </div>
                        
                        <div className="mt-6">
                            <div className="border-b border-slate-700">
                                <nav className="flex -mb-px space-x-4">
                                    <button onClick={() => setAdminTab('pending')} className={`px-1 py-2 text-sm font-medium border-b-2 ${adminTab === 'pending' ? 'border-accent-green text-accent-green' : 'border-transparent text-slate-400 hover:text-slate-200'}`}>
                                        Pendientes ({pendingVoters.length})
                                    </button>
                                    {isAdmin && (
                                        <button onClick={() => setAdminTab('absent')} className={`px-1 py-2 text-sm font-medium border-b-2 ${adminTab === 'absent' ? 'border-accent-green text-accent-green' : 'border-transparent text-slate-400 hover:text-slate-200'}`}>
                                            Ausentes
                                        </button>
                                    )}
                                </nav>
                            </div>
                            <div className="mt-2 h-48 overflow-y-auto">
                                {adminTab === 'pending' ? (
                                    <ul className="space-y-1">
                                        {pendingVoters.map(user => <li key={user.id} className="p-1 text-sm text-slate-400">{user.nombreCompleto}</li>)}
                                        {pendingVoters.length === 0 && <p className="p-2 text-sm text-slate-500">Todos los presentes han votado.</p>}
                                    </ul>
                                ) : (
                                    <ul className="space-y-1">
                                       {eligibleVoters.map(user => (
                                           <li key={user.id} className="flex items-center justify-between p-1 text-sm text-slate-400">
                                               <span>{user.nombreCompleto}</span>
                                               <label className="flex items-center cursor-pointer">
                                                   <span className="mr-2 text-xs">Ausente:</span>
                                                   <input type="checkbox" checked={election.absentUserIds?.includes(user.id)} onChange={() => handleToggleAbsence(user.id)} className="w-4 h-4 rounded bg-slate-600 text-accent-green border-slate-500 focus:ring-accent-green" disabled={election.status === ElectionStatus.Closed} />
                                               </label>
                                           </li>
                                       ))}
                                    </ul>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ElectionView;