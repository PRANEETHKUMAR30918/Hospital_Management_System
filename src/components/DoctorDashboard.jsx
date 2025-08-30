import { useState } from "react";

export default function DoctorDashboard() {
  // Dummy appointment data
  const [appointments, setAppointments] = useState([
    { id: 1, patient: "John Doe", date: "2025-09-01", time: "10:00 AM", status: "Pending" },
    { id: 2, patient: "Jane Smith", date: "2025-09-02", time: "11:30 AM", status: "Pending" },
    { id: 3, patient: "Robert Brown", date: "2025-09-03", time: "02:00 PM", status: "Accepted" },
  ]);

  const handleAction = (id, action) => {
    setAppointments((prev) =>
      prev.map((appt) =>
        appt.id === id ? { ...appt, status: action } : appt
      )
    );
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h2 className="text-3xl font-bold mb-6">👨‍⚕️ Doctor Dashboard</h2>

      <div className="bg-white shadow-md rounded-lg p-4">
        <h3 className="text-xl font-semibold mb-4">Upcoming Appointments</h3>
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-blue-600 text-white">
              <th className="p-3 border">Patient</th>
              <th className="p-3 border">Date</th>
              <th className="p-3 border">Time</th>
              <th className="p-3 border">Status</th>
              <th className="p-3 border">Actions</th>
            </tr>
          </thead>
          <tbody>
            {appointments.map((appt) => (
              <tr key={appt.id} className="text-center">
                <td className="p-3 border">{appt.patient}</td>
                <td className="p-3 border">{appt.date}</td>
                <td className="p-3 border">{appt.time}</td>
                <td
                  className={`p-3 border font-semibold ${
                    appt.status === "Accepted"
                      ? "text-green-600"
                      : appt.status === "Rejected"
                      ? "text-red-600"
                      : "text-yellow-600"
                  }`}
                >
                  {appt.status}
                </td>
                <td className="p-3 border space-x-2">
                  <button
                    onClick={() => handleAction(appt.id, "Accepted")}
                    className="bg-green-500 text-white px-3 py-1 rounded-lg hover:bg-green-600"
                  >
                    Accept
                  </button>
                  <button
                    onClick={() => handleAction(appt.id, "Rejected")}
                    className="bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600"
                  >
                    Reject
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
