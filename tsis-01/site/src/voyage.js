export const stops = ['education', 'interests', 'hobbies', 'achievement', 'plans'];

export const stopForEnemy = id => id === 'project' ? 'achievement' : id;

export function voyageStatus(reviewed, passed, atPort) {
  const enemies = stops.slice(0, passed)
    .filter(id => !reviewed.has(id))
    .flatMap(id => id === 'achievement' ? [id, 'project'] : [id]);
  const threats = enemies.filter(id => id !== 'education');
  return { enemies, threats, ending: atPort ? (threats.length ? 'lost' : 'docked') : 'sailing' };
}

export function composeUrl(recipient, reply, message, subject) {
  if (!/^[a-z0-9.]+@gmail\.com$/i.test(recipient)) return '';
  const query = new URLSearchParams({
    view: 'cm', fs: '1', to: recipient, su: subject, body: message + '\n\n' + reply
  });
  return 'https://mail.google.com/mail/?' + query;
}
