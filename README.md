# Baramia Abdul-Salami Personal Brand Website

A responsive static portfolio for Baramia Abdul-Salami, built with HTML5, CSS3, JavaScript and Bootstrap. The website is configured for GitHub Pages under `/My_Portfolio/`.

## Editing website information

Update the central profile data in `assets/js/site-data.js`:

- Personal details
- Education
- Skills
- Project cards
- Social media links

The confirmed professional email is stored at `personal.email` and is linked throughout the contact and social sections.

## Contact form

The contact form opens WhatsApp with a prepared message. It does not claim to send or store messages through a server. GitHub Pages cannot provide a PHP form backend.

To use an external form provider later, set up the provider and replace the submit handler in `assets/js/main.js` with the provider endpoint.

## Publish to GitHub Pages

1. Commit and push changes to the `main` branch.
2. In GitHub, open **Settings > Pages**.
3. Set **Source** to **Deploy from a branch**.
4. Select `main` and `/ (root)`, then save.
5. Wait for the GitHub Pages deployment to finish.
6. Open `https://baramia056.github.io/My_Portfolio/`.

## Google Search Console

1. Open Google Search Console and choose **Add property**.
2. Add `https://baramia056.github.io/My_Portfolio/` as a URL-prefix property.
3. Verify ownership using an HTML file upload or another available verification method.
4. Submit `https://baramia056.github.io/My_Portfolio/sitemap.xml` under **Sitemaps**.
5. Request indexing for the canonical URL.
6. Return to Google Search Console to check coverage, indexing, enhancements and sitemap status. Indexing is not immediate and cannot be guaranteed.
