// TaskItem.tsx
// Displays a single task item
import React from 'react';
import { Task } from '../models/Task';
import { TaskStatus } from '../models/TaskStatus';
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";

type TaskItemProps = {
  task: Task;
  onComplete: (id: string) => void;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
};

const TaskItem: React.FC<TaskItemProps> = ({ task, onComplete, onEdit, onDelete }) => {
  const isCompleted = task.status === TaskStatus.Zrealizowane;
  return (
    <Card className="flex items-center justify-between p-4">
      <div>
        <div className={`font-semibold ${isCompleted ? 'line-through text-muted-foreground' : ''}`}>{task.title}</div>
        <Badge variant={isCompleted ? 'destructive' : 'default'}>
          {isCompleted ? 'Zrealizowane' : 'Do zrobienia'}
        </Badge>
      </div>
      <div className="flex gap-2">
        <Button
          variant="success"
          size="sm"
          disabled={isCompleted}
          onClick={() => onComplete(task.id)}
        >
          Oznacz jako zrealizowane
        </Button>
        <Button
          variant="outline"
          size="sm"
          disabled={isCompleted}
          onClick={() => onEdit(task.id)}
        >
          Edytuj
        </Button>
        <Button
          variant="destructive"
          size="sm"
          disabled={isCompleted}
          onClick={() => onDelete(task.id)}
        >
          Usuń
        </Button>
      </div>
    </Card>
  );
};
export default TaskItem;
