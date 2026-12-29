export const sectionIds = ['home', 'about', 'skills', 'projects', 'experience', 'certificates', 'contact'];

export const navLinks = sectionIds.map((id, index) => ({
  id,
  label: id.toUpperCase(),
  shortLabel: { experience: 'EXP', certificates: 'CERTS' }[id],
  href: `#${id}`,
  num: String(index + 1).padStart(2, '0'),
  angle: (index * 360) / sectionIds.length,
}));
