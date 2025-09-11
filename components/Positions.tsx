import React, { useState, useEffect, useMemo } from 'react';
import dataService from '../services/dataService';
import { Position, User, Role } from '../types';
import { bop20Logo } from '../assets/logo';
import { DELEGATE_LAYOUT } from '../constants';

const Tooltip: React.FC<{ position: Position; user: User }> = ({ position, user }) => (
    <div className="absolute bottom-full mb-2 w-64 bg-slate-900 text-white text-sm rounded-lg shadow-lg p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-10">
        <h3 className="font-bold text-base border-b border-slate-700 pb-1 mb-2 text-indigo-400">{position.cargo.startsWith('Delegado') ? user.role : position.cargo}</h3>
        <p className="font-semibold">{user.nombreCompleto}</p>
        <p className="text-slate-400">DNI: {user.dni}</p>
        <p className="text-slate-400">Curso: {user.curso}</p>
        {position.tareas && position.tareas.length > 0 && (
            <div className="mt-2 pt-2 border-t border-slate-700">
                <h4 className="font-semibold">Tareas:</h4>
                <ul className="list-disc list-inside text-slate-400">
                    {position.tareas.map((t, i) => <li key={i}>{t}</li>)}
                </ul>
            </div>
        )}
        <div className="absolute left-1/2 -translate-x-1/2 bottom-[-8px] w-0 h-0 border-l-8 border-l-transparent border-r-8 border-r-transparent border-t-8 border-t-slate-900"></div>
    </div>
);

const Seat: React.FC<{ label: string; position?: Position; user?: User | null; className?: string; type?: 'delegate' | 'officer' | 'vocal' | 'special'; style?: React.CSSProperties }> = ({ label, position, user, className = '', type = 'delegate', style }) => {
    const isOccupied = user && position;
    
    const baseStyle = "relative flex items-center justify-center font-bold rounded-full transition-all duration-300 text-center shadow-md";
    let typeStyle = "";

    switch(type) {
        case 'delegate':
            typeStyle = "w-16 h-16 text-xs";
            break;
        case 'vocal':
            typeStyle = "w-14 h-14 text-xs";
            break;
        case 'officer':
        case 'special':
            typeStyle = "w-20 h-20 text-xs p-1";
            break;
    }

    const stateStyle = isOccupied 
        ? "bg-white text-slate-800 hover:bg-indigo-600 hover:text-white hover:shadow-lg cursor-pointer ring-1 ring-slate-200"
        : "bg-slate-100 text-slate-400 border-2 border-dashed border-slate-300 cursor-not-allowed";

    return (
        <div className={`group ${baseStyle} ${typeStyle} ${stateStyle} ${className}`} style={style}>
            <span>{isOccupied ? label : 'Vacante'}</span>
            {isOccupied && <Tooltip position={position} user={user} />}
        </div>
    );
};

const Flag: React.FC<{ type: 'argentina' | 'misiones' }> = ({ type }) => {
    if (type === 'argentina') {
        return (
            <div className="w-12 h-8 border border-slate-300 shadow-sm">
                <div className="h-1/3 bg-cyan-400"></div>
                <div className="h-1/3 bg-white"></div>
                <div className="h-1/3 bg-cyan-400"></div>
            </div>
        );
    }
    // Misiones Flag
    return (
        <div className="w-12 h-8 border border-slate-300 shadow-sm">
            <div className="h-1/3 bg-red-600"></div>
            <div className="h-1/3 bg-blue-800"></div>
            <div className="h-1/3 bg-white"></div>
        </div>
    );
}

const Positions: React.FC = () => {
    const allPositions = useMemo(() => dataService.getPositions(), []);

    const getPositionAndUserByRole = (role: Role) => {
        const position = allPositions.find(p => p.cargo === role);
        return { position, user: position?.user };
    }

    const getDelegatePosition = (course: string, instance: number) => {
        const delegatesForCourse = allPositions.filter(p => p.cargo.startsWith(`Delegado ${course}`));
        const position = delegatesForCourse[instance];
        return { position, user: position?.user };
    };

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Organigrama de Cargos</h1>
                <p className="mt-1 text-slate-500">Representación visual del Centro de Estudiantes. Pasa el cursor sobre un cargo para ver detalles.</p>
            </div>

            <div className="flex flex-col items-center justify-center p-6 bg-white/60 backdrop-blur-xl border border-white rounded-2xl shadow-lg overflow-x-auto min-w-full">
                <div className="relative space-y-4 w-full max-w-6xl mx-auto flex flex-col items-center">
                    
                    <div className="absolute inset-0 flex flex-col items-center justify-center opacity-10 pointer-events-none z-0">
                        <img src={bop20Logo} alt="Logo B.O.P. N.º 20" className="w-64 h-64" />
                        <p className="font-extrabold text-slate-300 text-center mt-2 text-2xl">
                           CENTRO DE ESTUDIANTES B.O.P. N°20
                           <br/>
                           VOCES ESTUDIANTIL
                        </p>
                    </div>

                    {/* Delegate Seats */}
                    <div className="relative z-10 space-y-3 w-full flex flex-col items-center">
                        {DELEGATE_LAYOUT.delegates.map((row, rowIndex) => (
                            <div key={rowIndex} className="flex justify-center items-center gap-2 flex-wrap">
                                {row.map((course, courseIndex) => {
                                    const instance = row.slice(0, courseIndex).filter(c => c === course).length;
                                    const { position, user } = getDelegatePosition(course, instance);
                                    return <Seat key={`${course}-${courseIndex}`} label={course} user={user} position={position} />
                                })}
                            </div>
                        ))}
                    </div>

                    {/* Vocal Seats */}
                    <div className="w-full h-px bg-slate-200 my-4"></div>
                     <div className="relative z-10 space-y-2 w-full flex flex-col items-center">
                        {DELEGATE_LAYOUT.vocals.map((row, rowIndex) => (
                            <div key={rowIndex} className="flex justify-center items-center gap-2 flex-wrap">
                                {row.map((label, index) => {
                                    // Vocals are not individually assigned in this model
                                    return <Seat key={`${rowIndex}-${index}`} label={label} type="vocal"/>
                                })}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Centerpiece and Officer Seats */}
                <div className="relative flex flex-col items-center justify-center w-full mt-8 py-8">
                    <div className="relative z-10 w-full">
                         {/* Special Seats */}
                        <div className="flex justify-between items-center w-full max-w-4xl mx-auto mb-4">
                             <div className="flex items-center gap-3">
                                {DELEGATE_LAYOUT.special.filter(s => s.side === 'left').map(s => <Seat key={s.role} label={s.role} type="special" {...getPositionAndUserByRole(s.role)} style={{transform: `rotate(${s.angle}deg)`}} />)}
                            </div>
                            <div className="flex items-center gap-3">
                                {DELEGATE_LAYOUT.special.filter(s => s.side === 'right').map(s => <Seat key={s.role} label={s.role} type="special" {...getPositionAndUserByRole(s.role)} style={{transform: `rotate(${s.angle}deg)`}} />)}
                            </div>
                        </div>
                        
                        {/* Main Officers */}
                        <div className="flex justify-center items-end gap-6 w-full max-w-2xl mx-auto">
                            {DELEGATE_LAYOUT.officers.map(officer => (
                                <React.Fragment key={officer.role}>
                                    {officer.flag === 'misiones' && <Flag type="misiones" />}
                                    <Seat label={officer.role} type="officer" {...getPositionAndUserByRole(officer.role)} />
                                    {officer.flag === 'argentina' && <Flag type="argentina" />}
                                </React.Fragment>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Positions;
