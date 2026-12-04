import { Square } from "lucide-react"

type TaskListProps = {
  tasks: string[]
}

function TaskList({ tasks }: TaskListProps) {
  return (
    <ul className="space-y-3">
      {tasks.map((task) => (
        <li key={task} className="flex items-center gap-3">
          <Square size={20} />
          <span>{task}</span>
        </li>
      ))}
    </ul>
  )
}

export default TaskList
