import { TaskStatus, TaskPriority } from '../../enums/task.enum';
import {
  IsString,
  IsEnum,
  IsDateString,
  IsArray,
  IsBoolean,
  IsNumber,
  Min,
  IsOptional,
} from 'class-validator';

export class UpdateTaskDto {
  @IsString()
  @IsOptional()
  title: string = '';

  @IsString()
  @IsOptional()
  description: string = '';

  @IsEnum(TaskStatus)
  @IsOptional()
  status: TaskStatus = TaskStatus.PENDING;

  @IsDateString()
  @IsOptional()
  dueDate: Date = new Date();

  @IsDateString()
  @IsOptional()
  completedAt: Date | null = null;

  @IsEnum(TaskPriority)
  @IsOptional()
  priority: TaskPriority = TaskPriority.MEDIUM;

  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  attachments: string[] = [];

  @IsBoolean()
  @IsOptional()
  isReminderActive: boolean = false;

  @IsNumber()
  @Min(0)
  @IsOptional()
  reminderIntervalMinutes: number = 0;

  @IsBoolean()
  @IsOptional()
  isActive: boolean = true;
}
