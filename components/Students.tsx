import React, { useState, useMemo, useEffect } from 'react';
import dataService from '../services/dataService';
import { User, Role } from '../types';

const ITEMS_PER_PAGE = 10;

interface StudentsProps {
    filters: { curso: string; turno: string; modalidad: string; };
    setFilters: React.Dispatch<React.SetStateAction<{ curso: string; turno: string; modalidad: string; }>>;
    searchTerm: string;
    setSearchTerm: React.Dispatch<React.SetStateAction<string>>;
    currentPage: number;
    setCurrentPage: React.Dispatch<React.SetStateAction<number>>;
}

const Students: React.FC<StudentsProps> = ({ filters, setFilters, searchTerm, setSearchTerm, currentPage, setCurrentPage }) => {
    const [allUsers, setAllUsers] = useState<User[]>([]);

    useEffect(() => {
        setAllUsers(dataService.getUsers());
    }, []);

    const handleFilterChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFilters(prev => ({ ...prev, [name]: value }));
        setCurrentPage(1);
    };
    
    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearchTerm(e.target.value);
        setCurrentPage(1);
    }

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
            [Role.Presidente]: 'bg-yellow-100 text-yellow-800',
            [Role.Vicepresidente]: 'bg-yellow-100 text-yellow-700',
            [Role.SecretarioGeneral]: 'bg-cyan-100 text-cyan-800',
            [Role.Delegado]: 'bg-green-100 text-green-800',
            [Role.Estudiante]: 'bg-slate-200 text-slate-800',
            [Role.ProfesorAsesor]: 'bg-indigo-100 text-indigo-800',
            [Role.Tesorero]: 'bg-lime-100 text-lime-800',
            [Role.SecretarioPrensa]: 'bg-blue-100 text-blue-800',
            [Role.SecretarioCultura]: 'bg-purple-100 text-purple-800',
            [Role.SecretarioDeportes]: 'bg-orange-100 text-orange-800',
            [Role.Suplente]: 'bg-slate-200 text-slate-600',
            [Role.PrimerReemplazo]: 'bg-pink-100 text-pink-800',
            [Role.SegundoReemplazo]: 'bg-pink-100 text-pink-700',
            [Role.PrimerVocal]: 'bg-teal-100 text-teal-800',
            [Role.SegundoVocal]: 'bg-teal-100 text-teal-700',
            [Role.Vocal]: 'bg-teal-100 text-teal-700',
        };
        return roleClasses[role] || 'bg-slate-200 text-slate-800';
    }


    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Base de Datos de Estudiantes</h1>
                <p className="mt-1 text-slate-500">Visualiza y filtra todos los estudiantes registrados en el sistema.</p>
            </div>

            <div className="p-6 bg-white/60 backdrop-blur-xl border border-white rounded-2xl shadow-lg">
                 <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
                    <div className="md:col-span-4">
                        <label htmlFor="search" className="sr-only">Buscar</label>
                        <input 
                            type="text"
                            id="search"
                            value={searchTerm}
                            onChange={handleSearchChange}
                            placeholder="Buscar por nombre o DNI..."
                            className="block w-full p-2 text-slate-900 bg-white/80 border border-slate-300 rounded-lg shadow-sm focus:ring-2 focus:ring-sky-500 focus:border-transparent"
                        />
                    </div>
                    <div>
                        <label htmlFor="curso" className="block text-sm font-medium text-slate-700">Curso</label>
                        <select id="curso" name="curso" onChange={handleFilterChange} value={filters.curso} className="block w-full p-2 mt-1 bg-white/80 text-slate-900 border border-slate-300 rounded-lg shadow-sm focus:ring-2 focus:ring-sky-500 focus:border-transparent">
                            <option value="">Todos</option>
                            {uniqueCourses.map(c => <option key={c} value={c}>{c}</option>)}
                        </select>
                    </div>
                    <div>
                        <label htmlFor="turno" className="block text-sm font-medium text-slate-700">Turno</label>
                        <select id="turno" name="turno" onChange={handleFilterChange} value={filters.turno} className="block w-full p-2 mt-1 bg-white/80 text-slate-900 border border-slate-300 rounded-lg shadow-sm focus:ring-2 focus:ring-sky-500 focus:border-transparent">
                            <option value="">Todos</option>
                            {uniqueTurnos.map(t => <option key={t} value={t}>{t}</option>)}
                        </select>
                    </div>
                    <div>
                        <label htmlFor="modalidad" className="block text-sm font-medium text-slate-700">Modalidad</label>
                        <select id="modalidad" name="modalidad" onChange={handleFilterChange} value={filters.modalidad} className="block w-full p-2 mt-1 bg-white/80 text-slate-900 border border-slate-300 rounded-lg shadow-sm focus:ring-2 focus:ring-sky-500 focus:border-transparent">
                            <option value="">Todos</option>
                             {uniqueModalidades.map(m => <option key={m} value={m}>{m}</option>)}
                        </select>
                    </div>
                </div>
            </div>

            <div className="overflow-x-auto bg-white/60 backdrop-blur-xl border border-white rounded-2xl shadow-lg">
                <table className="min-w-full divide-y divide-slate-200/80">
                    <thead className="bg-slate-50/80">
                        <tr>
                            <th className="px-6 py-3 text-xs font-semibold tracking-wider text-left text-slate-500 uppercase">Nombre Completo</th>
                            <th className="px-6 py-3 text-xs font-semibold tracking-wider text-left text-slate-500 uppercase">DNI</th>
                            <th className="px-6 py-3 text-xs font-semibold tracking-wider text-left text-slate-500 uppercase">Curso</th>
                            <th className="px-6 py-3 text-xs font-semibold tracking-wider text-left text-slate-500 uppercase">Rol</th>
                            <th className="px-6 py-3 text-xs font-semibold tracking-wider text-left text-slate-500 uppercase">Asistencias</th>
                            <th className="px-6 py-3 text-xs font-semibold tracking-wider text-left text-slate-500 uppercase">Email</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white/70 divide-y divide-slate-200/80">
                        {paginatedUsers.length > 0 ? paginatedUsers.map((user) => (
                            <tr key={user.id} className="transition-colors duration-200 hover:bg-slate-100/70">
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="text-sm font-medium text-slate-900">{user.nombreCompleto}</div>
                                </td>
                                <td className="px-6 py-4 text-sm text-slate-500 whitespace-nowrap">{user.dni}</td>
                                <td className="px-6 py-4 text-sm text-slate-500 whitespace-nowrap">{user.curso}</td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getRoleClass(user.role)}`}>
                                        {user.role}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-sm text-slate-500 whitespace-nowrap text-center">{user.asistencias?.length || 0}</td>
                                <td className="px-6 py-4 text-sm text-slate-500 whitespace-nowrap">{user.email}</td>
                            </tr>
                        )) : (
                           <tr>
                               <td colSpan={6} className="px-6 py-12 text-center text-slate-500">
                                   No se encontraron estudiantes que coincidan con la búsqueda o filtros.
                               </td>
                           </tr>
                        )}
                    </tbody>
                </table>
            </div>
            
            {totalPages > 1 && (
                <div className="flex items-center justify-between px-4 py-3 bg-white/60 backdrop-blur-xl border-white border rounded-2xl shadow-lg sm:px-6">
                     <div className="flex items-center justify-between w-full">
                        <div>
                            <p className="text-sm text-slate-700">
                                Mostrando <span className="font-medium text-slate-900">{(currentPage - 1) * ITEMS_PER_PAGE + 1}</span> a <span className="font-medium text-slate-900">{Math.min(currentPage * ITEMS_PER_PAGE, filteredUsers.length)}</span> de <span className="font-medium text-slate-900">{filteredUsers.length}</span> resultados
                            </p>
                        </div>
                        <nav className="relative z-0 inline-flex -space-x-px rounded-md shadow-sm" aria-label="Pagination">
                                <button onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1} className="relative inline-flex items-center px-2 py-2 text-sm font-medium text-slate-500 bg-white border border-slate-300 rounded-l-md hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed">
                                <span className="sr-only">Anterior</span>
                                <svg className="w-5 h-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                            </button>
                                <button onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages} className="relative inline-flex items-center px-2 py-2 text-sm font-medium text-slate-500 bg-white border border-slate-300 rounded-r-md hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed">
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
