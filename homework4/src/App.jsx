import "./App.css";

import { useDispatch, useSelector } from "react-redux";

import {
    toggleTheme,
    toggleLanguage,
    toggleNotifications,
} from "./features/settings/settingsSlice";

function App() {
    const dispatch = useDispatch();

    const settings = useSelector(
        (state) => state.settings
    );

    return (
        <div
            className={
                settings.theme === "dark"
                    ? "app dark"
                    : "app light"
            }
        >
            <h1>Панель настроек пользователя</h1>

            <div className="buttons">
                <button
                    onClick={() =>
                        dispatch(toggleTheme())
                    }
                >
                    Сменить тему
                </button>

                <button
                    onClick={() =>
                        dispatch(toggleLanguage())
                    }
                >
                    Сменить язык
                </button>

                <button
                    onClick={() =>
                        dispatch(
                            toggleNotifications()
                        )
                    }
                >
                    Уведомления
                </button>
            </div>

            <div className="info">
                <h2>Текущие настройки</h2>

                <p>
                    <strong>Тема:</strong>{" "}
                    {settings.theme}
                </p>

                <p>
                    <strong>Язык:</strong>{" "}
                    {settings.language}
                </p>

                <p>
                    <strong>Уведомления:</strong>{" "}
                    {settings.notificationsEnabled
                        ? "Включены"
                        : "Выключены"}
                </p>
            </div>
        </div>
    );
}

export default App;