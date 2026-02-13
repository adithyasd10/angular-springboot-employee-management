import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { EmployeesComponent } from './employees/employees';
import { EmployeeForm } from './employee-form/employee-form';

@Component({
  selector: 'app-root',
  imports: [FormsModule, EmployeesComponent, EmployeeForm],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  isPanelOpen = false;

  togglePanel() {
    this.isPanelOpen = !this.isPanelOpen;
  }
}
