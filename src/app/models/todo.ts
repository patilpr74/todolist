export interface ITodo {
  todoItem: string;
  todoId: string;
  status: 'Completed' | 'In Progress' | 'Pending';
  createdAt: string;
}
