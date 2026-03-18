<?php
/**
 * Block Styles
 *
 * @package pixel_watch_center
 * @since 1.0
 */

if ( function_exists( 'register_block_style' ) ) {
	function pixel_watch_center_register_block_styles() {

		//Wp Block Padding Zero
		register_block_style(
			'core/group',
			array(
				'name'  => 'pixel-watch-center-padding-0',
				'label' => esc_html__( 'No Padding', 'pixel-watch-center' ),
			)
		);

		//Wp Block Post Author Style
		register_block_style(
			'core/post-author',
			array(
				'name'  => 'pixel-watch-center-post-author-card',
				'label' => esc_html__( 'Theme Style', 'pixel-watch-center' ),
			)
		);

		//Wp Block Button Style
		register_block_style(
			'core/button',
			array(
				'name'         => 'pixel-watch-center-button',
				'label'        => esc_html__( 'Plain', 'pixel-watch-center' ),
			)
		);

		//Post Comments Style
		register_block_style(
			'core/post-comments',
			array(
				'name'         => 'pixel-watch-center-post-comments',
				'label'        => esc_html__( 'Theme Style', 'pixel-watch-center' ),
			)
		);

		//Latest Comments Style
		register_block_style(
			'core/latest-comments',
			array(
				'name'         => 'pixel-watch-center-latest-comments',
				'label'        => esc_html__( 'Theme Style', 'pixel-watch-center' ),
			)
		);


		//Wp Block Table Style
		register_block_style(
			'core/table',
			array(
				'name'         => 'pixel-watch-center-wp-table',
				'label'        => esc_html__( 'Theme Style', 'pixel-watch-center' ),
			)
		);


		//Wp Block Pre Style
		register_block_style(
			'core/preformatted',
			array(
				'name'         => 'pixel-watch-center-wp-preformatted',
				'label'        => esc_html__( 'Theme Style', 'pixel-watch-center' ),
			)
		);

		//Wp Block Verse Style
		register_block_style(
			'core/verse',
			array(
				'name'         => 'pixel-watch-center-wp-verse',
				'label'        => esc_html__( 'Theme Style', 'pixel-watch-center' ),
			)
		);
	}
	add_action( 'init', 'pixel_watch_center_register_block_styles' );
}
