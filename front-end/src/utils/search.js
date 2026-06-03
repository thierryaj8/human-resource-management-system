export function matchesQuery(text, query) {
  if (!query.trim()) return true;
  return String(text ?? '').toLowerCase().includes(query.trim().toLowerCase());
}

export function filterDepartments(departments, query) {
  return departments.filter((d) => matchesQuery(d.DepartName, query));
}

export function filterPositions(positions, query) {
  return positions.filter(
    (p) =>
      matchesQuery(p.posName, query) ||
      matchesQuery(p.requiredQualification, query)
  );
}

export function filterEmployees(employees, query) {
  return employees.filter((e) => {
    const fullName = `${e.EmpFirstName} ${e.EmpLatName}`;
    return (
      matchesQuery(fullName, query) ||
      matchesQuery(e.EmpEmail, query) ||
      matchesQuery(e.EmpTelephone, query) ||
      matchesQuery(e.EmpStatus, query) ||
      matchesQuery(e.DepartName?.DepartName, query) ||
      matchesQuery(e.posName?.posName, query)
    );
  });
}
