import { jidToNumber } from './security.js';

// Lee el grupo y normaliza miembros: número, JID y si es admin.
export async function getGroup(sock, jid) {
  const meta = await sock.groupMetadata(jid);
  const members = meta.participants.map((p) => ({
    jid: p.id,
    nums: [jidToNumber(p.id), p.phoneNumber ? jidToNumber(p.phoneNumber) : ''].filter(Boolean),
    admin: p.admin === 'admin' || p.admin === 'superadmin'
  }));
  return { subject: meta.subject || 'Grupo', members, admins: members.filter((x) => x.admin).length };
}

export const findMember = (group, num) => group.members.find((x) => x.nums.includes(num));
export const isAdminIn = (group, num) => Boolean(findMember(group, num)?.admin);
