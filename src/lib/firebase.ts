import { initializeApp } from 'firebase/app';
import { 
  initializeFirestore, 
  persistentLocalCache, 
  persistentMultipleTabManager, 
  doc, 
  getDocFromServer,
  collection,
  getDocs,
  writeBatch,
  limit,
  query
} from 'firebase/firestore';
import { getAuth, initializeAuth, browserLocalPersistence, indexedDBLocalPersistence } from 'firebase/auth';
import {
  DIVISIONS,
  STATS,
  TIMELINE,
  TESTIMONIALS,
  PRODUCTS_DATA
} from '../types';

const firebaseConfig = {
  apiKey: "AIzaSyCOYU80AltWe1Soj8j9V1-p4TPbvvagKgI",
  authDomain: "elliptical-collector-lf4nj.firebaseapp.com",
  projectId: "elliptical-collector-lf4nj",
  storageBucket: "elliptical-collector-lf4nj.firebasestorage.app",
  messagingSenderId: "119728114338",
  appId: "1:119728114338:web:8b81e8ec0e8307594a25fb"
};

const app = initializeApp(firebaseConfig);

// Initialize Firestore with long polling and robust offline caching enabled
export const db = initializeFirestore(app, {
  localCache: persistentLocalCache({
    tabManager: persistentMultipleTabManager()
  }),
  experimentalForceLongPolling: true
}, "ai-studio-albarkacollectio-b20832dc-e9e3-4e31-b45d-61694788190b");


let authInstance;
try {
  authInstance = getAuth(app);
} catch (error) {
  console.warn("getAuth failed, attempting manual initializeAuth:", error);
  authInstance = initializeAuth(app, {
    persistence: [indexedDBLocalPersistence, browserLocalPersistence]
  });
}

export const auth = authInstance;

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  }
}

export function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid || null,
      email: auth.currentUser?.email || null,
      emailVerified: auth.currentUser?.emailVerified || null,
      isAnonymous: auth.currentUser?.isAnonymous || null,
      tenantId: auth.currentUser?.tenantId || null,
      providerInfo: auth.currentUser?.providerData?.map(provider => ({
        providerId: provider.providerId,
        email: provider.email,
      })) || []
    },
    operationType,
    path
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
    console.log("Firestore backend connected successfully.");
  } catch (error) {
    // Gracefully capture expected connectivity checks in sandboxed/preview/offline environments
    console.info("Firestore connection check info: Backend currently unreachable or offline. Persistent cache is active.");
  }
}
testConnection();

export async function seedDatabaseIfEmpty() {
  const collectionsToSeed = [
    { name: 'products', data: PRODUCTS_DATA },
    { name: 'divisions', data: DIVISIONS },
    { name: 'stats', data: STATS },
    { name: 'timeline', data: TIMELINE },
    { name: 'testimonials', data: TESTIMONIALS }
  ];

  for (const coll of collectionsToSeed) {
    try {
      const q = query(collection(db, coll.name), limit(1));
      const snap = await getDocs(snapQuery(q)); // wait, q is already a query, so snap = await getDocs(q);
      if (snap.empty) {
        console.log(`Seeding empty collection: ${coll.name}`);
        const batch = writeBatch(db);
        coll.data.forEach((item: any) => {
          const id = item.id || item.year || item.label?.toLowerCase().replace(/[^a-z0-9]/g, '_') || Math.random().toString(36).substring(2, 9);
          const docRef = doc(db, coll.name, id);
          batch.set(docRef, { ...item, id });
        });
        await batch.commit();
        console.log(`Successfully seeded ${coll.name}`);
      }
    } catch (e) {
      console.warn(`Error seeding collection ${coll.name}:`, e);
    }
  }
}

// Simple query wrapper helper to prevent errors
function snapQuery(q: any) {
  return q;
}

// Trigger seeding in the background
seedDatabaseIfEmpty().catch(err => {
  console.error("Failed to seed database:", err);
});


