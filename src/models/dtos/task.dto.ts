export class TaskDto {
  title: string;
  description: string;
  status: string;
  dueDate: Date;
  completedAt: Date;
  priority: string;
  attachments: string[];
  isActive: boolean;
  isReminderActive: boolean;
  reminderIntervalMinutes: number;
}
