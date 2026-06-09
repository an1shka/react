import ScoreCounter from "./components/ScoreCounter";
import MoviesApp from "./components/MoviesApp";
import StudentsApp from "./components/StudentsApp";
import TodoApp from "./components/TodoApp";
import BooksApp from "./components/BooksApp";

function App() {
    return (
        <div>
            <ScoreCounter />
            <MoviesApp />
            <StudentsApp />
            <TodoApp />
            <BooksApp />
        </div>
    );
}

export default App;