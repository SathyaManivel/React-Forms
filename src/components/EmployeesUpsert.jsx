import React, { useEffect, useState } from "react";

export default function EmployeesUpsert({ employee, onAdd, onUpdate, onReset }) {
  const [formContent, setFormContent] = useState({
    name: "",
    age: "",
    emailAddress: "",
    phoneNo: "",
  });

  useEffect(() => {
    if (employee) {
      setFormContent({
        name: employee.name,
        age: employee.age,
        emailAddress: employee.emailAddress,
        phoneNo: employee.phoneNo,
      });
    } else {
      setFormContent({
        name: "",
        age: "",
        emailAddress: "",
        phoneNo: "",
      });
    }
  }, [employee]);

  const handleToChange = (e) => {
    const { name, value } = e.target;
    setFormContent((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (employee) {
      const updateEmployees = { ...employee, ...formContent }; //Merging the edited data and form data to update
      onUpdate(updateEmployees);
      setFormContent({
        name: "",
        age: "",
        emailAddress: "",
        phoneNo: "",
      });
    } else {
      onAdd(formContent);
      setFormContent({
        name: "",
        age: "",
        emailAddress: "",
        phoneNo: "",
      });
    }
  };

  return (
    <div className="form-container">
      <h1>{employee ? "Update Employee" : "Add Employee"}</h1>
      <form onSubmit={handleSubmit}>
        <label htmlFor="name">Name: </label>
        <input
          type="text"
          name="name"
          value={formContent.name}
          onChange={handleToChange}
        />

        <label htmlFor="age">Age: </label>
        <input
          type="number"
          name="age"
          value={formContent.age}
          onChange={handleToChange}
        />

        <label htmlFor="emailAddress">Email Address: </label>
        <input
          type="email"
          name="emailAddress"
          value={formContent.emailAddress}
          onChange={handleToChange}
        />

        <label htmlFor="phoneNo">Phone No: </label>
        <input
          type="number"
          name="phoneNo"
          value={formContent.phoneNo}
          onChange={handleToChange}
        />
        <button type="submit" className="btn-submit">
          {employee ? "Update" : "Add"}
        </button>
        <button type="button" className="btn-reset" onClick={onReset}>Reset</button>
      </form>
    </div>
  );
}
