// TaskList.tsx
// Displays the list of tasks
import React from 'react';
import { Task } from '../models/Task';
import TaskItem from './TaskItem';
import { Card } from "./ui/card";

type TaskListProps = {
  tasks: Task[];
  onComplete: (id: string) => void;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
};

const TaskList: React.FC<TaskListProps> = ({ tasks, onComplete, onEdit, onDelete }) => {
  return (
    <div className="space-y-4">
      {tasks.length === 0 ? (
        <Card className="p-4 text-center">Brak zadań</Card>
      ) : (
        tasks.map(task => (
          <TaskItem
            key={task.id}
            task={task}
            onComplete={onComplete}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))
      )}
    </div>
  );
};
export default TaskList;
