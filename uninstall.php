<?php
/**
 * Fired when the plugin is deleted (not just deactivated).
 * Removes all options and post meta created by Codeuna Currency Switcher.
 */
if ( ! defined( 'WP_UNINSTALL_PLUGIN' ) ) {
    exit;
}

// Plugin settings and rate cache.
delete_option( 'codeuna_currency_switcher_settings' );
delete_option( 'codeuna_currency_switcher_rates' );

// Scheduled events.
wp_clear_scheduled_hook( 'codeuna_currency_switcher_refresh_rates_event' );

// Fixed per-product currency prices.
global $wpdb;
$wpdb->delete( $wpdb->postmeta, array( 'meta_key' => '_codeuna_currency_switcher_fixed_prices' ), array( '%s' ) ); // phpcs:ignore WordPress.DB.DirectDatabaseQuery
