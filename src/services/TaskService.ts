import { Task } from '../models/Task';
import type { TaskRepository } from '../repositories/TaskRepository';
import { InMemoryTaskRepository } from '../repositories/InMemoryTaskRepository';
import { AddTaskCommand } from '../commands/AddTaskCommand';
import { CompleteTaskCommand } from '../commands/CompleteTaskCommand';
import { EditTaskCommand } from '../commands/EditTaskCommand';
import { DeleteTaskCommand } from '../commands/DeleteTaskCommand';

export interface Observer {
  update(tasks: Task[]): void;
}

export class TaskService {
  private repo: TaskRepository;
  private observers: Observer[] = [];

  constructor() {
    this.repo = new InMemoryTaskRepository();
  }

  attach(o: Observer) {
    this.observers.push(o);
  }

  detach(o: Observer) {
    this.observers = this.observers.filter(obs => obs !== o);
  }

  notify() {
    const tasks = this.listTasks();
    this.observers.forEach(o => o.update(tasks));
  }

  addTask(title: string): string {
    const cmd = new AddTaskCommand(title, this.repo);
    const id = cmd.execute();
    this.notify();
    return id;
  }

  completeTask(id: string) {
    const cmd = new CompleteTaskCommand(id, this.repo);
    cmd.execute();
    this.notify();
  }

  editTask(id: string, title: string) {
    const cmd = new EditTaskCommand(id, title, this.repo);
    cmd.execute();
    this.notify();
  }

  deleteTask(id: string) {
    const cmd = new DeleteTaskCommand(id, this.repo);
    cmd.execute();
    this.notify();
  }

  listTasks(): Task[] {
    return this.repo.getAll();
  }
}
