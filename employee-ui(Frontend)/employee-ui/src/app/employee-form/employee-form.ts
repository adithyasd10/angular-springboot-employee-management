import { Component, Output, EventEmitter } from '@angular/core';
import { EmployeeService } from '../services/employee-service';
import { Employee } from '../models/employee';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-employee-form',
  imports: [FormsModule],
  templateUrl: './employee-form.html',
  styleUrl: './employee-form.css',
})
export class EmployeeForm {
  @Output() close = new EventEmitter<void>();

  employee: Employee = {
    eid: 0,
    firstName: '',
    lastName: '',
    phone: 0,
    email: ''
  };

  constructor(private empService: EmployeeService) {}

  submit() {
  this.empService.addEmployee(this.employee).subscribe(() => {
    this.empService.notifyEmployeeAdded();
    this.resetForm();
    this.close.emit();
  });
}

delete() {
  this.empService.deleteEmployee(this.employee.eid).subscribe(() => {
    this.empService.notifyEmployeeAdded();
    this.resetForm();
    this.close.emit();
  });
}

  private resetForm() {
    this.employee = {
      eid: 0,
      firstName: '',
      lastName: '',
      phone: 0,
      email: ''
    };
  }
}
