type FilterProps = {
  search: string;
  setSearch: (val: string) => void;
  setDepartmentFilter: (val: string) => void;
  departmentFilter: string;
  sortOrder: string;
  setSortOrder: (val: string) => void;
};

function EmployeeFilters({
  search,
  setSearch,
  setDepartmentFilter,
  departmentFilter,
  sortOrder,
  setSortOrder,
}: FilterProps) {
  const resetHandler = () => {
    setDepartmentFilter("");
    setSearch("");
    setSortOrder("");
  };

  return (
    <>
      <div className="filtering">
        <label htmlFor="filter">Filter By</label>
        <select
          id="filter"
          value={departmentFilter}
          onChange={(e) => setDepartmentFilter(e.target.value)}
        >
          <option value="">All</option>
          <option value="Engineering">Engineering</option>
          <option value="Finance">Finance</option>
          <option value="Human Resources">Human Resources</option>
          <option value="Marketing">Marketing</option>
        </select>
        <label htmlFor="sort">Sort By</label>
        <select
          id="sort"
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
        >
          <option value="">Default</option>
          <option value="NameA-Z">Name (A-Z)</option>
          <option value="NameZ-A">Name (Z-A)</option>
          <option value="SalaryLowToHigh">Salary (Low-high)</option>
          <option value="SalaryHighToLow">Salary (High-Low)</option>
        </select>
        <button onClick={() => resetHandler()}>Reset</button>
      </div>
      <input
        type="text"
        placeholder="Search..."
        className="search"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
    </>
  );
}

export default EmployeeFilters;
