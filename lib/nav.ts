export const navItems = ['about', 'work', 'skills', 'experience', 'contact'] as const;
export type NavId = (typeof navItems)[number];
