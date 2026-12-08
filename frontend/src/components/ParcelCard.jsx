const STATUS_COLOR_MAP = {
  booked: '#2563eb',
  'in-transit': '#ea580c',
  'out-for-delivery': '#9333ea',
  delivered: '#16a34a',
  cancelled: '#6b7280',
};

export default function ParcelCard({
  trackingId,
  destinationCity,
  weightKg,
  serviceType,
  status,
  charge,
  onCancel,
}) {
  const badgeColor = STATUS_COLOR_MAP[status] || '#6b7280';

  return (
    <div className="parcel-card">
      <div className="parcel-card-header">
        <strong>{trackingId}</strong>
        <div className="parcel-badges">
          {serviceType === 'express' && <span className="express-tag">EXPRESS</span>}
          <span className="status-pill" style={{ backgroundColor: badgeColor }}>
            {status}
          </span>
        </div>
      </div>

      <div className="parcel-card-body">
        <p>Destination: {destinationCity}</p>
        <p>Weight: {weightKg} kg</p>
        <p>Service: {serviceType}</p>
        <p>Charge: ₹{charge}</p>
      </div>

      {status === 'booked' && (
        <div className="parcel-card-actions">
          <button type="button" className="btn-danger" onClick={() => onCancel(trackingId)}>
            Cancel
          </button>
        </div>
      )}
    </div>
  );
}
