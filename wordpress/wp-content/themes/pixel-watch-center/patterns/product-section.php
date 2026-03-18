<?php
 /**
  * Title: Product Section
  * Slug: pixel-watch-center/product-section
  */

$pixel_watch_center_pluginsList = get_option( 'active_plugins' );
$pixel_watch_center_plugin = 'woocommerce/woocommerce.php';
$pixel_watch_center_results = in_array( $pixel_watch_center_plugin , $pixel_watch_center_pluginsList);
if ( $pixel_watch_center_results )  {
?>

<!-- wp:heading {"textAlign":"center","level":3,"className":"about-main-head","style":{"elements":{"link":{"color":{"text":"var:preset|color|heading"}}},"spacing":{"padding":{"top":"0","bottom":"0","left":"0","right":"0"},"margin":{"top":"0","bottom":"0","left":"0","right":"0"}},"typography":{"fontStyle":"normal","fontWeight":"600"}},"textColor":"heading","fontFamily":"mulish"} -->
<h3 class="wp-block-heading has-text-align-center about-main-head has-heading-color has-text-color has-link-color has-mulish-font-family" style="margin-top:0;margin-right:0;margin-bottom:0;margin-left:0;padding-top:0;padding-right:0;padding-bottom:0;padding-left:0;font-style:normal;font-weight:600"><strong><?php esc_html_e('Upcoming Stock','pixel-watch-center'); ?></strong></h3>
<!-- /wp:heading -->

<!-- wp:group {"className":"about-section","style":{"spacing":{"padding":{"top":"0","bottom":"0","left":"0","right":"0"}}},"layout":{"type":"constrained","contentSize":"100%"}} -->
<div class="wp-block-group about-section" style="padding-top:0;padding-right:0;padding-bottom:0;padding-left:0"><!-- wp:woocommerce/product-collection {"queryId":0,"query":{"perPage":9,"pages":0,"offset":0,"postType":"product","order":"asc","orderBy":"title","search":"","exclude":[],"inherit":false,"taxQuery":[],"isProductCollectionBlock":true,"featured":false,"woocommerceOnSale":false,"woocommerceStockStatus":["instock","outofstock","onbackorder"],"woocommerceAttributes":[],"woocommerceHandPickedProducts":[],"filterable":true,"relatedBy":{"categories":true,"tags":true}},"tagName":"div","displayLayout":{"type":"flex","columns":4,"shrinkColumns":true},"dimensions":{"widthType":"fill"},"queryContextIncludes":["collection"],"__privatePreviewState":{"isPreview":false,"previewMessage":"Actual products will vary depending on the page being viewed."}} -->
<div class="wp-block-woocommerce-product-collection"><!-- wp:woocommerce/product-template {"className":"cat-position owl-carousel"} -->
<!-- wp:group {"className":"pro-main-group","style":{"spacing":{"padding":{"top":"var:preset|spacing|30","bottom":"var:preset|spacing|30","left":"var:preset|spacing|30","right":"var:preset|spacing|30"}},"border":{"radius":{"topLeft":"20px","topRight":"20px","bottomLeft":"20px","bottomRight":"20px"},"width":"1px"}},"layout":{"type":"constrained"}} -->
<div class="wp-block-group pro-main-group" style="border-width:1px;border-top-left-radius:20px;border-top-right-radius:20px;border-bottom-left-radius:20px;border-bottom-right-radius:20px;padding-top:var(--wp--preset--spacing--30);padding-right:var(--wp--preset--spacing--30);padding-bottom:var(--wp--preset--spacing--30);padding-left:var(--wp--preset--spacing--30)"><!-- wp:group {"className":"pro-img","style":{"border":{"radius":{"topLeft":"20px","topRight":"20px","bottomLeft":"20px","bottomRight":"20px"}},"spacing":{"padding":{"top":"var:preset|spacing|30","bottom":"var:preset|spacing|30","left":"var:preset|spacing|30","right":"var:preset|spacing|30"}}},"backgroundColor":"secondary","layout":{"type":"constrained"}} -->
<div class="wp-block-group pro-img has-secondary-background-color has-background" style="border-top-left-radius:20px;border-top-right-radius:20px;border-bottom-left-radius:20px;border-bottom-right-radius:20px;padding-top:var(--wp--preset--spacing--30);padding-right:var(--wp--preset--spacing--30);padding-bottom:var(--wp--preset--spacing--30);padding-left:var(--wp--preset--spacing--30)"><!-- wp:woocommerce/product-image {"showSaleBadge":false,"imageSizing":"thumbnail","isDescendentOfQueryLoop":true,"className":"pro-image","style":{"border":{"radius":{"topLeft":"15px","topRight":"15px","bottomLeft":"15px","bottomRight":"15px"}}}} /--></div>
<!-- /wp:group -->

<!-- wp:group {"className":"pro-content","style":{"spacing":{"padding":{"top":"0","bottom":"0"},"margin":{"top":"var:preset|spacing|20","bottom":"var:preset|spacing|20"}}},"layout":{"type":"constrained","justifyContent":"left"}} -->
<div class="wp-block-group pro-content" style="margin-top:var(--wp--preset--spacing--20);margin-bottom:var(--wp--preset--spacing--20);padding-top:0;padding-bottom:0"><!-- wp:post-title {"textAlign":"center","isLink":true,"className":"pro-title","style":{"elements":{"link":{"color":{"text":"var:preset|color|heading"}}},"typography":{"fontStyle":"normal","fontWeight":"800","fontSize":"22px"},"spacing":{"padding":{"top":"0","bottom":"0"}}},"textColor":"heading","fontFamily":"mulish","__woocommerceNamespace":"woocommerce/product-collection/product-title"} /-->

<!-- wp:woocommerce/product-rating {"isDescendentOfQueryLoop":true,"textAlign":"center","className":"pro-rating","textColor":"luminous-vivid-amber","fontSize":"small","style":{"elements":{"link":{"color":{"text":"var:preset|color|luminous-vivid-amber"}}},"spacing":{"margin":{"top":"var:preset|spacing|20","bottom":"var:preset|spacing|20"}}}} /-->

<!-- wp:group {"style":{"spacing":{"padding":{"top":"0","bottom":"0"},"margin":{"top":"var:preset|spacing|30","bottom":"var:preset|spacing|30"}}},"layout":{"type":"flex","flexWrap":"nowrap","justifyContent":"space-between"}} -->
<div class="wp-block-group" style="margin-top:var(--wp--preset--spacing--30);margin-bottom:var(--wp--preset--spacing--30);padding-top:0;padding-bottom:0"><!-- wp:woocommerce/product-button {"textAlign":"center","isDescendentOfQueryLoop":true,"className":"pro-btn","textColor":"white","fontSize":"small","style":{"elements":{"link":{"color":{"text":"var:preset|color|white"}}},"spacing":{"margin":{"top":"0","bottom":"0"},"padding":{"top":"5px","bottom":"5px","left":"15px","right":"15px"}},"color":{"background":"#1e1e1e"}}} /-->

<!-- wp:woocommerce/product-price {"isDescendentOfQueryLoop":true,"textAlign":"center","className":"pro-price","textColor":"heading","fontSize":"small","style":{"elements":{"link":{"color":{"text":"var:preset|color|heading"}}}}} /--></div>
<!-- /wp:group --></div>
<!-- /wp:group --></div>
<!-- /wp:group -->
<!-- /wp:woocommerce/product-template --></div>
<!-- /wp:woocommerce/product-collection --></div>
<!-- /wp:group -->

<?php } else { ?>

<!-- wp:group {"className":"about-section","style":{"spacing":{"padding":{"top":"var:preset|spacing|70","bottom":"var:preset|spacing|70","left":"0","right":"0"}},"typography":{"fontSize":"14px"}},"backgroundColor":"background","layout":{"type":"constrained","contentSize":"80%"}} -->
<div class="wp-block-group about-section has-background-background-color has-background" style="padding-top:var(--wp--preset--spacing--70);padding-right:0;padding-bottom:var(--wp--preset--spacing--70);padding-left:0;font-size:14px"><!-- wp:heading {"textAlign":"center","level":3,"className":"about-main-head","style":{"elements":{"link":{"color":{"text":"var:preset|color|heading"}}},"spacing":{"padding":{"top":"0","bottom":"0","left":"0","right":"0"},"margin":{"top":"0","bottom":"var:preset|spacing|50","left":"0","right":"0"}},"typography":{"fontStyle":"normal","fontWeight":"600"}},"textColor":"heading","fontFamily":"mulish"} -->
<h3 class="wp-block-heading has-text-align-center about-main-head has-heading-color has-text-color has-link-color has-mulish-font-family" style="margin-top:0;margin-right:0;margin-bottom:var(--wp--preset--spacing--50);margin-left:0;padding-top:0;padding-right:0;padding-bottom:0;padding-left:0;font-style:normal;font-weight:600"><strong><?php esc_html_e('Upcoming Stock','pixel-watch-center'); ?></strong></h3>
<!-- /wp:heading -->

<!-- wp:group {"className":"about-section cat-position owl-carousel","style":{"spacing":{"padding":{"top":"0","bottom":"0","left":"0","right":"0"}}},"layout":{"type":"constrained","contentSize":"100%"}} -->
<div class="wp-block-group about-section cat-position owl-carousel" style="padding-top:0;padding-right:0;padding-bottom:0;padding-left:0"><!-- wp:group {"className":"pro-main-group","style":{"border":{"radius":{"topLeft":"20px","topRight":"20px","bottomLeft":"20px","bottomRight":"20px"}},"spacing":{"padding":{"top":"var:preset|spacing|30","bottom":"var:preset|spacing|30","left":"var:preset|spacing|30","right":"var:preset|spacing|30"}}},"layout":{"type":"constrained","contentSize":"100%"}} -->
<div class="wp-block-group pro-main-group" style="border-top-left-radius:20px;border-top-right-radius:20px;border-bottom-left-radius:20px;border-bottom-right-radius:20px;padding-top:var(--wp--preset--spacing--30);padding-right:var(--wp--preset--spacing--30);padding-bottom:var(--wp--preset--spacing--30);padding-left:var(--wp--preset--spacing--30)"><!-- wp:group {"className":"pro-img","style":{"spacing":{"padding":{"top":"var:preset|spacing|30","bottom":"var:preset|spacing|30","left":"var:preset|spacing|30","right":"var:preset|spacing|30"},"margin":{"top":"0","bottom":"0"}},"border":{"radius":{"topLeft":"20px","topRight":"20px","bottomLeft":"20px","bottomRight":"20px"}}},"backgroundColor":"secondary","layout":{"type":"constrained"}} -->
<div class="wp-block-group pro-img has-secondary-background-color has-background" style="border-top-left-radius:20px;border-top-right-radius:20px;border-bottom-left-radius:20px;border-bottom-right-radius:20px;margin-top:0;margin-bottom:0;padding-top:var(--wp--preset--spacing--30);padding-right:var(--wp--preset--spacing--30);padding-bottom:var(--wp--preset--spacing--30);padding-left:var(--wp--preset--spacing--30)"><!-- wp:image {"id":176,"sizeSlug":"full","linkDestination":"none","className":"pro-image pro-image-static"} -->
<figure class="wp-block-image size-full pro-image pro-image-static"><img src="<?php echo esc_url(get_parent_theme_file_uri( '/assets/images/product-1.png' )); ?>" alt="" class="wp-image-176"/></figure>
<!-- /wp:image --></div>
<!-- /wp:group -->

<!-- wp:group {"layout":{"type":"constrained"}} -->
<div class="wp-block-group"><!-- wp:paragraph {"className":"pro-title","style":{"typography":{"fontSize":"22px","fontStyle":"normal","fontWeight":"800"},"spacing":{"margin":{"top":"0","bottom":"0","left":"0","right":"0"}}},"fontFamily":"mulish"} -->
<p class="pro-title has-mulish-font-family" style="margin-top:0;margin-right:0;margin-bottom:0;margin-left:0;font-size:22px;font-style:normal;font-weight:800"><?php esc_html_e('Timeless Aura Watch','pixel-watch-center'); ?></p>
<!-- /wp:paragraph -->

<!-- wp:image {"id":165,"sizeSlug":"full","linkDestination":"none","className":"star-img","style":{"spacing":{"margin":{"top":"0","bottom":"0"}}}} -->
<figure class="wp-block-image size-full star-img" style="margin-top:0;margin-bottom:0"><img src="<?php echo esc_url(get_parent_theme_file_uri( '/assets/images/rating.png' )); ?>" alt="" class="wp-image-165"/></figure>
<!-- /wp:image -->

<!-- wp:group {"layout":{"type":"flex","flexWrap":"nowrap","justifyContent":"space-between"}} -->
<div class="wp-block-group"><!-- wp:buttons {"className":"slider-btn","style":{"spacing":{"padding":{"top":"0","bottom":"0","left":"0","right":"0"},"margin":{"top":"0","bottom":"0"}}},"layout":{"type":"flex","justifyContent":"left"}} -->
<div class="wp-block-buttons slider-btn" style="margin-top:0;margin-bottom:0;padding-top:0;padding-right:0;padding-bottom:0;padding-left:0"><!-- wp:button {"textColor":"background","className":"slider-btnns","style":{"elements":{"link":{"color":{"text":"var:preset|color|background"}}},"spacing":{"padding":{"left":"0","right":"0","top":"0","bottom":"0"}}},"fontFamily":"mulish"} -->
<div class="wp-block-button slider-btnns"><a class="wp-block-button__link has-background-color has-text-color has-link-color has-mulish-font-family wp-element-button" href="#" style="padding-top:0;padding-right:0;padding-bottom:0;padding-left:0"><?php esc_html_e('ADD TO CART','pixel-watch-center'); ?></a></div>
<!-- /wp:button --></div>
<!-- /wp:buttons -->

<!-- wp:paragraph {"style":{"elements":{"link":{"color":{"text":"var:preset|color|heading"}}}},"textColor":"heading","fontSize":"small"} -->
<p class="has-heading-color has-text-color has-link-color has-small-font-size"><?php esc_html_e('$250','pixel-watch-center'); ?></p>
<!-- /wp:paragraph --></div>
<!-- /wp:group --></div>
<!-- /wp:group --></div>
<!-- /wp:group -->

<!-- wp:group {"className":"pro-main-group","style":{"border":{"radius":{"topLeft":"20px","topRight":"20px","bottomLeft":"20px","bottomRight":"20px"}},"spacing":{"padding":{"top":"var:preset|spacing|30","bottom":"var:preset|spacing|30","left":"var:preset|spacing|30","right":"var:preset|spacing|30"}}},"layout":{"type":"constrained","contentSize":"100%"}} -->
<div class="wp-block-group pro-main-group" style="border-top-left-radius:20px;border-top-right-radius:20px;border-bottom-left-radius:20px;border-bottom-right-radius:20px;padding-top:var(--wp--preset--spacing--30);padding-right:var(--wp--preset--spacing--30);padding-bottom:var(--wp--preset--spacing--30);padding-left:var(--wp--preset--spacing--30)"><!-- wp:group {"className":"pro-img","style":{"spacing":{"padding":{"top":"var:preset|spacing|30","bottom":"var:preset|spacing|30","left":"var:preset|spacing|30","right":"var:preset|spacing|30"},"margin":{"top":"0","bottom":"0"}},"border":{"radius":{"topLeft":"20px","topRight":"20px","bottomLeft":"20px","bottomRight":"20px"}}},"backgroundColor":"secondary","layout":{"type":"constrained"}} -->
<div class="wp-block-group pro-img has-secondary-background-color has-background" style="border-top-left-radius:20px;border-top-right-radius:20px;border-bottom-left-radius:20px;border-bottom-right-radius:20px;margin-top:0;margin-bottom:0;padding-top:var(--wp--preset--spacing--30);padding-right:var(--wp--preset--spacing--30);padding-bottom:var(--wp--preset--spacing--30);padding-left:var(--wp--preset--spacing--30)"><!-- wp:image {"id":176,"sizeSlug":"full","linkDestination":"none","className":"pro-image pro-image-static"} -->
<figure class="wp-block-image size-full pro-image pro-image-static"><img src="<?php echo esc_url(get_parent_theme_file_uri( '/assets/images/product-2.png' )); ?>" alt="" class="wp-image-176"/></figure>
<!-- /wp:image --></div>
<!-- /wp:group -->

<!-- wp:group {"layout":{"type":"constrained"}} -->
<div class="wp-block-group"><!-- wp:paragraph {"className":"pro-title","style":{"typography":{"fontSize":"22px","fontStyle":"normal","fontWeight":"800"},"spacing":{"margin":{"top":"0","bottom":"0","left":"0","right":"0"}}},"fontFamily":"mulish"} -->
<p class="pro-title has-mulish-font-family" style="margin-top:0;margin-right:0;margin-bottom:0;margin-left:0;font-size:22px;font-style:normal;font-weight:800"><?php esc_html_e('Timeless Aura Watch','pixel-watch-center'); ?></p>
<!-- /wp:paragraph -->

<!-- wp:image {"id":165,"sizeSlug":"full","linkDestination":"none","className":"star-img","style":{"spacing":{"margin":{"top":"0","bottom":"0"}}}} -->
<figure class="wp-block-image size-full star-img" style="margin-top:0;margin-bottom:0"><img src="<?php echo esc_url(get_parent_theme_file_uri( '/assets/images/rating.png' )); ?>" alt="" class="wp-image-165"/></figure>
<!-- /wp:image -->

<!-- wp:group {"layout":{"type":"flex","flexWrap":"nowrap","justifyContent":"space-between"}} -->
<div class="wp-block-group"><!-- wp:buttons {"className":"slider-btn","style":{"spacing":{"padding":{"top":"0","bottom":"0","left":"0","right":"0"},"margin":{"top":"0","bottom":"0"}}},"layout":{"type":"flex","justifyContent":"left"}} -->
<div class="wp-block-buttons slider-btn" style="margin-top:0;margin-bottom:0;padding-top:0;padding-right:0;padding-bottom:0;padding-left:0"><!-- wp:button {"textColor":"background","className":"slider-btnns","style":{"elements":{"link":{"color":{"text":"var:preset|color|background"}}},"spacing":{"padding":{"left":"0","right":"0","top":"0","bottom":"0"}}},"fontFamily":"mulish"} -->
<div class="wp-block-button slider-btnns"><a class="wp-block-button__link has-background-color has-text-color has-link-color has-mulish-font-family wp-element-button" href="#" style="padding-top:0;padding-right:0;padding-bottom:0;padding-left:0"><?php esc_html_e('ADD TO CART','pixel-watch-center'); ?></a></div>
<!-- /wp:button --></div>
<!-- /wp:buttons -->

<!-- wp:paragraph {"style":{"elements":{"link":{"color":{"text":"var:preset|color|heading"}}}},"textColor":"heading","fontSize":"small"} -->
<p class="has-heading-color has-text-color has-link-color has-small-font-size"><?php esc_html_e('$250','pixel-watch-center'); ?></p>
<!-- /wp:paragraph --></div>
<!-- /wp:group --></div>
<!-- /wp:group --></div>
<!-- /wp:group -->

<!-- wp:group {"className":"pro-main-group","style":{"border":{"radius":{"topLeft":"20px","topRight":"20px","bottomLeft":"20px","bottomRight":"20px"}},"spacing":{"padding":{"top":"var:preset|spacing|30","bottom":"var:preset|spacing|30","left":"var:preset|spacing|30","right":"var:preset|spacing|30"}}},"layout":{"type":"constrained","contentSize":"100%"}} -->
<div class="wp-block-group pro-main-group" style="border-top-left-radius:20px;border-top-right-radius:20px;border-bottom-left-radius:20px;border-bottom-right-radius:20px;padding-top:var(--wp--preset--spacing--30);padding-right:var(--wp--preset--spacing--30);padding-bottom:var(--wp--preset--spacing--30);padding-left:var(--wp--preset--spacing--30)"><!-- wp:group {"className":"pro-img","style":{"spacing":{"padding":{"top":"var:preset|spacing|30","bottom":"var:preset|spacing|30","left":"var:preset|spacing|30","right":"var:preset|spacing|30"},"margin":{"top":"0","bottom":"0"}},"border":{"radius":{"topLeft":"20px","topRight":"20px","bottomLeft":"20px","bottomRight":"20px"}}},"backgroundColor":"secondary","layout":{"type":"constrained"}} -->
<div class="wp-block-group pro-img has-secondary-background-color has-background" style="border-top-left-radius:20px;border-top-right-radius:20px;border-bottom-left-radius:20px;border-bottom-right-radius:20px;margin-top:0;margin-bottom:0;padding-top:var(--wp--preset--spacing--30);padding-right:var(--wp--preset--spacing--30);padding-bottom:var(--wp--preset--spacing--30);padding-left:var(--wp--preset--spacing--30)"><!-- wp:image {"id":176,"sizeSlug":"full","linkDestination":"none","className":"pro-image pro-image-static"} -->
<figure class="wp-block-image size-full pro-image pro-image-static"><img src="<?php echo esc_url(get_parent_theme_file_uri( '/assets/images/product-3.png' )); ?>" alt="" class="wp-image-176"/></figure>
<!-- /wp:image --></div>
<!-- /wp:group -->

<!-- wp:group {"layout":{"type":"constrained"}} -->
<div class="wp-block-group"><!-- wp:paragraph {"className":"pro-title","style":{"typography":{"fontSize":"22px","fontStyle":"normal","fontWeight":"800"},"spacing":{"margin":{"top":"0","bottom":"0","left":"0","right":"0"}}},"fontFamily":"mulish"} -->
<p class="pro-title has-mulish-font-family" style="margin-top:0;margin-right:0;margin-bottom:0;margin-left:0;font-size:22px;font-style:normal;font-weight:800"><?php esc_html_e('Timeless Aura Watch','pixel-watch-center'); ?></p>
<!-- /wp:paragraph -->

<!-- wp:image {"id":165,"sizeSlug":"full","linkDestination":"none","className":"star-img","style":{"spacing":{"margin":{"top":"0","bottom":"0"}}}} -->
<figure class="wp-block-image size-full star-img" style="margin-top:0;margin-bottom:0"><img src="<?php echo esc_url(get_parent_theme_file_uri( '/assets/images/rating.png' )); ?>" alt="" class="wp-image-165"/></figure>
<!-- /wp:image -->

<!-- wp:group {"layout":{"type":"flex","flexWrap":"nowrap","justifyContent":"space-between"}} -->
<div class="wp-block-group"><!-- wp:buttons {"className":"slider-btn","style":{"spacing":{"padding":{"top":"0","bottom":"0","left":"0","right":"0"},"margin":{"top":"0","bottom":"0"}}},"layout":{"type":"flex","justifyContent":"left"}} -->
<div class="wp-block-buttons slider-btn" style="margin-top:0;margin-bottom:0;padding-top:0;padding-right:0;padding-bottom:0;padding-left:0"><!-- wp:button {"textColor":"background","className":"slider-btnns","style":{"elements":{"link":{"color":{"text":"var:preset|color|background"}}},"spacing":{"padding":{"left":"0","right":"0","top":"0","bottom":"0"}}},"fontFamily":"mulish"} -->
<div class="wp-block-button slider-btnns"><a class="wp-block-button__link has-background-color has-text-color has-link-color has-mulish-font-family wp-element-button" href="#" style="padding-top:0;padding-right:0;padding-bottom:0;padding-left:0"><?php esc_html_e('ADD TO CART','pixel-watch-center'); ?></a></div>
<!-- /wp:button --></div>
<!-- /wp:buttons -->

<!-- wp:paragraph {"style":{"elements":{"link":{"color":{"text":"var:preset|color|heading"}}}},"textColor":"heading","fontSize":"small"} -->
<p class="has-heading-color has-text-color has-link-color has-small-font-size"><?php esc_html_e('$250','pixel-watch-center'); ?></p>
<!-- /wp:paragraph --></div>
<!-- /wp:group --></div>
<!-- /wp:group --></div>
<!-- /wp:group -->

<!-- wp:group {"className":"pro-main-group","style":{"border":{"radius":{"topLeft":"20px","topRight":"20px","bottomLeft":"20px","bottomRight":"20px"}},"spacing":{"padding":{"top":"var:preset|spacing|30","bottom":"var:preset|spacing|30","left":"var:preset|spacing|30","right":"var:preset|spacing|30"}}},"layout":{"type":"constrained","contentSize":"100%"}} -->
<div class="wp-block-group pro-main-group" style="border-top-left-radius:20px;border-top-right-radius:20px;border-bottom-left-radius:20px;border-bottom-right-radius:20px;padding-top:var(--wp--preset--spacing--30);padding-right:var(--wp--preset--spacing--30);padding-bottom:var(--wp--preset--spacing--30);padding-left:var(--wp--preset--spacing--30)"><!-- wp:group {"className":"pro-img","style":{"spacing":{"padding":{"top":"var:preset|spacing|30","bottom":"var:preset|spacing|30","left":"var:preset|spacing|30","right":"var:preset|spacing|30"},"margin":{"top":"0","bottom":"0"}},"border":{"radius":{"topLeft":"20px","topRight":"20px","bottomLeft":"20px","bottomRight":"20px"}}},"backgroundColor":"secondary","layout":{"type":"constrained"}} -->
<div class="wp-block-group pro-img has-secondary-background-color has-background" style="border-top-left-radius:20px;border-top-right-radius:20px;border-bottom-left-radius:20px;border-bottom-right-radius:20px;margin-top:0;margin-bottom:0;padding-top:var(--wp--preset--spacing--30);padding-right:var(--wp--preset--spacing--30);padding-bottom:var(--wp--preset--spacing--30);padding-left:var(--wp--preset--spacing--30)"><!-- wp:image {"id":176,"sizeSlug":"full","linkDestination":"none","className":"pro-image pro-image-static"} -->
<figure class="wp-block-image size-full pro-image pro-image-static"><img src="<?php echo esc_url(get_parent_theme_file_uri( '/assets/images/product-4.png' )); ?>" alt="" class="wp-image-176"/></figure>
<!-- /wp:image --></div>
<!-- /wp:group -->

<!-- wp:group {"layout":{"type":"constrained"}} -->
<div class="wp-block-group"><!-- wp:paragraph {"className":"pro-title","style":{"typography":{"fontSize":"22px","fontStyle":"normal","fontWeight":"800"},"spacing":{"margin":{"top":"0","bottom":"0","left":"0","right":"0"}}},"fontFamily":"mulish"} -->
<p class="pro-title has-mulish-font-family" style="margin-top:0;margin-right:0;margin-bottom:0;margin-left:0;font-size:22px;font-style:normal;font-weight:800"><?php esc_html_e('Timeless Aura Watch','pixel-watch-center'); ?></p>
<!-- /wp:paragraph -->

<!-- wp:image {"id":165,"sizeSlug":"full","linkDestination":"none","className":"star-img","style":{"spacing":{"margin":{"top":"0","bottom":"0"}}}} -->
<figure class="wp-block-image size-full star-img" style="margin-top:0;margin-bottom:0"><img src="<?php echo esc_url(get_parent_theme_file_uri( '/assets/images/rating.png' )); ?>" alt="" class="wp-image-165"/></figure>
<!-- /wp:image -->

<!-- wp:group {"layout":{"type":"flex","flexWrap":"nowrap","justifyContent":"space-between"}} -->
<div class="wp-block-group"><!-- wp:buttons {"className":"slider-btn","style":{"spacing":{"padding":{"top":"0","bottom":"0","left":"0","right":"0"},"margin":{"top":"0","bottom":"0"}}},"layout":{"type":"flex","justifyContent":"left"}} -->
<div class="wp-block-buttons slider-btn" style="margin-top:0;margin-bottom:0;padding-top:0;padding-right:0;padding-bottom:0;padding-left:0"><!-- wp:button {"textColor":"background","className":"slider-btnns","style":{"elements":{"link":{"color":{"text":"var:preset|color|background"}}},"spacing":{"padding":{"left":"0","right":"0","top":"0","bottom":"0"}}},"fontFamily":"mulish"} -->
<div class="wp-block-button slider-btnns"><a class="wp-block-button__link has-background-color has-text-color has-link-color has-mulish-font-family wp-element-button" href="#" style="padding-top:0;padding-right:0;padding-bottom:0;padding-left:0"><?php esc_html_e('ADD TO CART','pixel-watch-center'); ?></a></div>
<!-- /wp:button --></div>
<!-- /wp:buttons -->

<!-- wp:paragraph {"style":{"elements":{"link":{"color":{"text":"var:preset|color|heading"}}}},"textColor":"heading","fontSize":"small"} -->
<p class="has-heading-color has-text-color has-link-color has-small-font-size"><?php esc_html_e('$250','pixel-watch-center'); ?></p>
<!-- /wp:paragraph --></div>
<!-- /wp:group --></div>
<!-- /wp:group --></div>
<!-- /wp:group --></div>
<!-- /wp:group --></div>
<!-- /wp:group -->

<?php } ?>