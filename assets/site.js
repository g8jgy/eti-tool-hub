// ETI Tool Hub: the little behavior the pages need. No dependencies.
(function () {
  'use strict';

  // Ask ETI. The form is a stub: "Send to ETI" swaps the form for a thank-you and nothing is sent.
  // To make it real, post the fields to the intake of your choice inside the click handler.
  var form = document.getElementById('ask-form');
  var sent = document.getElementById('ask-sent');
  var send = document.getElementById('ask-send');
  var again = document.getElementById('ask-again');
  if (form && sent && send && again) {
    send.addEventListener('click', function () {
      form.hidden = true;
      sent.hidden = false;
      var heading = sent.querySelector('h2');
      if (heading) heading.focus();
    });
    again.addEventListener('click', function () {
      sent.hidden = true;
      form.hidden = false;
      var first = form.querySelector('textarea, input, select');
      if (first) first.focus();
    });
  }

  // Videos: starting one pauses any other on the page.
  var videos = Array.prototype.slice.call(document.querySelectorAll('video'));
  videos.forEach(function (video) {
    video.addEventListener('play', function () {
      videos.forEach(function (other) {
        if (other !== video) other.pause();
      });
    });
  });
})();
