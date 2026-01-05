import { createFileRoute } from "@tanstack/react-router";
import AddKaizenForm from "./-components/AddKaizenForm";

const userId = "USR008"; // replace with token/session later

export const Route = createFileRoute("/user/submit-kaizen/")({
  component: AddKaizenPage,
})

export default function AddKaizenPage() {
  const handleSuccess = () => {
    alert("Kaizen created successfully!");
    // optionally refetch kaizens here
  };

  return (
    <div className="p-6">
      <AddKaizenForm userId={userId} onSuccess={handleSuccess} />
    </div>
  );
}
