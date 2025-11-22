import React, { useState } from 'react';
import MultipleChoice from './MultipleChoice';
import InputExercise from './InputExercise';
import { exercises, inputExercises } from '../data';

const ExerciseSection = ({ type, onProgressUpdate, completedIds }) => {
    const currentData = type === 'mc' ? exercises : inputExercises;

    const [sessionScore, setSessionScore] = useState(0);

    const handleComplete = (isCorrect, exerciseId) => {
        if (isCorrect) {
            setSessionScore(s => s + 1);
            onProgressUpdate(exerciseId, type);
        }
    };

    const isAllCompleted = currentData.every(item => completedIds.includes(item.id));

    if (isAllCompleted) {
        return (
            <div className="summary-card">
                <h2>Fantastisch, Melvin! 🎉</h2>
                <p>Du hast alle Übungen in diesem Bereich abgeschlossen.</p>
                <div className="score-display">
                    <span className="score-number">{currentData.length}</span>
                    <span className="score-total">/ {currentData.length}</span>
                </div>
                <p>Deine Fortschritte wurden gespeichert.</p>
            </div>
        );
    }

    return (
        <div className="exercises-container">
            <h2>{type === 'mc' ? 'Multiple Choice Übungen' : 'Eingabe Übungen'}</h2>
            <div className="progress-bar">
                <div
                    className="progress-fill"
                    style={{ width: `${(completedIds.length / currentData.length) * 100}%` }}
                ></div>
            </div>

            <div className="exercises-list">
                {currentData.map((item) => {
                    const isCompleted = completedIds.includes(item.id);

                    return (
                        <div key={item.id} className={`exercise-wrapper ${isCompleted ? 'completed-item' : ''}`}>
                            {isCompleted ? (
                                <div className="completed-banner">
                                    <span>✅ Übung {item.id} erledigt</span>
                                </div>
                            ) : (
                                type === 'mc' ? (
                                    <MultipleChoice data={item} onComplete={(correct) => handleComplete(correct, item.id)} />
                                ) : (
                                    <InputExercise data={item} onComplete={(correct) => handleComplete(correct, item.id)} />
                                )
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default ExerciseSection;
