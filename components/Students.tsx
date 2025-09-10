import React, { useState, useMemo, useEffect } from 'react';
import dataService from '../services/dataService';
import { User, Role } from '../types';

const ITEMS_PER_PAGE = 10;

const Students: React.FC = () => {
    const [allUsers, setAllUsers] = useState<User[]>([]);
    const [filters, setFilters] = useState({ curso: '', turno: '', modalidad: '' });
    const [searchTerm, setSearchTerm] = useState('');
    const [currentPage, setCurrentPage] = useState(1);

    useEffect(() => {
        setAllUsers(dataService.getUsers());
    }, []);

    const handleFilterChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFilters(prev => ({ ...prev, [name]: value }));
        setCurrentPage(1);
    };

    const filteredUsers = useMemo(() => {
        return allUsers.filter(user => {
            const searchMatch = searchTerm.length > 0 
                ? user.nombreCompleto.toLowerCase().includes(searchTerm.toLowerCase()) || user.dni.includes(searchTerm)
                : true;
            const filterMatch = (filters.curso ? user.curso === filters.curso : true) &&
                   (filters.turno ? user.turno === filters.turno : true) &&
                   (filters.modalidad ? user.modalidad === filters.modalidad : true);
            return searchMatch && filterMatch;
        });
    }, [filters, allUsers, searchTerm]);
    
    const totalPages = Math.ceil(filteredUsers.length / ITEMS_PER_PAGE);
    const paginatedUsers = filteredUsers.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);
    
    const uniqueCourses = [...new Set(allUsers.map(u => u.curso).filter(c => c !== 'N/A'))].sort();
    const uniqueTurnos = [...new Set(allUsers.map(u => u.turno))];
    const uniqueModalidades = [...new Set(allUsers.map(u => u.modalidad).filter(m => m !== 'N/A'))];
    
    const getRoleClass = (role: Role) => {
        const roleClasses: Record<Role, string> = {
            [Role.Presidente]: 'bg-yellow-500/20 text-yellow-300 border border-yellow-500/30',
            [Role.Vicepresidente]: 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30',
            [Role.SecretarioGeneral]: 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30',
            [Role.Delegado]: 'bg-green-500/20 text-green-300 border border-green-500/30',
            [Role.Estudiante]: 'bg-slate-500/20 text-slate-300 border border-slate-500/30',
            [Role.ProfesorAsesor]: 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30',
            [Role.Tesorero]: 'bg-lime-500/20 text-lime-300 border border-lime-500/30',
            [Role.SecretarioPrensa]: 'bg-blue-500/20 text-blue-300 border border-blue-500/30',
            [Role.SecretarioCultura]: 'bg-purple-500/20 text-purple-300 border border-purple-500/30',
            [Role.SecretarioDeportes]: 'bg-orange-500/20 text-orange-300 border border-orange-500/30',
            [Role.Suplente]: 'bg-slate-500/20 text-slate-400 border border-slate-500/30',
            [Role.PrimerReemplazo]: 'bg-pink-500/20 text-pink-300 border border-pink-500/30',
            [Role.SegundoReemplazo]: 'bg-pink-500/20 text-pink-400 border border-pink-500/30',
            [Role.PrimerVocal]: 'bg-teal-500/20 text-teal-300 border border-teal-500/30',
            [Role.SegundoVocal]: 'bg-teal-500/20 text-teal-400 border border-teal-500/30',
            [Role.Vocal]: 'bg-teal-500/20 text-teal-400 border border-teal-500/30',
        };
        return roleClasses[role] || 'bg-slate-500/20 text-slate-300 border border-slate-500/30';
    }


    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold text-slate-100">Base de Datos de Estudiantes</h1>
                <p className="mt-1 text-slate-400">Visualiza y filtra todos los estudiantes registrados en el sistema.</p>
            </div>

            <div className="p-4 bg-slate-800 rounded-lg ring-1 ring-white/10">
                 <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
                    <div className="md:col-span-4">
                        <label htmlFor="search" className="sr-only">Buscar</label>
                        <input 
                            type="text"
                            id="search"
                            value={searchTerm}
                            onChange={e => setSearchTerm(e.target.value)}
                            placeholder="Buscar por nombre o DNI..."
                            className="block w-full p-2 bg-slate-700 text-slate-200 border border-slate-600 rounded-md shadow-sm focus:ring-accent-green focus:border-accent-green"
                        />
                    </div>
                    <div>
                        <label htmlFor="curso" className="block text-sm font-medium text-slate-400">Curso</label>
                        <select id="curso" name="curso" onChange={handleFilterChange} value={filters.curso} className="block w-full p-2 mt-1 bg-slate-700 text-slate-200 border border-slate-600 rounded-md shadow-sm focus:ring-accent-green focus:border-accent-green">
                            <option value="">Todos</option>
                            {uniqueCourses.map(c => <option key={c} value={c}>{c}</option>)}
                        </select>
                    </div>
                    <div>
                        <label htmlFor="turno" className="block text-sm font-medium text-slate-400">Turno</label>
                        <select id="turno" name="turno" onChange={handleFilterChange} value={filters.turno} className="block w-full p-2 mt-1 bg-slate-700 text-slate-200 border border-slate-600 rounded-md shadow-sm focus:ring-accent-green focus:border-accent-green">
                            <option value="">Todos</option>
                            {uniqueTurnos.map(t => <option key={t} value={t}>{t}</option>)}
                        </select>
                    </div>
                    <div>
                        <label htmlFor="modalidad" className="block text-sm font-medium text-slate-400">Modalidad</label>
                        <select id="modalidad" name="modalidad" onChange={handleFilterChange} value={filters.modalidad} className="block w-full p-2 mt-1 bg-slate-700 text-slate-200 border border-slate-600 rounded-md shadow-sm focus:ring-accent-green focus:border-accent-green">
                            <option value="">Todos</option>
                             {uniqueModalidades.map(m => <option key={m} value={m}>{m}</option>)}
                        </select>
                    </div>
                </div>
            </div>

            <div className="overflow-x-auto bg-slate-800 rounded-lg ring-1 ring-white/10">
                <table className="min-w-full divide-y divide-slate-700">
                    <thead className="bg-slate-800">
                        <tr>
                            <th className="px-6 py-3 text-xs font-medium tracking-wider text-left text-slate-400 uppercase">Nombre Completo</th>
                            <th className="px-6 py-3 text-xs font-medium tracking-wider text-left text-slate-400 uppercase">DNI</th>
                            <th className="px-6 py-3 text-xs font-medium tracking-wider text-left text-slate-400 uppercase">Curso</th>
                            <th className="px-6 py-3 text-xs font-medium tracking-wider text-left text-slate-400 uppercase">Rol</th>
                            <th className="px-6 py-3 text-xs font-medium tracking-wider text-left text-slate-400 uppercase">Asistencias</th>
                            <th className="px-6 py-3 text-xs font-medium tracking-wider text-left text-slate-400 uppercase">Email</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-700">
                        {paginatedUsers.length > 0 ? paginatedUsers.map((user) => (
                            <tr key={user.id} className="transition-colors duration-200 hover:bg-slate-700/50">
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="text-sm font-medium text-slate-200">{user.nombreCompleto}</div>
                                </td>
                                <td className="px-6 py-4 text-sm text-slate-400 whitespace-nowrap">{user.dni}</td>
                                <td className="px-6 py-4 text-sm text-slate-400 whitespace-nowrap">{user.curso}</td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getRoleClass(user.role)}`}>
                                        {user.role}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-sm text-slate-400 whitespace-nowrap text-center">{user.asistencias?.length || 0}</td>
                                <td className="px-6 py-4 text-sm text-slate-400 whitespace-nowrap">{user.email}</td>
                            </tr>
                        )) : (
                           <tr>
                               <td colSpan={6} className="px-6 py-12 text-center text-slate-400">
                                   No se encontraron estudiantes que coincidan con la búsqueda o filtros.
                               </td>
                           </tr>
                        )}
                    </tbody>
                </table>
            </div>
            
            {totalPages > 1 && (
                <div className="flex items-center justify-between px-4 py-3 bg-slate-800 border-t border-slate-700 sm:px-6 rounded-b-lg ring-1 ring-white/10">
                     <div className="flex items-center justify-between w-full">
                        <div>
                            <p className="text-sm text-slate-400">
                                Mostrando <span className="font-medium text-slate-200">{(currentPage - 1) * ITEMS_PER_PAGE + 1}</span> a <span className="font-medium text-slate-200">{Math.min(currentPage * ITEMS_PER_PAGE, filteredUsers.length)}</span> de <span className="font-medium text-slate-200">{filteredUsers.length}</span> resultados
                            </p>
                        </div>
                        <nav className="relative z-0 inline-flex -space-x-px rounded-md shadow-sm" aria-label="Pagination">
                                <button onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1} className="relative inline-flex items-center px-2 py-2 text-sm font-medium text-slate-400 bg-slate-800 border border-slate-600 rounded-l-md hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed">
                                <span className="sr-only">Anterior</span>
                                <svg className="w-5 h-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                            </button>
                                <button onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages} className="relative inline-flex items-center px-2 py-2 text-sm font-medium text-slate-400 bg-slate-800 border border-slate-600 rounded-r-md hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed">
                                <span className="sr-only">Siguiente</span>
                                <svg className="w-5 h-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" /></svg>
                            </button>
                        </nav>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Students;