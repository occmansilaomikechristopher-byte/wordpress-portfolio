# Project Architecture

## Directory Structure

```text
PORTFOLIO/
├── style.css                        # Theme metadata, CSS custom properties, base reset
├── functions.php                    # Theme setup, asset enqueues, localized AJAX nonce
├── header.php                       # Welcome intro include, sticky header, mobile drawer
├── footer.php                       # Footer navigation, status pill, documentation link
├── front-page.php                   # Homepage hero, metrics, pillars, featured items
├── page-about.php                   # About Us page & 4-phase workflow
├── page-team.php                    # Our Team showcase & collective stack
├── page-projects.php                # Projects archive with category filter bar
├── page-contact.php                 # Direct info + AJAX contact form
├── single-team_member.php           # Single team member profile & assigned projects
├── single-portfolio_project.php     # Single project case study & lead attribution
├── index.php / 404.php              # Fallback index & custom 404 page
├── assets/
│   ├── audio/                       # Welcome intro MP3 & OGG audio files
│   ├── css/                         # components.css, main.css, responsive.css, welcome-intro.css
│   └── js/                          # main.js, welcome-intro.js, project-filter.js, contact-ajax.js
├── inc/
│   ├── custom-post-types.php        # CPTs & taxonomies registration
│   ├── meta-boxes.php               # Admin meta boxes & save handlers
│   ├── template-tags.php            # Template helper functions
│   ├── ajax-contact.php             # AJAX handler & Contact Messages inbox
│   └── demo-data-seeder.php         # Auto-sync & demo data seeder
└── template-parts/
    ├── member-card.php              # Team member card partial
    ├── project-card.php             # Project card partial
    └── welcome-intro.php            # Futuristic welcome intro overlay
```

## Custom Post Types & Taxonomies (`inc/custom-post-types.php`)

- **`team_member`** (`/team-members`, `has_archive => true`, `show_in_rest => true`)
  - Taxonomy: `member_role`
  - Meta keys (`inc/meta-boxes.php`): `_member_role_title`, `_member_skills`, `_member_experience`, `_member_email`, `_member_github`, `_member_linkedin`, `_member_twitter`, `_member_portfolio`, `_member_featured`
- **`portfolio_project`** (`/projects`, `has_archive => true`, `show_in_rest => true`)
  - Taxonomy: `project_category`
  - Meta keys (`inc/meta-boxes.php`): `_project_tech_stack`, `_project_live_demo`, `_project_github_url`, `_project_client`, `_project_year`, `_project_assigned_member`, `_project_featured`

## AJAX Contact Workflow (`inc/ajax-contact.php` & `assets/js/contact-ajax.js`)

1. `functions.php` localizes `quadro_data` (`ajax_url`, `nonce` for `quadro_contact_nonce`) onto `quadro-contact-ajax`.
2. `contact-ajax.js` validates required fields and email format, then sends `POST` `FormData` with `action=quadro_submit_contact` and `security=quadro_data.nonce` to `admin-ajax.php`.
3. `quadro_handle_contact_submission()` verifies the nonce (`wp_verify_nonce`), sanitizes inputs (`sanitize_text_field`, `sanitize_email`, `sanitize_textarea_field`), validates with `is_email()`, stores up to 50 inquiries in the `quadro_contact_messages` WordPress option, and sends an email via `wp_mail()`.
