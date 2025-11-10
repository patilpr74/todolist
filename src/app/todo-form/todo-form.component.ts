import { Component } from '@angular/core';

interface Todo {
  todoId: string;
  todoItem: string;
  status: 'Pending' | 'Completed';
}

@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.scss'],
})
export class TodoFormComponent {
  todos: Todo[] = [
    { todoId: '1', todoItem: 'Buy groceries', status: 'Pending' },
    { todoId: '2', todoItem: 'Walk the dog', status: 'Completed' },
    { todoId: '3', todoItem: 'Read a book', status: 'Pending' },
  ];

  todoText = '';
  editMode = false;
  editId: string | null = null;

  get pendingCount() {
    return this.todos.filter((t) => t.status === 'Pending').length;
  }
  get completedCount() {
    return this.todos.filter((t) => t.status === 'Completed').length;
  }

  addTodo() {
    if (!this.todoText.trim()) return;
    this.todos.push({
      todoId: Math.random().toString(36).substring(2, 9),
      todoItem: this.todoText,
      status: 'Pending',
    });
    this.todoText = '';
  }

  toggleStatus(t: Todo) {
    t.status = t.status === 'Pending' ? 'Completed' : 'Pending';
  }

  edit(todo: Todo) {
    this.editMode = true;
    this.editId = todo.todoId;
    this.todoText = todo.todoItem;
  }

  updateTodo() {
    if (!this.editId) return;
    const index = this.todos.findIndex((t) => t.todoId === this.editId);
    if (index !== -1) {
      this.todos[index].todoItem = this.todoText;
      this.cancelEdit();
    }
  }

  cancelEdit() {
    this.editMode = false;
    this.todoText = '';
    this.editId = null;
  }

  remove(id: string) {
    const confirmed = confirm('Are you sure you want to remove this todo?');
    if (confirmed) {
      this.todos = this.todos.filter((t) => t.todoId !== id);
    }
  }
}
