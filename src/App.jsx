import { useEffect, useState } from "react";
import Employees from "./components/Employees";
import EmployeesUpsert from "./components/EmployeesUpsert";

export default function App() {
  const [employees, setEmployees] = useState([
    {
      id: 1,
      name: "Ananya",
      age: 21,
      emailAddress: "ananya@google.in",
      phoneNo: 9745029943,
    },
    {
      id: 2,
      name: "Diana",
      age: 26,
      emailAddress: "diana@gmail.com",
      phoneNo: 9249678140,
    },
  ]);

  const [employee, setEmployee] = useState(null);

  useEffect(() => {}, [employee]);

  const handleAdd = (newEmployees) => {
    setEmployees((prevEmployees) => [
      ...prevEmployees,
      { ...newEmployees, id: prevEmployees.length + 1 }, // Assign a new unique id
    ]);
  };

  const handleEdit = (id) => {
    const emp = employees.find((x) => x.id === id);
    setEmployee(emp);
  };

  const handleUpdate = (updateEmployees) => {
    setEmployees((prevEmployee) =>
      prevEmployee.map((emp) =>
        emp.id === updateEmployees.id ? updateEmployees : emp
      )
    );
    setEmployee(null);
  };

  const handleReset = ()=>{
    setEmployee(null)
  };

  const handleDelete = (id)=>{
    setEmployees((prevEmployees)=>
      prevEmployees.filter((emp)=> emp.id !== id)
    )
  }

  return (
    <div className="main-container">
      <Employees employees={employees} onEdit={handleEdit} onDelete={handleDelete}/>
      <EmployeesUpsert
        employee={employee}
        onAdd={handleAdd}
        onUpdate={handleUpdate}
        onReset = {handleReset}
      />
    </div>
  );
}
