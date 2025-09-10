import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { bop20Logo } from '../assets/logo';
import dataService from '../services/dataService';

const Login: React.FC = () => {
    const [dni, setDni] = useState('');
    const [error, setError] = useState('');
    const { login } = useAuth();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        dataService.init(); 

        if (!login(dni)) {
            setError('DNI no encontrado. Por favor, intente de nuevo.');
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-slate-900">
            <div className="w-full max-w-md p-8 space-y-8 bg-slate-800 rounded-2xl shadow-2xl shadow-slate-950/50 ring-1 ring-white/10">
                <div className="text-center">
                    <img src={bop20Logo} alt="Logo B.O.P. N.º 20" className="w-28 h-28 mx-auto bg-slate-200 rounded-full p-2" />
                    <h2 className="mt-6 text-3xl font-bold text-slate-100">
                        Centro de Estudiantes B.O.P. N°20
                    </h2>
                    <p className="mt-2 text-sm text-slate-400">
                        Ingrese su DNI para acceder al sistema
                    </p>
                </div>
                <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                    <div>
                         <input
                            id="dni"
                            name="dni"
                            type="text"
                            autoComplete="off"
                            required
                            className="relative block w-full px-4 py-3 bg-slate-700 text-slate-100 placeholder-slate-400 border border-slate-600 rounded-md appearance-none focus:outline-none focus:ring-2 focus:ring-accent-green focus:border-accent-green sm:text-sm"
                            placeholder="DNI (sin puntos)"
                            value={dni}
                            onChange={(e) => setDni(e.target.value)}
                        />
                    </div>
                     {error && (
                        <div className="p-3 text-sm text-center text-red-300 bg-red-500/20 rounded-md border border-red-500/30">
                            {error}
                        </div>
                    )}
                    <div>
                        <button
                            type="submit"
                            className="relative flex justify-center w-full px-4 py-3 text-sm font-medium text-white transition-transform duration-300 border border-transparent rounded-md shadow-sm bg-accent-green group hover:bg-green-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-accent-green active:scale-95"
                        >
                            Iniciar Sesión
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Login;