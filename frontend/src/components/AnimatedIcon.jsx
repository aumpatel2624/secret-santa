import React from 'react';

/**
 * Reusable Lordicon Component
 * @param {string} src - The URL of the Lordicon JSON
 * @param {string} trigger - Trigger type (hover, morph, loop, loop-on-hover, etc.) - default: 'hover'
 * @param {string} colors - Color palette string (e.g., "primary:#121331,secondary:#08a88a")
 * @param {number} size - Size in pixels - default: 32
 * @param {object} style - Additional styles
 */
const AnimatedIcon = ({
    src,
    trigger = "hover",
    colors,
    size = 32,
    style = {},
    delay = 0
}) => {
    return (
        <lord-icon
            src={src}
            trigger={trigger}
            colors={colors}
            delay={delay}
            style={{
                width: `${size}px`,
                height: `${size}px`,
                ...style
            }}
        />
    );
};

export default AnimatedIcon;
