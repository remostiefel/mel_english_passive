import React from 'react';
import { theoryData } from '../data';

const TheorySection = () => {
    return (
        <div className="theory-container">
            <h2>Passiv im Englischen</h2>
            <p className="intro-text">
                Die goldene Regel: Die Passiv-Zeitform richtet sich <strong>IMMER</strong> nach der Zeitform des Aktivsatzes!
            </p>

            <div className="cards-grid">
                {theoryData.map((item) => (
                    <div key={item.id} className="theory-card">
                        <h3>{item.title}</h3>
                        <div className="structure-box">
                            <strong>Structure:</strong> {item.structure}
                        </div>

                        <div className="usage-section">
                            <h4>Wann?</h4>
                            <ul>
                                {item.usage.map((u, index) => (
                                    <li key={index}>{u}</li>
                                ))}
                            </ul>
                        </div>

                        <div className="examples-section">
                            <h4>Beispiele:</h4>
                            {item.examples.map((ex, index) => (
                                <div key={index} className="example-item">
                                    <p className="en-text">{ex.en}</p>
                                    <p className="de-text">{ex.de}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default TheorySection;
