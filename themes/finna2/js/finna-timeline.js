/*global finna, VuFind, TL */
finna.timeline = (function finnaTimeline() {

  function recordToEvent(record) {
    const year = Array.isArray(record.year)
      ? record.year[0]
      : record.year;

    if (!year || !Number.isFinite(Number(year))) {
      return null;
    }

    const title = Array.isArray(record.title)
      ? record.title[0]
      : record.title;

    if (!title) {
      return null;
    }

    const images = record.images || [];
    const image = images.length ? images[0] : null;

    return {
      start_date: {
        year: Number(year)
      },
      unique_id: record.id,
      text: {
        headline: title,
        text: `<p><a href="${VuFind.path}/Record/${encodeURIComponent(record.id)}">View record</a></p>`
      },
      media: {
        url: `https://finna.fi${record.images[0]}`
        //url: VuFind.path + record.images[0]
        //url: image
      }
    };
  }

  function init(id, query, url) {
    const apiUrl = url;
    let container = document.getElementById(id);
    container.dataset.timelineInitialized = 'true';

    fetch(apiUrl)
      .then(response => {
        if (!response.ok) {
          throw new Error(
            `Timeline API request failed: ${response.status}`
          );
        }

        return response.json();
      })
      .then(data => {
        const records = data.records || [];

        if (!records.length) {
          console.warn('Timeline API returned no records.');
          return;
        }

        const events = records
          .map(record => recordToEvent(record))
          .filter(event => event !== null);

        if (!events.length) {
          console.warn('No valid timeline events were generated.');
          return;
        }

        const timeline = new TL.Timeline(
          container.id,
          {events: events},
          {
            timenav_height: 165,
            initial_zoom: 2
          }
        );

        container._timeline = timeline;
      })
      .catch(error => {
        console.error('Failed to initialize timeline:', error);
        delete container.dataset.timelineInitialized;
      });
  }



  document.addEventListener('DOMContentLoaded', function onTimelineLoad() {
    document.querySelectorAll('[data-timeline-container]').forEach(
      container => finna.timeline.init(container)
    );
  });


  var my = {
    init: init
  };

  return my;
})();
