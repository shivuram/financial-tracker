type filterProps = {
  setSearch: (val: string) => void;
  setDepartmentFilter: (val: string) => void;
  departmentFilter: string;
};

function EmployeeFilters({
  setSearch,
  setDepartmentFilter,
  departmentFilter,
}: filterProps) {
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
        {/* <label htmlFor="sort">Sort By</label>
        <select
          id="sort"
          //   value={sortOrder}
          //   onChange={(e) => setSortOrder(e.target.value)}
        >
          <option value="">None</option>
          <option value="high">Amount (High → Low)</option>
          <option value="low">Amount (Low → High)</option>
        </select> */}
      </div>
      <input
        type="text"
        placeholder="Search..."
        className="search"
        onChange={(e) => setSearch(e.target.value)}
      />
    </>
  );
}

export default EmployeeFilters;
