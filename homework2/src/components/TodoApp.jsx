import { useState } from "react";

function TodoApp() {
    const [tasks, setTasks] = useState([]);
    const [text, setText] = useState("");

    const addTask = () => {
        if (!text) return;

        setTasks([
            ...tasks,
            { id: Date.now(), title: text }
        ]);

        setText("");
    };

    const deleteTask = (id) => {
        setTasks(tasks.filter((t) => t.id !== id));
    };

    return (
        <div>
            <input
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Новая задача"
            />

            <button onClick={addTask}>Добавить</button>

            {tasks.length === 0 && <p>Задач пока нет</p>}

            {tasks.map((t) => (
                <div key={t.id}>
                    <span>{t.title}</span>
                    <button onClick={() => deleteTask(t.id)}>
                        Удалить
                    </button>
                </div>
            ))}
        </div>
    );
}

export default TodoApp;