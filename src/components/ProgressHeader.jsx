import React from 'react';

const ProgressHeader = ({ userName, progress, total }) => {
    const percentage = total > 0 ? Math.round((progress / total) * 100) : 0;

    return (
        <div className="progress-header">
            <div className="user-welcome">
                <span className="avatar">👤</span>
                <div className="user-info">
                    <span className="greeting">Welcome back,</span>
                    <span className="username">{userName}</span>
                </div>
            </div>

            <div className="overall-progress">
                <div className="progress-label">
                    <span>Your Progress</span>
                    <span className="progress-stats">{progress} / {total} solved</span>
                </div>
                <div className="header-progress-bar">
                    <div
                        className="header-progress-fill"
                        style={{ width: `${percentage}%` }}
                    ></div>
                </div>
            </div>
        </div>
    );
};

export default ProgressHeader;
