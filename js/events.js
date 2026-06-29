/**
 * VBCI Events — Calendar, Event List, and Home Page Previews
 */
(function () {
  'use strict';

  // ---- Events Database ----
  const events = [
    {
      name: 'Sunday Morning Worship',
      day: 'sunday',
      time: '11:00 AM - 1:00 PM',
      location: '60 S Havana St, Aurora, CO 80012',
      description: 'Join us for a powerful time of worship, prayer, and the Word of God. All are welcome.',
      recurring: true,
      isLiveStreamable: true,
      category: 'worship'
    },
    {
      name: "Men's Prayer Meeting",
      day: 'tuesday',
      time: '6:00 PM - 7:00 PM',
      location: 'Zoom (Virtual)',
      description: 'A dedicated time for the men of the church to gather on Zoom for prayer, encouragement, and spiritual growth.',
      recurring: true,
      category: 'prayer'
    },
    {
      name: "Women's Prayer Meeting",
      day: 'wednesday',
      time: '6:00 AM - 7:00 AM',
      location: 'Zoom (Virtual)',
      description: 'A sacred morning prayer time for the women of the church. Start your day connecting with God and one another on Zoom.',
      recurring: true,
      category: 'prayer'
    },
    {
      name: 'Church-wide Prayer Meeting',
      day: 'friday',
      time: '6:00 AM - 7:00 AM',
      location: 'Zoom (Virtual)',
      description: 'The entire church family gathers on Zoom for a powerful hour of corporate prayer and intercession.',
      recurring: true,
      category: 'prayer'
    },
    {
      name: 'Youth Fellowship',
      day: 'saturday',
      time: '4:00 PM - 6:00 PM',
      location: 'Youth Center',
      description: 'A vibrant gathering for young people to connect, learn, and grow in Christ.',
      recurring: true,
      dayOccurrence: 1,
      category: 'youth'
    },
    {
      name: 'Night of Worship & Praise',
      date: '2026-06-28',
      time: '6:00 PM - 9:00 PM',
      location: '60 S Havana St, Aurora, CO 80012',
      description: 'A special evening dedicated to worship and praise. Invite your friends and family!',
      recurring: false,
      isLiveStreamable: true,
      category: 'special'
    },
    {
      name: 'Extra Oil Conference — Day 1',
      date: '2026-06-26',
      time: '6:00 PM',
      location: '60 S Havana St, Unit 613, Aurora, CO',
      description: 'Extra Oil Conference — Night 1. Hosted by Pastor Ekow Eshun with Guest Speaker Prophet Courage Heavens. Come filled and leave overflowing!',
      recurring: false,
      isLiveStreamable: true,
      category: 'special'
    },
    {
      name: 'Extra Oil Conference — Day 2',
      date: '2026-06-27',
      time: '6:00 PM',
      location: '60 S Havana St, Unit 613, Aurora, CO',
      description: 'Extra Oil Conference — Night 2. Hosted by Pastor Ekow Eshun with Guest Speaker Prophet Courage Heavens.',
      recurring: false,
      isLiveStreamable: true,
      category: 'special'
    },
    {
      name: 'Extra Oil Conference — Day 3',
      date: '2026-06-28',
      time: '11:00 AM',
      location: '60 S Havana St, Unit 613, Aurora, CO',
      description: 'Extra Oil Conference — Final Day (Sunday). Hosted by Pastor Ekow Eshun with Guest Speaker Prophet Courage Heavens. Come experience the outpouring!',
      recurring: false,
      isLiveStreamable: true,
      category: 'special'
    },
    {
      name: 'Youth; Ghana Football Watch Party',
      date: '2026-07-03',
      time: '7:00 PM',
      location: '60 S Havana St, Unit 613, Aurora, CO',
      description: 'Come join the youth as they gather together to watch and support the Ghana Football team',
      recurring: false,
      isLiveStreamable: true,
      category: 'youth'
    }
  ];

  const dayMap = { sunday: 0, monday: 1, tuesday: 2, wednesday: 3, thursday: 4, friday: 5, saturday: 6 };
  let currentMonth = new Date().getMonth();
  let currentYear = new Date().getFullYear();
  let currentView = 'calendar';

  // ---- Calendar Rendering ----
  function renderCalendar() {
    const grid = document.getElementById('calendar-grid');
    const label = document.getElementById('cal-month-label');
    if (!grid || !label) return;

    const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
      'July', 'August', 'September', 'October', 'November', 'December'];
    label.textContent = `${monthNames[currentMonth]} ${currentYear}`;

    const firstDay = new Date(currentYear, currentMonth, 1).getDay();
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    const daysInPrevMonth = new Date(currentYear, currentMonth, 0).getDate();
    const today = new Date();

    let html = '';

    // Previous month days
    for (let i = firstDay - 1; i >= 0; i--) {
      const day = daysInPrevMonth - i;
      html += `<div class="calendar__cell calendar__cell--other-month"><span class="calendar__cell-number">${day}</span></div>`;
    }

    // Current month days
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(currentYear, currentMonth, day);
      const isToday = date.toDateString() === today.toDateString();
      const dayEvents = getEventsForDate(date);

      html += `<div class="calendar__cell ${isToday ? 'calendar__cell--today' : ''}">
        <span class="calendar__cell-number">${day}</span>
        <div class="calendar__cell-events">
          ${dayEvents.map(evt =>
        `<span class="calendar__event-dot ${evt.isLiveStreamable ? 'calendar__event-dot--live' : ''}">${evt.name.substring(0, 15)}</span>`
      ).join('')}
        </div>
      </div>`;
    }

    // Next month days
    const totalCells = firstDay + daysInMonth;
    const remaining = totalCells % 7 === 0 ? 0 : 7 - (totalCells % 7);
    for (let i = 1; i <= remaining; i++) {
      html += `<div class="calendar__cell calendar__cell--other-month"><span class="calendar__cell-number">${i}</span></div>`;
    }

    grid.innerHTML = html;
  }

  function getEventsForDate(date) {
    const dayOfWeek = date.getDay();
    const dateStr = date.toISOString().split('T')[0];
    const matched = [];

    events.forEach(evt => {
      if (evt.recurring && dayMap[evt.day] === dayOfWeek) {
        if (evt.dayOccurrence) {
          const weekOfMonth = Math.ceil(date.getDate() / 7);
          if (weekOfMonth === evt.dayOccurrence) {
            matched.push(evt);
          }
        } else {
          matched.push(evt);
        }
      }
      if (evt.date === dateStr) {
        matched.push(evt);
      }
    });

    return matched;
  }

  // ---- Event List Rendering ----
  function renderEventList() {
    const listEl = document.getElementById('events-list');
    if (!listEl) return;

    const upcoming = getUpcomingEvents(10);
    const weekdays = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

    listEl.innerHTML = upcoming.map(({ event, date }) => {
      const liveBadge = event.isLiveStreamable
        ? '<span class="badge badge--live" style="font-size: 10px;"><span class="badge__dot"></span> LIVE</span>'
        : '';

      return `
        <div class="glass-card event-card">
          <div class="event-card__date-block">
            <span class="event-card__date-month">${months[date.getMonth()]}</span>
            <span class="event-card__date-day">${date.getDate()}</span>
            <span class="event-card__date-weekday">${weekdays[date.getDay()]}</span>
          </div>
          <div class="event-card__body">
            <h4 class="event-card__title">${event.name} ${liveBadge}</h4>
            <div class="event-card__details">
              <span class="event-card__detail">${event.time}</span>
              <span class="event-card__detail">${event.location}</span>
            </div>
            <p class="event-card__description">${event.description}</p>
          </div>
        </div>`;
    }).join('');
  }

  function getUpcomingEvents(count) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const results = [];
    const checkDate = new Date(today);
    const maxDays = 90;

    for (let d = 0; d < maxDays && results.length < count; d++) {
      const dayEvents = getEventsForDate(checkDate);
      dayEvents.forEach(evt => {
        if (results.length < count) {
          results.push({ event: evt, date: new Date(checkDate) });
        }
      });
      checkDate.setDate(checkDate.getDate() + 1);
    }

    return results;
  }

  // ---- Home Page Event Preview ----
  function renderHomePreview() {
    const container = document.getElementById('home-events-preview');
    if (!container) return;

    const upcoming = getUpcomingEvents(3);
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

    container.innerHTML = upcoming.map(({ event, date }) => `
      <div class="glass-card event-preview-card">
        <div class="event-preview-card__date">
          <span class="event-preview-card__month">${months[date.getMonth()]}</span>
          <span class="event-preview-card__day">${date.getDate()}</span>
        </div>
        <div class="event-preview-card__info">
          <h4 class="event-preview-card__title">${event.name}</h4>
          <p class="event-preview-card__time">${event.time}</p>
          <p class="event-preview-card__location">${event.location}</p>
        </div>
      </div>
    `).join('');
  }

  // ---- Calendar Controls ----
  function initCalendarControls() {
    document.getElementById('cal-prev')?.addEventListener('click', () => {
      currentMonth--;
      if (currentMonth < 0) { currentMonth = 11; currentYear--; }
      renderCalendar();
    });

    document.getElementById('cal-next')?.addEventListener('click', () => {
      currentMonth++;
      if (currentMonth > 11) { currentMonth = 0; currentYear++; }
      renderCalendar();
    });
  }

  // ---- View Toggle ----
  function initViewToggle() {
    const calBtn = document.getElementById('view-calendar-btn');
    const listBtn = document.getElementById('view-list-btn');
    const calContainer = document.getElementById('calendar-container');
    const listContainer = document.getElementById('events-list');

    if (!calBtn || !listBtn) return;

    calBtn.addEventListener('click', () => {
      currentView = 'calendar';
      calBtn.classList.add('active');
      listBtn.classList.remove('active');
      if (calContainer) calContainer.classList.remove('hidden');
      if (listContainer) listContainer.classList.remove('active');
    });

    listBtn.addEventListener('click', () => {
      currentView = 'list';
      listBtn.classList.add('active');
      calBtn.classList.remove('active');
      if (calContainer) calContainer.classList.add('hidden');
      if (listContainer) listContainer.classList.add('active');
      renderEventList();
    });
  }

  // ---- Initialize ----
  document.addEventListener('DOMContentLoaded', () => {
    renderCalendar();
    renderHomePreview();
    initCalendarControls();
    initViewToggle();
  });
})();
