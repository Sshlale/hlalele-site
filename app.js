const timelineListUI = document.getElementById("timeline-list");
onValue(ref(database, 'timeline/'), (snapshot) => {
  const data = snapshot.val();
  timelineListUI.innerHTML = ""; // Clear static list
  if (data) {
    Object.keys(data).forEach((key) => {
      const event = data[key];
      const li = document.createElement("li");
      li.textContent = `${event.date} — ${event.title}`;
      timelineListUI.appendChild(li);
    });
  }
});
