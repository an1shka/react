import { createSlice } from "@reduxjs/toolkit";

const savedSettings = JSON.parse(localStorage.getItem("settings"));

const initialState = savedSettings || {
    theme: "light",
    language: "Русский",
    notificationsEnabled: true,
};

const settingsSlice = createSlice({
    name: "settings",

    initialState,

    reducers: {
        toggleTheme(state) {
            state.theme =
                state.theme === "light"
                    ? "dark"
                    : "light";

            localStorage.setItem(
                "settings",
                JSON.stringify(state)
            );
        },

        toggleLanguage(state) {
            state.language =
                state.language === "Русский"
                    ? "English"
                    : "Русский";

            localStorage.setItem(
                "settings",
                JSON.stringify(state)
            );
        },

        toggleNotifications(state) {
            state.notificationsEnabled =
                !state.notificationsEnabled;

            localStorage.setItem(
                "settings",
                JSON.stringify(state)
            );
        },
    },
});

export const {
    toggleTheme,
    toggleLanguage,
    toggleNotifications,
} = settingsSlice.actions;

export default settingsSlice.reducer;