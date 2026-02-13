import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { EmployeeService } from '../services/employee-service';
import { Employee } from '../models/employee';

@Component({
  selector: 'app-employees',
  imports: [CommonModule],
  templateUrl: './employees.html',
  styleUrl: './employees.css'
})
export class EmployeesComponent implements OnInit {

  employees: Employee[] = [];

  constructor(private empService: EmployeeService) {}

  ngOnInit(): void {
    this.loadEmployees();

    this.empService.onEmployeeAdded().subscribe(() => {
      this.loadEmployees();
    });
  }

  loadEmployees() {
    this.empService.getEmployees().subscribe((data: Employee[]) => {
      this.employees = data;
    });
  }
}
