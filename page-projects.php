<?php
/**
 * Template Name: Our Projects Page
 *
 * @package Quadro
 */

if (!defined('ABSPATH')) {
    exit;
}

get_header();
?>

<div class="container section-padding">
    <div class="section-header">
        <span class="section-eyebrow"><?php _e('Engineering Archive', 'quadro'); ?></span>
        <h1 class="section-title"><?php _e('Our Projects & Software Portfolio', 'quadro'); ?></h1>
        <p class="section-subtitle">
            <?php _e('Explore web platforms, APIs, design systems, and custom applications created by our four-member team.', 'quadro'); ?>
        </p>
    </div>

    <!-- Category Filter Bar -->
    <div class="project-filter-bar" role="group" aria-label="<?php esc_attr_e('Filter projects by category', 'quadro'); ?>">
        <button type="button" class="filter-btn active" data-filter="all" aria-pressed="true"><?php _e('All Projects', 'quadro'); ?></button>
        <button type="button" class="filter-btn" data-filter="programming" aria-pressed="false"><?php _e('Programming', 'quadro'); ?></button>
        <button type="button" class="filter-btn" data-filter="data-analysis" aria-pressed="false"><?php _e('Data Analysis', 'quadro'); ?></button>
        <button type="button" class="filter-btn" data-filter="project-management" aria-pressed="false"><?php _e('Project Management', 'quadro'); ?></button>
        <button type="button" class="filter-btn" data-filter="technical-writing" aria-pressed="false"><?php _e('Technical Writing', 'quadro'); ?></button>
        <button type="button" class="filter-btn" data-filter="cloud-computing" aria-pressed="false"><?php _e('Cloud Computing', 'quadro'); ?></button>
    </div>

    <?php
    $projects_query = new WP_Query(array(
        'post_type'      => 'portfolio_project',
        'posts_per_page' => 12,
        'orderby'        => 'date',
        'order'          => 'DESC',
    ));

    if ($projects_query->have_posts()) :
    ?>
        <div class="projects-grid">
            <?php
            while ($projects_query->have_posts()) :
                $projects_query->the_post();
                get_template_part('template-parts/project-card');
            endwhile;
            wp_reset_postdata();
            ?>
        </div>
    <?php else : ?>
        <div class="glass-card" style="text-align: center; max-width: 600px; margin: 0 auto;">
            <h3><?php _e('No Projects Available Yet', 'quadro'); ?></h3>
            <p><?php _e('Log into the WordPress dashboard and seed the demo data using "Portfolio Demo Setup".', 'quadro'); ?></p>
        </div>
    <?php endif; ?>
</div>

<?php
get_footer();

