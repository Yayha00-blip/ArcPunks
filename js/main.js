const PUNK_COUNT = 10;
const punkImages = Array.from({ length: PUNK_COUNT }, (_, i) => `assets/images/punks/${i + 1}.jpg`);

// Stack de cartes empilées façon "hand of cards"
const stack = document.getElementById('punkStack');
if (stack) {
  const featured = [punkImages[0], punkImages[1], punkImages[2]];
  featured.forEach((src, i) => {
    const img = document.createElement('img');
    img.src = src;
    img.alt = `ArcPunk #${i + 1}`;
    img.className = 'stack-card';
    img.style.setProperty('--i', i);
    stack.appendChild(img);
  });
}

// Bandeau infini (on double la liste pour la boucle sans coupure)
const track = document.getElementById('marqueeTrack');
if (track) {
  [...punkImages, ...punkImages].forEach((src, i) => {
    const img = document.createElement('img');
    img.src = src;
    img.alt = `ArcPunk ${(i % PUNK_COUNT) + 1}`;
    img.className = 'marquee-item';
    track.appendChild(img);
  });
}