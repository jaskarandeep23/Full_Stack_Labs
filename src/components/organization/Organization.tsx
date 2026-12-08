import { useQuery, useQueryClient } from "@tanstack/react-query";
import "./Organization.css";

import type { Role } from "../../interfaces/Role";
import { roleService } from "../../services/roleService";
import RoleForm from "../role-form/RoleForm";

function Organization() {
  const queryClient = useQueryClient();

  const {
    data: roles = [],
    isPending,
    isError,
  } = useQuery<Role[]>({
    queryKey: ["roles"],
    queryFn: () => roleService.getRoles(),
  });

  const loadRoles = async () => {
    await queryClient.invalidateQueries({
      queryKey: ["roles"],
    });
  };

  return (
    <main className="organization">
      <h2>Organization</h2>

      {isPending && <p>Loading roles...</p>}

      {isError && (
        <p className="error">
          Unable to load roles from the backend.
        </p>
      )}

      <div className="organization-list">
        {roles.map((person) => (
          <div
            className="organization-row"
            key={person.role}
          >
            <span>
              {person.firstName} {person.lastName}
            </span>

            <span>{person.role}</span>
          </div>
        ))}
      </div>

      <RoleForm onRoleAdded={loadRoles} />
    </main>
  );
}

export default Organization;