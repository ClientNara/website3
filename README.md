# Nara Nutrition · Grav staging handoff

Deploy only to a new, password-protected staging subdomain. Do not deploy over WordPress or change the primary domain or email DNS. Keep automatic deployment off until the first manual deploy has been checked.

1. In hPanel, select the staging website and check out the main branch in its own empty document root, with index.php and .htaccess at that root. Preserve hidden files. Grant the hosting integration access only to this private repository.
2. This snapshot includes Grav 2.2.13, the Nara theme, content, media, plugins and the installed Composer vendor tree. Use PHP 8.3+ within PHP 8.x, with the extensions listed in composer.json (including cURL, ZIP, DOM, GD and Fileinfo). Enable mbstring and SimpleXML too. Do not replace the vendor directory or run a blanket update for the first preview.
3. Enable HTTPS and server-level password protection before sharing the preview link. The included robots.txt is not access control. Verify that clean URLs work and that private configuration and data paths aren't web-accessible. Give PHP the necessary runtime folder permissions; never make the site world-writable.
4. After password-protecting the subdomain, open /admin and create the first staging administrator. Until then Grav redirects the site to its first-run setup. No local accounts, submissions, local secret files, backups, logs or caches are transferred. Keep SMTP credentials off GitHub.
5. Check Home, Programs, Courses, Reviews and Contact. The contact form is configured for test storage only, not email; do not collect real enquiries on staging. Confirm real delivery and the privacy notice separately before launch. Verify prices, course dates and testimonials with the site owner before public release.
