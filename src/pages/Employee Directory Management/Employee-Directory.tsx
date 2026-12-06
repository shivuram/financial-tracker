import { useEffect, useMemo, useState } from "react";
import "../../styles/form.css";
import EmployeeFilters from "./components/EmployeeFilters";

type Address = {
  city: string;
};

type Company = {
  name: string;
};

type EmployeeApiRecord = {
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

const SALARY_VALUES = [30000, 60000, 90000, 70000];

const EmployeeDirectory = () => {
  const [employeeData, setEmployeeData] = useState<EmployeeApiRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [search, setSearch] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("");
  const [sortOrder, setSortOrder] = useState("");

  const employeesWithDerivedDetails = employeeData.map((employee) => {
    const valueIndex = (employee.id - 1) % DEPARTMENT_VALUES.length;

    return {
      ...employee,
      department: DEPARTMENT_VALUES[valueIndex],
      salary: `${SALARY_VALUES[valueIndex]}`,
    };
  });

  const filteredAndSortedEmployees = useMemo(() => {
    let data = [...employeesWithDerivedDetails];

    // filter by department
    if (departmentFilter) {
      data = data.filter((emp) => {
        return emp.department === departmentFilter;
      });
    }

    // search by employee name
    if (search.trim()) {
      data = data.filter((emp) => {
        if (emp.name.toLowerCase().includes(search.toLowerCase())) {
          return emp;
        }
      });
    }

    // Sort by salary
    if (sortOrder === "SalaryHighToLow") {
      data.sort((a, b) => {
        return Number(b.salary) - Number(a.salary);
      });
    } else if (sortOrder === "SalaryLowToHigh") {
      data.sort((a, b) => {
        return Number(a.salary) - Number(b.salary);
      });
    } else if (sortOrder === "NameZ-A") {
      data.sort((a, b) => b.name.localeCompare(a.name));
    } else if (sortOrder === "NameA-Z") {
      data.sort((a, b) => a.name.localeCompare(b.name));
    }

    return data;
  }, [employeesWithDerivedDetails, search, sortOrder, departmentFilter]);

  console.log("filteredAndSortedEmployees", filteredAndSortedEmployees);

  const fetchEmployees = async () => {
    try {
      setLoading(true);
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/users",
      );
      if (!response.ok) {
        setError(true);
      }
      const data = await response.json();
      setEmployeeData(data);
    } catch (err) {
      setLoading(false);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  if (error) {
    return <p>Error</p>;
  }

  if (loading) {
    return <p>Loading...</p>;
  }

  return (
    <div className="list">
      <h2>Employee Directory management</h2>
      <p>
        Employee Count <span>{employeeData.length}</span>
      </p>
      <EmployeeFilters
        setSearch={setSearch}
        setDepartmentFilter={setDepartmentFilter}
        departmentFilter={departmentFilter}
        sortOrder={sortOrder}
        setSortOrder={setSortOrder}
      />
      {filteredAndSortedEmployees.map((employee) => (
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
              <small>₹</small>
              {employee.salary}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default EmployeeDirectory;
