package com.example.employee.Service;

import com.example.employee.Model.EmployeeModel;
import com.example.employee.Repository.EmployeeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;

import java.util.List;

@Service
public class EmployeeService {

    @Autowired
    EmployeeRepository repo;

    public List<EmployeeModel> getEmployee(){
        return repo.findAll();
    }

    public EmployeeModel getEmployeeById(int id){
        return repo.findById(id).orElse(null);
    }

    public void addEmployee(EmployeeModel employeeModel){
            repo.save(employeeModel);
    }

    public void updateEmployee(EmployeeModel employeeModel){
            repo.save(employeeModel);
    }

    public void deleteEmployee(int id){
        repo.deleteById(id);
    }
}

