// Task.ts
// Task model class
import { TaskStatus } from './TaskStatus';
export class Task {
  id: string;
  title: string;
  status: TaskStatus;
  createdAt: Date;
  completedAt?: Date;

  constructor(id: string, title: string) {
    this.id = id;
    this.title = title;
    this.status = TaskStatus.Do_zrobienia;
    this.createdAt = new Date();
  }

  markCompleted() {
    if (this.status === TaskStatus.Do_zrobienia) {
      this.status = TaskStatus.Zrealizowane;
      this.completedAt = new Date();
    }
  }

  rename(title: string) {
    if (this.status === TaskStatus.Do_zrobienia) {
      this.title = title;
    }
  }
}
