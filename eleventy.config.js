module.exports = async function (eleventyConfig) {
  const {HtmlBasePlugin} = await import("@11ty/eleventy");
  eleventyConfig.addPlugin(HtmlBasePlugin);

  eleventyConfig.addPassthroughCopy("src/styles.css");
  eleventyConfig.addPassthroughCopy("src/scripts");
  eleventyConfig.addPassthroughCopy("src/visuals");
  eleventyConfig.addPassthroughCopy("src/fonts");
  eleventyConfig.addPassthroughCopy("src/send.php");

  return { dir: { input: "src", output: "_site" } };
};