type filterProps = {
  setSearch: (val: string) => void;
};

function EmployeeFilters({ setSearch }: filterProps) {
  return (
    <div>
      <input
        type="text"
        placeholder="Search..."
        className="search"
        onChange={(e) => setSearch(e.target.value)}
      />
    </div>
  );
}

export default EmployeeFilters;
