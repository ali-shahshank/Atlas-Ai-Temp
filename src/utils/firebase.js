import { initializeApp } from "firebase/app";
// Firestore Database
import {
  getFirestore,
  collection,
  doc,
  addDoc,
  setDoc,
  getDocs,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  writeBatch,
} from "firebase/firestore";

// Auth
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  sendPasswordResetEmail,
} from "firebase/auth";

// Analytics
import { getAnalytics, setUserId } from "firebase/analytics";

// Firebase Configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID,
};

// Variables
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth();
const analytics = typeof window !== "undefined" ? getAnalytics(app) : null;

// User Sign Up
const UserSignUp = async (name, email, password) => {
  try {
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );
    const { uid } = userCredential.user;

    await setDoc(doc(db, "users", uid), {
      uid,
      name,
      authProvider: "local",
      email,
      createdAt: new Date().toISOString(),
    });

    return { uid, email, name };
  } catch (error) {
    console.error(error.code);
    throw error;
  }
};

// User Sign In
const UserSignIn = async (email, password) => {
  try {
    await signInWithEmailAndPassword(auth, email, password);
  } catch (error) {
    console.log(error);
    throw error;
  }
};

// User Sign Out
const UserSignOut = () => {
  signOut(auth);
};

// User Password Reset
const UserPasswordReset = async (email) => {
  try {
    await sendPasswordResetEmail(auth, email);
    return true;
  } catch (error) {
    console.error("Password Reset Error:", error);
    throw error;
  }
};

// Update User Display Name
const UserDisplayName = () => {
  try {
    if (!auth.currentUser) {
      throw new Error("No authenticated user found");
    }

    return auth.currentUser.displayName || auth.currentUser.email || "User";
  } catch (error) {
    console.error("Error fetching display name:", error.message);
    return "User";
  }
};

// Chat Cloud Functions

// Create new chat session
const createNewSession = async (userId) => {
  try {
    if (!userId) {
      throw new Error("User ID is required");
    }
    const sessionRef = await addDoc(collection(db, "sessions"), {
      name: "New Chat",
      userId: userId,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    return sessionRef.id;
  } catch (error) {
    console.error("Error creating session:", error);
    throw error;
  }
};

// Save message(s) in a session
const saveUserSession = async (sessionId, messageObj) => {
  try {
    if (!sessionId || !messageObj) {
      throw new Error("Session ID and message object are required");
    }

    const messagesRef = collection(db, "sessions", sessionId, "messages");
    await addDoc(messagesRef, {
      ...messageObj,
      timestamp: new Date(),
    });

    // Update session timestamp
    await updateDoc(doc(db, "sessions", sessionId), {
      updatedAt: new Date(),
    });
  } catch (error) {
    console.error("Error saving message:", error);
    throw error;
  }
};

// Load all messages from a session
const loadUserSession = async (sessionId) => {
  try {
    if (!sessionId) {
      throw new Error("Session ID is required");
    }

    const messagesRef = collection(db, "sessions", sessionId, "messages");
    const q = query(messagesRef, orderBy("timestamp", "asc"));
    const snapshot = await getDocs(q);

    return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error("Error loading session:", error);
    throw error;
  }
};

// Rename chat session
const renameUserSession = async (sessionId, newName) => {
  try {
    if (!sessionId || !newName?.trim()) {
      throw new Error("Session ID and new name are required");
    }

    await updateDoc(doc(db, "sessions", sessionId), {
      name: newName.trim(),
      updatedAt: new Date(),
    });
  } catch (error) {
    console.error("Error renaming session:", error);
    throw error;
  }
};

// Delete a session + messages
const deleteUserSession = async (sessionId) => {
  try {
    if (!sessionId) {
      throw new Error("Session ID is required");
    }

    const batch = writeBatch(db);

    // Delete all messages
    const messagesRef = collection(db, "sessions", sessionId, "messages");
    const snapshot = await getDocs(messagesRef);
    snapshot.docs.forEach((doc) => {
      batch.delete(doc.ref);
    });

    // Delete session
    batch.delete(doc(db, "sessions", sessionId));

    await batch.commit();
  } catch (error) {
    console.error("Error deleting session:", error);
    throw error;
  }
};

// Search across all sessions and messages
const searchAllSessions = async (queryText, userId) => {
  try {
    if (!queryText?.trim() || !userId) {
      throw new Error("Query text and user ID are required");
    }

    const searchQuery = queryText.trim().toLowerCase();
    const results = [];

    // Get all user sessions
    const sessionsRef = collection(db, "sessions");
    const sessionsQuery = query(sessionsRef, where("userId", "==", userId));
    const sessionsSnapshot = await getDocs(sessionsQuery);

    // Search through each session's messages
    for (const sessionDoc of sessionsSnapshot.docs) {
      const sessionData = { id: sessionDoc.id, ...sessionDoc.data() };

      // Get messages for this session
      const messagesRef = collection(db, "sessions", sessionDoc.id, "messages");
      const messagesSnapshot = await getDocs(messagesRef);

      // Check if any message contains the search query
      const matchingMessages = messagesSnapshot.docs
        .map((doc) => ({ id: doc.id, ...doc.data() }))
        .filter((message) => message.text?.toLowerCase().includes(searchQuery));

      // If matches found, add session with matching messages
      if (matchingMessages.length > 0) {
        results.push({
          ...sessionData,
          matchingMessages,
        });
      }
    }

    return results;
  } catch (error) {
    console.error("Error searching sessions:", error);
    throw error;
  }
};

// Exports
export {
  db,
  auth,
  app,
  analytics,
  UserSignUp,
  UserSignIn,
  UserSignOut,
  UserPasswordReset,
  UserDisplayName,
  createNewSession,
  saveUserSession,
  loadUserSession,
  renameUserSession,
  deleteUserSession,
  searchAllSessions,
};
