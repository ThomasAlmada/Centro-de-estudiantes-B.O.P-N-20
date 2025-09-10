import React, { useState, useEffect, useRef } from 'react';
import dataService from '../services/dataService';
import { User, Role } from '../types';
import { useToast } from '../context/ToastContext';

const KebabMenu: React.FC<{ onEdit: () => void; onDelete: () => void; }> = ({ onEdit, onDelete }) => {
    const [isOpen, setIsOpen] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (ref.current && !ref.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [ref]);

    return (
        <div className="relative" ref={ref}>
            <button onClick={() => setIsOpen(!isOpen)} className="p-2 text-slate-400 rounded-full hover:bg-slate-700 hover:text-white">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 5v.01M12 12v.01M12 19v.01"></path></svg>
            </button>
            {isOpen && (
                <div className="absolute right-0 z-10 w-40 mt-2 origin-top-right bg-slate-700 rounded-md shadow-lg ring-1 ring-black ring-opacity-5">
                    <div className="py-1">
                        <button onClick={() => { onEdit(); setIsOpen(false); }} className="flex items-center w-full px-4 py-2 text-sm text-left text-slate-300 hover:bg-slate-600">
                             <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"></path></svg>
                            Editar
                        </button>
                        <button onClick={() => { onDelete(); setIsOpen(false); }} className="flex items-center w-full px-4 py-2 text-sm text-left text-red-400 hover:bg-slate-600">
                            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                            Eliminar
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};


const UserManagement: React.FC = () => {
    const { addToast } = useToast();
    const [users, setUsers] = useState<User[]>([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingUser, setEditingUser] = useState<User | null>(null);
    const [newUser, setNewUser] = useState<Partial<User>>({ role: Role.Estudiante, turno: 'Mañana' });
    const [isLoading, setIsLoading] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        setUsers(dataService.getUsers());
    }, []);
    
    const filteredUsers = users.filter(user =>
        user.nombreCompleto.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.dni.includes(searchTerm)
    );

    const handleOpenModal = (user: User | null = null) => {
        setEditingUser(user);
        setNewUser(user || { role: Role.Estudiante, turno: 'Mañana', asistencias: [] });
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setEditingUser(null);
        setNewUser({ role: Role.Estudiante, turno: 'Mañana' });
    };

    const handleSaveUser = (e: React.FormEvent) => {
        e.preventDefault();
        
        const requiredFields: (keyof User)[] = ['nombreCompleto', 'dni', 'email', 'curso'];
        for(const field of requiredFields) {
            if(!newUser[field]) {
                addToast(`El campo ${field} es obligatorio`, 'error');
                return;
            }
        }
        
        setIsLoading(true);

        setTimeout(() => { // Simulate API call
            if (editingUser) {
                dataService.updateUser(editingUser.id, newUser);
                addToast('Usuario actualizado con éxito', 'success');
            } else {
                dataService.addUser(newUser);
                addToast('Usuario creado con éxito', 'success');
            }
            setUsers(dataService.getUsers());
            handleCloseModal();
            setIsLoading(false);
        }, 500);
    };

    const handleDeleteUser = (userId: number) => {
        if (window.confirm('¿Estás seguro de que quieres eliminar a este usuario? Esta acción no se puede deshacer.')) {
            dataService.deleteUser(userId);
            setUsers(dataService.getUsers());
            addToast('Usuario eliminado con éxito', 'success');
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-slate-100">Gestionar Usuarios</h1>
                    <p className="mt-1 text-slate-400">Crear, editar y eliminar usuarios del sistema.</p>
                </div>
                <button onClick={() => handleOpenModal()} className="px-4 py-2 font-medium text-white rounded-md shadow-sm bg-accent-green hover:bg-green-500 transition-transform active:scale-95 duration-200">
                    Crear Usuario
                </button>
            </div>
            
             <div className="mt-4">
                <input
                    type="text"
                    placeholder="Buscar por nombre o DNI..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full max-w-sm p-2 bg-slate-700 text-slate-200 border border-slate-600 rounded-md shadow-sm focus:ring-accent-green focus:border-accent-green"
                />
            </div>

            <div className="mt-6 overflow-x-auto bg-slate-800 rounded-lg ring-1 ring-white/10">
                <table className="min-w-full divide-y divide-slate-700">
                    <thead className="bg-slate-800">
                        <tr>
                            <th className="px-6 py-3 text-xs font-medium tracking-wider text-left text-slate-400 uppercase">Nombre</th>
                            <th className="px-6 py-3 text-xs font-medium tracking-wider text-left text-slate-400 uppercase">DNI</th>
                            <th className="px-6 py-3 text-xs font-medium tracking-wider text-left text-slate-400 uppercase">Curso</th>
                            <th className="px-6 py-3 text-xs font-medium tracking-wider text-left text-slate-400 uppercase">Rol</th>
                            <th className="px-6 py-3 text-xs font-medium tracking-wider text-right text-slate-400 uppercase">Acciones</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-700">
                        {filteredUsers.map((user) => (
                            <tr key={user.id} className="hover:bg-slate-700/50 transition-colors duration-200">
                                <td className="px-6 py-4 whitespace-nowrap text-slate-200">{user.nombreCompleto}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-slate-400">{user.dni}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-slate-400">{user.curso}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-slate-400">{user.role}</td>
                                <td className="px-6 py-4 text-sm font-medium text-right whitespace-nowrap">
                                    <KebabMenu onEdit={() => handleOpenModal(user)} onDelete={() => handleDeleteUser(user.id)} />
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {isModalOpen && (
                 <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-75 backdrop-blur-sm">
                    <div className="w-full max-w-lg p-6 bg-slate-800 rounded-lg ring-1 ring-white/10 max-h-[90vh] overflow-y-auto">
                        <h2 className="text-2xl font-bold text-slate-100">{editingUser ? 'Editar Usuario' : 'Crear Usuario'}</h2>
                        <form onSubmit={handleSaveUser} className="mt-4 space-y-4">
                            <input type="text" placeholder="Nombre Completo" value={newUser.nombreCompleto || ''} onChange={e => setNewUser({ ...newUser, nombreCompleto: e.target.value })} className="w-full p-2 bg-slate-700 text-slate-200 border rounded-md border-slate-600 focus:ring-accent-green focus:border-accent-green" required />
                            <input type="text" placeholder="DNI" value={newUser.dni || ''} onChange={e => setNewUser({ ...newUser, dni: e.target.value })} className="w-full p-2 bg-slate-700 text-slate-200 border rounded-md border-slate-600 focus:ring-accent-green focus:border-accent-green" required />
                            <input type="email" placeholder="Email" value={newUser.email || ''} onChange={e => setNewUser({ ...newUser, email: e.target.value })} className="w-full p-2 bg-slate-700 text-slate-200 border rounded-md border-slate-600 focus:ring-accent-green focus:border-accent-green" required />
                            <input type="text" placeholder="Curso" value={newUser.curso || ''} onChange={e => setNewUser({ ...newUser, curso: e.target.value })} className="w-full p-2 bg-slate-700 text-slate-200 border rounded-md border-slate-600 focus:ring-accent-green focus:border-accent-green" required />
                             <input type="text" placeholder="Modalidad" value={newUser.modalidad || ''} onChange={e => setNewUser({ ...newUser, modalidad: e.target.value })} className="w-full p-2 bg-slate-700 text-slate-200 border rounded-md border-slate-600 focus:ring-accent-green focus:border-accent-green" />
                            <select value={newUser.turno} onChange={e => setNewUser({ ...newUser, turno: e.target.value as any })} className="w-full p-2 bg-slate-700 text-slate-200 border rounded-md border-slate-600 focus:ring-accent-green focus:border-accent-green">
                                <option value="Mañana">Mañana</option>
                                <option value="Tarde">Tarde</option>
                            </select>
                            <select value={newUser.role} onChange={e => setNewUser({ ...newUser, role: e.target.value as Role })} className="w-full p-2 bg-slate-700 text-slate-200 border rounded-md border-slate-600 focus:ring-accent-green focus:border-accent-green">
                                {Object.values(Role).map(role => <option key={role} value={role}>{role}</option>)}
                            </select>
                            <div className="flex justify-end pt-4 space-x-4 border-t border-slate-700">
                                <button type="button" onClick={handleCloseModal} className="px-4 py-2 font-medium text-slate-200 bg-slate-600 rounded-md hover:bg-slate-500 transition-colors" disabled={isLoading}>Cancelar</button>
                                <button type="submit" className="flex items-center justify-center px-4 py-2 font-medium text-white bg-accent-green rounded-md hover:bg-green-500 transition-colors disabled:bg-green-400/50" disabled={isLoading}>
                                     {isLoading && <svg className="w-5 h-5 mr-2 -ml-1 text-white animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>}
                                     {isLoading ? 'Guardando...' : 'Guardar'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default UserManagement;