import { Injectable } from '@nestjs/common';
import { Task } from '../models/sql/task.entity';
import { TaskStatus } from '../enums/task.enum';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class TaskRepository {
  constructor(
    @InjectRepository(Task)
    private readonly taskRepository: Repository<Task>,
  ) {}

  async create(task: Task): Promise<Task> {
    return await this.taskRepository.save(task);
  }

  async findAll(): Promise<Task[]> {
    return await this.taskRepository.find({
      where: { isActive: true },
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: number): Promise<Task | null> {
    return await this.taskRepository.findOne({
      where: { id, isActive: true },
    });
  }

  async findByStatus(status: TaskStatus): Promise<Task[]> {
    return await this.taskRepository.find({
      where: { status, isActive: true },
      order: { createdAt: 'DESC' },
    });
  }

  async findOverdueTasks(): Promise<Task[]> {
    return await this.taskRepository
      .createQueryBuilder('task')
      .where('task.dueDate < :now', { now: new Date() })
      .andWhere('task.status != :status', { status: TaskStatus.COMPLETED })
      .andWhere('task.isActive = :isActive', { isActive: true })
      .orderBy('task.dueDate', 'ASC')
      .getMany();
  }

  async update(id: number, taskData: Partial<Task>): Promise<Task | null> {
    await this.taskRepository.update({ id }, taskData);
    return this.findOne(id);
  }

  async softDelete(id: number): Promise<boolean> {
    const result = await this.taskRepository.update(
      { id },
      { isActive: false },
    );
    return (result?.affected ?? 0) > 0;
  }

  async hardDelete(id: number): Promise<boolean> {
    const result = await this.taskRepository.delete({ id });
    return (result?.affected ?? 0) > 0;
  }

  async completeTask(id: number): Promise<Task | null> {
    await this.taskRepository.update(
      { id },
      {
        status: TaskStatus.COMPLETED,
        completedAt: new Date(),
      },
    );
    return this.findOne(id);
  }
}
