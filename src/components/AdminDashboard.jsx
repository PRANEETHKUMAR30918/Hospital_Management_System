export default function AdminDashboard() {
  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Admin Dashboard</h2>
      <ul className="list-disc pl-6 space-y-2">
        <li>👨‍⚕️ Manage Doctors (approve/reject registrations)</li>
        <li>🧑‍🤝‍🧑 Manage Patients</li>
        <li>📅 Monitor Appointments</li>
        <li>📊 View Reports & Analytics</li>
      </ul>
    </div>
  );
}
