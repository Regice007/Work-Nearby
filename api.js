// Saves and loads workers in this browser
const KEY = 'worknearby-workers';
let memory = [];

function read() {
  try { return JSON.parse(localStorage.getItem(KEY)) || memory; }
  catch { return memory; }
}
function write(workers) {
  memory = workers;
  try { localStorage.setItem(KEY, JSON.stringify(workers)); } catch {}
}

const api = {
  async getWorkers() { return read(); },
  async addWorker(worker) { write([{ ...worker, id: Date.now() }, ...read()]); },
  async removeWorker(id) { write(read().filter(w => w.id !== id)); }
};