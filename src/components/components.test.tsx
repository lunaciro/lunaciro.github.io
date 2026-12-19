import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import App from '../App';
import { buildSubstackEmbedUrl, siteConfig } from '../site.config';
import Footer from './Footer';
import Header from './Header';
import Intro from './Intro';
import PlanetBackdrop from './PlanetBackdrop';
import SignupEmbed from './SignupEmbed';

describe('Header', () => {
  it('links home with the logo', () => {
    render(<Header />);
    const link = screen.getByRole('link', { name: 'Lunaciro home' });
    expect(link).toHaveAttribute('href', '/');
    expect(within(link).getByRole('img', { name: 'Lunaciro' })).toBeInTheDocument();
  });
});

describe('Intro', () => {
  it('shows heading, eyebrow and slogan', () => {
    render(<Intro />);
    expect(screen.getByRole('heading', { level: 1, name: 'LUNACIRO' })).toBeInTheDocument();
    expect(screen.getByText('GAMES · TOOLS · CREATIVE PROJECTS')).toBeInTheDocument();
    expect(screen.getByText('Play freely. Build openly. Explore endlessly.')).toBeInTheDocument();
  });
});

describe('SignupEmbed', () => {
  it('embeds Substack with the configured url, lazily, labelled by the visible label', () => {
    render(<SignupEmbed />);
    const frame = screen.getByTitle('Subscribe to Lunaciro on Substack');
    expect(frame).toHaveAttribute('src', buildSubstackEmbedUrl(siteConfig.substack));
    expect(frame).toHaveAttribute('loading', 'lazy');
    expect(screen.getByLabelText('Hear when we launch')).toBe(frame);
  });
});

describe('Footer', () => {
  it('links GitHub and contact from config and shows copy', () => {
    render(<Footer />);
    expect(screen.getByRole('link', { name: 'GitHub' })).toHaveAttribute(
      'href',
      siteConfig.githubUrl,
    );
    expect(screen.getByRole('link', { name: 'Contact' })).toHaveAttribute(
      'href',
      `mailto:${siteConfig.contactEmail}`,
    );
    expect(screen.getByText('© 2026 Lunaciro LLC')).toBeInTheDocument();
    expect(screen.getByText('Named for Luna and Ciro, our two cats.')).toBeInTheDocument();
    expect(screen.getByRole('navigation', { name: 'Footer' })).toBeInTheDocument();
  });
});

describe('PlanetBackdrop', () => {
  it('hides decorative elements from assistive tech', () => {
    const { container } = render(<PlanetBackdrop />);
    expect(container.querySelector('.planet')).toHaveAttribute('aria-hidden', 'true');
    const cats = container.querySelector('img.cats');
    expect(cats).toHaveAttribute('src', '/assets/banner/lunaciro-constellation.svg');
    expect(cats).toHaveAttribute('alt', '');
  });
});

describe('App', () => {
  it('has exactly one main landmark and one h1', () => {
    render(<App />);
    expect(screen.getAllByRole('main')).toHaveLength(1);
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
  });
});
