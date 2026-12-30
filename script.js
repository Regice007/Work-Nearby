const SKILLS = ['Electrician', 'Plumber', 'Carpenter', 'Painter', 'Tutor', 'Cleaner', 'Mechanic'];
const $ = id => document.getElementById(id);
const form = $('form'), list = $('list'), search = $('search'), filter = $('filter');

SKILLS.forEach(s => { filter.add(new Option(s)); $('skill').add(new Option(s)); });

function add(parent, tag, text) {
  const el = document.createElement(tag);
  el.textContent = text; // textContent keeps user input from running as HTML
  parent.appendChild(el);
  return el;
}

async function render() {
  const area = search.value.trim().toLowerCase();
  const workers = (await api.getWorkers()).filter(w =>
    w.area.toLowerCase().includes(area) && (!filter.value || w.skill === filter.value));

  list.replaceChildren();
  if (!workers.length) add(list, 'li', 'No workers found. Change your search or add one.');

  workers.forEach(w => {
    const item = add(list, 'li', '');
    add(item, 'strong', `${w.name}, ${w.skill}`);
    add(item, 'p', `${w.area}. Experience: ${w.years} years.`);
    add(item, 'a', `Call ${w.phone}`).href = `tel:${w.phone.replace(/ /g, '')}`;
    add(item, 'button', 'Remove').onclick = async () => {
      await api.removeWorker(w.id);
      render();
    };
  });
}

form.addEventListener('submit', async e => {
  e.preventDefault();
  await api.addWorker(Object.fromEntries(new FormData(form)));
  form.reset();
  $('message').textContent = 'Worker added.';
  render();
});

search.addEventListener('input', render);
filter.addEventListener('change', render);
render();