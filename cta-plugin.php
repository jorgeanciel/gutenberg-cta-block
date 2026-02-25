<?php

/**
 * Plugin Name: Plugin CTA
 * Text Domain: plugin-cta
 */

if (!defined('ABSPATH')) exit;

function plugin_cta_register_block()
{

    register_block_type(__DIR__, [
        'render_callback' => 'plugin_cta_render'
    ]);
}

add_action('init', 'plugin_cta_register_block');

function plugin_cta_render($attributes)
{
    $title      = isset($attributes['title']) ? sanitize_text_field($attributes['title']) : '';
    $content    = isset($attributes['content']) ? wp_kses_post($attributes['content']) : '';
    $buttonText = isset($attributes['buttonText']) ? sanitize_text_field($attributes['buttonText']) : '';
    $buttonUrl  = isset($attributes['buttonUrl']) ? esc_url($attributes['buttonUrl']) : '';
    $imageUrl   = isset($attributes['imageUrl']) ? esc_url($attributes['imageUrl']) : '';
    $size       = isset($attributes['size']) ? sanitize_text_field($attributes['size']) : 'medium';

    ob_start();
?>

    <div class="wp-block-plugin-cta cta-<?php echo esc_attr($size); ?>">

        <div class="cta-body">

            <?php if ($imageUrl): ?>
                <div class="cta-image">
                    <img src="<?php echo esc_url($imageUrl); ?>" alt="<?php echo esc_attr($title); ?>">
                </div>
            <?php endif; ?>

            <div class="cta-content-wrapper">

                <?php if ($title): ?>
                    <div class="cta-header">
                        <h2><?php echo esc_html($title); ?></h2>
                    </div>
                <?php endif; ?>

                <?php if ($content): ?>
                    <div class="cta-content">
                        <?php echo wp_kses_post($content); ?>
                    </div>
                <?php endif; ?>

                <?php if ($buttonText && $buttonUrl): ?>
                    <a
                        href="<?php echo esc_url($buttonUrl); ?>"
                        class="cta-button"
                        role="button"
                        aria-label="<?php echo esc_attr($buttonText); ?>">
                        <?php echo esc_html($buttonText); ?>
                    </a>
                <?php endif; ?>

            </div>

        </div>

        <div class="cta-footer">
            <small>
                <?php echo esc_html__('Publicada por Jorge Chirinos el :', 'plugin-cta') . ' ' . esc_html(get_the_date()); ?>
            </small>
        </div>

    </div>

<?php
    return ob_get_clean();
}
