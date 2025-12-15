// src/components/ProgressSummary.jsx
function ProgressSummary({ totalHabits, completedHabits, percentage }) {
  return (
    <div className="summary">
      <h2>Today&apos;s progress</h2>

      {totalHabits === 0 ? (
        <p>No habits yet. Create one to start tracking.</p>
      ) : (
        <>
          <p>
            Completed habits:{" "}
            <strong>
              {completedHabits} / {totalHabits}
            </strong>
          </p>
          <div className="progress-bar">
            <div
              className="progress-bar-fill"
              style={{ width: `${percentage}%` }}
            ></div>
          </div>
          <p className="progress-percentage">{percentage}% of total goals</p>
        </>
      )}
    </div>
  );
}

export default ProgressSummary;
