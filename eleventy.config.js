export const config = {
  dir: {
    input: 'views',
    layouts: '_layouts',
  }
};

export default async function (eleventyConfig) {
  eleventyConfig.addWatchTarget('./static');
}
