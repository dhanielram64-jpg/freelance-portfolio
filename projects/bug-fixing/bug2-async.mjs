// BUG 2 (async): missing await returns a pending Promise instead of the value.
export async function loadNameBuggy() {
  const p = Promise.resolve('Ada'); // not awaited by caller-side pattern below
  return p.then(v => v.toUpperCase());
}
export async function loadNameFixed() {
  const v = await Promise.resolve('Ada');
  return v.toUpperCase();
}
export async function greetBuggy(namePromise) {
  return 'Hello ' + namePromise; // BUG: stringifies "[object Promise]"
}
export async function greetFixed(namePromise) {
  const name = await namePromise;
  return 'Hello ' + name;
}
