module.exports = function(eleventyConfig) {
    
    // 1. Passthrough Copy: This tells Eleventy to copy these folders 
    // to the final site folder (_site) exactly as they are.
    eleventyConfig.addPassthroughCopy("src/css");
    eleventyConfig.addPassthroughCopy("src/images");
    
    // 2. Watch Targets: Tell Eleventy to refresh the site 
    // automatically if you change your CSS.
    eleventyConfig.addWatchTarget("src/css/");

    // 3. Optional: Add a Filter to make text shorter (useful for Meta Descriptions)
    eleventyConfig.addFilter("truncate", function(value, limit) {
        if (!value) return "";
        return value.length > limit ? value.substring(0, limit) + "..." : value;
    });

    // 4. Directory Configuration
    return {
        dir: {
            input: "src",          // All your working files are in /src
            output: "_site",       // The final website will be built in /_site
            includes: "_includes", // Where base.njk and type-templates live
            data: "_data"          // Where products.js (Google Sheet logic) lives
        },
        // We are using Nunjucks (.njk) for everything
        templateFormats: ["md", "njk", "html"],
        markdownTemplateEngine: "njk",
        htmlTemplateEngine: "njk",
        dataTemplateEngine: "njk"
    };
};