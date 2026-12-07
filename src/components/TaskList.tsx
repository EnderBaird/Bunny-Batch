import { ChevronRight, Square } from "lucide-react";
import { Link } from "react-router-dom";

type TaskListProps = {
  tasks: string[];
};

function TaskList({ tasks }: TaskListProps) {
  return (
    <ul className="space-y-3">
      {tasks.map((task) => (
        <li key={task}>
          <Link
            /* to={`/tasks/${task.id}`}  */ to="/tasks"
            className="flex items-center gap-3"
          >
            <Square size={20} />
            <span className="flex-1">{task}</span>

            <ChevronRight className="shrink-0" />
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default TaskList;
