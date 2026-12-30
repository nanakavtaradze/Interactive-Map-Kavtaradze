const map = L.map('map').setView([41.701, 44.795], 13);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 19,
  attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);

// 3 განსხვავებული აიქონი (SVG ფორმატში)
function createMarkerIcon(color, symbol) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="36" height="44" viewBox="0 0 36 44">
      <path d="M18 0C8 0 0 8 0 18c0 13 18 26 18 26s18-13 18-26C36 8 28 0 18 0z" fill="${color}"/>
      <circle cx="18" cy="17" r="10" fill="white"/>
      <text x="18" y="21" text-anchor="middle" font-size="12">${symbol}</text>
    </svg>`;
  return L.icon({
    iconUrl: 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg),
    iconSize: [36, 44],
    iconAnchor: [18, 44],
    popupAnchor: [0, -40]
  });
}

const icons = {
  history: createMarkerIcon('#dc2626', '🏰'),
  park: createMarkerIcon('#16a34a', '🌳'),
  culture: createMarkerIcon('#2563eb', '🎭')
};

const places = [
  {
    name: 'ნარიყალას ციხე',
    category: 'ისტორიული ძეგლი',
    type: 'history',
    coords: [41.6879, 44.8087],
    desc: 'თბილისის უძველესი ციხესიმაგრე, რომელიც IV საუკუნეში დაარსდა და ძველ ქალაქს გადმოჰყურებს.'
  },
  {
    name: 'მეტეხის ტაძარი',
    category: 'ისტორიული ძეგლი',
    type: 'history',
    coords: [41.6901, 44.8112],
    desc: 'მტკვრის პირას, კლდეზე აგებული XIII საუკუნის ტაძარი და ვახტანგ გორგასლის ძეგლი.'
  },
  {
    name: 'ანჩისხატი',
    category: 'ისტორიული ძეგლი',
    type: 'history',
    coords: [41.6952, 44.8065],
    desc: 'თბილისის ყველაზე ძველი შემორჩენილი ეკლესია, აგებული VI საუკუნეში.'
  },
  {
    name: 'ვაკის პარკი',
    category: 'პარკი და ბუნება',
    type: 'park',
    coords: [41.7099, 44.7495],
    desc: 'დიდი მწვანე სივრცე დასასვენებლად, სასეირნოდ და სპორტული აქტივობებისთვის.'
  },
  {
    name: 'ბოტანიკური ბაღი',
    category: 'პარკი და ბუნება',
    type: 'park',
    coords: [41.6869, 44.8042],
    desc: 'საქართველოს ეროვნული ბოტანიკური ბაღი უნიკალური მცენარეებითა და ჩანჩქერით.'
  },
  {
    name: 'მთაწმინდის პარკი',
    category: 'პარკი და ბუნება',
    type: 'park',
    coords: [41.6957, 44.7812],
    desc: 'მაღალმთიანი პარკი ატრაქციონებითა და თბილისის პანორამული ხედებით.'
  },
  {
    name: 'ოპერისა და ბალეტის თეატრი',
    category: 'კულტურა და ხელოვნება',
    type: 'culture',
    coords: [41.7009, 44.7962],
    desc: 'რუსთაველის გამზირზე მდებარე ფსევდომავრიტანული სტილის ცნობილი თეატრი.'
  },
  {
    name: 'საქართველოს ეროვნული მუზეუმი',
    category: 'კულტურა და ხელოვნება',
    type: 'culture',
    coords: [41.6961, 44.7998],
    desc: 'მუზეუმი, სადაც ინახება ოქროს ფონდი და საქართველოს უძველესი არქეოლოგიური აღმოჩენები.'
  },
  {
    name: 'რეზო გაბრიაძის თეატრი',
    category: 'კულტურა და ხელოვნება',
    type: 'culture',
    coords: [41.6955, 44.8069],
    desc: 'ცნობილი მარიონეტების თეატრი და ზღაპრული საათის კოშკი ძველ თბილისში.'
  }
];

const titleEl = document.getElementById('place-title');
const descEl = document.getElementById('place-desc');
const catEl = document.getElementById('place-category');

places.forEach((place) => {
  const marker = L.marker(place.coords, { icon: icons[place.type] }).addTo(map);
  marker.on('click', () => {
    titleEl.textContent = place.name;
    descEl.textContent = place.desc;
    catEl.textContent = place.category;
  });
});