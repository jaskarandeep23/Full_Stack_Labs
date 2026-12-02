import { useState } from "react";
import { Show, SignInButton, useAuth } from "@clerk/react";
import type { Department } from "../../interfaces/Department";
import { useFormInput } from "../../hooks/useFormInput";
import { employeeService } from "../../services/employeeService";
import "./EmployeeForm.css";

interface EmployeeFormProps {
  departments: Department[];
  onEmployeeAdded: () => void | Promise<void>;
}

export default function EmployeeForm({
  departments,
  onEmployeeAdded,
}: EmployeeFormProps) {
  const { getToken } = useAuth();

  const firstName = useFormInput("");
  const lastName = useFormInput("");
  const department = useFormInput("");

  const [successMessage, setSuccessMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();
    setSuccessMessage("");

    const validFirstName = firstName.validate(
      employeeService.validateFirstName
    );

    const validDepartment = department.validate(
      employeeService.validateDepartment
    );

    if (!validFirstName || !validDepartment) {
      return;
    }

    setIsSubmitting(true);

    try {
      const token = await getToken();

      if (!token) {
        department.setError("Please sign in first.");
        return;
      }

      const result = await employeeService.createEmployee(
        department.value,
        {
          firstName: firstName.value.trim(),
          lastName: lastName.value.trim(),
        },
        token
      );

      if (!result.success) {
        firstName.setError(result.firstNameError);
        department.setError(result.departmentError);
        return;
      }

      setSuccessMessage("Employee added successfully!");

      firstName.reset();
      lastName.reset();
      department.reset();

      await onEmployeeAdded();
    } catch {
      department.setError("Unable to add employee.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="employee-form">
      <h2>Add New Employee</h2>

      <Show when="signed-out">
        <div
          style={{
            padding: "20px",
            border: "1px solid #ccc",
            borderRadius: "8px",
            textAlign: "center",
          }}
        >
          <p>Please sign in to add a new employee.</p>

          <SignInButton mode="modal">
            <button>Sign In</button>
          </SignInButton>
        </div>
      </Show>

      <Show when="signed-in">
        <form onSubmit={handleSubmit}>
          <div>
            <label htmlFor="firstName">First Name:</label>
            <input
              id="firstName"
              type="text"
              value={firstName.value}
              onChange={(event) =>
                firstName.setValue(event.target.value)
              }
            />
            {firstName.error && (
              <p className="error">{firstName.error}</p>
            )}
          </div>

          <div>
            <label htmlFor="lastName">Last Name:</label>
            <input
              id="lastName"
              type="text"
              value={lastName.value}
              onChange={(event) =>
                lastName.setValue(event.target.value)
              }
            />
            {lastName.error && (
              <p className="error">{lastName.error}</p>
            )}
          </div>

          <div>
            <label htmlFor="department">Department:</label>
            <select
              id="department"
              value={department.value}
              onChange={(event) =>
                department.setValue(event.target.value)
              }
            >
              <option value="">Select Department</option>

              {departments.map((item) => (
                <option key={item.name} value={item.name}>
                  {item.name}
                </option>
              ))}
            </select>

            {department.error && (
              <p className="error">{department.error}</p>
            )}
          </div>

          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Adding..." : "Add Employee"}
          </button>
        </form>

        {successMessage && <p>{successMessage}</p>}
      </Show>
    </div>
  );
}