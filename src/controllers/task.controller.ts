import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  HttpCode,
  HttpStatus,
  ParseIntPipe,
} from '@nestjs/common';
import { TaskService } from '../services/task.service';
import { CreateTaskDto } from '../models/dtos/create-task.dto';
import { UpdateTaskDto } from '../models/dtos/update-task.dto';
import { Task } from '../models/sql/task.entity';
import { TaskStatus } from '../enums/task.enum';

@Controller('tasks')
export class TaskController {
  constructor(private readonly taskService: TaskService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createTaskDto: CreateTaskDto): Promise<Task> {
    return await this.taskService.create(createTaskDto);
  }

  @Get()
  async findAll(): Promise<Task[]> {
    return await this.taskService.findAll();
  }

  @Get('pending')
  async getPendingTasks(): Promise<Task[]> {
    return await this.taskService.getPendingTasks();
  }

  @Get('completed')
  async getCompletedTasks(): Promise<Task[]> {
    return await this.taskService.getCompletedTasks();
  }

  @Get('overdue')
  async getOverdueTasks(): Promise<Task[]> {
    return await this.taskService.findOverdueTasks();
  }

  @Get('status/:status')
  async findByStatus(@Param('status') status: TaskStatus): Promise<Task[]> {
    return await this.taskService.findByStatus(status);
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<Task> {
    return await this.taskService.findOne(id);
  }

  @Patch(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateTaskDto: UpdateTaskDto,
  ): Promise<Task> {
    return await this.taskService.update(id, updateTaskDto);
  }

  @Patch(':id/complete')
  async completeTask(@Param('id', ParseIntPipe) id: number): Promise<Task> {
    return await this.taskService.completeTask(id);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return await this.taskService.remove(id);
  }
}
