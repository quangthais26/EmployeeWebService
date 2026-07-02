# Employee Web Service

Bai lam Practical Test - CSW - Creating Services for the Web.

Project nay dung:

- Java 17
- Spring Boot
- PostgreSQL
- Maven

## 1. Tao database

Mo PostgreSQL Query Tool hoac terminal `psql`.

Dau tien chay file nay de tao database:

```sql
database/create_database.sql
```

Sau do ket noi vao database `employee_service_db` va chay file nay de tao bang:

```sql
database/create_table.sql
```

Thong tin database dang dung trong project:

- Database: `employee_service_db`
- Username: `postgres`
- Password mac dinh: `postgres`
- Port: `5432`

Neu may cua ban dung password khac, sua file:

```text
src/main/resources/application.properties
```

## 2. Mo project bang VS Code

Mo VS Code, chon:

```text
File -> Open Folder -> C:\EmployeeWebService
```

## 3. Chay project

Trong terminal cua VS Code, chay:

```bash
.\mvnw.cmd spring-boot:run
```

Sau khi chay thanh cong, web service se nam tai:

```text
http://localhost:8080
```

Giao dien quan ly nhan vien nam tai:

```text
http://localhost:8080/
```

## 4. Cac web service da lam

Lay tat ca nhan vien:

```text
GET http://localhost:8080/api/employees/getEmployees
```

Them nhan vien:

```text
POST http://localhost:8080/api/employees/addEmployees
```

Body mau:

```json
{
    "name": "Nguyen Van A",
    "salary": 1000
}
```

Cap nhat nhan vien:

```text
PUT http://localhost:8080/api/employees/updateEmployee
```

Body mau:

```json
{
    "id": 1,
    "name": "Nguyen Van A Updated",
    "salary": 1500
}
```

## 5. Luu y

Phan giao dien web application de test web service chua lam theo yeu cau.
Giao dien da co man hinh dashboard, bang nhan vien, modal them/sua va validate du lieu.
