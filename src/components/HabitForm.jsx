// src/components/HabitForm.jsx
import { useState } from "react";

function HabitForm({ onAddHabit }) {
  const [name, setName] = useState("");
  const [goal, setGoal] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onAddHabit(name, goal);
    setName("");
    setGoal("");
  };

  const isDisabled =
    !name.trim() || !goal || Number(goal) <= 0 || !Number.isFinite(Number(goal));

  return (
    <div>
      <h2>Create a new habit</h2>
      <form className="habit-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="habit-name">Habit name</label>
          <input
            id="habit-name"
            type="text"
            placeholder="Drink water"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="habit-goal">Daily goal (times)</label>
          <input
            id="habit-goal"
            type="number"
            min="1"
            step="1"
            placeholder="8"
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
          />
        </div>

        <button type="submit" disabled={isDisabled}>
          Add habit
        </button>
      </form>
    </div>
  );
}

export default HabitForm;
