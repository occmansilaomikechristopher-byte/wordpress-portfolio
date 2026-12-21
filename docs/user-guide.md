# WordPress Admin User Guide

## Managing Team Members

1. In WordPress Admin, open **Team Members**.
2. Click a member to edit or **Add New Member**.
3. Fill in:
   - **Title:** Member full name
   - **Excerpt:** Short summary displayed on the member card
   - **Content:** Full biography displayed on the single profile page
   - **Member Profile Photo:** Featured image (`450x450` crop)
   - **Member Professional Details & Social Links:** Role title, experience level (`4th Year BSIT`), comma-separated skills, email, and social URLs.

## Managing Portfolio Projects

1. Open **Projects** in WordPress Admin.
2. Select an existing project or click **Add New Project**.
3. Set the **Project Categories** taxonomy (`Programming`, `Data Analysis`, `Project Management`, `Technical Writing`, `Cloud Computing`) so the project appears under the matching filter button on `/our-projects`.
4. Under **Project Specifications & Links**, set technologies used, live demo/documentation URLs, client/context, completion year, and **Lead / Assigned Team Member** so the project links to that member's profile.

## Reviewing Contact Form Messages

1. Open **Contact Messages** in the WordPress Admin sidebar (`?page=quadro-contact-messages`).
2. All inquiries submitted on `/contact-us` are logged here with timestamp, sender name/email, addressed team member, subject, and message.
3. Individual messages can be deleted via the trash icon, or all messages cleared via **Clear All Messages**.

## Theme Customization Options

- **Site Identity / Custom Logo:** **Appearance > Customize > Site Identity** (`add_theme_support('custom-logo')`).
- **Navigation Menus:** **Appearance > Menus** (`primary-menu` and `footer-menu`). If no menu is assigned, `quadro_fallback_menu()` renders links to Home, About Us, Our Team, Projects, and Contact.
