import { useState } from "react";

export default function PatientDashboard() {
  const [appointments, setAppointments] = useState([
    { id: 1, doctor: "Dr. Smith", date: "2025-09-02", time: "10:00 AM" },
    { id: 2, doctor: "Dr. Johnson", date: "2025-09-05", time: "02:00 PM" },
  ]);

  const handleCancel = (id) => {
    setAppointments(appointments.filter((appt) => appt.id !== id));
    alert("Appointment cancelled");
  };

  return (
    <div className="container">
      <h2>Patient Dashboard</h2>
      <h3>Your Appointments</h3>
      {appointments.length > 0 ? (
        <table>
          <thead>
            <tr>
              <th>Doctor</th>
              <th>Date</th>
              <th>Time</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {appointments.map((appt) => (
              <tr key={appt.id}>
                <td>{appt.doctor}</td>
                <td>{appt.date}</td>
                <td>{appt.time}</td>
                <td>
                  <button onClick={() => handleCancel(appt.id)}>Cancel</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>No upcoming appointments.</p>
      )}
    </div>
  );
}
