<?php

require get_template_directory() . '/inc/TGM/class-tgm-plugin-activation.php';
/**
 * Recommended plugins.
 */
function pixel_watch_center_register_recommended_plugins() {
	$plugins = array(
		array(
            'name'             => __( 'woocommerce', 'pixel-watch-center' ),
            'slug'             => 'woocommerce',
            'required'         => false,
            'force_activation' => false,
        ),
		array(
            'name'             => __( 'YITH WooCommerce Wishlist', 'pixel-watch-center' ),
            'slug'             => 'yith-woocommerce-wishlist',
            'required'         => false,
            'force_activation' => false,
        ),
	);
	$config = array();
	tgmpa( $plugins, $config );
}
add_action( 'tgmpa_register', 'pixel_watch_center_register_recommended_plugins' );
