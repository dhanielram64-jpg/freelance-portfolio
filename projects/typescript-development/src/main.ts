import { byPriority, describePriority, fetchTitle, makeTask, toggle } from './service.js';

async function main(): Promise<void> {
  const tasks = [
    makeTask(1, 'Write tests', 'high', 'strict mode on'),
    makeTask(2, 'Ship report'),
    makeTask(3, 'Review PR', 'low'),
  ];
  const done = toggle(tasks[1]);
  const high = byPriority(tasks, 'high');
  const title = await fetchTitle(async () => '  Release notes  ');
  console.log('[ts-lab] tasks=' + tasks.length + ' toggledDone=' + done.done + ' high=' + high.length);
  console.log('[ts-lab] asyncTitle=' + (title.ok ? title.value : 'ERR:' + title.error));
  console.log('[ts-lab] priorities=' + tasks.map(t => describePriority(t.priority)).join(','));
}

main();
