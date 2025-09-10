import { Role } from './types';

export const ADMIN_ROLES = [Role.Presidente, Role.Vicepresidente, Role.SecretarioGeneral];
export const EDITOR_ROLES = [...ADMIN_ROLES, Role.SecretarioPrensa];
export const HIGH_ACCESS_ROLES = [Role.Presidente, Role.Vicepresidente, Role.SecretarioGeneral, Role.ProfesorAsesor];
export const PRESIDENT_ONLY_ROLES = [Role.Presidente];

// Canonical layout for all delegate seats, used in Positions and Elections
export const DELEGATE_LAYOUT = [
    ['1°A', '1°B', '1°C', '1°D', '1°F'],
    ['2°A', '2°B', '2°C', '2°D', '3°A'],
    ['3°B', '3°C', '3°D', '4°A', '4°B', '4°C'],
    ['4°D', '5°A', '5°B', '5°C', '5°D']
];