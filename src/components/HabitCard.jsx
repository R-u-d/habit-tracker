// src/components/HabitCard.jsx
function HabitCard({ habit, onIncrement, onDecrement, onReset, onDelete }) {
  const isComplete = habit.goal > 0 && habit.count >= habit.goal;

  return (
    <article className={`habit-card ${isComplete ? "habit-complete" : ""}`}>
      <header className="habit-header">
        <h3>{habit.name}</h3>
        <button
          className="delete-btn"
          type="button"
          onClick={() => onDelete(habit.id)}
          aria-label={`Delete habit ${habit.name}`}
        >
          ✕
        </button>
      </header>

      <p className="habit-goal">
        Goal: <strong>{habit.goal}</strong> / day
      </p>

      <div className="habit-progress">
        <span className="habit-counter">
          {habit.count} / {habit.goal}
        </span>

        <div className="habit-buttons">
          <button
            type="button"
            onClick={() => onDecrement(habit.id)}
            disabled={habit.count === 0}
          >
            −
          </button>
          <button
            type="button"
            onClick={() => onIncrement(habit.id)}
            disabled={habit.count >= habit.goal}
          >
            +
          </button>
        </div>
      </div>

      <div className="habit-footer">
        {isComplete ? (
          <span className="badge badge-complete">Completed</span>
        ) : (
          <span className="badge badge-active">
            {habit.goal - habit.count} to go
          </span>
        )}

        <button type="button" className="reset-btn" onClick={() => onReset(habit.id)}>
          Reset for today
        </button>
      </div>
    </article>
  );
}

export default HabitCard;
