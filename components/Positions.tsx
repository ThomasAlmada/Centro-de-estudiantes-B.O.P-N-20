import React, { useState, useEffect } from 'react';
import dataService from '../services/dataService';
import { Position, User, Role } from '../types';
import { bop20Logo } from '../assets/logo';
import { DELEGATE_LAYOUT } from '../constants';

const Tooltip: React.FC<{ position: Position; user: User }> = ({ position, user }) => (
    <div className="absolute bottom-full mb-2 w-64 bg-slate-900 text-white text-sm rounded-lg shadow-lg p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-10 ring-1 ring-white/10">
        <h3 className="font-bold text-base border-b border-slate-700 pb-1 mb-2 text-accent-green">{position.cargo}</h3>
        <p className="font-semibold">{user.nombreCompleto}</p>
        <p className="text-slate-400">DNI: {user.dni}</p>
        <p className="text-slate-400">Curso: {user.curso}</p>
        <div className="mt-2 pt-2 border-t border-slate-700">
            <h4 className="font-semibold">Tareas:</h4>
            <ul className="list-disc list-inside text-slate-400">
                {position.tareas.map((t, i) => <li key={i}>{t}</li>)}
            </ul>
        </div>
        <div className="absolute left-1/2 -translate-x-1/2 bottom-[-8px] w-0 h-0 border-l-8 border-l-transparent border-r-8 border-r-transparent border-t-8 border-t-slate-900"></div>
    </div>
);

const Seat: React.FC<{ label: string; position?: Position; user?: User | null; className?: string; type?: 'delegate' | 'officer' | 'vocal' }> = ({ label, position, user, className = '', type = 'delegate' }) => {
    const isOccupied = user && position;
    
    const baseStyle = "relative flex items-center justify-center font-bold rounded-full transition-all duration-300 text-center";
    let typeStyle = "";

    switch(type) {
        case 'delegate':
            typeStyle = "w-16 h-16 text-sm";
            break;
        case 'vocal':
            typeStyle = "w-14 h-14 text-xs";
            break;
        case 'officer':
            typeStyle = "w-24 h-24 text-xs p-1 shadow-lg";
            break;
    }

    const stateStyle = isOccupied 
        ? "bg-slate-700 text-white hover:bg-accent-green hover:shadow-2xl hover:shadow-accent-green/20 cursor-pointer ring-1 ring-white/10"
        : "bg-slate-800 text-slate-500 border-2 border-dashed border-slate-600 cursor-not-allowed";

    return (
        <div className={`group ${baseStyle} ${typeStyle} ${stateStyle} ${className}`}>
            <span>{isOccupied ? label : 'Vacante'}</span>
            {isOccupied && <Tooltip position={position} user={user} />}
        </div>
    );
};

const Flag: React.FC<{ type: 'argentina' | 'misiones' }> = ({ type }) => {
    if (type === 'argentina') {
        return (
            <div className="w-12 h-8 border border-slate-600">
                <div className="h-1/3 bg-cyan-400"></div>
                <div className="h-1/3 bg-white"></div>
                <div className="h-1/3 bg-cyan-400"></div>
            </div>
        );
    }
    // Misiones Flag
    return (
        <div className="w-12 h-8 border border-slate-600">
            <div className="h-1/3 bg-red-600"></div>
            <div className="h-1/3 bg-blue-800"></div>
            <div className="h-1/3 bg-white"></div>
        </div>
    );
}

const Positions: React.FC = () => {
    const [allPositions, setAllPositions] = useState<Position[]>([]);

    useEffect(() => {
        setAllPositions(dataService.getPositions());
    }, []);
    
    const getPositionAndUserByCargo = (cargo: string) => {
        const position = allPositions.find(p => p.cargo === cargo);
        return { position, user: position?.user };
    }

    const vocalRows = [
        Array(10).fill('Vocal'),
        Array(10).fill('Vocal')
    ];
    
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold text-slate-100">Organigrama de Cargos</h1>
                <p className="mt-1 text-slate-400">Representación visual del Centro de Estudiantes. Pasa el cursor sobre un cargo para ver detalles.</p>
            </div>

            <div className="flex flex-col items-center justify-center p-4 mt-6 bg-slate-800 rounded-lg shadow-inner ring-1 ring-white/10 overflow-x-auto min-w-full">
                <div className="relative space-y-4 w-full max-w-5xl mx-auto flex flex-col items-center">
                    
                    <div className="absolute inset-0 flex flex-col items-center justify-center opacity-10 pointer-events-none z-0">
                        <img src={bop20Logo} alt="Logo B.O.P. N.º 20" className="w-48 h-48" />
                        <p className="font-extrabold text-slate-500 text-center mt-2 text-lg">
                           CENTRO DE ESTUDIANTES B.O.P. N°20
                           <br/>
                           VOCES ESTUDIANTIL
                        </p>
                    </div>

                    {/* Delegate Seats */}
                    <div className="relative z-10 space-y-4 w-full flex flex-col items-center">
                        {DELEGATE_LAYOUT.map((row, rowIndex) => (
                            <div key={rowIndex} className="flex justify-center items-center gap-3 flex-wrap">
                                {row.map(course => {
                                    const { position, user } = getPositionAndUserByCargo(`Delegado ${course}`);
                                    return <Seat key={course} label={course} user={user} position={position} />
                                })}
                            </div>
                        ))}
                    </div>

                    {/* Vocal Seats */}
                    <div className="w-full h-px bg-slate-700 my-4"></div>
                     <div className="relative z-10 space-y-2 w-full flex flex-col items-center">
                        {vocalRows.map((row, rowIndex) => (
                            <div key={rowIndex} className="flex justify-center items-center gap-2 flex-wrap">
                                {row.map((label, index) => <Seat key={`${rowIndex}-${index}`} label={label} type="vocal"/>)}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Centerpiece and Officer Seats */}
                <div className="relative flex flex-col items-center justify-center w-full mt-8 py-8">
                    <div className="relative z-10 w-full">
                         {/* PA Seats */}
                        <div className="flex justify-between items-center w-full max-w-4xl mx-auto mb-4">
                            <Seat label={Role.SegundoReemplazo} className="-rotate-12" type="officer" {...getPositionAndUserByCargo(Role.SegundoReemplazo)} />
                            <Seat label={Role.PrimerReemplazo} className="-rotate-6" type="officer" {...getPositionAndUserByCargo(Role.PrimerReemplazo)} />
                            <Seat label={Role.PrimerVocal} className="rotate-6" type="officer" {...getPositionAndUserByCargo(Role.PrimerVocal)} />
                            <Seat label={Role.SegundoVocal} className="rotate-12" type="officer" {...getPositionAndUserByCargo(Role.SegundoVocal)} />
                        </div>
                        
                        {/* Main Officers */}
                        <div className="flex justify-center items-end gap-6 w-full max-w-2xl mx-auto">
                            <Flag type="misiones" />
                            <Seat label={Role.SecretarioGeneral} type="officer" {...getPositionAndUserByCargo(Role.SecretarioGeneral)} />
                            <Seat label={Role.Presidente} type="officer" {...getPositionAndUserByCargo(Role.Presidente)} />
                            <Seat label={Role.Vicepresidente} type="officer" {...getPositionAndUserByCargo(Role.Vicepresidente)} />
                            <Flag type="argentina" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Positions;