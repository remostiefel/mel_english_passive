import React, { useState } from 'react';

const MultipleChoice = ({ data, onComplete }) => {
    const [selectedOption, setSelectedOption] = useState(null);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSelect = (option) => {
        if (isSubmitted) return;
        setSelectedOption(option);
    };

    const handleSubmit = () => {
        if (!selectedOption) return;
        setIsSubmitted(true);
        if (selectedOption === data.correctAnswer) {
            onComplete(true);
        } else {
            onComplete(false);
        }
    };

    return (
        <div className="exercise-card mc-card">
            <div className="question-header">
                <span className="question-number">Frage {data.id}</span>
                <p className="question-text">{data.question}</p>
            </div>

            <div className="options-list">
                {data.options.map((option, index) => (
                    <button
                        key={index}
                        className={`option-btn ${selectedOption === option ? 'selected' : ''
                            } ${isSubmitted && option === data.correctAnswer
                                ? 'correct'
                                : isSubmitted && selectedOption === option && selectedOption !== data.correctAnswer
                                    ? 'incorrect'
                                    : ''
                            }`}
                        onClick={() => handleSelect(option)}
                        disabled={isSubmitted}
                    >
                        {option}
                    </button>
                ))}
            </div>

            {!isSubmitted && (
                <button
                    className="submit-btn"
                    onClick={handleSubmit}
                    disabled={!selectedOption}
                >
                    Überprüfen
                </button>
            )}

            {isSubmitted && (
                <div className={`feedback-section ${selectedOption === data.correctAnswer ? 'success' : 'error'}`}>
                    <h4>{selectedOption === data.correctAnswer ? 'Richtig! 🎉' : 'Leider falsch 😕'}</h4>
                    <p className="explanation">
                        <strong>Erklärung:</strong> {data.explanation}
                    </p>
                </div>
            )}
        </div>
    );
};

export default MultipleChoice;
