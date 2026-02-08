import { Injectable, NotFoundException } from '@nestjs/common';
import { TaskRepository } from '../repositories/task.repository';
import { CreateTaskDto } from '../models/dtos/create-task.dto';
import { UpdateTaskDto } from '../models/dtos/update-task.dto';
import { Task } from '../models/sql/task.entity';
import { TaskStatus } from '../enums/task.enum';
import { TaskDto } from 'src/models/dtos/task.dto';

@Injectable()
export class TaskService {
  constructor(private readonly taskRepository: TaskRepository) {}

  private mapEntityToDto(task: Task): TaskDto {
    return {
      title: task.title,
      description: task.description,
      status: task.status,
      dueDate: task.dueDate,
      completedAt: task.completedAt,
      priority: task.priority,
      attachments: task.attachments,
      isReminderActive: task.isReminderActive,
      reminderIntervalMinutes: task.reminderIntervalMinutes,
      isActive: task.isActive,
    };
  }

  async create(createTaskDto: CreateTaskDto): Promise<Task> {
    const task = new Task();
    task.title = createTaskDto.title;
    task.description = createTaskDto.description;
    task.status = createTaskDto.status;
    task.dueDate = createTaskDto.dueDate;
    task.priority = createTaskDto.priority;
    task.attachments = createTaskDto.attachments;
    task.isReminderActive = createTaskDto.isReminderActive;
    task.reminderIntervalMinutes = createTaskDto.reminderIntervalMinutes;
    task.createdAt = new Date();
    task.updatedAt = null
    const createdTask = await this.taskRepository.create(task);
    return this.mapEntityToDto(createdTask);
  }

  async findAll(): Promise<TaskDto[]> {
    const tasks = await this.taskRepository.findAll();
    return tasks.map((task) => this.mapEntityToDto(task));
  }

  async findOne(id: number): Promise<TaskDto> {
    const task = await this.taskRepository.findOne(id);
    if (!task) {
      throw new NotFoundException(`Task with ID ${id} not found`);
    }
    return this.mapEntityToDto(task);
  }

  async findByStatus(status: TaskStatus): Promise<TaskDto[]> {
    const tasks = await this.taskRepository.findByStatus(status);
    return tasks.map((task) => this.mapEntityToDto(task));
  }

  async findOverdueTasks(): Promise<TaskDto[]> {
    const tasks = await this.taskRepository.findOverdueTasks();
    return tasks.map((task) => this.mapEntityToDto(task));
  }

  async update(id: number, updateTaskDto: UpdateTaskDto): Promise<TaskDto> {
    const taskData: Partial<Task> = {
      title: updateTaskDto.title,
      description: updateTaskDto.description,
      status: updateTaskDto.status,
      dueDate: updateTaskDto.dueDate,
      completedAt: updateTaskDto.completedAt ?? undefined,
      priority: updateTaskDto.priority,
      attachments: updateTaskDto.attachments,
      isReminderActive: updateTaskDto.isReminderActive,
      reminderIntervalMinutes: updateTaskDto.reminderIntervalMinutes,
      isActive: updateTaskDto.isActive,
    };

    const task = await this.taskRepository.update(id, taskData);
    if (!task) {
      throw new NotFoundException(`Task with ID ${id} not found`);
    }
    return this.mapEntityToDto(task);
  }

  async remove(id: number): Promise<void> {
    const deleted = await this.taskRepository.softDelete(id);
    if (!deleted) {
      throw new NotFoundException(`Task with ID ${id} not found`);
    }
  }

  async completeTask(id: number): Promise<TaskDto> {
    const task = await this.taskRepository.completeTask(id);
    if (!task) {
      throw new NotFoundException(`Task with ID ${id} not found`);
    }
    return this.mapEntityToDto(task);
  }

  async getPendingTasks(): Promise<TaskDto[]> {
    const tasks = await this.taskRepository.findByStatus(TaskStatus.PENDING);
    return tasks.map((task) => this.mapEntityToDto(task));
  }

  async getCompletedTasks(): Promise<TaskDto[]> {
    const tasks = await this.taskRepository.findByStatus(TaskStatus.COMPLETED);
    return tasks.map((task) => this.mapEntityToDto(task));
  }
}
