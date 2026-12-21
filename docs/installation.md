# Installation Guide (LocalWP & XAMPP)

This guide covers setting up the **Quadro** WordPress theme locally using **LocalWP** (recommended) or **XAMPP** (alternative).

## 1. LocalWP Installation (Recommended)

### Prerequisites
- [LocalWP](https://localwp.com/) installed (Nginx 1.26+, PHP 8.2+, MySQL 8.4+ recommended).

### Steps
1. Open **LocalWP** and create a new WordPress site (for example, `Quadro Portfolio` on `localhost:10004`).
2. Start the site in LocalWP.
3. Deploy the theme files using the included PowerShell script from the repository root:
   ```powershell
   powershell -NoProfile -ExecutionPolicy Bypass -File ".\deploy-to-localwp.ps1"
   ```
   *(Or double-click `deploy-to-localwp.bat`.)*
   This syncs the theme into:
   `%USERPROFILE%\Local Sites\quadro-portfolio\app\public\wp-content\themes\quadro-portfolio`
4. Open `http://localhost:10004/wp-admin/` and log in.
5. Navigate to **Appearance > Themes** and activate **Quadro - Group Portfolio Theme**.
6. Go to **Settings > Permalinks**, select **Post name**, and click **Save Changes** so `/team-members/` and `/projects/` routes resolve cleanly.
7. Run **Portfolio Demo Setup** in WP Admin (or load any page once) to trigger `inc/demo-data-seeder.php` and populate the 4 team members, 6 projects, and core pages.

---

## 2. XAMPP Installation (Alternative)

### Prerequisites
- [XAMPP](https://www.apachefriends.org/) installed at `C:\xampp` with Apache and MySQL running.
- WordPress extracted to `C:\xampp\htdocs\portfolio\`.

### Steps
1. Start **Apache** and **MySQL** in the XAMPP Control Panel.
2. Deploy the theme files using:
   ```powershell
   powershell -NoProfile -ExecutionPolicy Bypass -File ".\deploy-to-xampp.ps1"
   ```
   *(Or double-click `deploy-to-xampp.bat`.)*
   This copies the theme into `C:\xampp\htdocs\portfolio\wp-content\themes\quadro-portfolio`.
3. Open `http://localhost/portfolio/wp-admin/`, activate **Quadro - Group Portfolio Theme**, set Permalinks to **Post name**, and run **Portfolio Demo Setup**.
