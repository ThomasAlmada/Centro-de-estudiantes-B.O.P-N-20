import React, { useState, useEffect } from 'react';
import dataService from '../services/dataService';
import { useAuth } from '../context/AuthContext';
import { ADMIN_ROLES } from '../constants';
import { Document } from '../types';
import { useToast } from '../context/ToastContext';


const Documents: React.FC = () => {
    const { currentUser } = useAuth();
    const { addToast } = useToast();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newDocument, setNewDocument] = useState({ name: '', category: 'Formularios' as const });
    const [documents, setDocuments] = useState<Document[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    
    useEffect(() => {
        setDocuments(dataService.getDocuments());
    }, []);

    const canUpload = currentUser && ADMIN_ROLES.includes(currentUser.role);

    const handleUpload = (e: React.FormEvent) => {
        e.preventDefault();
        if(!newDocument.name.trim()) {
            addToast('El nombre del documento no puede estar vacío.', 'error');
            return;
        }
        setIsLoading(true);

        setTimeout(() => { // Simulate API call
            const newEntry: Document = {
                id: Date.now(),
                name: newDocument.name,
                category: newDocument.category,
                url: `/docs/${newDocument.name.toLowerCase().replace(/\s/g, '_')}.pdf` // Dummy URL
            };
            dataService.addDocument(newEntry);
            setDocuments(dataService.getDocuments());
            setIsModalOpen(false);
            setNewDocument({ name: '', category: 'Formularios' });
            addToast('¡Documento subido con éxito!', 'success');
            setIsLoading(false);
        }, 500);
    };

    const categoryIcons: { [key: string]: string } = {
        Asamblea: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a3.002 3.002 0 013.413-2.143m-3.413 2.143c-.418 1.105.08 2.36.953 3.164m-3.413-2.143a3.002 3.002 0 003.413 2.143',
        Reglamentos: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4',
        Formularios: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z',
        Compromisos: 'M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z'
    };
    
    const allCategories = Object.keys(categoryIcons);

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-slate-100">Documentos Oficiales</h1>
                    <p className="mt-1 text-slate-400">Consulta y descarga actas, resoluciones, formularios y estatutos.</p>
                </div>
                {canUpload && (
                    <button onClick={() => setIsModalOpen(true)} className="px-4 py-2 font-medium text-white transition-transform duration-200 rounded-md shadow-sm bg-accent-green hover:bg-green-500 active:scale-95">
                        Subir Documento
                    </button>
                )}
            </div>

            <div className="space-y-8">
                {allCategories.map(category => {
                    const filteredDocs = documents.filter(doc => doc.category === category);
                    return (
                        <div key={category}>
                            <h2 className="text-xl font-semibold text-slate-200">{category}</h2>
                            {filteredDocs.length > 0 ? (
                                <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {filteredDocs.map(doc => (
                                        <a href={doc.url} download key={doc.id} className="group flex items-center justify-between p-4 bg-slate-800 rounded-lg ring-1 ring-white/10 transition-all duration-300 hover:ring-accent-green hover:-translate-y-1">
                                            <div className="flex items-center">
                                                <div className="p-2 mr-4 text-accent-green bg-accent-green/20 rounded-full">
                                                   <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={categoryIcons[doc.category]}></path></svg>
                                                </div>
                                                <span className="font-medium text-slate-300">{doc.name}</span>
                                            </div>
                                            <div className="text-slate-500 group-hover:text-accent-green transition-colors">
                                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
                                            </div>
                                        </a>
                                    ))}
                                </div>
                            ) : (
                                <div className="p-4 mt-2 text-sm text-center bg-slate-800 border border-dashed rounded-lg text-slate-500 border-slate-700">
                                    No hay documentos en esta categoría.
                                </div>
                            )}
                        </div>
                    )
                })}
            </div>
            
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-75 backdrop-blur-sm">
                    <div className="w-full max-w-lg p-6 bg-slate-800 rounded-lg ring-1 ring-white/10">
                        <h2 className="text-2xl font-bold text-slate-100">Subir Nuevo Documento</h2>
                        <form onSubmit={handleUpload} className="mt-4 space-y-4">
                            <div>
                                <label htmlFor="docName" className="block text-sm font-medium text-slate-300">Nombre del Documento</label>
                                <input type="text" id="docName" value={newDocument.name} onChange={e => setNewDocument({...newDocument, name: e.target.value})} className="w-full p-2 mt-1 bg-slate-700 text-slate-200 border rounded-md border-slate-600 focus:ring-accent-green focus:border-accent-green" required />
                            </div>
                            <div>
                                <label htmlFor="docCategory" className="block text-sm font-medium text-slate-300">Categoría</label>
                                <select id="docCategory" value={newDocument.category} onChange={e => setNewDocument({...newDocument, category: e.target.value as any})} className="w-full p-2 mt-1 bg-slate-700 text-slate-200 border rounded-md border-slate-600 focus:ring-accent-green focus:border-accent-green">
                                    <option value="Asamblea">Asamblea</option>
                                    <option value="Reglamentos">Reglamentos</option>
                                    <option value="Formularios">Formularios</option>
                                    <option value="Compromisos">Compromisos</option>
                                </select>
                            </div>
                            <div className="flex justify-end pt-4 space-x-4 border-t border-slate-700">
                                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 font-medium text-slate-200 bg-slate-600 rounded-md hover:bg-slate-500 transition-colors" disabled={isLoading}>Cancelar</button>
                                <button type="submit" className="flex items-center justify-center px-4 py-2 font-medium text-white bg-accent-green rounded-md hover:bg-green-500 transition-colors disabled:bg-green-400/50" disabled={isLoading}>
                                     {isLoading && <svg className="w-5 h-5 mr-2 -ml-1 text-white animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>}
                                     {isLoading ? 'Subiendo...' : 'Subir'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Documents;