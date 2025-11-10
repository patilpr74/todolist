import { Component } from '@angular/core';

interface Student {
  id: number;
  name: string;
  age: number;
  gender: string;
  department: string;
}

@Component({
  selector: 'app-student-management',
  templateUrl: './student-management.component.html',
  styleUrls: ['./student-management.component.scss'],
})
export class StudentManagementComponent {
  students: Student[] = [
    { id: 1, name: 'John Doe', age: 20, gender: 'Male', department: 'Science' },
    { id: 2, name: 'Jane Smith', age: 22, gender: 'Female', department: 'Commerce' },
    { id: 3, name: 'Mike Johnson', age: 21, gender: 'Male', department: 'Arts' },
  ];

  student: Student = { id: 0, name: '', age: 0, gender: '', department: '' };
  editMode = false;
  editId: number | null = null;
  displayedColumns: string[] = ['id', 'name', 'age', 'gender', 'department', 'actions'];

  addStudent() {
    if (!this.student.name || !this.student.department) return;
    const newStudent = {
      ...this.student,
      id: this.students.length + 1,
    };
    this.students.push(newStudent);
    this.resetForm();
  }

  edit(s: Student) {
    this.editMode = true;
    this.editId = s.id;
    this.student = { ...s };
  }

  updateStudent() {
    const index = this.students.findIndex((s) => s.id === this.editId);
    if (index !== -1) this.students[index] = { ...this.student };
    this.cancelEdit();
  }

  cancelEdit() {
    this.editMode = false;
    this.resetForm();
  }

  remove(id: number) {
    const confirmed = confirm('Are you sure you want to remove this student?');
    if (confirmed) this.students = this.students.filter((s) => s.id !== id);
  }

  resetForm() {
    this.student = { id: 0, name: '', age: 0, gender: '', department: '' };
  }
}
