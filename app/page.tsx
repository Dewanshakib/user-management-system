import UserManagement from "@/components/user-management";

export default function Home() {
  return (
    <div className="p-5">
      <div className="mb-5">
        <h1 className="text-2xl font-semibold">User Management</h1>
      </div>
      <UserManagement />
    </div>
  );
}
