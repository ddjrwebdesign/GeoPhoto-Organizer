<?php
/**
 * Plugin Name: Dana Dean Roofing — Custom Post Types
 * Description: Registers Services, Service Areas, Projects, Reviews, and FAQs custom post types with REST API support.
 * Version: 1.0
 * Author: Dana Dean Roofing Company
 */

/**
 * Installation:
 * 1. Upload this file to /wp-content/plugins/dana-dean-cpt/dana-dean-cpt.php
 * 2. Activate the plugin in WordPress Dashboard → Plugins
 * 3. Go to Settings → Permalinks and click Save (to flush rewrite rules)
 * 4. Verify at: yourdomain.com/wp-json/wp/v2/services
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

// ─────────────────────────────────────────────
//  Register all custom post types
// ─────────────────────────────────────────────

add_action( 'init', 'dana_dean_register_post_types' );

function dana_dean_register_post_types() {

    // 1. Services
    register_post_type( 'services', [
        'public'       => true,
        'show_in_rest' => true,
        'has_archive'  => true,
        'rewrite'      => [ 'slug' => 'services' ],
        'supports'     => [ 'title', 'editor', 'thumbnail', 'excerpt', 'custom-fields' ],
        'menu_icon'    => 'dashicons-hammer',
        'labels'       => [
            'name'               => 'Services',
            'singular_name'      => 'Service',
            'add_new'            => 'Add New',
            'add_new_item'       => 'Add New Service',
            'edit_item'          => 'Edit Service',
            'new_item'           => 'New Service',
            'view_item'          => 'View Service',
            'view_items'         => 'View Services',
            'search_items'       => 'Search Services',
            'not_found'          => 'No services found',
            'not_found_in_trash' => 'No services found in trash',
            'all_items'          => 'All Services',
            'menu_name'          => 'Services',
            'name_admin_bar'     => 'Service',
        ],
    ] );

    // 2. Service Areas
    register_post_type( 'service_areas', [
        'public'       => true,
        'show_in_rest' => true,
        'has_archive'  => true,
        'rewrite'      => [ 'slug' => 'service-areas' ],
        'supports'     => [ 'title', 'editor', 'thumbnail', 'excerpt', 'custom-fields' ],
        'menu_icon'    => 'dashicons-location',
        'labels'       => [
            'name'               => 'Service Areas',
            'singular_name'      => 'Service Area',
            'add_new'            => 'Add New',
            'add_new_item'       => 'Add New Service Area',
            'edit_item'          => 'Edit Service Area',
            'new_item'           => 'New Service Area',
            'view_item'          => 'View Service Area',
            'view_items'         => 'View Service Areas',
            'search_items'       => 'Search Service Areas',
            'not_found'          => 'No service areas found',
            'not_found_in_trash' => 'No service areas found in trash',
            'all_items'          => 'All Service Areas',
            'menu_name'          => 'Service Areas',
            'name_admin_bar'     => 'Service Area',
        ],
    ] );

    // 3. Projects
    register_post_type( 'projects', [
        'public'       => true,
        'show_in_rest' => true,
        'has_archive'  => true,
        'rewrite'      => [ 'slug' => 'projects' ],
        'supports'     => [ 'title', 'editor', 'thumbnail', 'excerpt', 'custom-fields' ],
        'menu_icon'    => 'dashicons-portfolio',
        'labels'       => [
            'name'               => 'Projects',
            'singular_name'      => 'Project',
            'add_new'            => 'Add New',
            'add_new_item'       => 'Add New Project',
            'edit_item'          => 'Edit Project',
            'new_item'           => 'New Project',
            'view_item'          => 'View Project',
            'view_items'         => 'View Projects',
            'search_items'       => 'Search Projects',
            'not_found'          => 'No projects found',
            'not_found_in_trash' => 'No projects found in trash',
            'all_items'          => 'All Projects',
            'menu_name'          => 'Projects',
            'name_admin_bar'     => 'Project',
        ],
    ] );

    // 4. Reviews
    register_post_type( 'reviews', [
        'public'       => true,
        'show_in_rest' => true,
        'has_archive'  => true,
        'rewrite'      => [ 'slug' => 'reviews' ],
        'supports'     => [ 'title', 'editor', 'thumbnail', 'excerpt', 'custom-fields' ],
        'menu_icon'    => 'dashicons-star-filled',
        'labels'       => [
            'name'               => 'Reviews',
            'singular_name'      => 'Review',
            'add_new'            => 'Add New',
            'add_new_item'       => 'Add New Review',
            'edit_item'          => 'Edit Review',
            'new_item'           => 'New Review',
            'view_item'          => 'View Review',
            'view_items'         => 'View Reviews',
            'search_items'       => 'Search Reviews',
            'not_found'          => 'No reviews found',
            'not_found_in_trash' => 'No reviews found in trash',
            'all_items'          => 'All Reviews',
            'menu_name'          => 'Reviews',
            'name_admin_bar'     => 'Review',
        ],
    ] );

    // 5. FAQs
    register_post_type( 'faqs', [
        'public'       => true,
        'show_in_rest' => true,
        'has_archive'  => true,
        'rewrite'      => [ 'slug' => 'faqs' ],
        'supports'     => [ 'title', 'editor', 'thumbnail', 'excerpt', 'custom-fields' ],
        'menu_icon'    => 'dashicons-editor-help',
        'labels'       => [
            'name'               => 'FAQs',
            'singular_name'      => 'FAQ',
            'add_new'            => 'Add New',
            'add_new_item'       => 'Add New FAQ',
            'edit_item'          => 'Edit FAQ',
            'new_item'           => 'New FAQ',
            'view_item'          => 'View FAQ',
            'view_items'         => 'View FAQs',
            'search_items'       => 'Search FAQs',
            'not_found'          => 'No FAQs found',
            'not_found_in_trash' => 'No FAQs found in trash',
            'all_items'          => 'All FAQs',
            'menu_name'          => 'FAQs',
            'name_admin_bar'     => 'FAQ',
        ],
    ] );
}

// ─────────────────────────────────────────────
//  Flush rewrite rules on activation
// ─────────────────────────────────────────────

register_activation_hook( __FILE__, 'dana_dean_flush_rewrite_rules' );
function dana_dean_flush_rewrite_rules() {
    dana_dean_register_post_types();
    flush_rewrite_rules();
}

// ─────────────────────────────────────────────
//  REST API: include ACF fields in responses
//  Works with ACF Pro's built-in REST support,
//  but also adds a fallback via get_fields().
// ─────────────────────────────────────────────

$dana_dean_post_types = [ 'services', 'service_areas', 'projects', 'reviews', 'faqs' ];

foreach ( $dana_dean_post_types as $pt ) {
    add_filter(
        "rest_prepare_{$pt}",
        function ( $response, $post, $request ) {
            // If ACF is active, expose all field values under the 'acf' key.
            if ( function_exists( 'get_fields' ) ) {
                $acf_fields = get_fields( $post->ID );
                if ( $acf_fields ) {
                    $response->data['acf'] = $acf_fields;
                }
            }

            // Expose featured image URL for convenience.
            if ( has_post_thumbnail( $post->ID ) ) {
                $response->data['featured_image_url'] = get_the_post_thumbnail_url( $post->ID, 'full' );
            }

            return $response;
        },
        10,
        3
    );
}
