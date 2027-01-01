// Cleaned-up project icons used in place of the Contentful ones, by project slug.
// Each has the same pixel size as the original. Removing a line brings the original back.
const cleanedIcons = {
  kit: '/img/icons/kit.png', // soft shadow outside the shoe removed
};

export const projectIconUrl = (project) =>
  cleanedIcons[project.fields.slug] ||
  `https:${project.fields.iconPicture.fields.image.fields.file.url}`;
