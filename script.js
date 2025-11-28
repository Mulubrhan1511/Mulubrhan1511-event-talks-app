const scheduleContainer = document.getElementById('schedule-container');
const searchBar = document.getElementById('search-bar');

let talks = [];

fetch('talks.json')
  .then(response => response.json())
  .then(data => {
    talks = data;
    displayTalks(talks);
  });

function displayTalks(talksToDisplay) {
  scheduleContainer.innerHTML = '';

  let startTime = 10 * 60; // 10:00 AM in minutes

  talksToDisplay.forEach((talk, index) => {
    const talkElement = document.createElement('div');
    talkElement.classList.add('talk');

    const time = `${Math.floor(startTime / 60)}:${(startTime % 60).toString().padStart(2, '0')}`;

    talkElement.innerHTML = `
      <h2>${talk.title}</h2>
      <div class="details">
        <span>${talk.speakers.join(', ')}</span>
        <span>${time}</span>
      </div>
      <p>${talk.description}</p>
      <div class="category">
        Category: ${talk.category.join(', ')}
      </div>
    `;

    scheduleContainer.appendChild(talkElement);

    startTime += 70; // 60 minutes talk + 10 minutes break

    if (index === 2) { // Add lunch break after the 3rd talk
      const lunchBreak = document.createElement('div');
      lunchBreak.classList.add('talk');
      lunchBreak.innerHTML = '<h2>Lunch Break</h2>';
      scheduleContainer.appendChild(lunchBreak);
      startTime += 60; // 1 hour lunch break
    }
  });
}

searchBar.addEventListener('keyup', (e) => {
  const searchString = e.target.value.toLowerCase();
  const filteredTalks = talks.filter(talk => {
    return talk.category.some(category => category.toLowerCase().includes(searchString));
  });
  displayTalks(filteredTalks);
});
