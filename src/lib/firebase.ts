// src/lib/firebase.ts
// MOCK FIREBASE — works 100% offline, no real project needed
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// Fake config — Firebase doesn't even contact the server with this
const firebaseConfig = {
  apiKey: "fake-api-key-for-offline",
  authDomain: "localhost",
  projectId: "demo-insurance-aid",
  storageBucket: "demo-insurance-aid.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef123456",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// MOCK USER — instantly logged in as staff (no spinner!)
auth.onAuthStateChanged = (callback: any) => {
  // Fake a logged-in user after 500ms so you see the UI properly
  setTimeout(() => {
    callback({
      uid: "staff123",
      email: "staff@insuranceaid.com",
      displayName: "Staff User",
      emailVerified: true,
    });
  }, 500);
  // Return empty unsubscribe function
  return () => {};
};

export { auth };