import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, Subject } from 'rxjs';
import { Employee } from '../models/employee';

@Injectable({
  providedIn: 'root',
})
export class EmployeeService {
  private url = 'http://localhost:8080';

  private employeeAdded = new Subject<void>();

  constructor(private http: HttpClient) {}

  getEmployees(): Observable<Employee[]> {
    return this.http.get<Employee[]>(this.url);
  }

  addEmployee(emp: Employee): Observable<Employee> {
    return this.http.post<Employee>(`${this.url}/addemployee`, emp);
  }

  deleteEmployee(id: number): Observable<any> {
    return this.http.delete(`${this.url}/deleteemployee/${id}`);
  }

  notifyEmployeeAdded() {
    this.employeeAdded.next();
  }

  onEmployeeAdded() {
    return this.employeeAdded.asObservable();
  }
}
