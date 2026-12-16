/**
 * Site description for the shared `website-deploy` tool (installed globally, see its README.md).
 * Everything not set here is derived from build/constants.js (`build.site`): siteUrl, homes,
 * additionalUrls, IndexNow key, sitemap entries and the pages the validators check.
 */
const constants = require('./build/constants');

module.exports = {
    build: {
        site: constants,
        siteName: 'Make Video to GIF',
        screenshotFallback: 'img/screenshots/1.webp',
        noFallbackPaths: ['geo.compare_col_b'],
        // Byline on guide pages and Article.author (Person) in their JSON-LD
        author: { name: 'Vladimir Ivakhnenko', url: 'https://apps.apple.com/us/developer/vladimir-ivakhnenko/id1239180595' },
        // llms.txt (short index) + llms-full.txt (guide texts, Q&A); facts come from `llms` in build/en.json
        llmsFull: true
    },
    // og:image of this site is 1026×539 (SHARED_SITE_META), not the default 1200×630.
    preview: {
        width: Number(constants.SHARED_SITE_META.og_image_width),
        height: Number(constants.SHARED_SITE_META.og_image_height)
    }
};
