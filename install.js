// Copy button for the `brew install` chips, plus Umami `brew-copy` tracking.
// Tracks both the Copy button and a manual select + ⌘C on the command.
(function () {
  var COMMAND = 'brew install --cask bubblegum-sh/tap/bubblegum';

  function track(location) {
    if (window.umami && typeof window.umami.track === 'function') {
      window.umami.track('brew-copy', { location: location });
    }
  }

  document.querySelectorAll('.install').forEach(function (chip) {
    var location = chip.getAttribute('data-location') || 'unknown';
    var button = chip.querySelector('.install__copy');

    if (button) {
      button.addEventListener('click', function () {
        if (!navigator.clipboard) return;
        navigator.clipboard.writeText(COMMAND).then(function () {
          track(location);
          button.textContent = 'Copied';
          setTimeout(function () { button.textContent = 'Copy'; }, 1500);
        });
      });
    }

    chip.addEventListener('copy', function () {
      track(location);
    });
  });
})();
