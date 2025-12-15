// src/components/HabitList.jsx
import HabitCard from "./HabitCard.jsx";

function HabitList({ habits, onIncrement, onDecrement, onReset, onDelete }) {
  if (!habits.length) {
    return (
      <div>
        <h2>Your habits</h2>
        <p className="empty-state">
          No habits yet. Create one above and start pretending you’re organized.
        </p>
      </div>
    );
  }

  return (
    <div>
      <h2>Your habits</h2>
      <div className="habit-grid">
        {habits.map((habit) => (
          <HabitCard
            key={habit.id}
            habit={habit}
            onIncrement={onIncrement}
            onDecrement={onDecrement}
            onReset={onReset}
            onDelete={onDelete}
          />
        ))}
      </div>
    </div>
  );
}

export default HabitList;
