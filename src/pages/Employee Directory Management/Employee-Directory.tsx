import { useEffect, useState } from "react";
import "../../styles/form.css";

type Address = {
  city: string;
};

type Company = {
  name: string;
};

type Response = {
  id: number;
  name: string;
  email: string;
  address: Address;
  company: Company;
};

const DEPARTMENT_VALUES = [
  "Engineering",
  "Finance",
  "Human Resources",
  "Marketing",
];

const SALARY_VALUES = ["30,000", "60,000", "90,000", "70,000"];

const EmployeeDirectory = () => {
  const [employeeData, setEmployeeData] = useState<Response[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const employeesWithDerivedDetails = employeeData.map((employee) => {
    const valueIndex = (employee.id - 1) % DEPARTMENT_VALUES.length;

    return {
      ...employee,
      department: DEPARTMENT_VALUES[valueIndex],
      salary: `₹${SALARY_VALUES[valueIndex]}`,
    };
  });

  console.log("employeesWithDerivedDetails", employeesWithDerivedDetails);

  const fetchEmployees = async () => {
    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/users",
      );
      const data = await response.json();
      setEmployeeData(data);
      setLoading(false);
    } catch (err) {
      setLoading(false);
      setError(true);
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
      {loading && <p>Loading...</p>}
      {error && <p>System Error</p>}
      {employeesWithDerivedDetails.map((employee) => (
        <div className="list-card employee-card" key={employee.id}>
          <div className="employee-primary">
            <strong>{employee.name}</strong>
            <span>#{employee.id}</span>
          </div>
          <div className="employee-details">
            <span>{employee.email}</span>
            <span>{employee.address.city}</span>
            <span>{employee.company.name}</span>
          </div>
          <div className="employee-meta">
            <span>
              <small>Department</small>
              {employee.department}
            </span>
            <span>
              <small>Salary</small>
              {employee.salary}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default EmployeeDirectory;
