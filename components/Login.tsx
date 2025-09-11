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
            setError('DNI no encontrado o incorrecto. Por favor, intente de nuevo.');
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-transparent p-4">
            <div className="w-full max-w-md p-8 space-y-8 bg-white/60 backdrop-blur-2xl border border-white/80 rounded-3xl shadow-2xl shadow-sky-500/20">
                <div className="text-center">
                    <img src={bop20Logo} alt="Logo B.O.P. N.º 20" className="w-36 h-36 mx-auto shadow-xl rounded-full" />
                    <h1 className="mt-6 text-4xl font-extrabold text-slate-900 tracking-tight">
                        Plataforma Estudiantil
                    </h1>
                    <p className="mt-2 text-lg text-slate-600">
                        Centro de Estudiantes B.O.P. N°20
                    </p>
                </div>
                <form className="space-y-6" onSubmit={handleSubmit}>
                    <div>
                         <label htmlFor="dni" className="block mb-2 text-sm font-medium text-slate-700">Número de DNI</label>
                         <input
                            id="dni"
                            name="dni"
                            type="text"
                            inputMode="numeric"
                            pattern="[0-9]*"
                            autoComplete="off"
                            required
                            className="relative block w-full px-4 py-3 text-lg text-slate-900 placeholder-slate-400 bg-white/80 border-2 border-slate-300 rounded-xl shadow-inner shadow-slate-200/50 appearance-none focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition-shadow duration-200"
                            placeholder="Ingrese su DNI sin puntos"
                            value={dni}
                            onChange={(e) => setDni(e.target.value.replace(/\D/g, ''))}
                        />
                    </div>
                     {error && (
                        <div className="p-3 text-sm font-semibold text-center text-red-800 bg-red-100 rounded-lg border border-red-200">
                            {error}
                        </div>
                    )}
                    <div>
                        <button
                            type="submit"
                            className="group relative flex justify-center w-full px-4 py-3 text-base font-semibold text-white transition-all duration-300 border border-transparent rounded-xl shadow-lg shadow-sky-500/40 bg-sky-600 hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500 active:scale-[0.98] hover:-translate-y-1"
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
