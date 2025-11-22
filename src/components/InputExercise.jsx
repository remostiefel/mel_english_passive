import React, { useState } from 'react';

const InputExercise = ({ data, onComplete }) => {
    const [userInput, setUserInput] = useState('');
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!userInput.trim()) return;

        setIsSubmitted(true);
        const isCorrect = userInput.trim().toLowerCase() === data.correctAnswer.toLowerCase();
        onComplete(isCorrect);
    };

    return (
        <div className="exercise-card input-card">
            <div className="question-header">
                <span className="question-number">Übung {data.id}</span>
                <p className="hint-text">Hinweis: {data.hint}</p>
            </div>

            <form onSubmit={handleSubmit} className="input-form">
                <div className="sentence-builder">
                    <span>{data.sentencePart1}</span>
                    <input
                        type="text"
                        value={userInput}
                        onChange={(e) => setUserInput(e.target.value)}
                        disabled={isSubmitted}
                        placeholder="..."
                        className={isSubmitted ? (userInput.trim().toLowerCase() === data.correctAnswer.toLowerCase() ? 'correct-input' : 'incorrect-input') : ''}
                    />
                    <span>{data.sentencePart2}</span>
                </div>

                {!isSubmitted && (
                    <button type="submit" className="submit-btn" disabled={!userInput.trim()}>
                        Überprüfen
                    </button>
                )}
            </form>

            {isSubmitted && (
                <div className={`feedback-section ${userInput.trim().toLowerCase() === data.correctAnswer.toLowerCase() ? 'success' : 'error'}`}>
                    {userInput.trim().toLowerCase() === data.correctAnswer.toLowerCase() ? (
                        <h4>Perfekt! Richtig gelöst. 🎉</h4>
                    ) : (
                        <div>
                            <h4>Nicht ganz richtig.</h4>
                            <p>Die richtige Antwort ist: <strong>{data.correctAnswer}</strong></p>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default InputExercise;
