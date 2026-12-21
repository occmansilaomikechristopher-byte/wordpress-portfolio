# Quality Assurance & Validation Test Guide

This document describes the verification procedures for **Quadro** form validation, WordPress security nonces, meta-box saving, and JavaScript error checks.

## 1. PHP Syntax Verification

Run PHP lint checks on all modified PHP files before committing:

```powershell
php -l inc/ajax-contact.php
php -l inc/meta-boxes.php
```

Expected result: `No syntax errors detected` for each file.

## 2. AJAX Contact Form Validation Matrix (`/contact-us`)

| Test Case | Input / Condition | Expected Result |
| :--- | :--- | :--- |
| Empty required fields | Blank `name`, `email`, or `message` | Inline error alert; no AJAX request sent |
| Invalid email format | `email = "invalid-email"` | Inline error: `Please enter a valid email address.` |
| Short message | `message` < 10 chars | Inline error: `Please enter a message of at least 10 characters.` |
| Oversized input | `name > 100`, `subject > 150`, or `message > 3000` | Inline error (client + `400` server response) |
| Invalid / expired nonce | Tampered `security` POST field | HTTP `403` JSON error: `Security verification failed...` |
| Valid submission | Valid name, email, subject, >= 10 char message | HTTP `200` JSON success; form resets; entry appears under **WP Admin > Contact Messages** |

## 3. Meta Box & Admin Inbox Checks

- **Team Member Email:** Saving an invalid `_member_email` preserves existing valid metadata or skips invalid storage without PHP notices.
- **Assigned Team Member:** Selecting `-- Entire Team / Collaborative Project --` removes `_project_assigned_member` cleanly instead of storing `0`.
- **Admin Inbox Delete:** Clicking the trash icon on a message in **Contact Messages** verifies `delete_msg_<id>` nonce and removes only the selected entry.

## 4. JavaScript Console & Regression Check

1. Open Browser DevTools (**Console** tab) across `/`, `/about-us`, `/our-team`, `/our-projects`, and `/contact-us`.
2. Scroll, toggle the mobile drawer, and click category filter buttons.
3. Expected result: Zero uncaught `TypeError`s or console errors.
