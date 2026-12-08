import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function AgentPanel() {
  const { role } = useAuth();

  if (role !== 'agent') {
    return <Navigate to="/my-parcels" replace />;
  }

  return (
    <div className="page-container">
      <h2>Agent Panel</h2>
      <p>
        Delivery Agent workspace for updating parcel statuses (booked &rarr;
        in-transit &rarr; out-for-delivery &rarr; delivered) and managing hub
        operational status.
      </p>
    </div>
  );
}
