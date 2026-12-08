import { Routes, Route } from "react-router-dom";
import { useQuery, useQueryClient } from "@tanstack/react-query";

import type { Department } from "./interfaces/Department";
import { employeeService } from "./services/employeeService";

import Layout from "./components/layout/Layout";
import EmployeeDirectory from "./components/employee-directory/EmployeeDirectory";
import EmployeeForm from "./components/employee-form/EmployeeForm";
import Organization from "./components/organization/Organization";

function App() {
  const queryClient = useQueryClient();

  const {
    data: departments = [],
    isPending,
    isError,
  } = useQuery<Department[]>({
    queryKey: ["departments"],
    queryFn: () => employeeService.getDepartments(),
  });

  const loadDepartments = async () => {
    await queryClient.invalidateQueries({
      queryKey: ["departments"],
    });
  };

  return (
    <>
      {isPending && <p>Loading employees...</p>}

      {isError && (
        <p className="error">
          Unable to load employees from the backend.
        </p>
      )}

      <Routes>
        <Route path="/" element={<Layout />}>
          <Route
            index
            element={<EmployeeDirectory departments={departments} />}
          />

          <Route
            path="add-employee"
            element={
              <EmployeeForm
                departments={departments}
                onEmployeeAdded={loadDepartments}
              />
            }
          />

          <Route
            path="organization"
            element={<Organization />}
          />
        </Route>
      </Routes>
    </>
  );
}

export default App;