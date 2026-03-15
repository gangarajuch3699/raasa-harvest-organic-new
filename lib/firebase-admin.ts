import * as admin from 'firebase-admin';

function getAdminApp(): admin.app.App {
  if (admin.apps.length) return admin.app();

  const base64 = process.env.FIREBASE_SERVICE_ACCOUNT_KEY;
  if (!base64) {
    throw new Error('FIREBASE_SERVICE_ACCOUNT_KEY env var is not set.');
  }

  // Decode Base64 → JSON string, then restore real \n chars in the private key
  const jsonStr = Buffer.from(base64, 'base64').toString('utf8');
  const serviceAccount = JSON.parse(jsonStr) as admin.ServiceAccount;

  // The private key arrives with literal \n sequences; replace them with real newlines
  if (typeof (serviceAccount as any).private_key === 'string') {
    (serviceAccount as any).private_key = (serviceAccount as any).private_key.replace(/\\n/g, '\n');
  }

  return admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
  });
}

const adminApp = getAdminApp();

export const adminAuth = admin.auth(adminApp);
export const adminDb   = admin.firestore(adminApp);
