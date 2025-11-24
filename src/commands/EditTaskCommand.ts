// EditTaskCommand.ts
// Command for editing a task
import type { TaskRepository } from '../repositories/TaskRepository';

export class EditTaskCommand {
  private taskId: string;
  private newTitle: string;
  private repo: TaskRepository;

  constructor(taskId: string, newTitle: string, repo: TaskRepository) {
    this.taskId = taskId;
    this.newTitle = newTitle;
    this.repo = repo;
  }

  execute() {
    if (!this.newTitle || this.newTitle.length > 200) {
      throw new Error('Tytuł zadania musi mieć od 1 do 200 znaków.');
    }
    const task = this.repo.getById(this.taskId);
    if (task && task.status === 'Do_zrobienia') {
      task.rename(this.newTitle);
      this.repo.update(task);
    }
  }
}
