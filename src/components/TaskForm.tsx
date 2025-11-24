
import React, { useState, useEffect } from 'react';
import { Input } from "./ui/input";
import { Button } from "./ui/button";

interface TaskFormProps {
  initialTitle?: string;
  onSubmit: (title: string) => void;
  onCancel?: () => void;
}

const TaskForm: React.FC<TaskFormProps> = ({ initialTitle = '', onSubmit, onCancel }) => {
  const [title, setTitle] = useState(initialTitle);
  const [error, setError] = useState('');

  useEffect(() => {
    setTitle(initialTitle);
  }, [initialTitle]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Tytuł zadania jest wymagany.');
      return;
    }
    if (title.length > 200) {
      setError('Tytuł zadania nie może przekraczać 200 znaków.');
      return;
    }
    setError('');
    onSubmit(title.trim());
    setTitle('');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-2">
      <Input
        value={title}
        onChange={e => setTitle(e.target.value)}
        placeholder="Tytuł zadania..."
        maxLength={200}
        required
      />
      {error && <div className="text-destructive text-sm">{error}</div>}
      <div className="flex gap-2">
        <Button type="submit">Zapisz</Button>
        {onCancel && <Button type="button" variant="outline" onClick={onCancel}>Anuluj</Button>}
      </div>
    </form>
  );
};
export default TaskForm;
