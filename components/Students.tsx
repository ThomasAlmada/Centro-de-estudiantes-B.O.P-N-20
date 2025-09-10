import React, { useState, useMemo, useEffect } from 'react';
import dataService from '../services/dataService';
import { User, Role } from '../types';

const ITEMS_PER_PAGE = 10;

const Students: React.FC = () => {
    const [allUsers, setAllUsers] = useState<User[]>([]);
    const [filters, setFilters] = useState({ curso: '', turno: '', modalidad: '' });
    const [currentPage, setCurrentPage] = useState(1);

    useEffect(() => {
        setAllUsers(dataService.getUsers());
    }, []);

    const handleFilterChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFilters(prev => ({ ...prev, [name]: value }));
        setCurrentPage(1); // Reset to first page on filter change
    };

    const filteredUsers = useMemo(() => {
        return allUsers.filter(user => {
            return (filters.curso ? user.curso === filters.curso : true) &&
                   (filters.turno ? user.turno === filters.turno : true) &&
                   (filters.modalidad ? user.modalidad === filters.modalidad : true);
        });
    }, [filters, allUsers]);
    
    const totalPages = Math.ceil(filteredUsers.length / ITEMS_PER_PAGE);
    const paginatedUsers = filteredUsers.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);
    
    const uniqueCourses = [...new Set(allUsers.map(u => u.curso).filter(c => c !== 'N/A'))].sort();
    const uniqueTurnos = [...new Set(allUsers.map(u => u.turno))];
    const uniqueModalidades = [...new Set(allUsers.map(u => u.modalidad).filter(m => m !== 'N/A'))];

    return (
        <div>
            <h1 className="text-3xl font-bold text-slate-800">Base de Datos de Estudiantes</h1>
            <p className="mt-1 text-slate-600">Visualiza y filtra todos los estudiantes registrados en el sistema.</p>

            <div className="p-4 my-6 bg-white rounded-lg shadow-md">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                    <div>
                        <label htmlFor="curso" className="block text-sm font-medium text-slate-700">Filtrar por Curso</label>
                        <select id="curso" name="curso" onChange={handleFilterChange} value={filters.curso} className="block w-full p-2 mt-1 border-slate-300 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500">
                            <option value="">Todos</option>
                            {uniqueCourses.map(c => <option key={c} value={c}>{c}</option>)}
                        </select>
                    </div>
                    <div>
                        <label htmlFor="turno" className="block text-sm font-medium text-slate-700">Filtrar por Turno</label>
                        <select id="turno" name="turno" onChange={handleFilterChange} value={filters.turno} className="block w-full p-2 mt-1 border-slate-300 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500">
                            <option value="">Todos</option>
                            {uniqueTurnos.map(t => <option key={t} value={t}>{t}</option>)}
                        </select>
                    </div>
                    <div>
                        <label htmlFor="modalidad" className="block text-sm font-medium text-slate-700">Filtrar por Modalidad</label>
                        <select id="modalidad" name="modalidad" onChange={handleFilterChange} value={filters.modalidad} className="block w-full p-2 mt-1 border-slate-300 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500">
                            <option value="">Todos</option>
                             {uniqueModalidades.map(m => <option key={m} value={m}>{m}</option>)}
                        </select>
                    </div>
                </div>
            </div>

            <div className="overflow-x-auto bg-white rounded-lg shadow-md">
                <table className="min-w-full divide-y divide-slate-200">
                    <thead className="bg-slate-50">
                        <tr>
                            <th className="px-6 py-3 text-xs font-medium tracking-wider text-left text-slate-500 uppercase">Nombre Completo</th>
                            <th className="px-6 py-3 text-xs font-medium tracking-wider text-left text-slate-500 uppercase">DNI</th>
                            <th className="px-6 py-3 text-xs font-medium tracking-wider text-left text-slate-500 uppercase">Curso</th>
                            <th className="px-6 py-3 text-xs font-medium tracking-wider text-left text-slate-500 uppercase">Rol</th>
                            <th className="px-6 py-3 text-xs font-medium tracking-wider text-left text-slate-500 uppercase">Asistencias</th>
                            <th className="px-6 py-3 text-xs font-medium tracking-wider text-left text-slate-500 uppercase">Email</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-slate-200">
                        {paginatedUsers.map((user) => (
                            <tr key={user.id} className="transition-colors duration-200 hover:bg-slate-50">
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="text-sm font-medium text-slate-900">{user.nombreCompleto}</div>
                                </td>
                                <td className="px-6 py-4 text-sm text-slate-500 whitespace-nowrap">{user.dni}</td>
                                <td className="px-6 py-4 text-sm text-slate-500 whitespace-nowrap">{user.curso}</td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${user.role === Role.Delegado ? 'bg-green-100 text-green-800' : 'bg-slate-100 text-slate-800'}`}>
                                        {user.role}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-sm text-slate-500 whitespace-nowrap">{user.asistencias?.length || 0}</td>
                                <td className="px-6 py-4 text-sm text-slate-500 whitespace-nowrap">{user.email}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            
            <div className="flex items-center justify-between px-4 py-3 bg-white border-t border-slate-200 sm:px-6 rounded-b-lg shadow-md">
                <div className="flex justify-between flex-1 sm:hidden">
                     <button onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1} className="relative inline-flex items-center px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-md hover:bg-slate-50 disabled:opacity-50"> Anterior </button>
                     <button onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages} className="relative inline-flex items-center px-4 py-2 ml-3 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-md hover:bg-slate-50 disabled:opacity-50"> Siguiente </button>
                </div>
                <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
                    <div>
                        <p className="text-sm text-slate-700">
                            Mostrando <span className="font-medium">{(currentPage - 1) * ITEMS_PER_PAGE + 1}</span> a <span className="font-medium">{Math.min(currentPage * ITEMS_PER_PAGE, filteredUsers.length)}</span> de <span className="font-medium">{filteredUsers.length}</span> resultados
                        </p>
                    </div>
                    <div>
                        <nav className="relative z-0 inline-flex -space-x-px rounded-md shadow-sm" aria-label="Pagination">
                             <button onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1} className="relative inline-flex items-center px-2 py-2 text-sm font-medium text-slate-500 bg-white border border-slate-300 rounded-l-md hover:bg-slate-50 disabled:opacity-50">
                                <span className="sr-only">Anterior</span>
                                <svg className="w-5 h-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                            </button>
                             <button onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages} className="relative inline-flex items-center px-2 py-2 text-sm font-medium text-slate-500 bg-white border border-slate-300 rounded-r-md hover:bg-slate-50 disabled:opacity-50">
                                <span className="sr-only">Siguiente</span>
                                <svg className="w-5 h-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" /></svg>
                            </button>
                        </nav>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Students;