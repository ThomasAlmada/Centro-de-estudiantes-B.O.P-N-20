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


const NavItem: React.FC<{item: any; currentView: View; setView: (view: View) => void; isOpen: boolean}> = ({ item, currentView, setView, isOpen }) => {
    return (
        <li className="relative group">
            <button 
                onClick={() => setView(item.id as View)} 
                className={`flex items-center w-full p-3 my-1 rounded-lg font-medium transition-all duration-200 ${currentView === item.id ? 'bg-sky-600 text-white shadow-lg shadow-sky-500/40' : 'text-slate-500 hover:bg-slate-200/60 hover:text-slate-800'}`}
            >
                <svg className="w-6 h-6 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={item.icon}></path></svg>
                <span className={`ml-4 font-semibold transition-opacity duration-200 ${isOpen ? 'opacity-100' : 'opacity-0'}`}>{item.label}</span>
            </button>
            {!isOpen && (
                 <div className="absolute left-full ml-4 px-2 py-1 text-sm bg-slate-800 text-white rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none">
                    {item.label}
                </div>
            )}
        </li>
    );
};


const Sidebar: React.FC<SidebarProps> = ({ currentView, setView, isOpen }) => {
    const { currentUser } = useAuth();
    
    const navItems = [
        { id: 'dashboard', label: 'Dashboard', icon: 'M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z' },
        { id: 'attendance', label: 'Asistencia', icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z', roles: [...HIGH_ACCESS_ROLES, Role.Delegado] },
        { id: 'students', label: 'Estudiantes', icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a3.002 3.002 0 013.413-2.143m-3.413 2.143c-.418 1.105.08 2.36.953 3.164m-3.413-2.143a3.002 3.002 0 003.413 2.143', },
        { id: 'news', label: 'Noticias', icon: 'M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3h2m-4 3H9m-4 4h2m-4 4h2m4-8h2' },
        { id: 'documents', label: 'Documentos', icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z' },
        { id: 'elections', label: 'Elecciones', icon: 'M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z' },
        { id: 'positions', label: 'Cargos', icon: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z' },
        { id: 'downloads', label: 'Descargas', icon: 'M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4' },
        { id: 'userManagement', label: 'Gestionar Usuarios', icon: 'M10 2a5 5 0 00-5 5v2a2 2 0 00-2 2v5a2 2 0 002 2h10a2 2 0 002-2v-5a2 2 0 00-2-2v-2a5 5 0 00-5-5zm0 2.5a2.5 2.5 0 012.5 2.5V7h-5v-.5A2.5 2.5 0 0110 4.5z', roles: PRESIDENT_ONLY_ROLES },
    ];
    
    const filteredNavItems = navItems.filter(item => {
        if (!item.roles) return true;
        return item.roles.includes(currentUser!.role);
    });

    return (
        <div className={`fixed top-0 left-0 h-full bg-white/80 backdrop-blur-xl text-slate-800 flex flex-col transition-all duration-300 shadow-2xl z-30 ${isOpen ? 'w-72' : 'w-24'}`}>
            <div className={`flex items-center ${isOpen ? 'px-6' : 'py-4 justify-center'} border-b border-slate-900/10 h-20 flex-shrink-0`}>
                <img src={bop20Logo} alt="Logo" className="w-12 h-12" />
                {isOpen && <span className="ml-4 text-xl font-bold text-slate-800">CEBOP N°20</span>}
            </div>
            <nav className="flex-1 mt-4 overflow-y-auto">
                <ul className="px-4">
                    {filteredNavItems.map(item => (
                       <NavItem key={item.id} item={item} currentView={currentView} setView={setView} isOpen={isOpen} />
                    ))}
                </ul>
            </nav>
        </div>
    );
};

export default Sidebar;