# Troubleshooting Guide

## 1. Team Member or Project Links Return 404
- **Cause:** WordPress rewrite rules have not been flushed after activating the theme or registering custom post types.
- **Fix:** In WP Admin, go to **Settings > Permalinks**, ensure **Post name** is selected, and click **Save Changes**.

## 2. Welcome Intro Screen Does Not Replay
- **Cause:** `template-parts/welcome-intro.php` and `assets/js/welcome-intro.js` store `quadro_welcome_seen = 'true'` in `sessionStorage` so it only plays once per browser session.
- **Fix:** Open an Incognito/Private window or clear `sessionStorage` in Browser DevTools (**Application > Session Storage**) and reload the page.

## 3. Updated Styles or Audio Not Appearing on Live Hosting
- **Cause:** Browser or CDN (e.g., Hostinger CDN) caching of CSS, JS, or MP3/OGG assets.
- **Fix:** Hard-refresh (`Ctrl + Shift + R`), verify `QUADRO_VERSION` in `functions.php` and `style.css` is incremented, and purge host/CDN cache if enabled.

## 4. "Theme is missing the style.css stylesheet" on Theme Upload
- **Cause:** A ZIP created with Windows backslashes (`\`) instead of POSIX forward slashes (`/`) can fail to unpack properly on Linux hosting.
- **Fix:** Package the theme using PHP `ZipArchive` (or a tool that writes POSIX `/` entry paths) with `quadro-portfolio/style.css` at the archive root.

## 5. Contact Form Shows Network or Security Error
- **Cause:** Cached page with an expired `quadro_contact_nonce` or blocked `admin-ajax.php` request.
- **Fix:** Reload `/contact-us` to refresh `quadro_data.nonce`, and inspect the Network tab for `/wp-admin/admin-ajax.php` status codes.
