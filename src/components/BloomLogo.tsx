import React from 'react';

export type MarkVariant = 'logo' | 'duo' | 'olive' | 'cherry';

interface FruitGlyphProps {
  oliveColor: string;
  cherryColor: string;
  bgColor: string;
  variant: 'duo' | 'olive' | 'cherry';
  className?: string;
  ariaLabel?: string;
}

/**
 * Handcrafted organic silhouettes faithful to BLOOM "Club plus rond":
 * - Olive (left): tilted plump ovoid with elongated pit cutout taking bgColor
 * - Cherry (right): fuller rounded berry overlapping slightly in front of olive,
 *   short slanted stem at top-right crest, crisp circular reflection dot taking bgColor
 */
export function OlivePathGroup({
  fill,
  bgColor,
  transform,
}: {
  fill: string;
  bgColor: string;
  transform?: string;
}) {
  return (
    <g transform={transform}>
      {/* Plump tilted olive silhouette */}
      <path
        d="M 28 11 C 42 5, 58 14, 59 31 C 60 48, 46 65, 29 67 C 13 69, 2 57, 4 40 C 6 24, 15 16, 28 11 Z"
        fill={fill}
      />
      {/* Olive pit cutout — always adopts background color */}
      <ellipse
        cx="31.5"
        cy="36.5"
        rx="7.2"
        ry="11.2"
        transform="rotate(24 31.5 36.5)"
        fill={bgColor}
      />
    </g>
  );
}

export function CherryPathGroup({
  fill,
  bgColor,
  transform,
}: {
  fill: string;
  bgColor: string;
  transform?: string;
}) {
  return (
    <g transform={transform}>
      {/* Short slanted cherry stem */}
      <path
        d="M 38 14 C 41 6, 45 2, 49 1 C 51 1, 52 3, 50.5 5.5 C 48 9, 45 12, 43.5 16 Z"
        fill={fill}
      />
      {/* Fuller rounded cherry body */}
      <path
        d="M 35 12 C 52 10, 66 22, 65 40 C 64 59, 48 73, 29 73 C 12 73, 1 60, 2 42 C 3 24, 18 14, 35 12 Z"
        fill={fill}
      />
      {/* Specular highlight dot — always adopts background color */}
      <circle cx="43.5" cy="31" r="5.1" fill={bgColor} />
    </g>
  );
}

export function FruitMark({
  oliveColor,
  cherryColor,
  bgColor,
  variant,
  className = 'w-16 h-16',
  ariaLabel,
}: FruitGlyphProps) {
  if (variant === 'olive') {
    return (
      <svg
        viewBox="0 0 64 76"
        className={className}
        role="img"
        aria-label={ariaLabel ?? 'Fruit Olive BLOOM'}
      >
        <OlivePathGroup fill={oliveColor} bgColor={bgColor} transform="translate(1, 3)" />
      </svg>
    );
  }

  if (variant === 'cherry') {
    return (
      <svg
        viewBox="0 0 70 78"
        className={className}
        role="img"
        aria-label={ariaLabel ?? 'Fruit Cerise BLOOM'}
      >
        <CherryPathGroup fill={cherryColor} bgColor={bgColor} transform="translate(2, 2)" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 116 80"
      className={className}
      role="img"
      aria-label={ariaLabel ?? 'Duo Cherry & Olive BLOOM'}
    >
      {/* Olive tucked cleanly behind Cherry's left curve */}
      <OlivePathGroup fill={oliveColor} bgColor={bgColor} transform="translate(2, 11) scale(0.94)" />
      <CherryPathGroup fill={cherryColor} bgColor={bgColor} transform="translate(45, 3)" />
    </svg>
  );
}

interface BloomLogoProps {
  inkColor: string;
  oliveColor: string;
  bgColor: string;
  withBaseline?: boolean;
  showRespirationGuide?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

/**
 * Official BLOOM signature — Piste 02 · Club plus rond.
 * Generous soft Fraunces letterforms cradling the custom Olive & Cherry fruit duo.
 */
export function BloomLogo({
  inkColor,
  oliveColor,
  bgColor,
  withBaseline = false,
  showRespirationGuide = false,
  className = 'w-64 h-auto',
  style,
}: BloomLogoProps) {
  const height = withBaseline ? 128 : 98;
  const viewBox = showRespirationGuide
    ? `-26 -22 394 ${height + 44}`
    : `0 0 342 ${height}`;

  return (
    <svg
      viewBox={viewBox}
      className={className}
      style={style}
      role="img"
      aria-label={withBaseline ? 'bloom — your business, yourself' : 'bloom'}
    >
      {showRespirationGuide && (
        <g>
          {/* Outer clear-space frame = 1x thickness of the 'l' stem (~20u) */}
          <rect
            x="-22"
            y="-18"
            width="386"
            height={height + 36}
            fill="none"
            stroke={inkColor}
            strokeOpacity="0.45"
            strokeWidth="1.25"
            strokeDasharray="5 4"
          />
          {/* Inner logo bounding box */}
          <rect
            x="4"
            y="4"
            width="334"
            height={height - 8}
            fill="none"
            stroke={inkColor}
            strokeOpacity="0.22"
            strokeWidth="1"
          />
          {/* 'l' stem width marker on top-left corner */}
          <line
            x1="-22"
            y1="-8"
            x2="4"
            y2="-8"
            stroke={inkColor}
            strokeWidth="1.5"
          />
          <text
            x="-9"
            y="-11"
            textAnchor="middle"
            fill={inkColor}
            fontSize="9.5"
            fontFamily="DM Sans, sans-serif"
            fontWeight="600"
          >
            1× l
          </text>
          <text
            x="351"
            y={height / 2 + 3}
            textAnchor="middle"
            fill={inkColor}
            fontSize="9.5"
            fontFamily="DM Sans, sans-serif"
            fontWeight="600"
          >
            1× l
          </text>
        </g>
      )}

      {/* 'bl' in soft plump Fraunces */}
      <text
        x="10"
        y="84"
        fill={inkColor}
        fontSize="88"
        fontWeight="900"
        letterSpacing="-5.5"
        style={{
          fontFamily: '"Fraunces", Georgia, serif',
          fontVariationSettings: '"SOFT" 100, "WONK" 1, "opsz" 144',
        }}
      >
        bl
      </text>

      {/* Fruit Duo replacing the two 'o's */}
      <g transform="translate(105, 19) scale(0.92)">
        <OlivePathGroup
          fill={oliveColor}
          bgColor={bgColor}
          transform="translate(0, 10) scale(0.92)"
        />
        <CherryPathGroup
          fill={inkColor}
          bgColor={bgColor}
          transform="translate(42, 0)"
        />
      </g>

      {/* 'm' in soft plump Fraunces */}
      <text
        x="211"
        y="84"
        fill={inkColor}
        fontSize="88"
        fontWeight="900"
        letterSpacing="-3"
        style={{
          fontFamily: '"Fraunces", Georgia, serif',
          fontVariationSettings: '"SOFT" 100, "WONK" 1, "opsz" 144',
        }}
      >
        m
      </text>

      {/* Optional official baseline */}
      {withBaseline && (
        <text
          x="171"
          y="114"
          textAnchor="middle"
          fill={inkColor}
          fontSize="13.5"
          fontWeight="600"
          letterSpacing="0.25"
          style={{ fontFamily: '"DM Sans", system-ui, sans-serif' }}
        >
          your business, yourself
        </text>
      )}
    </svg>
  );
}

/**
 * Generates a clean standalone SVG string ready for .svg file download.
 */
export function buildExportableSvg({
  variant,
  inkColor,
  oliveColor,
  bgColor,
  withBaseline,
  includeBackground = true,
}: {
  variant: MarkVariant;
  inkColor: string;
  oliveColor: string;
  bgColor: string;
  withBaseline: boolean;
  includeBackground?: boolean;
}): string {
  const fontStyle = `<defs><style>@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@600&amp;family=Fraunces:opsz,SOFT,WONK,wght@9..144,100,1,900&amp;display=swap');</style></defs>`;

  if (variant === 'olive') {
    const bgRect = includeBackground ? `<rect width="120" height="120" fill="${bgColor}" />` : '';
    return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="600" height="600">
  ${bgRect}
  <g transform="translate(28, 22)">
    <path d="M 28 11 C 42 5, 58 14, 59 31 C 60 48, 46 65, 29 67 C 13 69, 2 57, 4 40 C 6 24, 15 16, 28 11 Z" fill="${oliveColor}" />
    <ellipse cx="31.5" cy="36.5" rx="7.2" ry="11.2" transform="rotate(24 31.5 36.5)" fill="${bgColor}" />
  </g>
</svg>`;
  }

  if (variant === 'cherry') {
    const bgRect = includeBackground ? `<rect width="120" height="120" fill="${bgColor}" />` : '';
    return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="600" height="600">
  ${bgRect}
  <g transform="translate(26, 20)">
    <path d="M 38 14 C 41 6, 45 2, 49 1 C 51 1, 52 3, 50.5 5.5 C 48 9, 45 12, 43.5 16 Z" fill="${inkColor}" />
    <path d="M 35 12 C 52 10, 66 22, 65 40 C 64 59, 48 73, 29 73 C 12 73, 1 60, 2 42 C 3 24, 18 14, 35 12 Z" fill="${inkColor}" />
    <circle cx="43.5" cy="31" r="5.1" fill="${bgColor}" />
  </g>
</svg>`;
  }

  if (variant === 'duo') {
    const bgRect = includeBackground ? `<rect width="160" height="120" fill="${bgColor}" />` : '';
    return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 120" width="800" height="600">
  ${bgRect}
  <g transform="translate(22, 20)">
    <g transform="translate(2, 11) scale(0.94)">
      <path d="M 28 11 C 42 5, 58 14, 59 31 C 60 48, 46 65, 29 67 C 13 69, 2 57, 4 40 C 6 24, 15 16, 28 11 Z" fill="${oliveColor}" />
      <ellipse cx="31.5" cy="36.5" rx="7.2" ry="11.2" transform="rotate(24 31.5 36.5)" fill="${bgColor}" />
    </g>
    <g transform="translate(45, 3)">
      <path d="M 38 14 C 41 6, 45 2, 49 1 C 51 1, 52 3, 50.5 5.5 C 48 9, 45 12, 43.5 16 Z" fill="${inkColor}" />
      <path d="M 35 12 C 52 10, 66 22, 65 40 C 64 59, 48 73, 29 73 C 12 73, 1 60, 2 42 C 3 24, 18 14, 35 12 Z" fill="${inkColor}" />
      <circle cx="43.5" cy="31" r="5.1" fill="${bgColor}" />
    </g>
  </g>
</svg>`;
  }

  const h = withBaseline ? 176 : 146;
  const bgRect = includeBackground ? `<rect width="400" height="${h}" fill="${bgColor}" />` : '';
  const baselineMarkup = withBaseline
    ? `<text x="200" y="138" text-anchor="middle" fill="${inkColor}" font-size="13.5" font-weight="600" letter-spacing="0.25" font-family="DM Sans, sans-serif">your business, yourself</text>`
    : '';

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 ${h}" width="1200" height="${h * 3}">
  ${fontStyle}
  ${bgRect}
  <g transform="translate(29, 24)">
    <text x="10" y="84" fill="${inkColor}" font-size="88" font-weight="900" letter-spacing="-5.5" font-family="Fraunces, Georgia, serif" style="font-variation-settings:'SOFT' 100,'WONK' 1,'opsz' 144;">bl</text>
    <g transform="translate(105, 19) scale(0.92)">
      <g transform="translate(0, 10) scale(0.92)">
        <path d="M 28 11 C 42 5, 58 14, 59 31 C 60 48, 46 65, 29 67 C 13 69, 2 57, 4 40 C 6 24, 15 16, 28 11 Z" fill="${oliveColor}" />
        <ellipse cx="31.5" cy="36.5" rx="7.2" ry="11.2" transform="rotate(24 31.5 36.5)" fill="${bgColor}" />
      </g>
      <g transform="translate(42, 0)">
        <path d="M 38 14 C 41 6, 45 2, 49 1 C 51 1, 52 3, 50.5 5.5 C 48 9, 45 12, 43.5 16 Z" fill="${inkColor}" />
        <path d="M 35 12 C 52 10, 66 22, 65 40 C 64 59, 48 73, 29 73 C 12 73, 1 60, 2 42 C 3 24, 18 14, 35 12 Z" fill="${inkColor}" />
        <circle cx="43.5" cy="31" r="5.1" fill="${bgColor}" />
      </g>
    </g>
    <text x="211" y="84" fill="${inkColor}" font-size="88" font-weight="900" letter-spacing="-3" font-family="Fraunces, Georgia, serif" style="font-variation-settings:'SOFT' 100,'WONK' 1,'opsz' 144;">m</text>
  </g>
  ${baselineMarkup}
</svg>`;
}
