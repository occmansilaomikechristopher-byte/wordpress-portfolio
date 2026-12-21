# Contributing to Quadro WordPress Portfolio

Thank you for contributing to the **Quadro – 4-Member Group Portfolio WordPress Theme**. Please follow these guidelines to keep our codebase clean, consistent, and verifiable.

## Branching Workflow

Always branch off the latest `main` branch. Never push directly to `main` or force-push shared branches.

- `feature/<name>-<topic>` — UI/UX improvements, validation, or functional enhancements
- `docs/<name>-<topic>` — Project documentation, guides, and README updates
- `fix/<name>-<topic>` — Reproducible bug fixes

## Authentic Git Authorship

Every commit must be authored and pushed by the contributor who performed the work:

1. Configure your verified Git identity before committing:
   ```bash
   git config user.name "Your Name"
   git config user.email "your-verified-github-email@example.com"
   ```
2. Authenticate with your own GitHub account when pushing.
3. Use clear, descriptive commit messages (e.g., `docs: add LocalWP and XAMPP installation guides`, `feat(ui): ...`, `fix(validation): ...`).

## Pull Request Checklist

Before opening a Pull Request targeting `main`:

- [ ] Only files relevant to your assigned scope are modified.
- [ ] PHP files pass `php -l` syntax checks with zero warnings or errors.
- [ ] WordPress security conventions (`wp_verify_nonce`, `sanitize_*`, `esc_*`) are preserved.
- [ ] Responsive behavior is verified on desktop, tablet, and mobile viewports.
- [ ] Pull Request description clearly lists your role, summary of changes, modified files, and testing performed.
