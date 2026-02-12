package com.example.employee.Controller;

import com.example.employee.Model.EmployeeModel;
import com.example.employee.Service.EmployeeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "http://localhost:4200")
@RestController
public class EmployeeController {

    @Autowired
    EmployeeService service;

    @GetMapping("/")
    public List<EmployeeModel> getEmployee(){
        return service.getEmployee();
    }

    @GetMapping("/{id}")
    public EmployeeModel getEmployeeById(@PathVariable int id){
        return service.getEmployeeById(id);
    }

    @PostMapping("/addemployee")
    public void addEmployee(@RequestBody EmployeeModel employee){
        service.addEmployee(employee);
    }

    @PutMapping("/addemployee")
    public void updateEmployee(@RequestBody EmployeeModel employee){
        service.updateEmployee(employee);
    }

    @DeleteMapping("/deleteemployee/{id}")
    public void deleteEmployee(@PathVariable int id){
        service.deleteEmployee(id);
    }

}
