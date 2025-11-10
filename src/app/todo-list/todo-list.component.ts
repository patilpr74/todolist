import { Component } from '@angular/core';

interface TodoTask {
  id: number;
  title: string;
  description: string;
  status: 'Completed' | 'In Progress' | 'Pending';
  createdAt: string;
}

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss']
})
export class TodoListComponent {
  todos: TodoTask[] = [
    {
      id: 1,
      title: 'Learn Angular Components',
      description: 'Study Angular component architecture and lifecycle hooks',
      status: 'Completed',
      createdAt: '11/1/25, 5:30 AM'
    },
    {
      id: 2,
      title: 'Implement Todo List',
      description: 'Create a functional todo list with CRUD operations',
      status: 'In Progress',
      createdAt: '11/3/25, 5:30 AM'
    },
    {
      id: 3,
      title: 'Add Routing',
      description: 'Set up Angular routing for navigation between components',
      status: 'Pending',
      createdAt: '11/4/25, 5:30 AM'
    },
    {
      id: 4,
      title: 'Style with SCSS',
      description: 'Apply modern styling and responsive design to the application',
      status: 'Pending',
      createdAt: '11/5/25, 5:30 AM'
    },
    {
      id: 5,
      title: 'Add Form Validation',
      description: 'Implement reactive forms with proper validation rules',
      status: 'Pending',
      createdAt: '11/6/25, 5:30 AM'
    }
  ];

  get completedCount() {
    return this.todos.filter(t => t.status === 'Completed').length;
  }

  get inProgressCount() {
    return this.todos.filter(t => t.status === 'In Progress').length;
  }

  get pendingCount() {
    return this.todos.filter(t => t.status === 'Pending').length;
  }

  getStatusClass(status: string) {
    return {
      'completed': status === 'Completed',
      'in-progress': status === 'In Progress',
      'pending': status === 'Pending'
    };
  }
}
