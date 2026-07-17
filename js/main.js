const PUNK_COUNT = 10;
const punkImages = Array.from({ length: PUNK_COUNT }, (_, i) => `assets/images/punks/${i + 1}.jpg`);

// Stack de stickers avec position/rotation variées
const stack = document.getElementById('punkStack');
if (stack) {
  const featured = [punkImages[0], punkImages[1], punkImages[2]];
  const positions = [
    { top: '10px', left: '20px', rot: '-8deg' },
    { top: '60px', left: '130px', rot: '6deg' },
    { top: '150px', left: '50px', rot: '-4deg' }
  ];
  featured.forEach((src, i) => {
    const img = document.createElement('img');
    img.src = src;
    img.alt = `ArcPunk #${i + 1}`;
    img.className = 'stack-card';
    img.style.top = positions[i].top;
    img.style.left = positions[i].left;
    img.style.setProperty('--rot', positions[i].rot);
    stack.appendChild(img);
  });
}

// Bandeau infini avec chips texte intercalés
const track = document.getElementById('marqueeTrack');
if (track) {
  const labels = ['10,000 ARCPUNKS', 'MINT SOON', 'BUILT ON ARC L1'];
  const items = [];
  punkImages.forEach((src, i) => {
    items.push({ type: 'img', src });
    if (i % 3 === 2) items.push({ type: 'text', text: labels[(i / 3) % labels.length] });
  });
  [...items, ...items].forEach((item) => {
    if (item.type === 'img') {
      const img = document.createElement('img');
      img.src = item.src;
      img.alt = 'ArcPunk';
      img.className = 'marquee-item';
      track.appendChild(img);
    } else {
      const span = document.createElement('span');
      span.className = 'marquee-text';
      span.textContent = item.text;
      track.appendChild(span);
    }
  });
}