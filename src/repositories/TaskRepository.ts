
import { Task } from '../models/Task';
export interface TaskRepository {
  add(task: Task): void;
  getById(id: string): Task | undefined;
  getAll(): Task[];
  update(task: Task): void;
  remove(id: string): void;
}
