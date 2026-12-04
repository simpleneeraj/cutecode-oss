import { Alert, AlertDescription, AlertTitle } from "@cutecode/ui/components/alert";
import { DangerCircleIcon } from "@solar-icons/react/linear/danger-circle";

const signUpErrors = [
  "Enter an email like name@example.com.",
  "Use at least 8 characters for your password.",
];

export function AlertFormErrors() {
  return (
    <Alert variant="error">
      <DangerCircleIcon aria-hidden="true" />
      <AlertTitle>Fix 2 fields to create your account</AlertTitle>
      <AlertDescription>
        <ul className="flex list-disc flex-col gap-1 ps-4">
          {signUpErrors.map((error) => (
            <li key={error}>{error}</li>
          ))}
        </ul>
      </AlertDescription>
    </Alert>
  );
}
