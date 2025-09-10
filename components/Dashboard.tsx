import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import dataService from '../services/dataService';
import { View, Role, User, NewsArticle } from '../types';

interface DashboardProps {
    setView: (view: View) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ setView }) => {
    const { currentUser } = useAuth();
    const [users, setUsers] = useState<User[]>([]);
    const [news, setNews] = useState<NewsArticle[]>([]);

    useEffect(() => {
        setUsers(dataService.getUsers());
        setNews(dataService.getNews());
    }, []);
    
    const stats = [
        { name: 'Total de Estudiantes', value: users.length, icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a3.002 3.002 0 013.413-2.143m-3.413 2.143c-.418 1.105.08 2.36.953 3.164m-3.413-2.143a3.002 3.002 0 003.413 2.143' },
        { name: 'Noticias Publicadas', value: news.length, icon: 'M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3h2m-4 3H9m-4 4h2m-4 4h2m4-8h2' },
        { name: 'Delegados Activos', value: users.filter(u => u.role === Role.Delegado).length, icon: 'M16 7a4 4 0 11-8-0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z' }
    ];

    const quickLinks = [
        { name: 'Registrar Asistencia', view: 'attendance' as View, icon: 'M17 3h-2a2 2 0 00-2 2v14a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2zM7 3H5a2 2 0 00-2 2v14a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2z' },
        { name: 'Ver Alumnos', view: 'students' as View, icon: 'M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M15 21v-1a6 6 0 00-1-3.729' },
        { name: 'Publicar Noticia', view: 'news' as View, icon: 'M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z' },
        { name: 'Votaciones', view: 'elections' as View, icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z' }
    ];

    return (
        <div>
            <h1 className="text-3xl font-bold text-slate-800">Bienvenido, {currentUser?.nombreCompleto}</h1>
            <p className="mt-1 text-slate-600">Resumen del sistema del Centro de Estudiantes.</p>

            <div className="grid grid-cols-1 gap-6 mt-6 sm:grid-cols-2 lg:grid-cols-3">
                {stats.map((item, index) => (
                    <div key={index} className="p-6 bg-white rounded-lg shadow-md transition-shadow duration-300 hover:shadow-xl">
                        <div className="flex items-start justify-between">
                            <div className="flex flex-col">
                                <span className="text-sm font-medium text-slate-500">{item.name}</span>
                                <span className="text-3xl font-bold text-slate-900">{item.value}</span>
                            </div>
                            <div className="p-3 text-white bg-primary-500 rounded-full">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={item.icon}></path></svg>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-8">
                <h2 className="text-xl font-semibold text-slate-800">Accesos Rápidos</h2>
                <div className="grid grid-cols-2 gap-4 mt-4 md:grid-cols-4">
                    {quickLinks.map((link, index) => (
                        <button key={index} onClick={() => setView(link.view)} className="flex flex-col items-center justify-center p-6 text-slate-700 bg-white rounded-lg shadow-md hover:bg-slate-50 hover:text-primary-600 transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                             <svg className="w-8 h-8 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={link.icon}></path></svg>
                            <span className="font-medium text-center">{link.name}</span>
                        </button>
                    ))}
                </div>
            </div>

             <div className="mt-8">
                <h2 className="text-xl font-semibold text-slate-800">Últimas Noticias</h2>
                <div className="mt-4 space-y-4">
                    {news.slice(0, 3).map(article => (
                        <div key={article.id} className="p-4 bg-white rounded-lg shadow-md">
                            <div className="flex items-center justify-between">
                                <h3 className="font-semibold text-slate-800">{article.title}</h3>
                                <span className="text-xs text-slate-500">{new Date(article.date).toLocaleDateString()}</span>
                            </div>
                            <p className="mt-2 text-sm text-slate-600">{article.content}</p>
                        </div>
                    ))}
                </div>
            </div>

        </div>
    );
};

export default Dashboard;