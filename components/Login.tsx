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
        // Initialize data if it's the first run
        dataService.init(); 

        if (!login(dni)) {
            setError('DNI no encontrado. Por favor, intente de nuevo.');
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-slate-100">
            <div className="w-full max-w-md p-8 space-y-8 bg-white rounded-2xl shadow-lg">
                <div className="text-center">
                    <img src={bop20Logo} alt="Logo B.O.P. N.º 20" className="w-28 h-28 mx-auto" />
                    <h2 className="mt-6 text-3xl font-bold text-slate-900">
                        Centro de Estudiantes B.O.P. N°20
                    </h2>
                    <p className="mt-2 text-sm text-slate-600">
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
                            className="relative block w-full px-4 py-3 text-slate-900 placeholder-slate-500 border border-slate-300 rounded-md appearance-none focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
                            placeholder="DNI (sin puntos)"
                            value={dni}
                            onChange={(e) => setDni(e.target.value)}
                        />
                    </div>
                     {error && (
                        <div className="p-3 text-sm text-center text-red-700 bg-red-100 rounded-md">
                            {error}
                        </div>
                    )}
                    <div>
                        <button
                            type="submit"
                            className="relative flex justify-center w-full px-4 py-3 text-sm font-medium text-white transition-colors duration-300 border border-transparent rounded-md shadow-sm bg-primary-600 group hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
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