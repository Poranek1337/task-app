import { useEffect, useState } from 'react';
import './App.css';
import TaskList from './components/TaskList';
import TaskForm from './components/TaskForm';
import ConfirmDialog from './components/ConfirmDialog';
import { Task } from './models/Task';
import { TaskService } from './services/TaskService';
import type { Observer } from './services/TaskService';
import { Card } from "./components/ui/card";
import { Button } from "./components/ui/button";

const service = new TaskService();

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [showConfirm, setShowConfirm] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  useEffect(() => {
    const obs: Observer = { update: setTasks };
    service.attach(obs);
    setTasks(service.listTasks());
    return () => service.detach(obs);
  }, []);

  const handleAdd = () => {
    setEditId(null);
    setShowForm(true);
  };

  const handleEdit = (id: string) => {
    setEditId(id);
    setShowForm(true);
  };

  const handleFormSubmit = (title: string) => {
    if (editId) {
      service.editTask(editId, title);
    } else {
      service.addTask(title);
    }
    setShowForm(false);
    setEditId(null);
  };

  const handleComplete = (id: string) => {
    service.completeTask(id);
  };

  const handleDelete = (id: string) => {
    setDeleteId(id);
    setShowConfirm(true);
  };

  const confirmDelete = () => {
    if (deleteId) {
      service.deleteTask(deleteId);
    }
    setShowConfirm(false);
    setDeleteId(null);
  };

  const cancelDelete = () => {
    setShowConfirm(false);
    setDeleteId(null);
  };

  const cancelForm = () => {
    setShowForm(false);
    setEditId(null);
  };

  const editTitle = editId ? tasks.find(t => t.id === editId)?.title || '' : '';

  return (
    <div className="max-w-xl mx-auto py-8 px-4">
      <Card className="p-6 mb-6">
        <h1 className="text-2xl font-bold mb-4">Moje zadania</h1>
        <Button onClick={handleAdd} className="mb-4">Dodaj zadanie</Button>
        <TaskList
          tasks={tasks}
          onComplete={handleComplete}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </Card>
      {showForm && (
        <Card className="p-6 mb-6">
          <TaskForm
            initialTitle={editTitle}
            onSubmit={handleFormSubmit}
            onCancel={cancelForm}
          />
        </Card>
      )}
      <ConfirmDialog
        open={showConfirm}
        onConfirm={confirmDelete}
        onCancel={cancelDelete}
        message="Czy na pewno chcesz usunąć to zadanie?"
      />
    </div>
  );
}

export default App;
