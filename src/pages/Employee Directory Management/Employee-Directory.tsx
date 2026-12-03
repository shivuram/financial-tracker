import { useEffect, useState } from "react";

type Response = {
  id: number;
  name: string;
  email: string;
  // company: string;
  // city: string;
  department: string;
  salary: number;
};

const EmployeeDirectory = () => {
  const [employeeData, setEmployeeData] = useState<Response[]>([]);
  const fetchEmployees = async () => {
    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/users",
      );
      const data = await response.json();
      setEmployeeData(data);
    } catch (err) {
      console.log("Error", err);
    }
  };
  useEffect(() => {
    fetchEmployees();
  }, []);
  return (
    <div className="list">
      <h2>Employee Directory management</h2>
      <p>
        Employee Count <span>{employeeData.length}</span>
      </p>
      {employeeData.map((employee) => (
        <>
          <div className="list-card">
            <div>{employee.name}</div>
            <div>{employee.id}</div>
            <div>{employee.email}</div>
          </div>
        </>
      ))}
    </div>
  );
};

export default EmployeeDirectory;
