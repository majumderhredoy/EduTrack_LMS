<?php
 /**
  * Title: Main Header
  * Slug: pixel-watch-center/main-header
  */
?>

<!-- wp:group {"className":"header-wrap","style":{"spacing":{"padding":{"top":"0","bottom":"0","left":"0","right":"0"}}},"backgroundColor":"partial","layout":{"type":"constrained","contentSize":"100%"}} -->
<div class="wp-block-group header-wrap has-partial-background-color has-background" style="padding-top:0;padding-right:0;padding-bottom:0;padding-left:0"><!-- wp:group {"className":"top-border","layout":{"type":"constrained","contentSize":"80%"}} -->
<div class="wp-block-group top-border"><!-- wp:columns {"className":"upper-header-inner","style":{"spacing":{"margin":{"top":"0","bottom":"0"},"padding":{"right":"0","left":"0","top":"var:preset|spacing|20","bottom":"var:preset|spacing|20"},"blockGap":{"top":"0","left":"0"}}}} -->
<div class="wp-block-columns upper-header-inner" style="margin-top:0;margin-bottom:0;padding-top:var(--wp--preset--spacing--20);padding-right:0;padding-bottom:var(--wp--preset--spacing--20);padding-left:0"><!-- wp:column {"verticalAlignment":"center","width":"25%","className":"logo-box"} -->
<div class="wp-block-column is-vertically-aligned-center logo-box" style="flex-basis:25%"><!-- wp:site-title {"textAlign":"left","style":{"typography":{"fontSize":"28px","fontStyle":"normal","fontWeight":"700"},"elements":{"link":{"color":{"text":"#1f2124"}}},"color":{"text":"#1f2124"}},"fontFamily":"outfit"} /--></div>
<!-- /wp:column -->

<!-- wp:column {"verticalAlignment":"center","width":"45%","className":"banner-social-icon"} -->
<div class="wp-block-column is-vertically-aligned-center banner-social-icon" style="flex-basis:45%"><!-- wp:navigation {"customTextColor":"#1f2124","overlayBackgroundColor":"white","overlayTextColor":"heading","metadata":{"ignoredHookedBlocks":["woocommerce/customer-account","woocommerce/mini-cart"]},"className":"header-menu","style":{"typography":{"fontStyle":"normal","fontWeight":"500","fontSize":"16px"},"spacing":{"blockGap":"var:preset|spacing|40"}},"fontFamily":"mulish","layout":{"type":"flex","justifyContent":"left"}} -->
<!-- wp:navigation-link {"label":"Home","type":"","url":"#","kind":"custom","isTopLevelLink":true} /-->

<!-- wp:navigation-link {"label":"About","type":"","url":"#","kind":"custom","isTopLevelLink":true} /-->

<!-- wp:navigation-link {"label":"Services","type":"","url":"#","kind":"custom","isTopLevelLink":true} /-->

<!-- wp:navigation-link {"label":"Pages","type":"","url":"#","kind":"custom","isTopLevelLink":true} /-->

<!-- wp:navigation-submenu {"label":"Blog","type":"","url":"#","kind":"custom"} -->
    <!-- wp:navigation-link {"label":"Page 1","type":"","url":"#","kind":"custom","className":""} /-->

    <!-- wp:navigation-link {"label":"Page 2","type":"","url":"#","kind":"custom","className":""} /-->
<!-- /wp:navigation-submenu -->

<!-- wp:navigation-link {"label":"Buy Now","type":"link","opensInNewTab":true,"url":"https://www.themepixels.net/products/watch-center-wordpress-theme/","kind":"custom","isTopLevelLink":true,"className":"buy-now-btn"} /-->

<!-- /wp:navigation -->   
</div>
<!-- /wp:column -->

<!-- wp:column {"verticalAlignment":"center","width":"30%","className":"btn-box"} -->
<div class="wp-block-column is-vertically-aligned-center btn-box" style="flex-basis:30%"><!-- wp:group {"layout":{"type":"flex","flexWrap":"nowrap","justifyContent":"right"}} -->
<div class="wp-block-group"><!-- wp:search {"label":"Search","showLabel":false,"buttonText":"Search","buttonPosition":"button-only","buttonUseIcon":true,"query":{"post_type":"product"},"isSearchFieldHidden":true,"className":"header-search","style":{"spacing":{"margin":{"top":"0","bottom":"0","left":"0","right":"0"}}},"namespace":"woocommerce/product-search"} /-->

<!-- wp:woocommerce/cart-link {"content":"","className":"header-cart","style":{"elements":{"link":{"color":{"text":"var:preset|color|white"}}},"typography":{"fontSize":"16px"}}} /-->

<!-- wp:group {"className":"admin-gap","layout":{"type":"flex","flexWrap":"nowrap"}} -->
<div class="wp-block-group admin-gap"><!-- wp:buttons {"className":"header-admin","style":{"spacing":{"blockGap":{"top":"0","left":"0"},"margin":{"top":"0","bottom":"0"},"padding":{"right":"0","left":"0","top":"0","bottom":"0"}}},"layout":{"type":"flex","justifyContent":"right"}} -->
<div class="wp-block-buttons header-admin" style="margin-top:0;margin-bottom:0;padding-top:0;padding-right:0;padding-bottom:0;padding-left:0"><!-- wp:button {"className":"hdr-btn2","style":{"typography":{"fontSize":"14px","fontStyle":"normal","fontWeight":"500","lineHeight":"0"},"border":{"radius":{"topLeft":"0px","topRight":"0px","bottomLeft":"0px","bottomRight":"0px"}},"spacing":{"padding":{"left":"0","right":"0","top":"0","bottom":"0"}}},"fontFamily":"outfit"} -->
<div class="wp-block-button hdr-btn2"><a class="wp-block-button__link has-outfit-font-family has-custom-font-size wp-element-button" href="#" style="border-top-left-radius:0px;border-top-right-radius:0px;border-bottom-left-radius:0px;border-bottom-right-radius:0px;padding-top:0;padding-right:0;padding-bottom:0;padding-left:0;font-size:14px;font-style:normal;font-weight:500;line-height:0"><img class="wp-image-211" style="width: 13px;" src="<?php echo esc_url(get_parent_theme_file_uri( '/assets/images/admin.png' )); ?>" alt=""></a></div>
<!-- /wp:button --></div>
<!-- /wp:buttons -->

<!-- wp:group {"className":"admin-group","layout":{"type":"constrained"}} -->
<div class="wp-block-group admin-group"><!-- wp:paragraph {"style":{"spacing":{"padding":{"top":"0","bottom":"0","left":"0","right":"0"}},"elements":{"link":{"color":{"text":"var:preset|color|white"}}},"typography":{"fontSize":"14px"}},"textColor":"white","fontFamily":"padauk"} -->
<p class="has-white-color has-text-color has-link-color has-padauk-font-family" style="padding-top:0;padding-right:0;padding-bottom:0;padding-left:0;font-size:14px"><?php esc_html_e('Hello sign in','pixel-watch-center'); ?></p>
<!-- /wp:paragraph -->

<!-- wp:paragraph {"style":{"spacing":{"padding":{"top":"0","bottom":"0","left":"0","right":"0"},"margin":{"top":"0","bottom":"0"}},"elements":{"link":{"color":{"text":"var:preset|color|white"}}},"typography":{"fontSize":"18px","fontStyle":"normal","fontWeight":"500"}},"textColor":"white","fontFamily":"mulish"} -->
<p class="has-white-color has-text-color has-link-color has-mulish-font-family" style="margin-top:0;margin-bottom:0;padding-top:0;padding-right:0;padding-bottom:0;padding-left:0;font-size:18px;font-style:normal;font-weight:500"><?php esc_html_e('Account','pixel-watch-center'); ?> &amp; <?php esc_html_e('Lists','pixel-watch-center'); ?></p>
<!-- /wp:paragraph --></div>
<!-- /wp:group --></div>
<!-- /wp:group --></div>
<!-- /wp:group --></div>
<!-- /wp:column --></div>
<!-- /wp:columns --></div>
<!-- /wp:group --></div>
<!-- /wp:group -->