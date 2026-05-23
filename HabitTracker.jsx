import React, { useState, useEffect } from 'react';

const HabitTracker = () => {
  const [habits, setHabits] = useState([]);
  const [checkmarks, setCheckmarks] = useState({});
  const [currentWeekStart, setCurrentWeekStart] = useState(getMondayOfWeek(new Date()));
  const [newHabitName, setNewHabitName] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editingName, setEditingName] = useState('');

  // Load data from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('habitTrackerData');
    if (saved) {
      const data = JSON.parse(saved);
      setHabits(data.habits || []);
      setCheckmarks(data.checkmarks || {});
    }
  }, []);

  // Save data to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('habitTrackerData', JSON.stringify({ habits, checkmarks }));
  }, [habits, checkmarks]);

  function getMondayOfWeek(date) {
    const d = new Date(date);
    const day = d.getDay();
    const diff = d.getDate() - day + (day === 0 ? -6 : 1);
    const monday = new Date(d.setDate(diff));
    return new Date(monday.getFullYear(), monday.getMonth(), monday.getDate());
  }

  function getWeekDays(weekStart) {
    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date(weekStart);
      d.setDate(d.getDate() + i);
      return d;
    });
  }

  function getStreak(habitId) {
    const today = new Date();
    let streak = 0;
    let checkDate = new Date(today);

    while (true) {
      const dateStr = checkDate.toISOString().split('T')[0];
      const key = `${habitId}-${dateStr}`;
      if (checkmarks[key]) {
        streak++;
        checkDate.setDate(checkDate.getDate() - 1);
      } else {
        break;
      }
    }

    return streak;
  }

  function toggleCheckmark(habitId, date) {
    const dateStr = date.toISOString().split('T')[0];
    const key = `${habitId}-${dateStr}`;
    setCheckmarks(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  }

  function addHabit() {
    if (newHabitName.trim()) {
      const newHabit = {
        id: Date.now(),
        name: newHabitName.trim()
      };
      setHabits([...habits, newHabit]);
      setNewHabitName('');
    }
  }

  function deleteHabit(habitId) {
    setHabits(habits.filter(h => h.id !== habitId));
    const newCheckmarks = { ...checkmarks };
    Object.keys(newCheckmarks).forEach(key => {
      if (key.startsWith(`${habitId}-`)) {
        delete newCheckmarks[key];
      }
    });
    setCheckmarks(newCheckmarks);
  }

  function updateHabit(habitId, newName) {
    if (newName.trim()) {
      setHabits(habits.map(h => h.id === habitId ? { ...h, name: newName.trim() } : h));
    }
    setEditingId(null);
    setEditingName('');
  }

  const weekDays = getWeekDays(currentWeekStart);
  const today = new Date();
  const todayStr = today.toISOString().split('T')[0];
  const isCurrentWeek = currentWeekStart.toISOString().split('T')[0] === getMondayOfWeek(today).toISOString().split('T')[0];

  return (
    <div className="habit-tracker">
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          font-family: 'Segoe UI', -apple-system, BlinkMacSystemFont, sans-serif;
          background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
          color: #e2e8f0;
          min-height: 100vh;
        }

        .habit-tracker {
          max-width: 1200px;
          margin: 0 auto;
          padding: 2rem 1rem;
          min-height: 100vh;
        }

        .header {
          text-align: center;
          margin-bottom: 2rem;
        }

        .header h1 {
          font-size: clamp(1.5rem, 5vw, 2.5rem);
          font-weight: 700;
          background: linear-gradient(135deg, #60a5fa, #34d399);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-bottom: 0.5rem;
          letter-spacing: -0.5px;
        }

        .header p {
          color: #94a3b8;
          font-size: 0.95rem;
          margin-bottom: 1.5rem;
        }

        .input-section {
          background: rgba(30, 41, 59, 0.8);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(148, 163, 184, 0.2);
          border-radius: 12px;
          padding: 1.5rem;
          margin-bottom: 2rem;
          display: flex;
          gap: 0.75rem;
          flex-wrap: wrap;
        }

        .input-section input {
          flex: 1;
          min-width: 200px;
          background: rgba(15, 23, 42, 0.6);
          border: 1px solid rgba(148, 163, 184, 0.3);
          color: #e2e8f0;
          padding: 0.75rem 1rem;
          border-radius: 8px;
          font-size: 0.95rem;
          transition: all 0.2s;
        }

        .input-section input:focus {
          outline: none;
          background: rgba(15, 23, 42, 0.9);
          border-color: #60a5fa;
          box-shadow: 0 0 0 3px rgba(96, 165, 250, 0.1);
        }

        .input-section input::placeholder {
          color: #64748b;
        }

        .input-section button {
          background: linear-gradient(135deg, #60a5fa, #3b82f6);
          border: none;
          color: white;
          padding: 0.75rem 1.5rem;
          border-radius: 8px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
          white-space: nowrap;
        }

        .input-section button:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 16px rgba(96, 165, 250, 0.3);
        }

        .input-section button:active {
          transform: translateY(0);
        }

        .week-nav {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 1rem;
          margin-bottom: 2rem;
          flex-wrap: wrap;
        }

        .week-nav button {
          background: rgba(30, 41, 59, 0.8);
          border: 1px solid rgba(148, 163, 184, 0.2);
          color: #e2e8f0;
          padding: 0.5rem 1rem;
          border-radius: 6px;
          cursor: pointer;
          font-size: 0.85rem;
          transition: all 0.2s;
        }

        .week-nav button:hover {
          background: rgba(30, 41, 59, 1);
          border-color: rgba(148, 163, 184, 0.4);
        }

        .week-nav button.active {
          background: linear-gradient(135deg, #60a5fa, #3b82f6);
          border-color: #60a5fa;
        }

        .week-label {
          color: #cbd5e1;
          font-weight: 600;
          text-align: center;
          min-width: 150px;
          font-size: 0.9rem;
        }

        .empty-state {
          text-align: center;
          padding: 3rem 1rem;
          color: #64748b;
        }

        .empty-state-icon {
          font-size: 3rem;
          margin-bottom: 1rem;
          opacity: 0.5;
        }

        .empty-state h2 {
          color: #cbd5e1;
          margin-bottom: 0.5rem;
          font-size: 1.2rem;
        }

        .grid-container {
          background: rgba(30, 41, 59, 0.6);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(148, 163, 184, 0.2);
          border-radius: 12px;
          padding: 1rem;
          overflow-x: auto;
        }

        .habit-grid {
          display: grid;
          grid-template-columns: minmax(140px, 1fr) repeat(7, minmax(45px, 1fr));
          gap: 0.5rem;
          min-width: fit-content;
        }

        @media (max-width: 600px) {
          .habit-grid {
            grid-template-columns: minmax(100px, 1fr) repeat(7, minmax(35px, 1fr));
            gap: 0.25rem;
          }
        }

        .day-header {
          text-align: center;
          font-weight: 700;
          color: #cbd5e1;
          padding: 0.75rem 0.5rem;
          font-size: clamp(0.7rem, 2vw, 0.85rem);
          text-transform: uppercase;
          letter-spacing: 0.5px;
          border-bottom: 2px solid rgba(96, 165, 250, 0.2);
        }

        .day-header.today {
          background: rgba(96, 165, 250, 0.1);
          border-bottom-color: #60a5fa;
          color: #60a5fa;
        }

        .habit-name-cell {
          padding: 0.75rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          border-radius: 6px;
          background: rgba(15, 23, 42, 0.4);
          position: relative;
          border: 1px solid transparent;
          transition: all 0.2s;
        }

        .habit-name-cell:hover {
          background: rgba(15, 23, 42, 0.6);
          border-color: rgba(148, 163, 184, 0.2);
        }

        .habit-name-input {
          flex: 1;
          background: rgba(15, 23, 42, 0.8);
          border: 1px solid #60a5fa;
          color: #e2e8f0;
          padding: 0.4rem 0.6rem;
          border-radius: 4px;
          font-size: 0.85rem;
        }

        .habit-name-input:focus {
          outline: none;
        }

        .habit-name-text {
          font-size: clamp(0.75rem, 2vw, 0.9rem);
          font-weight: 500;
          flex: 1;
          cursor: pointer;
          padding: 0.25rem 0.5rem;
          border-radius: 4px;
          transition: all 0.2s;
        }

        .habit-name-text:hover {
          background: rgba(96, 165, 250, 0.1);
          color: #60a5fa;
        }

        .streak-badge {
          background: linear-gradient(135deg, #34d399, #10b981);
          color: white;
          padding: 0.2rem 0.6rem;
          border-radius: 12px;
          font-size: 0.75rem;
          font-weight: 700;
          white-space: nowrap;
          min-width: 40px;
          text-align: center;
        }

        .streak-badge.zero {
          background: rgba(148, 163, 184, 0.3);
          color: #94a3b8;
        }

        .delete-btn {
          background: rgba(239, 68, 68, 0.2);
          border: none;
          color: #ef4444;
          width: 24px;
          height: 24px;
          border-radius: 4px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.9rem;
          transition: all 0.2s;
          opacity: 0;
        }

        .habit-name-cell:hover .delete-btn {
          opacity: 1;
        }

        .delete-btn:hover {
          background: rgba(239, 68, 68, 0.4);
        }

        .checkbox-cell {
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 0.5rem;
          cursor: pointer;
          border-radius: 6px;
          background: rgba(15, 23, 42, 0.3);
          border: 1px solid rgba(148, 163, 184, 0.1);
          transition: all 0.2s;
          aspect-ratio: 1;
          font-size: 1.2rem;
        }

        .checkbox-cell:hover {
          background: rgba(96, 165, 250, 0.15);
          border-color: rgba(96, 165, 250, 0.3);
        }

        .checkbox-cell.checked {
          background: linear-gradient(135deg, #34d399, #10b981);
          border-color: #10b981;
          color: white;
          font-weight: 700;
        }

        .checkbox-cell.checked:hover {
          background: linear-gradient(135deg, #10b981, #059669);
          box-shadow: 0 4px 12px rgba(52, 211, 153, 0.3);
        }

        .checkbox-cell.today {
          border: 2px solid #60a5fa;
          background: rgba(96, 165, 250, 0.08);
        }

        .checkbox-cell.today.checked {
          background: linear-gradient(135deg, #34d399, #10b981);
          border-color: #60a5fa;
          box-shadow: 0 0 0 2px rgba(96, 165, 250, 0.3);
        }

        .checkbox-cell.today:not(.checked):hover {
          background: rgba(96, 165, 250, 0.2);
        }

        @media (max-width: 768px) {
          .habit-tracker {
            padding: 1rem 0.75rem;
          }

          .input-section {
            flex-direction: column;
          }

          .input-section input {
            min-width: auto;
          }

          .week-nav {
            gap: 0.5rem;
          }

          .week-label {
            order: -1;
            width: 100%;
            margin-bottom: 0.5rem;
          }

          .header h1 {
            font-size: 1.5rem;
          }

          .header p {
            font-size: 0.85rem;
          }

          .grid-container {
            padding: 0.75rem;
          }
        }

        @media (max-width: 360px) {
          .habit-grid {
            grid-template-columns: minmax(80px, 1fr) repeat(7, minmax(30px, 1fr));
          }

          .habit-name-cell {
            padding: 0.5rem;
          }

          .checkbox-cell {
            font-size: 1rem;
          }

          .day-header {
            padding: 0.5rem 0.25rem;
            font-size: 0.65rem;
          }

          .streak-badge {
            min-width: 35px;
            font-size: 0.65rem;
            padding: 0.15rem 0.4rem;
          }

          .delete-btn {
            width: 20px;
            height: 20px;
            font-size: 0.8rem;
          }

          .header h1 {
            font-size: 1.2rem;
          }
        }

        /* Animations */
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .checkbox-cell.checked {
          animation: slideIn 0.2s ease-out;
        }

        /* Focus visible for accessibility */
        button:focus-visible,
        input:focus-visible {
          outline: 2px solid #60a5fa;
          outline-offset: 2px;
        }

        .checkbox-cell:focus-visible {
          outline: 2px solid #60a5fa;
          outline-offset: 1px;
        }
      `}</style>

      <div className="header">
        <h1>📊 Habit Tracker</h1>
        <p>Build streaks, track progress, stay consistent</p>
      </div>

      <div className="input-section">
        <input
          type="text"
          value={newHabitName}
          onChange={e => setNewHabitName(e.target.value)}
          onKeyPress={e => e.key === 'Enter' && addHabit()}
          placeholder="Add a new habit (e.g., Read 30 min, Exercise)"
          aria-label="New habit name"
        />
        <button onClick={addHabit} aria-label="Add habit">+ Add Habit</button>
      </div>

      {habits.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">🌱</div>
          <h2>No habits yet</h2>
          <p>Start by adding your first habit above. Begin small, stay consistent!</p>
        </div>
      ) : (
        <>
          <div className="week-nav">
            <button 
              onClick={() => setCurrentWeekStart(new Date(currentWeekStart.getTime() - 7 * 24 * 60 * 60 * 1000))}
              aria-label="Previous week"
            >
              ← Prev
            </button>
            <div className="week-label">
              {currentWeekStart.toLocaleDateString()} - {new Date(currentWeekStart.getTime() + 6 * 24 * 60 * 60 * 1000).toLocaleDateString()}
              {isCurrentWeek && ' (This week)'}
            </div>
            <button 
              onClick={() => setCurrentWeekStart(new Date(currentWeekStart.getTime() + 7 * 24 * 60 * 60 * 1000))}
              aria-label="Next week"
            >
              Next →
            </button>
            {!isCurrentWeek && (
              <button 
                className="active"
                onClick={() => setCurrentWeekStart(getMondayOfWeek(today))}
                aria-label="Back to this week"
              >
                ↻ Today
              </button>
            )}
          </div>

          <div className="grid-container">
            <div className="habit-grid">
              {/* Headers */}
              <div style={{ gridColumn: '1', gridRow: '1' }}></div>
              {weekDays.map(day => (
                <div
                  key={day.toISOString()}
                  className={`day-header ${day.toISOString().split('T')[0] === todayStr ? 'today' : ''}`}
                >
                  {day.toLocaleDateString('en-US', { weekday: 'short' })}
                  <br />
                  <span style={{ fontSize: '0.7em', opacity: 0.8 }}>
                    {day.getDate()}
                  </span>
                </div>
              ))}

              {/* Habit rows */}
              {habits.map((habit, habitIdx) => (
                <React.Fragment key={habit.id}>
                  <div className="habit-name-cell">
                    {editingId === habit.id ? (
                      <>
                        <input
                          type="text"
                          className="habit-name-input"
                          value={editingName}
                          onChange={e => setEditingName(e.target.value)}
                          onBlur={() => updateHabit(habit.id, editingName)}
                          onKeyPress={e => e.key === 'Enter' && updateHabit(habit.id, editingName)}
                          autoFocus
                        />
                      </>
                    ) : (
                      <>
                        <div
                          className="habit-name-text"
                          onClick={() => {
                            setEditingId(habit.id);
                            setEditingName(habit.name);
                          }}
                        >
                          {habit.name}
                        </div>
                        <div className={`streak-badge ${getStreak(habit.id) === 0 ? 'zero' : ''}`}>
                          🔥 {getStreak(habit.id)}
                        </div>
                        <button
                          className="delete-btn"
                          onClick={() => deleteHabit(habit.id)}
                          aria-label={`Delete ${habit.name}`}
                        >
                          ✕
                        </button>
                      </>
                    )}
                  </div>

                  {weekDays.map(day => {
                    const dateStr = day.toISOString().split('T')[0];
                    const key = `${habit.id}-${dateStr}`;
                    const isChecked = checkmarks[key] || false;
                    const isTodayColumn = dateStr === todayStr;

                    return (
                      <div
                        key={key}
                        className={`checkbox-cell ${isChecked ? 'checked' : ''} ${isTodayColumn ? 'today' : ''}`}
                        onClick={() => toggleCheckmark(habit.id, day)}
                        role="button"
                        tabIndex={0}
                        onKeyPress={e => (e.key === ' ' || e.key === 'Enter') && toggleCheckmark(habit.id, day)}
                        aria-label={`${habit.name} on ${day.toLocaleDateString()}: ${isChecked ? 'Completed' : 'Not completed'}`}
                        aria-pressed={isChecked}
                      >
                        {isChecked ? '✓' : ''}
                      </div>
                    );
                  })}
                </React.Fragment>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default HabitTracker;
