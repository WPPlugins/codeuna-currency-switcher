=== Codeuna Currency Switcher ===
Contributors: dinohalavac
Tags: woocommerce, currency switcher, multicurrency, exchange rates, flags
Requires at least: 6.3
Tested up to: 7.2
Requires PHP: 7.4
Requires Plugins: woocommerce
Stable tag: 2.1.0
WC tested up to: 9.9
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

Multi-currency switcher for WooCommerce with exchange rates, geolocation, custom pricing, checkout rules, and flexible display controls.

== Description ==

Codeuna Currency Switcher helps WooCommerce stores manage multiple currencies, exchange rates, currency conversion, and pricing presentation.

Configure automatic or manual exchange rates, currency formatting, country assignments, fixed product prices, checkout behavior, payment methods, and flexible currency switcher display options.

Automatic exchange rates are available through ExchangeRate-API Open Access. Additional providers, including FawazCurrency CDN and Yahoo Finance, can be selected in the plugin settings.

The free version supports up to three currencies.

The plugin is developed and maintained by Codeuna.

Author and developer website:
https://codeuna.com/

= Main Features =

* Multi-currency support for WooCommerce.
* Automatic currency conversion and exchange rates.
* Manual exchange rates.
* Automatic WP-Cron exchange rate updates.
* Per-currency fees.
* Custom currency symbols and formatting.
* Locally bundled currency flag icons.
* Country and geolocation assignments.
* Currency-specific payment gateways.
* Checkout currency rules.
* Fixed product and variation prices.
* Approximate secondary prices.
* Currency and country notices.
* Header and single-product currency switchers.
* WordPress widget support.
* Shortcode support.
* Currency converter.
* Header Only display mode.
* Small, medium, and large switcher sizes.

= Automatic Exchange Rates =

Exchange rates can be refreshed automatically through WordPress WP-Cron.

Store administrators can configure automatic exchange rate updates or manually define and override individual currency rates.

= External Services =

This plugin can connect to external exchange rate services to retrieve current currency exchange rates.

These services are used when automatic exchange rates are requested or refreshed.

ExchangeRate-API Open Access:

Receives the store base currency and requested currency codes when exchange rates are refreshed.

Service website:
https://www.exchangerate-api.com/

Terms of service:
https://www.exchangerate-api.com/terms

Privacy policy:
https://www.exchangerate-api.com/privacy

FawazCurrency:

An optional exchange rate provider that can be selected in the plugin settings. The service receives the store base currency when exchange rates are refreshed.

Project documentation:
https://github.com/fawazahmed0/currency-api

Yahoo Finance:

An optional exchange rate provider that can be selected in the plugin settings. The service receives currency pair codes when exchange rates are refreshed.

Terms of service:
https://legal.yahoo.com/us/en/yahoo/terms/product-atos/apiforydn/index.html

Privacy policy:
https://legal.yahoo.com/us/en/yahoo/privacy/index.html

= Third-Party Assets =

Currency flag icons are bundled locally with the plugin and do not require external network requests.

Flag artwork is provided by the flag-icons project and is distributed under the MIT license.

Project website:
https://github.com/lipis/flag-icons

== Shortcodes ==

= Basic Currency Switcher =

[codeuna_currency_switcher]

= Button-Style Currency Switcher =

[codeuna_currency_switcher style="buttons"]

= Currency Converter =

[codeuna_currency_converter]

== WooCommerce Compatibility ==

WooCommerce must be installed and activated before using Codeuna Currency Switcher.

== Installation ==

1. Upload the codeuna-currency-switcher folder to the /wp-content/plugins/ directory, or install the plugin through the WordPress Plugins screen.
2. Activate WooCommerce if it is not already activated.
3. Activate Codeuna Currency Switcher through the WordPress Plugins screen.
4. Open Codeuna Currency in the WordPress administration menu.
5. Configure currencies, exchange rates, display options, and checkout behavior.
6. Save your settings.

== Frequently Asked Questions ==

= Does this plugin require WooCommerce? =

Yes. WooCommerce must be installed and activated before using the plugin.

= Does this plugin require an API key? =

No API key is required for the included public exchange rate providers.

= Can I use manual exchange rates? =

Yes. Each configured currency can use an automatic or manually configured exchange rate.

= Can exchange rates be updated automatically? =

Yes. Exchange rates can be refreshed automatically through WordPress WP-Cron.

= How many currencies does the free version support? =

The free version supports up to three currencies.

= Can I force a specific currency during checkout? =

Yes. Checkout settings include fallback and payment-method currency controls.

= Can I configure fixed prices for individual products? =

Yes. The plugin supports fixed product and variation prices for configured currencies.

= Can I display the currency switcher using a shortcode? =

Yes. Use the [codeuna_currency_switcher] shortcode to display the currency switcher.

= Are currency flags loaded from an external service? =

No. Currency flag icons are bundled locally with the plugin.

= Where can I learn more about Codeuna Pro? =

Additional information is available at:

https://codeuna.com/getproversion

== Changelog ==

= 2.1.0 =

* Release 2.1.0. Detailed release notes to be added.

= 2.0.9 =

* Added a documented three-currency limit to the free version.
* Replaced invalid external-service Terms and Privacy URLs with valid provider information.
* Renamed stored option, cron, cookie, and form identifiers with a unique plugin prefix.

= 2.0.8 =

* Fixed a PHP warning ("headers already sent") caused by stray byte-order-mark characters in plugin files.
* Bundled flag icons locally instead of loading them from an external CDN or relying on emoji.
* Switched exchange-rate CDN reference to a non-CDN fallback domain.
* Improved output escaping, input sanitization, and nonce-verification coverage throughout the plugin.
* Renamed the internal widget class to include a plugin-specific prefix.

= 2.0.7 =

* Currency configuration supports up to three currencies in the free version.
* Improved currency management and display controls.
* Added checkout fallback and forced-currency options.