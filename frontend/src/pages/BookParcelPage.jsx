import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const API_URL = import.meta.env.VITE_API_URL;

export default function BookParcelPage() {
  const { token, logout } = useAuth();
  const navigate = useNavigate();

  const [hubs, setHubs] = useState([]);
  const [hubsLoading, setHubsLoading] = useState(true);
  const [originHubId, setOriginHubId] = useState('');
  const [destinationCity, setDestinationCity] = useState('');
  const [weightKg, setWeightKg] = useState('');
  const [serviceType, setServiceType] = useState('standard');

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [bookedTrackingId, setBookedTrackingId] = useState('');

  useEffect(() => {
    async function loadHubs() {
      try {
        const res = await fetch(`${API_URL}/hubs`);
        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.message || 'Failed to load hubs');
        }
        const hubList = data.hubs || [];
        setHubs(hubList);
        const firstOperational = hubList.find((h) => h.isOperational) || hubList[0];
        if (firstOperational) {
          setOriginHubId(firstOperational._id);
        }
      } catch (err) {
        setError(err.message || 'Could not load origin hubs');
      } finally {
        setHubsLoading(false);
      }
    }

    loadHubs();
  }, []);

  // Derived charge during render (not stored in a separate state variable)
  const numericWeight = Number(weightKg);
  const estimatedCharge =
    weightKg !== '' && !Number.isNaN(numericWeight) && numericWeight > 0
      ? Math.round((50 + 20 * numericWeight) * (serviceType === 'express' ? 1.5 : 1))
      : 0;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setBookedTrackingId('');
    setSubmitting(true);

    try {
      const res = await fetch(`${API_URL}/parcels`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          originHubId,
          destinationCity,
          weightKg: Number(weightKg),
          serviceType,
        }),
      });

      if (res.status === 401) {
        logout();
        navigate('/');
        return;
      }

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || 'Booking failed');
      }

      setBookedTrackingId(data.parcel.trackingId);
      setDestinationCity('');
      setWeightKg('');
    } catch (err) {
      setError(err.message || 'Failed to book parcel');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="page-container">
      <h2>Book a Parcel</h2>

      {hubsLoading ? (
        <p>Loading hubs...</p>
      ) : (
        <form className="form-card" onSubmit={handleSubmit}>
          <label>
            Origin Hub
            <select
              value={originHubId}
              onChange={(e) => setOriginHubId(e.target.value)}
              required
            >
              {hubs.map((hub) => (
                <option key={hub._id} value={hub._id}>
                  {hub.name} ({hub.city}) {!hub.isOperational ? '- Not Operational' : ''}
                </option>
              ))}
            </select>
          </label>

          <label>
            Destination City
            <input
              type="text"
              value={destinationCity}
              onChange={(e) => setDestinationCity(e.target.value)}
              placeholder="e.g. Surat"
              required
            />
          </label>

          <label>
            Weight (kg)
            <input
              type="number"
              step="0.1"
              min="0.1"
              max="30"
              value={weightKg}
              onChange={(e) => setWeightKg(e.target.value)}
              placeholder="0.1 to 30"
              required
            />
          </label>

          <label>
            Service Type
            <select
              value={serviceType}
              onChange={(e) => setServiceType(e.target.value)}
            >
              <option value="standard">Standard</option>
              <option value="express">Express (1.5x)</option>
            </select>
          </label>

          <p className="estimate-box">Estimated charge: ₹{estimatedCharge}</p>

          <button type="submit" disabled={submitting}>
            {submitting ? 'Booking...' : 'Book Parcel'}
          </button>
        </form>
      )}

      {error && <p className="error-text">{error}</p>}
      {bookedTrackingId && (
        <p className="success-text">
          Parcel booked successfully! Tracking ID: <strong>{bookedTrackingId}</strong>
        </p>
      )}
    </div>
  );
}
