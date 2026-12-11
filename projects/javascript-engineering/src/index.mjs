import { loadConfig } from './config.mjs';
import { createStore } from './store.mjs';
import { createTask, listTasks } from './service.mjs';

const cfg = loadConfig();
const store = createStore([{ id: 1, title: 'Seed task', priority: 'normal', done: false }]);

async function demo() {
  console.log(
    '[dev-lab] port=' +
      cfg.port +
      ' apiBase=' +
      cfg.apiBase +
      ' apiKeyPresent=' +
      cfg.apiKeyPresent,
  );
  const created = await createTask(store, { title: '  Write QA report  ', priority: 'high' });
  console.log('[dev-lab] created:', JSON.stringify(created));
  const listed = await listTasks(store);
  console.log('[dev-lab] tasks:', listed.tasks.map((t) => t.title).join(' | '));
  try {
    store.failNext();
    await listTasks(store);
    console.log('[dev-lab] ERROR: expected failure');
  } catch (e) {
    console.log('[dev-lab] store failure handled:', e.message);
  }
}
demo();
