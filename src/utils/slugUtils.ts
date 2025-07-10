
export const generateSlug = (name: string): string => {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9 -]/g, '') // Remove special characters
    .replace(/\s+/g, '-') // Replace spaces with hyphens
    .replace(/-+/g, '-') // Replace multiple hyphens with single hyphen
    .trim()
    .replace(/^-+|-+$/g, ''); // Remove leading/trailing hyphens
};

export const findAppBySlug = (apps: any[], slug: string) => {
  if (!slug) return undefined;
  const normalizedSlug = slug.trim().toLowerCase();
  return apps.find(app => {
    if (!app.name) return false;
    const appSlug = generateSlug(app.name);
    return appSlug === normalizedSlug;
  });
};
