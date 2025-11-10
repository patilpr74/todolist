import { Injectable } from '@angular/core';
import { ITodo } from '../models/todo';

@Injectable({ providedIn: 'root' })
export class TodoService {
  private todos: ITodo[] = [
    { todoItem: 'Buy groceries', todoId: '1', status: 'Pending', createdAt: '11/01/2025, 5:30 AM' },
    { todoItem: 'Walk the dog', todoId: '2', status: 'Completed', createdAt: '11/02/2025, 5:30 AM' },
    { todoItem: 'Read a book', todoId: '3', status: 'Pending', createdAt: '11/03/2025, 5:30 AM' },
    // extras to match screenshot counts
    { todoItem: 'Implement Todo List', todoId: '4', status: 'In Progress', createdAt: '11/03/2025, 5:30 AM' },
    { todoItem: 'Add Routing', todoId: '5', status: 'Pending', createdAt: '11/04/2025, 5:30 AM' }
  ];

  getAll() { return this.todos; }

  add(t: ITodo) { this.todos.unshift(t); }

  remove(id: string) { this.todos = this.todos.filter(x => x.todoId !== id); }

  updateStatus(id: string, status: ITodo['status']) {
    const i = this.todos.findIndex(t => t.todoId === id);
    if (i > -1) this.todos[i].status = status;
  }
}
