var employees = [];
var employeeModal = null;

document.addEventListener("DOMContentLoaded", function () {
    employeeModal = new bootstrap.Modal(document.getElementById("employeeModal"));

    document.getElementById("employeeForm").addEventListener("submit", function (event) {
        event.preventDefault();
        saveEmployee();
    });

    loadEmployees();
});

function loadEmployees() {
    fetch("/api/employees/getEmployees")
        .then(function (response) {
            return response.json();
        })
        .then(function (data) {
            employees = data;
            showEmployees();
            showSummary();
        })
        .catch(function () {
            showMessage("Không thể tải danh sách nhân viên.", "danger");
        });
}

function showEmployees() {
    var tableBody = document.getElementById("employeeTableBody");
    tableBody.innerHTML = "";

    if (employees.length === 0) {
        tableBody.innerHTML = '<tr><td colspan="5" class="text-center empty-cell">Chưa có nhân viên nào.</td></tr>';
        return;
    }

    for (var i = 0; i < employees.length; i++) {
        var employee = employees[i];
        var row = document.createElement("tr");

        row.innerHTML =
            "<td>#" + employee.id + "</td>" +
            '<td><span class="employee-name">' + escapeText(employee.name) + "</span></td>" +
            '<td><span class="' + getSalaryClass(employee.salary) + '">' + formatMoney(employee.salary) + "</span></td>" +
            '<td><span class="' + getStatusClass(employee.salary) + '">' + getStatusText(employee.salary) + "</span></td>" +
            '<td class="text-end">' +
            '<button class="icon-button" title="Sửa nhân viên" onclick="openEditModal(' + employee.id + ')">' +
            '<i class="bi bi-pencil-square"></i>' +
            "</button>" +
            "</td>";

        tableBody.appendChild(row);
    }
}

function showSummary() {
    var totalEmployees = employees.length;
    var totalSalary = 0;

    for (var i = 0; i < employees.length; i++) {
        totalSalary = totalSalary + Number(employees[i].salary);
    }

    var averageSalary = 0;

    if (totalEmployees > 0) {
        averageSalary = totalSalary / totalEmployees;
    }

    document.getElementById("totalEmployees").innerText = totalEmployees;
    document.getElementById("averageSalary").innerText = formatMoney(averageSalary);
}

function openAddModal() {
    clearForm();
    document.getElementById("employeeModalTitle").innerText = "Thêm nhân viên";
    employeeModal.show();
}

function openEditModal(id) {
    clearForm();

    var employee = findEmployeeById(id);

    if (employee === null) {
        showMessage("Không tìm thấy nhân viên cần sửa.", "danger");
        return;
    }

    document.getElementById("employeeModalTitle").innerText = "Sửa nhân viên";
    document.getElementById("employeeId").value = employee.id;
    document.getElementById("employeeName").value = employee.name;
    document.getElementById("employeeSalary").value = employee.salary;

    employeeModal.show();
}

function saveEmployee() {
    if (validateForm() === false) {
        return;
    }

    var employeeId = document.getElementById("employeeId").value;
    var employeeName = document.getElementById("employeeName").value.trim();
    var employeeSalary = Number(document.getElementById("employeeSalary").value);

    var employee = {
        name: employeeName,
        salary: employeeSalary
    };

    var url = "/api/employees/addEmployees";
    var method = "POST";
    var successMessage = "Thêm nhân viên thành công.";

    if (employeeId !== "") {
        employee.id = Number(employeeId);
        url = "/api/employees/updateEmployee";
        method = "PUT";
        successMessage = "Cập nhật nhân viên thành công.";
    }

    fetch(url, {
        method: method,
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(employee)
    })
        .then(function (response) {
            if (response.ok === false) {
                throw new Error("Request failed");
            }

            return response.json();
        })
        .then(function () {
            employeeModal.hide();
            showMessage(successMessage, "success");
            loadEmployees();
        })
        .catch(function () {
            showMessage("Không thể lưu dữ liệu nhân viên.", "danger");
        });
}

function validateForm() {
    var nameInput = document.getElementById("employeeName");
    var salaryInput = document.getElementById("employeeSalary");
    var salaryGroup = salaryInput.closest(".input-group");
    var isValid = true;

    nameInput.classList.remove("is-invalid");
    salaryGroup.classList.remove("is-invalid");

    if (nameInput.value.trim() === "") {
        nameInput.classList.add("is-invalid");
        isValid = false;
    }

    if (salaryInput.value === "" || Number(salaryInput.value) <= 0) {
        salaryGroup.classList.add("is-invalid");
        isValid = false;
    }

    return isValid;
}

function clearForm() {
    document.getElementById("employeeId").value = "";
    document.getElementById("employeeName").value = "";
    document.getElementById("employeeSalary").value = "";
    document.getElementById("employeeName").classList.remove("is-invalid");
    document.getElementById("employeeSalary").closest(".input-group").classList.remove("is-invalid");
}

function findEmployeeById(id) {
    for (var i = 0; i < employees.length; i++) {
        if (employees[i].id === id) {
            return employees[i];
        }
    }

    return null;
}

function formatMoney(value) {
    return new Intl.NumberFormat("vi-VN", {
        style: "currency",
        currency: "VND",
        maximumFractionDigits: 0
    }).format(value);
}

function getSalaryClass(salary) {
    if (salary >= 2000) {
        return "salary-high";
    }

    if (salary >= 1200) {
        return "salary-medium";
    }

    return "salary-low";
}

function getStatusText(salary) {
    if (salary >= 2000) {
        return "Lương cao";
    }

    if (salary >= 1200) {
        return "Ổn định";
    }

    return "Thử việc";
}

function getStatusClass(salary) {
    if (salary >= 2000) {
        return "badge-status badge-high";
    }

    if (salary >= 1200) {
        return "badge-status badge-medium";
    }

    return "badge-status badge-low";
}

function showMessage(message, type) {
    var messageBox = document.getElementById("messageBox");

    messageBox.innerText = message;
    messageBox.className = "alert alert-" + type;

    setTimeout(function () {
        messageBox.className = "alert d-none";
    }, 3000);
}

function escapeText(text) {
    var div = document.createElement("div");
    div.innerText = text;
    return div.innerHTML;
}
