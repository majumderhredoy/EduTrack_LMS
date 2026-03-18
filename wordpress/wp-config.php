<?php
/**
 * The base configuration for WordPress
 *
 * The wp-config.php creation script uses this file during the installation.
 * You don't have to use the website, you can copy this file to "wp-config.php"
 * and fill in the values.
 *
 * This file contains the following configurations:
 *
 * * Database settings
 * * Secret keys
 * * Database table prefix
 * * ABSPATH
 *
 * @link https://developer.wordpress.org/advanced-administration/wordpress/wp-config/
 *
 * @package WordPress
 */

// ** Database settings - You can get this info from your web host ** //
/** The name of the database for WordPress */
define( 'DB_NAME', 'wordpress' );

/** Database username */
define( 'DB_USER', 'root' );

/** Database password */
define( 'DB_PASSWORD', '' );

/** Database hostname */
define( 'DB_HOST', 'localhost' );

/** Database charset to use in creating database tables. */
define( 'DB_CHARSET', 'utf8mb4' );

/** The database collate type. Don't change this if in doubt. */
define( 'DB_COLLATE', '' );

/**#@+
 * Authentication unique keys and salts.
 *
 * Change these to different unique phrases! You can generate these using
 * the {@link https://api.wordpress.org/secret-key/1.1/salt/ WordPress.org secret-key service}.
 *
 * You can change these at any point in time to invalidate all existing cookies.
 * This will force all users to have to log in again.
 *
 * @since 2.6.0
 */
define( 'AUTH_KEY',         'GT/td4Q58@gr,B}#=7zsLeaLk&^%)psQb*k0?en[P&J05$!k{ZB!i5aALt.5g.H9' );
define( 'SECURE_AUTH_KEY',  'f][X|R#x*lnV-.V<`INZ$1MKxT~,:wfYLI)!1fX1/O<+usJ?a(=QM*s(wk@9KQU(' );
define( 'LOGGED_IN_KEY',    'n#B%AYVJ&>le}LuY6QeRR[G{4U#<HH_$_>:7hoHy.9^_=W#J8]5nw:N@53uIQs+R' );
define( 'NONCE_KEY',        '9m_saG_`[KpAMrM(*UElD73H OS:V:nkKg}H{2M--q:9;iooK1Ef[8 -$U(pFg0?' );
define( 'AUTH_SALT',        '<nI_!0KoGX.XR(;Mum7-|Qqfyn/mW+P+^Pdw844`^r.;OGQ=edt}{qPd. ww3OBz' );
define( 'SECURE_AUTH_SALT', '9Z7t|PVv<nb++e#-y#,p~%TxwNu>C7xzNEa}{yAbMh(~{Y>^i=i.>W~B!e+TkhnO' );
define( 'LOGGED_IN_SALT',   '<z7t?N6MAhYB6Ud~t^T=#/w{.~$Wy`O%SXtrKl?@+26li f@m(#_d{YitnS.2:`_' );
define( 'NONCE_SALT',       'c5*ZdIPfX[g=wn0K-tR5OGjqljs.t5TIsY8*:A8PiF8s;f!7bVk,R_PzT%/ck!88' );

/**#@-*/

/**
 * WordPress database table prefix.
 *
 * You can have multiple installations in one database if you give each
 * a unique prefix. Only numbers, letters, and underscores please!
 *
 * At the installation time, database tables are created with the specified prefix.
 * Changing this value after WordPress is installed will make your site think
 * it has not been installed.
 *
 * @link https://developer.wordpress.org/advanced-administration/wordpress/wp-config/#table-prefix
 */
$table_prefix = 'wp_';

/**
 * For developers: WordPress debugging mode.
 *
 * Change this to true to enable the display of notices during development.
 * It is strongly recommended that plugin and theme developers use WP_DEBUG
 * in their development environments.
 *
 * For information on other constants that can be used for debugging,
 * visit the documentation.
 *
 * @link https://developer.wordpress.org/advanced-administration/debug/debug-wordpress/
 */
define( 'WP_DEBUG', false );

/* Add any custom values between this line and the "stop editing" line. */



/* That's all, stop editing! Happy publishing. */

/** Absolute path to the WordPress directory. */
if ( ! defined( 'ABSPATH' ) ) {
	define( 'ABSPATH', __DIR__ . '/' );
}

/** Sets up WordPress vars and included files. */
require_once ABSPATH . 'wp-settings.php';
