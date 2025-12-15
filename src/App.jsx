// src/App.jsx
import { useEffect, useState } from "react";
import HabitForm from "./components/HabitForm.jsx";
import HabitList from "./components/HabitList.jsx";
import ProgressSummary from "./components/ProgressSummary.jsx";

function App() {
  const [habits, setHabits] = useState(() => {
    const stored = localStorage.getItem("habits");
    return stored ? JSON.parse(stored) : [];
  });

  // Persist to localStorage (FR009)
  useEffect(() => {
    localStorage.setItem("habits", JSON.stringify(habits));
  }, [habits]);

  // Add new habit (FR004)
  const handleAddHabit = (name, goal) => {
    const trimmedName = name.trim();
    const numericGoal = Number(goal);

    if (!trimmedName || numericGoal <= 0) return;

    const newHabit = {
      id: crypto.randomUUID ? crypto.randomUUID() : Date.now(),
      name: trimmedName,
      goal: numericGoal,
      count: 0,
    };

    setHabits((prev) => [...prev, newHabit]);
  };

  // Increment / decrement (FR005)
  const handleIncrement = (id) => {
    setHabits((prev) =>
      prev.map((habit) =>
        habit.id === id
          ? { ...habit, count: Math.min(habit.goal, habit.count + 1) }
          : habit
      )
    );
  };

  const handleDecrement = (id) => {
    setHabits((prev) =>
      prev.map((habit) =>
        habit.id === id
          ? { ...habit, count: Math.max(0, habit.count - 1) }
          : habit
      )
    );
  };

  // Optional: reset a habit for the next day
  const handleReset = (id) => {
    setHabits((prev) =>
      prev.map((habit) =>
        habit.id === id ? { ...habit, count: 0 } : habit
      )
    );
  };

  const handleDelete = (id) => {
    setHabits((prev) => prev.filter((habit) => habit.id !== id));
  };

  // Total progress (FR006 + FR007)
  const totalHabits = habits.length;
  const completedHabits = habits.filter(
    (habit) => habit.goal > 0 && habit.count >= habit.goal
  ).length;

  const totalGoal = habits.reduce((sum, h) => sum + h.goal, 0);
  const totalCount = habits.reduce((sum, h) => sum + h.count, 0);
  const percentage =
    totalGoal > 0 ? Math.round((totalCount / totalGoal) * 100) : 0;

  return (
    <div className="app">
      <header className="app-header">
        <h1>Habit Tracker</h1>
        <p className="subtitle">
          Track your daily goals and pretend your life is under control.
        </p>
      </header>

      <main className="content">
        <section className="card card-form">
          <HabitForm onAddHabit={handleAddHabit} />
        </section>

        <section className="card card-summary">
          <ProgressSummary
            totalHabits={totalHabits}
            completedHabits={completedHabits}
            percentage={percentage}
          />
        </section>

        <section className="card card-list">
          <HabitList
            habits={habits}
            onIncrement={handleIncrement}
            onDecrement={handleDecrement}
            onReset={handleReset}
            onDelete={handleDelete}
          />
        </section>
      </main>

      <footer className="footer">
        <small>Data is stored locally in this browser.</small>
      </footer>
    </div>
  );
}

export default App;
