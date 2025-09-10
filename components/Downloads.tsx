import React, { useState, useEffect } from 'react';
import dataService from '../services/dataService';
import { Downloadable } from '../types';

const Downloads: React.FC = () => {
    const [downloads, setDownloads] = useState<Downloadable[]>([]);

    useEffect(() => {
        setDownloads(dataService.getDownloads());
    }, []);

    const typeIcons: { [key: string]: string } = {
        Imagen: 'M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z',
        Documento: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z',
        Diseño: 'M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z'
    };

    return (
        <div>
            <h1 className="text-3xl font-bold text-slate-800">Descargas</h1>
            <p className="mt-1 text-slate-600">Accede a imágenes oficiales, afiches, y otros diseños para imprimir o difundir.</p>

            {downloads.length > 0 ? (
                <div className="grid grid-cols-1 gap-6 mt-6 md:grid-cols-2 lg:grid-cols-3">
                    {downloads.map(item => (
                        <div key={item.id} className="flex flex-col p-6 bg-white rounded-lg shadow-md transition-shadow duration-300 hover:shadow-xl">
                             <div className="flex items-center">
                                <div className="p-3 mr-4 text-primary-600 bg-primary-100 rounded-full">
                                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={typeIcons[item.type]}></path></svg>
                                </div>
                                <div>
                                    <h3 className="text-lg font-semibold text-slate-800">{item.name}</h3>
                                    <p className="text-sm text-slate-500">{item.description}</p>
                                </div>
                            </div>
                            <a href={item.url} download className="flex items-center justify-center w-full px-4 py-2 mt-6 font-medium text-white transition-colors duration-200 rounded-md bg-primary-600 hover:bg-primary-700">
                                 Descargar
                                 <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
                            </a>
                        </div>
                    ))}
                </div>
            ) : (
                 <div className="flex flex-col items-center justify-center p-12 mt-6 text-center bg-white rounded-lg shadow-md">
                     <svg className="w-16 h-16 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
                     <h3 className="mt-4 text-xl font-semibold text-slate-700">No hay archivos para descargar</h3>
                     <p className="mt-1 text-slate-500">Cuando se suban nuevos materiales, aparecerán aquí.</p>
                </div>
            )}
        </div>
    );
};

export default Downloads;