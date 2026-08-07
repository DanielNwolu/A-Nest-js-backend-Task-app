import { Injectable, NotFoundException } from '@nestjs/common';
import { v4 as uuid } from 'uuid';
import { Task } from './tasks.model';
import { CreateTaskDto } from './dto/create-tasks.dto';

@Injectable()
export class TasksService {
  private tasks: Task[] = [];

  findAll(): Task[] {
    return this.tasks;
  }

  findOne(id: string): Task {
    const task = this.tasks.find((t) => t.id === id);
    if (!task) throw new NotFoundException(`Task ${id} not found`);
    return task;
  }

  create(dto: CreateTaskDto): Task {
    const task: Task = {
      id: uuid(),
      title: dto.title,
      description: dto.description,
      status: 'OPEN',
    };
    this.tasks.push(task);
    return task;
  }

  updateStatus(id: string, status: Task['status']): Task {
    const task = this.findOne(id);
    task.status = status;
    return task;
  }

  remove(id: string): void {
    this.findOne(id); // throws if not found
    this.tasks = this.tasks.filter((t) => t.id !== id);
  }
}