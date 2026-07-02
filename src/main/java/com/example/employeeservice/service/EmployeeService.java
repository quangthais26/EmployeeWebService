package com.example.employeeservice.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.employeeservice.model.Employee;
import com.example.employeeservice.repository.EmployeeRepository;

@Service
public class EmployeeService {

    @Autowired
    private EmployeeRepository employeeRepository;

    public List<Employee> getEmployees() {
        return employeeRepository.findAll();
    }

    public Employee addEmployees(Employee employee) {
        return employeeRepository.save(employee);
    }

    public Employee updateEmployee(Employee employee) {
        Employee oldEmployee = employeeRepository.findById(employee.getId()).orElse(null);

        if (oldEmployee == null) {
            return null;
        }

        oldEmployee.setName(employee.getName());
        oldEmployee.setSalary(employee.getSalary());

        return employeeRepository.save(oldEmployee);
    }
}
