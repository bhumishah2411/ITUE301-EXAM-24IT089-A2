const parcelEvents = require('../events/parcelEvents');

parcelEvents.on('parcel-booked', ({ trackingId, destinationCity, email }) => {
  try {
    console.log(
      `[NOTIFY] start [${new Date().toISOString()}] Sending SMS for ${trackingId} to ${email} (dest: ${destinationCity})`
    );

    setTimeout(() => {
      try {
        console.log(
          `[NOTIFY] done [${new Date().toISOString()}] SMS sent for ${trackingId} to ${email}`
        );
      } catch (innerErr) {
        console.error('[NOTIFY] error:', innerErr.message);
      }
    }, 2000);
  } catch (err) {
    console.error('[NOTIFY] error:', err.message);
  }
});
