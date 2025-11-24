// CompleteTaskCommand.ts
// Command for completing a task
import type { TaskRepository } from '../repositories/TaskRepository';

export class CompleteTaskCommand {
  private taskId: string;
  private repo: TaskRepository;

  constructor(taskId: string, repo: TaskRepository) {
    this.taskId = taskId;
    this.repo = repo;
  }

  execute() {
    const task = this.repo.getById(this.taskId);
    if (task && task.status === 'Do_zrobienia') {
      task.markCompleted();
      this.repo.update(task);
    }
  }
}
