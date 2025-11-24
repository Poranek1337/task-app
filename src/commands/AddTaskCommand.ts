// AddTaskCommand.ts
// Command for adding a task
import { Task } from '../models/Task';
import type { TaskRepository } from "../repositories/TaskRepository.ts";
import { v4 as uuidv4 } from 'uuid';

export class AddTaskCommand {
  private title: string;
  private repo: TaskRepository;

  constructor(title: string, repo: TaskRepository) {
    this.title = title;
    this.repo = repo;
  }

  execute(): string {
    if (!this.title || this.title.length > 200) {
      throw new Error('Tytuł zadania musi mieć od 1 do 200 znaków.');
    }
    const id = uuidv4();
    const task = new Task(id, this.title);
    this.repo.add(task);
    return id;
  }
}
