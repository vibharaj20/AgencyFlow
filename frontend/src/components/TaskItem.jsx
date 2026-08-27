import "../styles/TaskItem.css";

function TaskItem({ task, onTaskComplete }) {
    return (
        <div className="task-item">
            <input
                type="checkbox"
                checked={task.completed}
                onChange={() => onTaskComplete(task)}
                className="task-checkbox"
            />
            <span className={task.completed ? "task-text completed" : "task-text"}>
                {task.name}
            </span>
            <span className="task-status">
                {task.completed ? "✓ Completed" : "○ Pending"}
            </span>
        </div>
    );
}

export default TaskItem;
