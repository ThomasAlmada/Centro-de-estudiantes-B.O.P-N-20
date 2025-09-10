import React, { useState, useEffect } from 'react';
import dataService from '../services/dataService';
import { User, Role } from '../types';
import { useToast } from '../context/ToastContext';

const UserManagement: React.FC = () => {
    const { addToast } = useToast();
    const [users, setUsers] = useState<User[]>([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingUser, setEditingUser] = useState<User | null>(null);
    const [newUser, setNewUser] = useState<Partial<User>>({ role: Role.Estudiante, turno: 'Mañana' });
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        setUsers(dataService.getUsers());
    }, []);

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
        <div>
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-slate-800">Gestionar Usuarios</h1>
                    <p className="mt-1 text-slate-600">Crear, editar y eliminar usuarios del sistema.</p>
                </div>
                <button onClick={() => handleOpenModal()} className="px-4 py-2 font-medium text-white rounded-md shadow-sm bg-primary-600 hover:bg-primary-700 transition-colors duration-200">
                    Crear Usuario
                </button>
            </div>

            <div className="mt-6 overflow-x-auto bg-white rounded-lg shadow-md">
                <table className="min-w-full divide-y divide-slate-200">
                    <thead className="bg-slate-50">
                        <tr>
                            <th className="px-6 py-3 text-xs font-medium tracking-wider text-left text-slate-500 uppercase">Nombre</th>
                            <th className="px-6 py-3 text-xs font-medium tracking-wider text-left text-slate-500 uppercase">DNI</th>
                            <th className="px-6 py-3 text-xs font-medium tracking-wider text-left text-slate-500 uppercase">Curso</th>
                            <th className="px-6 py-3 text-xs font-medium tracking-wider text-left text-slate-500 uppercase">Rol</th>
                            <th className="px-6 py-3 text-xs font-medium tracking-wider text-right text-slate-500 uppercase">Acciones</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-slate-200">
                        {users.map((user) => (
                            <tr key={user.id} className="hover:bg-slate-50 transition-colors duration-200">
                                <td className="px-6 py-4 whitespace-nowrap">{user.nombreCompleto}</td>
                                <td className="px-6 py-4 whitespace-nowrap">{user.dni}</td>
                                <td className="px-6 py-4 whitespace-nowrap">{user.curso}</td>
                                <td className="px-6 py-4 whitespace-nowrap">{user.role}</td>
                                <td className="px-6 py-4 text-sm font-medium text-right whitespace-nowrap">
                                    <button onClick={() => handleOpenModal(user)} className="text-primary-600 hover:text-primary-900 transition-colors">Editar</button>
                                    <button onClick={() => handleDeleteUser(user.id)} className="ml-4 text-red-600 hover:text-red-900 transition-colors">Eliminar</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
                    <div className="w-full max-w-lg p-6 bg-white rounded-lg max-h-[90vh] overflow-y-auto">
                        <h2 className="text-2xl font-bold">{editingUser ? 'Editar Usuario' : 'Crear Usuario'}</h2>
                        <form onSubmit={handleSaveUser} className="mt-4 space-y-4">
                            <input type="text" placeholder="Nombre Completo" value={newUser.nombreCompleto || ''} onChange={e => setNewUser({ ...newUser, nombreCompleto: e.target.value })} className="w-full p-2 border rounded border-slate-300 focus:ring-primary-500 focus:border-primary-500" required />
                            <input type="text" placeholder="DNI" value={newUser.dni || ''} onChange={e => setNewUser({ ...newUser, dni: e.target.value })} className="w-full p-2 border rounded border-slate-300 focus:ring-primary-500 focus:border-primary-500" required />
                            <input type="email" placeholder="Email" value={newUser.email || ''} onChange={e => setNewUser({ ...newUser, email: e.target.value })} className="w-full p-2 border rounded border-slate-300 focus:ring-primary-500 focus:border-primary-500" required />
                            <input type="text" placeholder="Curso" value={newUser.curso || ''} onChange={e => setNewUser({ ...newUser, curso: e.target.value })} className="w-full p-2 border rounded border-slate-300 focus:ring-primary-500 focus:border-primary-500" required />
                             <input type="text" placeholder="Modalidad" value={newUser.modalidad || ''} onChange={e => setNewUser({ ...newUser, modalidad: e.target.value })} className="w-full p-2 border rounded border-slate-300 focus:ring-primary-500 focus:border-primary-500" />
                            <select value={newUser.turno} onChange={e => setNewUser({ ...newUser, turno: e.target.value as any })} className="w-full p-2 border rounded border-slate-300 focus:ring-primary-500 focus:border-primary-500">
                                <option value="Mañana">Mañana</option>
                                <option value="Tarde">Tarde</option>
                            </select>
                            <select value={newUser.role} onChange={e => setNewUser({ ...newUser, role: e.target.value as Role })} className="w-full p-2 border rounded border-slate-300 focus:ring-primary-500 focus:border-primary-500">
                                {Object.values(Role).map(role => <option key={role} value={role}>{role}</option>)}
                            </select>
                            <div className="flex justify-end space-x-4">
                                <button type="button" onClick={handleCloseModal} className="px-4 py-2 text-slate-700 bg-slate-200 rounded-md hover:bg-slate-300 transition-colors" disabled={isLoading}>Cancelar</button>
                                <button type="submit" className="flex items-center justify-center px-4 py-2 text-white bg-primary-600 rounded-md hover:bg-primary-700 transition-colors disabled:bg-primary-400" disabled={isLoading}>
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