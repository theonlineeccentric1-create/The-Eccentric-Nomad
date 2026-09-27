document.addEventListener('DOMContentLoaded', function () {
  const clocks = document.querySelectorAll('[data-timezone]');

  function formatTime(timezone) {
    try {
      return new Intl.DateTimeFormat('en-US', {
        timeZone: timezone,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      }).format(new Date());
    } catch (error) {
      return '—:—:—';
    }
  }

  function updateClocks() {
    clocks.forEach((clock) => {
      const timeValue = clock.querySelector('.digital-time');
      if (timeValue) timeValue.textContent = formatTime(clock.dataset.timezone);
    });
  }

  updateClocks();
  if (clocks.length) window.setInterval(updateClocks, 1000);

  document.querySelectorAll('[data-track-event]').forEach((element) => {
    element.addEventListener('click', function () {
      const eventName = element.dataset.trackEvent;
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ event: eventName });
    });
  });
});
