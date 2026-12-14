import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { BloomLogo, FruitMark, buildExportableSvg } from '../components/BloomLogo';
import App from '../App';

describe('BloomLogo & FruitMark components', () => {
  it('renders BloomLogo with and without baseline and respiration guide', () => {
    const { rerender } = render(
      <BloomLogo inkColor="#F2E66D" oliveColor="#EBC7DE" bgColor="#720D35" withBaseline={false} />,
    );
    const svg = screen.getByRole('img', { name: 'bloom' });
    expect(svg).toHaveAttribute('viewBox', '0 0 342 98');
    expect(screen.queryByText('your business, yourself')).not.toBeInTheDocument();

    rerender(
      <BloomLogo
        inkColor="#F2E66D"
        oliveColor="#EBC7DE"
        bgColor="#720D35"
        withBaseline={true}
        showRespirationGuide={true}
      />,
    );
    const svgWithGuide = screen.getByRole('img', { name: 'bloom — your business, yourself' });
    expect(svgWithGuide).toHaveAttribute('viewBox', '-26 -22 394 172');
    expect(screen.getByText('your business, yourself')).toBeInTheDocument();
    expect(screen.getAllByText('1× l')).toHaveLength(2);
  });

  it('renders all FruitMark variants with accessible labels', () => {
    const { rerender } = render(
      <FruitMark oliveColor="#00745F" cherryColor="#720D35" bgColor="#FFFFFF" variant="olive" />,
    );
    expect(screen.getByRole('img', { name: 'Fruit Olive BLOOM' })).toBeInTheDocument();

    rerender(
      <FruitMark oliveColor="#00745F" cherryColor="#720D35" bgColor="#FFFFFF" variant="cherry" />,
    );
    expect(screen.getByRole('img', { name: 'Fruit Cerise BLOOM' })).toBeInTheDocument();

    rerender(
      <FruitMark oliveColor="#00745F" cherryColor="#720D35" bgColor="#FFFFFF" variant="duo" />,
    );
    expect(screen.getByRole('img', { name: 'Duo Cherry & Olive BLOOM' })).toBeInTheDocument();
  });

  it('exports valid standalone SVG markup for all 4 mark variants', () => {
    for (const variant of ['logo', 'duo', 'olive', 'cherry'] as const) {
      const markup = buildExportableSvg({
        variant,
        inkColor: '#720D35',
        oliveColor: '#00745F',
        bgColor: '#FFFFFF',
        withBaseline: true,
        includeBackground: true,
      });
      expect(markup).toContain('<?xml version="1.0" encoding="UTF-8"?>');
      expect(markup).toContain('<svg xmlns="http://www.w3.org/2000/svg"');
      expect(markup).toContain('fill="#FFFFFF"');
      if (variant === 'logo') {
        expect(markup).toContain('your business, yourself');
      }
    }

    const transparent = buildExportableSvg({
      variant: 'olive',
      inkColor: '#720D35',
      oliveColor: '#00745F',
      bgColor: '#FFFFFF',
      withBaseline: false,
      includeBackground: false,
    });
    expect(transparent).not.toContain('<rect width="120"');
  });
});

describe('Design-system App integration', () => {
  it('renders the interactive design system and updates Chromatic Lab contrast state', () => {
    render(<App />);

    // Default lab state is Citron givré + Rose givré on Cerise noire (compliant)
    expect(screen.getAllByText(/Contraste conforme/i).length).toBeGreaterThan(0);

    // Select White as Ink AND White as Background -> should become Illisible
    const inkWhiteBtn = screen.getByRole('button', { name: /Encre.*Blanc/i });
    const bgWhiteBtn = screen.getByRole('button', { name: /Fond.*Blanc/i });
    const oliveCitronBtn = screen.getByRole('button', { name: /Fruit olive.*Citron givré/i });

    fireEvent.click(inkWhiteBtn);
    fireEvent.click(oliveCitronBtn);
    fireEvent.click(bgWhiteBtn);

    expect(screen.getByText('Illisible')).toBeInTheDocument();
  });
});
