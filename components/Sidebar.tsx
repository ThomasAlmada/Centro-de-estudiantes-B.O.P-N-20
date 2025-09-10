import React from 'react';
import { useAuth } from '../context/AuthContext';
import { View, Role } from '../types';
import { HIGH_ACCESS_ROLES, PRESIDENT_ONLY_ROLES } from '../constants';
import { bop20Logo } from '../assets/logo';

interface SidebarProps {
    currentView: View;
    setView: (view: View) => void;
    isOpen: boolean;
    setOpen: (isOpen: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, setView, isOpen }) => {
    const { currentUser } = useAuth();
    
    const navItems = [
        { id: 'dashboard', label: 'Dashboard', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' },
        { id: 'attendance', label: 'Asistencia', icon: 'M17 3h-2a2 2 0 00-2 2v14a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2zM7 3H5a2 2 0 00-2 2v14a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2z', roles: [...HIGH_ACCESS_ROLES, Role.Delegado] },
        { id: 'students', label: 'Estudiantes', icon: 'M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M15 21v-1a6 6 0 00-1-3.729' },
        { id: 'news', label: 'Noticias', icon: 'M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3h2m-4 3H9m-4 4h2m-4 4h2m4-8h2' },
        { id: 'documents', label: 'Documentos', icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z' },
        { id: 'elections', label: 'Elecciones', icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z' },
        { id: 'positions', label: 'Cargos', icon: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z' },
        { id: 'downloads', label: 'Descargas', icon: 'M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4' },
        { id: 'userManagement', label: 'Gestionar Usuarios', icon: 'M10 2a5 5 0 00-5 5v2a2 2 0 00-2 2v5a2 2 0 002 2h10a2 2 0 002-2v-5a2 2 0 00-2-2v-2a5 5 0 00-5-5zm0 2.5a2.5 2.5 0 012.5 2.5V7h-5v-.5A2.5 2.5 0 0110 4.5z', roles: PRESIDENT_ONLY_ROLES },
    ];
    
    const filteredNavItems = navItems.filter(item => {
        if (!item.roles) return true;
        return item.roles.includes(currentUser!.role);
    });

    return (
        <div className={`fixed top-0 left-0 h-full bg-slate-900 text-slate-200 flex flex-col transition-all duration-300 ${isOpen ? 'w-64' : 'w-20'}`}>
            <div className={`flex items-center ${isOpen ? 'p-4' : 'py-4 justify-center'} border-b border-slate-700 h-16`}>
                <img src={bop20Logo} alt="Logo" className="w-10 h-10" />
                {isOpen && <span className="ml-3 text-lg font-bold">CEBOP N°20</span>}
            </div>
            <nav className="flex-1 mt-4">
                <ul className="px-2">
                    {filteredNavItems.map(item => (
                        <li key={item.id}>
                            <button onClick={() => setView(item.id as View)} className={`flex items-center w-full p-3 my-1 rounded-md transition-colors duration-200 ${currentView === item.id ? 'bg-primary-600 text-white' : 'hover:bg-slate-700'}`}>
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={item.icon}></path></svg>
                                {isOpen && <span className="ml-4">{item.label}</span>}
                            </button>
                        </li>
                    ))}
                </ul>
            </nav>
        </div>
    );
};

export default Sidebar;