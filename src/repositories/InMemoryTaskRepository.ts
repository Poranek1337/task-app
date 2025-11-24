import type { TaskRepository } from './TaskRepository';
import { Task } from '../models/Task';

export class InMemoryTaskRepository implements TaskRepository {
  private storage: Map<string, Task> = new Map();
  private storageKey = 'tasks';

  constructor() {
    this.load();
  }

  private save() {
    const arr = Array.from(this.storage.values());
    localStorage.setItem(this.storageKey, JSON.stringify(arr));
  }

  private load() {
    const raw = localStorage.getItem(this.storageKey);
    if (raw) {
      const arr: Task[] = JSON.parse(raw);
      arr.forEach(obj => {
        const task = new Task(obj.id, obj.title);
        task.status = obj.status;
        task.createdAt = new Date(obj.createdAt);
        if (obj.completedAt) task.completedAt = new Date(obj.completedAt);
        this.storage.set(task.id, task);
      });
    }
  }

  add(task: Task) {
    this.storage.set(task.id, task);
    this.save();
  }

  getById(id: string) {
    return this.storage.get(id);
  }

  getAll() {
    return Array.from(this.storage.values());
  }

  update(task: Task) {
    this.storage.set(task.id, task);
    this.save();
  }

  remove(id: string) {
    this.storage.delete(id);
    this.save();
  }
}
