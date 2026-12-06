import { useState } from "react";
import { isEmail, isDigitsOnly, isLettersAndNumbers, isFourDigitYear } from "./validators";

// ---------- the reusable form ----------
function RegistrationForm({ title, fields, validate }) {
  const emptyValues = {};
  for (const field of fields) {
    emptyValues[field.name] = "";
  }

  const [values, setValues] = useState(emptyValues);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(null);

  function handleChange(event) {
    const fieldName = event.target.name;
    const newText = event.target.value;

    const newValues = { ...values };
    newValues[fieldName] = newText;
    setValues(newValues);
  }

  function handleSubmit(event) {
    event.preventDefault();
    const newErrors = {};

    // Rule 1: every field is required
    for (const field of fields) {
      if (values[field.name].trim() === "") {
        newErrors[field.name] = field.label + " is required";
      }
    }

    // Rule 2: per-form custom validation rules
    const extraErrors = validate(values);
    for (const name in extraErrors) {
      if (!(name in newErrors)) {
        newErrors[name] = extraErrors[name];
      }
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setSubmitted(values);
    } else {
      setSubmitted(null);
    }
  }

  return (
    <form className="stack form-card" onSubmit={handleSubmit}>
      <h3>{title}</h3>

      {fields.map((field) => (
        <div key={field.name} className="field">
          <label htmlFor={field.name}>{field.label}</label>

          {/* If the field has "options" show a dropdown, otherwise a normal input */}
          {field.options ? (
            <select id={field.name} name={field.name} value={values[field.name]} onChange={handleChange}>
              <option value="">Select...</option>
              {field.options.map((option) => (
                <option key={option} value={option}>{option}</option>
              ))}
            </select>
          ) : (
            <input
              id={field.name}
              name={field.name}
              type={field.type || "text"}
              value={values[field.name]}
              onChange={handleChange}
            />
          )}

          {errors[field.name] && <small className="error">{errors[field.name]}</small>}
        </div>
      ))}

      <button type="submit">Register</button>

      {submitted && (
        <div className="success">
          <strong>{title} successful!</strong>
          <ul>
            {fields.map((field) => (
              <li key={field.name}>{field.label}: {submitted[field.name]}</li>
            ))}
          </ul>
        </div>
      )}
    </form>
  );
}

// ---------- Q26: Lecturers ----------
const lecturerFields = [
  { name: "name", label: "Name" },
  { name: "email", label: "Email" },
  { name: "subject", label: "Subject" },
  { name: "phone", label: "Phone Number" },
];

function validateLecturer(values) {
  const errors = {};
  if (values.email !== "" && !isEmail(values.email)) {
    errors.email = "Invalid email format";
  }
  if (values.phone !== "" && !isDigitsOnly(values.phone)) {
    errors.phone = "Phone must be numeric";
  }
  return errors;
}

export function Q26() {
  return <RegistrationForm title="Lecturer Registration" fields={lecturerFields} validate={validateLecturer} />;
}

// ---------- Q27: Students ----------
const studentFields = [
  { name: "firstName", label: "First Name" },
  { name: "lastName", label: "Last Name" },
  { name: "email", label: "Email" },
  { name: "studentId", label: "Student ID" },
  { name: "dob", label: "Date of Birth", type: "date" },
];

function validateStudent(values) {
  const errors = {};
  if (values.email !== "" && !isEmail(values.email)) {
    errors.email = "Invalid email format";
  }
  if (values.studentId !== "" && !isLettersAndNumbers(values.studentId)) {
    errors.studentId = "Letters and numbers only";
  }
  return errors;
}

export function Q27() {
  return <RegistrationForm title="Student Registration" fields={studentFields} validate={validateStudent} />;
}

// ---------- Q28: Drivers (has a dropdown) ----------
const driverFields = [
  { name: "name", label: "Name" },
  { name: "license", label: "License Number" },
  { name: "phone", label: "Phone Number" },
  { name: "vehicle", label: "Vehicle Type", options: ["Car", "Truck", "Motorcycle"] },
];

function validateDriver() {
  return {}; // no extra rules, only "required"
}

export function Q28() {
  return <RegistrationForm title="Driver Registration" fields={driverFields} validate={validateDriver} />;
}

// ---------- Q29: Books ----------
const bookFields = [
  { name: "title", label: "Book Title" },
  { name: "author", label: "Author" },
  { name: "isbn", label: "ISBN" },
  { name: "year", label: "Published Year" },
];

function validateBook(values) {
  const errors = {};
  if (values.year !== "" && !isFourDigitYear(values.year)) {
    errors.year = "Year must be exactly 4 digits";
  }
  return errors;
}

export function Q29() {
  return <RegistrationForm title="Book Registration" fields={bookFields} validate={validateBook} />;
}

// ---------- Q30: Modules ----------
const moduleFields = [
  { name: "moduleName", label: "Module Name" },
  { name: "moduleCode", label: "Module Code" },
  { name: "description", label: "Description" },
  { name: "credits", label: "Credits" },
];

function validateModule(values) {
  const errors = {};
  if (values.credits !== "" && !isDigitsOnly(values.credits)) {
    errors.credits = "Credits must be numeric";
  }
  return errors;
}

export function Q30() {
  return <RegistrationForm title="Module Registration" fields={moduleFields} validate={validateModule} />;
}
