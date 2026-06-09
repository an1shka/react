import { useState } from "react";

function BookCard({ book, onDelete }) {
    return (
        <div>
            <h3>{book.title}</h3>
            <p>{book.author}</p>
            <p>{book.price}</p>
            <button onClick={() => onDelete(book.id)}>Удалить</button>
        </div>
    );
}

function BooksApp() {
    const [books, setBooks] = useState([
        { id: 1, title: "1984", author: "Orwell", price: 10 },
        { id: 2, title: "Dune", author: "Herbert", price: 15 }
    ]);

    const [form, setForm] = useState({
        title: "",
        author: "",
        price: ""
    });

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const addBook = (e) => {
        e.preventDefault();

        if (!form.title || !form.author || !form.price) return;

        setBooks([
            ...books,
            { id: Date.now(), ...form }
        ]);

        setForm({ title: "", author: "", price: "" });
    };

    const deleteBook = (id) => {
        setBooks(books.filter((b) => b.id !== id));
    };

    return (
        <div>
            <form onSubmit={addBook}>
                <input
                    name="title"
                    value={form.title}
                    onChange={handleChange}
                    placeholder="Название"
                />
                <input
                    name="author"
                    value={form.author}
                    onChange={handleChange}
                    placeholder="Автор"
                />
                <input
                    name="price"
                    value={form.price}
                    onChange={handleChange}
                    placeholder="Цена"
                />

                <button type="submit">Добавить</button>
            </form>

            {books.map((book) => (
                <BookCard
                    key={book.id}
                    book={book}
                    onDelete={deleteBook}
                />
            ))}
        </div>
    );
}

export default BooksApp;