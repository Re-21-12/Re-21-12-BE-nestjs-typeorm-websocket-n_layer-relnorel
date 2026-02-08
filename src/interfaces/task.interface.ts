import { TaskStatus, TaskPriority } from '../enums/task.enum';

export interface ITask {
  id: number;
  title: string;
  description?: string;
  status: TaskStatus;
  dueDate?: Date;
  completedAt?: Date;
  attachments?: string[];
  isReminderActive: boolean;
  reminderIntervalMinutes: number;
  priority?: TaskPriority;
  createdAt?: Date;
  createdBy?: number;
  updatedAt?: Date;
  updatedBy?: number;
  isActive: boolean;
}
