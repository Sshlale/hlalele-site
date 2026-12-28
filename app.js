// Global helper function to easily write new events
window.addNewEvent = function(eventId, title, date) {
  const eventRef = ref(database, 'timeline/' + eventId);
  set(eventRef, { title, date });
};
