import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import dataService from '../services/dataService';
import { View, Role, User, NewsArticle, Document, Election, ElectionStatus } from '../types';

interface DashboardProps {
    setView: (view: View) => void;
}

const StatCard: React.FC<{ name: string, value: string | number, icon: string }> = ({ name, value, icon }) => (
    <div className="p-6 bg-white/60 backdrop-blur-xl border border-white rounded-2xl shadow-lg transition-transform duration-300 hover:-translate-y-1 hover:shadow-sky-500/20">
        <div className="flex items-start justify-between">
            <div className="flex flex-col">
                <span className="text-sm font-medium text-slate-500">{name}</span>
                <span className="text-3xl font-bold text-slate-900">{value}</span>
            </div>
            <div className="p-3 text-white bg-gradient-to-br from-sky-500 to-cyan-400 rounded-full shadow-lg shadow-sky-500/30">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={icon}></path></svg>
            </div>
        </div>
    </div>
);

const Dashboard: React.FC<DashboardProps> = ({ setView }) => {
    const { currentUser } = useAuth();
    const [stats, setStats] = useState({ users: 0, news: 0, delegates: 0 });
    const [recentActivity, setRecentActivity] = useState<(NewsArticle | Document)[]>([]);
    const [activeElections, setActiveElections] = useState<Election[]>([]);

    useEffect(() => {
        const users = dataService.getUsers();
        const news = dataService.getNews();
        setStats({
            users: users.length,
            news: news.length,
            delegates: users.filter(u => u.role === Role.Delegado).length
        });
        setRecentActivity(dataService.getRecentActivity() as any);
        setActiveElections(dataService.getElections().filter(e => e.status === ElectionStatus.Active));
    }, []);
    
    const statItems = [
        { name: 'Total de Estudiantes', value: stats.users, icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a3.002 3.002 0 013.413-2.143m-3.413 2.143c-.418 1.105.08 2.36.953 3.164m-3.413-2.143a3.002 3.002 0 003.413 2.143' },
        { name: 'Noticias Publicadas', value: stats.news, icon: 'M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3h2m-4 3H9m-4 4h2m-4 4h2m4-8h2' },
        { name: 'Delegados Activos', value: stats.delegates, icon: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z' }
    ];

    const quickLinks = [
        { name: 'Asistencia', view: 'attendance' as View, icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z' },
        { name: 'Alumnos', view: 'students' as View, icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a3.002 3.002 0 013.413-2.143m-3.413 2.143c-.418 1.105.08 2.36.953 3.164m-3.413-2.143a3.002 3.002 0 003.413 2.143' },
        { name: 'Publicar Noticia', view: 'news' as View, icon: 'M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z' },
        { name: 'Votaciones', view: 'elections' as View, icon: 'M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z' }
    ];

    const activityIcon = (item: any) => 'title' in item ? 
        'M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3h2m-4 3H9m-4 4h2m-4 4h2m4-8h2' :
        'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z';

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Bienvenido, {currentUser?.nombreCompleto}</h1>
                <p className="mt-1 text-slate-500">Resumen del sistema del Centro de Estudiantes.</p>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {statItems.map((item, index) => (
                    <StatCard key={index} name={item.name} value={item.value} icon={item.icon} />
                ))}
            </div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
                <div className="lg:col-span-2 space-y-8">
                    <div className="p-6 bg-white/60 backdrop-blur-xl border border-white rounded-2xl shadow-lg">
                        <h2 className="text-xl font-semibold text-slate-800">Acciones Rápidas</h2>
                        <div className="grid grid-cols-2 gap-4 mt-4 md:grid-cols-4">
                            {quickLinks.map((link, index) => (
                                <button key={index} onClick={() => setView(link.view)} className="flex flex-col items-center justify-center p-4 text-slate-600 bg-white/80 rounded-xl shadow-md transition-all duration-300 hover:bg-white hover:text-sky-600 hover:-translate-y-1 hover:shadow-lg hover:shadow-sky-500/20">
                                    <svg className="w-8 h-8 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={link.icon}></path></svg>
                                    <span className="font-semibold text-center text-sm">{link.name}</span>
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="p-6 bg-white/60 backdrop-blur-xl border border-white rounded-2xl shadow-lg">
                        <h2 className="text-xl font-semibold text-slate-800">Votaciones en Curso</h2>
                        <div className="mt-4 space-y-4">
                            {activeElections.length > 0 ? activeElections.map(election => {
                                const totalVoters = dataService.getUsers().filter(u => u.role !== Role.Estudiante && u.role !== Role.ProfesorAsesor).length;
                                const votersPresent = totalVoters - (election.absentUserIds?.length || 0);
                                const votesCast = election.votes.length;
                                const progress = votersPresent > 0 ? (votesCast / votersPresent) * 100 : 0;
                                return (
                                <div key={election.id} className="p-4 bg-white/80 rounded-lg shadow-inner">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <p className="text-sm font-semibold text-slate-800 truncate max-w-xs">{election.ordenDelDia}</p>
                                            <div className="flex justify-between items-center text-xs text-slate-500 mt-2">
                                                <span>Participación: {votesCast}/{votersPresent}</span>
                                            </div>
                                            <div className="w-full bg-slate-200 rounded-full h-1.5 mt-1">
                                                <div className="bg-sky-500 h-1.5 rounded-full" style={{ width: `${progress}%` }}></div>
                                            </div>
                                        </div>
                                        <button onClick={() => setView('elections')} className="ml-4 px-4 py-2 text-xs font-semibold text-white transition-all duration-200 rounded-lg shadow-md shadow-sky-500/30 bg-sky-600 hover:bg-sky-700 hover:-translate-y-px active:scale-95">
                                            Votar
                                        </button>
                                    </div>
                                </div>
                            )}) : (
                                <div className="p-6 mt-4 text-center bg-white/70 rounded-lg shadow-inner">
                                    <p className="text-slate-500">No hay votaciones activas.</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                <div className="lg:col-span-1 p-6 bg-white/60 backdrop-blur-xl border border-white rounded-2xl shadow-lg">
                    <h2 className="text-xl font-semibold text-slate-800">Actividad Reciente</h2>
                    <ul className="mt-4 space-y-3">
                        {recentActivity.map((item: any) => (
                            <li key={item.id} className="flex items-center p-3 bg-white/80 rounded-lg shadow-md hover:bg-white transition-colors duration-200">
                                <div className="p-2 mr-3 bg-sky-100 rounded-full text-sky-600">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={activityIcon(item)}></path></svg>
                                </div>
                                <div className="flex-1 overflow-hidden">
                                    <p className="text-sm font-medium text-slate-800 truncate">{'title' in item ? item.title : item.name}</p>
                                    <p className="text-xs text-slate-500">{'author' in item ? `Por ${item.author}` : item.category}</p>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
