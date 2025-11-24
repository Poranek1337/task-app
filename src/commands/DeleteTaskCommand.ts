// DeleteTaskCommand.ts
// Command for deleting a task
import type { TaskRepository } from '../repositories/TaskRepository';

export class DeleteTaskCommand {
  private taskId: string;
  private repo: TaskRepository;

  constructor(taskId: string, repo: TaskRepository) {
    this.taskId = taskId;
    this.repo = repo;
  }

  execute() {
    const task = this.repo.getById(this.taskId);
    if (task && task.status === 'Do_zrobienia') {
      this.repo.remove(this.taskId);
    }
  }
}
