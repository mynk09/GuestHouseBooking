import { applicationDefault, initializeApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { getFirestore } from 'firebase-admin/firestore';
import { bookingHttpServer } from './booking-http.js';
import { trustedBookingService } from './trusted-booking-service.js';

const projectId = process.env.BOOKING_STAGING_PROJECT_ID;
if (!/^guesthouse-booking-stg-[a-z0-9]{3,8}$/.test(projectId ?? '')) {
  throw new Error('Set BOOKING_STAGING_PROJECT_ID to a separate guesthouse-booking-stg-* project.');
}
if (process.env.FIREBASE_AUTH_EMULATOR_HOST !== undefined || process.env.FIRESTORE_EMULATOR_HOST !== undefined) {
  throw new Error('Use npm run android:demo for local emulators.');
}
const port = Number(process.env.PORT ?? '10000');
if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error('PORT must be an integer between 1 and 65535.');
}

const app = initializeApp({ projectId, credential: applicationDefault() });
const server = bookingHttpServer(trustedBookingService(getAuth(app), getFirestore(app)));
server.listen(port, '0.0.0.0', () => console.log(`Staging booking API listening on port ${port}`));
