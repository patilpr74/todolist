import { Injectable } from '@angular/core';
import { IStudent } from '../models/student';

@Injectable({ providedIn: 'root' })
export class StudentService {
  private students: IStudent[] = [
    { id: '1', name: 'John Doe', age: 20, gender: 'Male', department: 'Science' },
    { id: '2', name: 'Jane Smith', age: 22, gender: 'Female', department: 'Commerce' },
    { id: '3', name: 'Mike Johnson', age: 21, gender: 'Male', department: 'Arts' }
  ];

  getAll() { return this.students; }

  add(s: IStudent) { this.students.push(s); }

  remove(id: string) { this.students = this.students.filter(x => x.id !== id); }

  update(updated: IStudent) {
    const i = this.students.findIndex(s => s.id === updated.id);
    if (i > -1) this.students[i] = updated;
  }
}
