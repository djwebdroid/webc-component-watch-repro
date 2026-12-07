import webc from "@11ty/eleventy-plugin-webc";

export default function (eleventyConfig) {
	// Default plugin options: components are read from `_components/**/*.webc`.
	eleventyConfig.addPlugin(webc);

	// Keep the README out of the build. It is not part of the reproduction.
	eleventyConfig.ignores.add("README.md");
}
