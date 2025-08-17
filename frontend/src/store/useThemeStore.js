import {create} from 'zustand';


export const useThemeStore = create((set) => ({
    theme:localStorage.getItem('preferred-theme') || 'forest', // this will set the default theme to 'forest' or the one stored in localStorage
    setTheme:(theme)=> {
        set({ theme });
        localStorage.setItem('preferred-theme', theme);
    }
}));