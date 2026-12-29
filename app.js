import { database } from "./firebase.js";

import {
  ref,
  set
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-database.js";

window.addNewEvent = async function(eventId, title, date) {
  try {
    const eventRef = ref(database, "timeline/" + eventId);

    await set(eventRef, {
      title,
      date
    });

    console.log("Event saved successfully");
  } catch (error) {
    console.error("Error saving event:", error);
  }
};
