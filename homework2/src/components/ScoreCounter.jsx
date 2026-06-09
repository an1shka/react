import { useState } from "react";

function ScoreCounter() {
    const [score, setScore] = useState(0);

    return (
        <div>
            <h2>Score: {score}</h2>

            <button onClick={() => setScore(score + 1)}>+1</button>
            <button onClick={() => setScore(score - 1)}>-1</button>
            <button onClick={() => setScore(0)}>Сбросить</button>

            {score >= 10 && <p>Отличный результат</p>}
        </div>
    );
}

export default ScoreCounter;