document.addEventListener('DOMContentLoaded', function () {
  const clocks = document.querySelectorAll('[data-timezone]');

  function formatTime(timezone) {
    return new Intl.DateTimeFormat('en-US', {
      timeZone: timezone,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false
    }).format(new Date());
  }

  function updateClocks() {
    clocks.forEach((clock) => {
      const timezone = clock.getAttribute('data-timezone');
      const timeValue = clock.querySelector('.digital-time');
      if (timeValue) {
        timeValue.textContent = formatTime(timezone);
      }
    });
  }

  updateClocks();
  setInterval(updateClocks, 1000);
});
