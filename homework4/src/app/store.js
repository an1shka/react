import { create } from "zustand";

const saved = JSON.parse(localStorage.getItem("settings"));

export const useSettingsStore = create((set) => ({
    theme: saved?.theme || "light",
    language: saved?.language || "Русский",
    notificationsEnabled:
        saved?.notificationsEnabled ?? true,

    toggleTheme: () =>
        set((state) => {
            const newState = {
                ...state,
                theme:
                    state.theme === "light"
                        ? "dark"
                        : "light",
            };

            localStorage.setItem(
                "settings",
                JSON.stringify(newState)
            );

            return newState;
        }),

    toggleLanguage: () =>
        set((state) => {
            const newState = {
                ...state,
                language:
                    state.language === "Русский"
                        ? "English"
                        : "Русский",
            };

            localStorage.setItem(
                "settings",
                JSON.stringify(newState)
            );

            return newState;
        }),

    toggleNotifications: () =>
        set((state) => {
            const newState = {
                ...state,
                notificationsEnabled:
                    !state.notificationsEnabled,
            };

            localStorage.setItem(
                "settings",
                JSON.stringify(newState)
            );

            return newState;
        }),
}));