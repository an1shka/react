import { useState } from "react";

function StudentsApp() {
    const [students, setStudents] = useState([]);

    const [form, setForm] = useState({
        name: "",
        age: "",
        group: ""
    });

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const addStudent = (e) => {
        e.preventDefault();

        if (!form.name || !form.age || !form.group) return;

        setStudents([
            ...students,
            { id: Date.now(), ...form }
        ]);

        setForm({ name: "", age: "", group: "" });
    };

    return (
        <div>
            <form onSubmit={addStudent}>
                <input
                    name="name"
                    placeholder="Имя"
                    value={form.name}
                    onChange={handleChange}
                />
                <input
                    name="age"
                    placeholder="Возраст"
                    value={form.age}
                    onChange={handleChange}
                />
                <input
                    name="group"
                    placeholder="Группа"
                    value={form.group}
                    onChange={handleChange}
                />

                <button type="submit">Добавить</button>
            </form>

            {students.map((s) => (
                <div key={s.id}>
                    <p>{s.name}</p>
                    <p>{s.age}</p>
                    <p>{s.group}</p>
                </div>
            ))}
        </div>
    );
}

export default StudentsApp;