import React, { useState, useEffect } from 'react';
import dataService from '../services/dataService';
import { useAuth } from '../context/AuthContext';
import { EDITOR_ROLES } from '../constants';
import { NewsArticle } from '../types';
import { useToast } from '../context/ToastContext';

const News: React.FC = () => {
    const { currentUser } = useAuth();
    const { addToast } = useToast();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newArticle, setNewArticle] = useState({ title: '', content: '', category: 'General' as const });
    const [articles, setArticles] = useState<NewsArticle[]>([]);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        setArticles(dataService.getNews());
    }, []);

    const canPublish = currentUser && EDITOR_ROLES.includes(currentUser.role);

    const handlePublish = (e: React.FormEvent) => {
        e.preventDefault();
        if(!newArticle.title.trim() || !newArticle.content.trim()) {
            addToast('El título y el contenido no pueden estar vacíos.', 'error');
            return;
        }
        setIsLoading(true);

        setTimeout(() => { // Simulate API call
            const newEntry: NewsArticle = {
                id: Date.now(),
                title: newArticle.title,
                content: newArticle.content,
                category: newArticle.category,
                date: new Date(),
                author: currentUser!.nombreCompleto,
            };
            dataService.addNews(newEntry);
            setArticles(dataService.getNews());
            setIsModalOpen(false);
            setNewArticle({ title: '', content: '', category: 'General' });
            addToast('¡Noticia publicada con éxito!', 'success');
            setIsLoading(false);
        }, 500);
    };

    const getCategoryClass = (category: string) => {
        switch (category) {
            case 'Reuniones': return 'bg-blue-100 text-blue-800';
            case 'Decisiones': return 'bg-yellow-100 text-yellow-800';
            case 'Eventos': return 'bg-green-100 text-green-800';
            default: return 'bg-slate-200 text-slate-800';
        }
    };
    
    const categoryIcons: { [key: string]: string } = {
        Reuniones: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z',
        Decisiones: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z',
        Eventos: 'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z',
        General: 'M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z'
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Noticias y Comunicados</h1>
                    <p className="mt-1 text-slate-500">Mantente informado sobre las últimas novedades del Centro de Estudiantes.</p>
                </div>
                {canPublish && (
                    <button onClick={() => setIsModalOpen(true)} className="px-5 py-2.5 text-sm font-semibold text-white transition-all duration-200 rounded-lg shadow-md shadow-sky-500/30 bg-sky-600 hover:bg-sky-700 hover:-translate-y-px active:scale-95">
                        Publicar Noticia
                    </button>
                )}
            </div>
            
            {articles.length > 0 ? (
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {articles.map(article => (
                        <div key={article.id} className="flex flex-col bg-white/60 backdrop-blur-xl border border-white rounded-2xl shadow-lg transition-transform duration-300 hover:-translate-y-1 hover:shadow-sky-500/20">
                            <div className="flex-1 p-6">
                               <div className="flex items-center">
                                   <div className={`p-2 mr-3 rounded-full bg-sky-100 text-sky-600`}>
                                       <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={categoryIcons[article.category]}></path></svg>
                                   </div>
                                    <span className={`px-3 py-1 text-xs font-semibold rounded-full ${getCategoryClass(article.category)}`}>
                                        {article.category}
                                    </span>
                                </div>
                                <h3 className="mt-4 text-xl font-semibold text-slate-900">{article.title}</h3>
                                <p className="mt-3 text-base text-slate-600">{article.content}</p>
                            </div>
                            <div className="p-6 pt-4 mt-auto border-t border-slate-900/10">
                               <div className="flex items-center text-sm text-slate-500">
                                   <span>Por {article.author}</span>
                                   <span className="mx-2">&bull;</span>
                                   <span>{new Date(article.date).toLocaleDateString()}</span>
                               </div>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="flex flex-col items-center justify-center p-12 mt-6 text-center bg-white/60 backdrop-blur-xl border border-white rounded-2xl shadow-lg">
                     <svg className="w-16 h-16 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3h2m-4 3H9m-4 4h2m-4 4h2m4-8h2"></path></svg>
                     <h3 className="mt-4 text-xl font-semibold text-slate-700">No hay noticias todavía</h3>
                     <p className="mt-1 text-slate-500">Cuando se publique algo nuevo, aparecerá aquí.</p>
                </div>
            )}
            
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm">
                    <div className="w-full max-w-lg p-6 bg-slate-50 rounded-2xl shadow-xl border border-slate-200">
                        <h2 className="text-2xl font-bold text-slate-900">Publicar Nueva Noticia</h2>
                        <form onSubmit={handlePublish} className="mt-4 space-y-4">
                            <div>
                                <label htmlFor="title" className="block text-sm font-medium text-slate-700">Título</label>
                                <input type="text" id="title" value={newArticle.title} onChange={e => setNewArticle({...newArticle, title: e.target.value})} className="w-full p-2 mt-1 text-slate-900 border rounded-lg border-slate-300 focus:ring-2 focus:ring-sky-500 focus:border-transparent" required />
                            </div>
                            <div>
                                <label htmlFor="content" className="block text-sm font-medium text-slate-700">Contenido</label>
                                <textarea id="content" value={newArticle.content} onChange={e => setNewArticle({...newArticle, content: e.target.value})} rows={4} className="w-full p-2 mt-1 text-slate-900 border rounded-lg border-slate-300 focus:ring-2 focus:ring-sky-500 focus:border-transparent" required />
                            </div>
                            <div>
                                <label htmlFor="category" className="block text-sm font-medium text-slate-700">Categoría</label>
                                <select id="category" value={newArticle.category} onChange={e => setNewArticle({...newArticle, category: e.target.value as any})} className="w-full p-2 mt-1 text-slate-900 border rounded-lg border-slate-300 focus:ring-2 focus:ring-sky-500 focus:border-transparent">
                                    <option value="General">General</option>
                                    <option value="Reuniones">Reuniones</option>
                                    <option value="Decisiones">Decisiones</option>
                                    <option value="Eventos">Eventos</option>
                                </select>
                            </div>
                            <div className="flex justify-end pt-4 space-x-4 border-t border-slate-200">
                                <button type="button" onClick={() => setIsModalOpen(false)} className="px-5 py-2.5 text-sm font-semibold text-slate-700 bg-white rounded-lg hover:bg-slate-50 border border-slate-300 transition-colors active:scale-95" disabled={isLoading}>Cancelar</button>
                                <button type="submit" className="flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white transition-all duration-200 rounded-lg shadow-md shadow-sky-500/30 bg-sky-600 hover:bg-sky-700 hover:-translate-y-px active:scale-95 disabled:bg-sky-400" disabled={isLoading}>
                                    {isLoading && <svg className="w-5 h-5 mr-2 -ml-1 text-white animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>}
                                    {isLoading ? 'Publicando...' : 'Publicar'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default News;
