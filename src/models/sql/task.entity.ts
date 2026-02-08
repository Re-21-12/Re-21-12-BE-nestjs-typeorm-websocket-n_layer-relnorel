import { Entity, Column } from 'typeorm';
import { BaseEntity } from './base.entity';
import { TaskStatus, TaskPriority } from '../../enums/task.enum';
@Entity('Tasks')
export class Task extends BaseEntity {
  @Column()
  title!: string;

  @Column({ type: 'text', nullable: true })
  description!: string;

  @Column({
    type: 'nvarchar',
    length: 20,
    default: TaskStatus.PENDING,
  })
  status!: TaskStatus;

  @Column({ type: 'datetime', nullable: true })
  dueDate!: Date;

  @Column({ type: 'datetime', nullable: true })
  completedAt!: Date;

  @Column({ type: 'simple-array', nullable: true })
  attachments!: string[];

  @Column({ default: false })
  isReminderActive!: boolean;

  @Column({ type: 'int', default: 0 })
  reminderIntervalMinutes!: number;

  @Column({ type: 'nvarchar', length: 10, nullable: true })
  priority!: TaskPriority;
}
