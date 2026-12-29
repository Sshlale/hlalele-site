import { database } from "./firebase.js";

import {
  ref,
  set
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-database.js";

import {
  getAuth,
  signInWithEmailAndPassword,
  signOut
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";

const auth = getAuth();

window.signInAdmin = async function(email, password) {
  try {
    await signInWithEmailAndPassword(auth, email, password);
    console.log("Administrator signed in successfully");
    return true;
  } catch (error) {
    console.error("Sign-in failed:", error.code);
    return false;
  }
};

window.signOutAdmin = async function() {
  await signOut(auth);
};

window.addNewEvent = async function(eventId, title, date) {
  try {
    const eventRef = ref(database, "timeline/" + eventId);

    await set(eventRef, { title, date });

    console.log("Event saved successfully");
  } catch (error) {
    console.error("Error saving event:", error);
  }
};
