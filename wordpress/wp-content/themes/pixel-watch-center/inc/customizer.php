<?php
/**
 * Customizer
 * 
 * @package WordPress
 * @subpackage Pixel Watch Center
 * @since Pixel Watch Center 1.0
 */

/**
 * Add postMessage support for site title and description for the Theme Customizer.
 *
 * @param WP_Customize_Manager $wp_customize Theme Customizer object.
 */
function pixel_watch_center_customize_register( $wp_customize ) {
    // Check for existence of WP_Customize_Manager before proceeding
	if ( ! class_exists( 'WP_Customize_Manager' ) ) {
        return;
    }
    
	$wp_customize->add_section( new Pixel_Watch_Center_Customizer_Pro_Button( $wp_customize, 'pixel_watch_center_upsell_premium_section', array(
		'title'       => __( 'Buy Pixel Watch Center Pro', 'pixel-watch-center' ),
		'button_text' => __( 'Buy Pro Theme', 'pixel-watch-center' ),
		'url'         => esc_url( PIXEL_WATCH_CENTER_BUY_NOW ),
		'priority'    => 0,
	)));

	$wp_customize->add_section( new Pixel_Watch_Center_Customizer_Pro_Button( $wp_customize, 'pixel_watch_center_upsell_live_preview_section', array(
		'title'       => __( 'Preview Pro Theme', 'pixel-watch-center' ),
		'button_text' => __( 'View Live Demo', 'pixel-watch-center' ),
		'url'         => esc_url( PIXEL_WATCH_CENTER_LIVE_DEMO ),
		'priority'    => 0,
	)));

}
add_action( 'customize_register', 'pixel_watch_center_customize_register' );

if ( class_exists( 'WP_Customize_Section' ) ) {
	class Pixel_Watch_Center_Customizer_Pro_Button extends WP_Customize_Section {
		public $type = 'pixel-watch-center-buynow';
		public $button_text = '';
		public $url = '';

		protected function render() {
			?>
			<li id="accordion-section-<?php echo esc_attr( $this->id ); ?>" class="pixel_watch_center_customizer_pro_button accordion-section control-section control-section-<?php echo esc_attr( $this->id ); ?> cannot-expand">
				<h3 class="accordion-section-title premium-details">
					<?php echo esc_html( $this->title ); ?>
					<a href="<?php echo esc_url( $this->url ); ?>" class="button button-secondary alignright" target="_blank" style="margin-top: -4px;"><?php echo esc_html( $this->button_text ); ?></a>
				</h3>
			</li>
			<?php
		}
	}
}

/**
 * Enqueue script for custom customize control.
 */
function pixel_watch_center_custom_control_scripts() {
	wp_enqueue_script( 'pixel-watch-center-custom-controls-js', get_template_directory_uri() . '/assets/js/custom-controls.js', array( 'jquery', 'jquery-ui-core', 'jquery-ui-sortable' ), '1.0', true );

    wp_enqueue_style( 'pixel-watch-center-customizer-css', get_template_directory_uri() . '/assets/css/customizer.css', array(), '1.0' );
}
add_action( 'customize_controls_enqueue_scripts', 'pixel_watch_center_custom_control_scripts' );