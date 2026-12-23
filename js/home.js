(function () {
  var section = document.getElementById('testimonials');
  var grid = document.getElementById('quote-grid');
  var button = document.getElementById('quote-more');
  var items = window.TESTIMONIALS || [];
  var visible = 3;

  if (!items.length) {
    section.hidden = true;
    return;
  }

  var figures = items.map(function (item) {
    var figure = document.createElement('figure');
    var quote = document.createElement('blockquote');
    var caption = document.createElement('figcaption');
    var name = document.createElement('strong');
    quote.textContent = '«' + item.text + '»';
    name.textContent = item.name || '';
    caption.appendChild(name);
    if (item.detail) caption.appendChild(document.createTextNode(', ' + item.detail));
    figure.appendChild(quote);
    figure.appendChild(caption);
    grid.appendChild(figure);
    return figure;
  });

  function show(all) {
    figures.forEach(function (figure, i) { figure.hidden = !all && i >= visible; });
    button.setAttribute('aria-expanded', String(all));
    button.textContent = all ? 'Δείξε λιγότερες' : 'Δες και τις ' + items.length + ' μαρτυρίες';
  }

  button.hidden = items.length <= visible;
  button.addEventListener('click', function () {
    show(button.getAttribute('aria-expanded') !== 'true');
  });
  show(false);
})();
