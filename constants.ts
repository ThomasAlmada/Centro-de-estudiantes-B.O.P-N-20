import { Role } from './types';

export const ADMIN_ROLES = [Role.Presidente, Role.Vicepresidente, Role.SecretarioGeneral];
export const EDITOR_ROLES = [...ADMIN_ROLES, Role.SecretarioPrensa];
export const HIGH_ACCESS_ROLES = [Role.Presidente, Role.Vicepresidente, Role.SecretarioGeneral, Role.ProfesorAsesor];
export const PRESIDENT_ONLY_ROLES = [Role.Presidente];

// Canonical layout for all seats, based on the provided image
export const DELEGATE_LAYOUT = {
    delegates: [
        ['1°A', '1°A', '1°B', '1°B', '1°C', '1°C', '1°D', '1°D', '1°F'],
        ['2°A', '2°A', '2°B', '2°B', '2°C', '2°C', '2°D', '2°D', '3°A', '3°A'],
        ['3°B', '3°B', '3°C', '3°C', '3°D', '3°D', '4°A', '4°A', '4°B', '4°C'],
        ['4°C', '4°D', '4°D', '5°A', '5°A', '5°B', '5°B', '5°C', '5°C', '5°D']
    ],
    vocals: [
        Array(10).fill('Vocal'),
        Array(10).fill('Vocal')
    ],
    special: [
        { role: Role.SegundoReemplazo, side: 'left', angle: -12 },
        { role: Role.PrimerReemplazo, side: 'left', angle: -6 },
        { role: Role.PrimerVocal, side: 'right', angle: 6 },
        { role: Role.SegundoVocal, side: 'right', angle: 12 },
    ],
    officers: [
        { role: Role.SecretarioGeneral, flag: 'misiones' },
        { role: Role.Presidente },
        { role: Role.Vicepresidente, flag: 'argentina' },
    ]
};