import React, { useState, useCallback, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import dataService from '../services/dataService';
import { User, Role } from '../types';
import { ADMIN_ROLES } from '../constants';
import { useToast } from '../context/ToastContext';

const Attendance: React.FC = () => {
    const { currentUser } = useAuth();
    const { addToast } = useToast();
    const [dni, setDni] = useState('');
    const [foundUser, setFoundUser] = useState<User | null>(null);
    const [error, setError] = useState('');
    const [allUsers, setAllUsers] = useState<User[]>([]);

    useEffect(() => {
        setAllUsers(dataService.getUsers());
    }, []);

    const handleSearch = useCallback((e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setFoundUser(null);
        
        const user = allUsers.find(u => u.dni === dni);
        
        if (!user) {
            setError('No se encontró ningún estudiante con ese DNI.');
            return;
        }

        if (currentUser?.role === Role.Delegado && user.curso !== currentUser.curso) {
            setError('No tienes permiso para registrar asistencia a estudiantes de otro curso.');
            return;
        }

        setFoundUser(user);
    }, [dni, currentUser, allUsers]);
    
    const handleRegisterAttendance = useCallback(() => {
        if (!foundUser) return;
        
        dataService.addAttendance(foundUser.id);
        
        // Update local state for immediate feedback
        const updatedUser = dataService.getUsers().find(u => u.id === foundUser.id)!;
        setFoundUser(updatedUser);
        setAllUsers(dataService.getUsers());

        addToast(`Asistencia para ${foundUser.nombreCompleto} registrada`, 'success');

        setTimeout(() => {
            setFoundUser(null);
            setDni('');
        }, 3000);

    }, [foundUser, addToast]);

    const getAttendancePercentage = (user: User) => {
        // Dummy calculation. In a real app this would be based on total possible days.
        return Math.min(100, (user.asistencias?.length || 0) * 15); 
    };

    return (
        <div>
            <h1 className="text-3xl font-bold text-slate-800">Gestión de Asistencia</h1>
            <p className="mt-1 text-slate-600">Busca un estudiante por DNI para registrar su asistencia.</p>

            <div className="grid grid-cols-1 gap-8 mt-6 md:grid-cols-2">
                <div className="p-6 bg-white rounded-lg shadow-md">
                    <h2 className="text-xl font-semibold text-slate-800">Registrar Asistencia</h2>
                    <form onSubmit={handleSearch} className="mt-4 space-y-4">
                        <div>
                            <label htmlFor="dni" className="block text-sm font-medium text-slate-700">DNI del Estudiante</label>
                            <div className="flex mt-1">
                                <input
                                    type="text"
                                    name="dni"
                                    id="dni"
                                    className="block w-full border-slate-300 rounded-l-md shadow-sm focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
                                    placeholder="Ingrese DNI sin puntos"
                                    value={dni}
                                    onChange={(e) => setDni(e.target.value)}
                                />
                                <button type="submit" className="inline-flex items-center px-4 py-2 text-sm font-medium text-white transition-colors duration-200 border border-transparent rounded-r-md bg-primary-600 hover:bg-primary-700">
                                    Buscar
                                </button>
                            </div>
                        </div>
                    </form>
                    {error && <p className="mt-4 text-sm text-red-600">{error}</p>}
                    
                    {foundUser && (
                        <div className="p-4 mt-6 border border-slate-200 rounded-lg">
                            <h3 className="font-semibold text-slate-900">{foundUser.nombreCompleto}</h3>
                            <p className="text-sm text-slate-500">{foundUser.curso} - {foundUser.modalidad}</p>
                            <p className="mt-2 text-sm text-slate-500">Asistencias registradas: {foundUser.asistencias?.length || 0}</p>
                            <button onClick={handleRegisterAttendance} className="w-full px-4 py-2 mt-4 text-sm font-medium text-white transition-colors duration-200 bg-green-600 border border-transparent rounded-md hover:bg-green-700">
                                Confirmar Asistencia
                            </button>
                        </div>
                    )}
                </div>

                <div className="p-6 bg-white rounded-lg shadow-md">
                    <h2 className="text-xl font-semibold text-slate-800">Estadísticas de Asistencia</h2>
                    <p className="mt-1 text-sm text-slate-500">Porcentaje de asistencia de los delegados.</p>
                    <div className="mt-4 space-y-3">
                        {allUsers.filter(u => u.role === Role.Delegado || ADMIN_ROLES.includes(u.role))
                         .map(user => (
                            <div key={user.id}>
                                <div className="flex justify-between mb-1">
                                    <span className="text-sm font-medium text-slate-700">{user.nombreCompleto} ({user.curso})</span>
                                    <span className="text-sm font-medium text-slate-500">{getAttendancePercentage(user)}%</span>
                                </div>
                                <div className="w-full bg-slate-200 rounded-full h-2.5">
                                    <div className="bg-primary-600 h-2.5 rounded-full" style={{ width: `${getAttendancePercentage(user)}%` }}></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Attendance;