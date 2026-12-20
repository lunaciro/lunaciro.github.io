import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import App from '../App';
import { siteConfig } from '../site.config';
import Footer from './Footer';
import Header from './Header';
import Intro from './Intro';
import PlanetBackdrop from './PlanetBackdrop';
import SignupForm from './SignupForm';

describe('Header', () => {
  it('links home with the logo', () => {
    render(<Header />);
    const link = screen.getByRole('link', { name: 'Lunaciro home' });
    expect(link).toHaveAttribute('href', '/');
    expect(within(link).getByRole('img', { name: 'Lunaciro' })).toBeInTheDocument();
  });
});

describe('Intro', () => {
  it('shows the heading, tagline and description', () => {
    render(<Intro />);
    expect(screen.getByRole('heading', { level: 1, name: 'LUNACIRO' })).toBeInTheDocument();
    expect(screen.getByText('Independent games & creative tools')).toBeInTheDocument();
    expect(
      screen.getByText(
        'We’re a small studio making games and tools that encourage curiosity. Our projects are free to enjoy, openly built where it makes sense, and designed without the pressure to spend.',
      ),
    ).toBeInTheDocument();
  });

  it('no longer shows the old slogan or eyebrow', () => {
    render(<Intro />);
    expect(screen.queryByText(/Play freely/)).not.toBeInTheDocument();
    expect(screen.queryByText(/GAMES · TOOLS/)).not.toBeInTheDocument();
  });
});

describe('SignupForm', () => {
  it('is a plain GET form that hands the email to the Substack subscribe page', () => {
    render(<SignupForm />);
    const form = screen.getByRole('form', { name: 'Get launch updates' });
    expect(form).toHaveAttribute('action', siteConfig.substack.subscribeUrl);
    expect(form).toHaveAttribute('method', 'get');
  });

  it('has a required email field and a Subscribe button', () => {
    render(<SignupForm />);
    const email = screen.getByLabelText('Email address');
    expect(email).toHaveAttribute('type', 'email');
    expect(email).toHaveAttribute('name', 'email');
    expect(email).toBeRequired();
    expect(screen.getByRole('button', { name: 'Subscribe' })).toHaveAttribute('type', 'submit');
  });

  it('no longer embeds the Substack iframe', () => {
    const { container } = render(<SignupForm />);
    expect(container.querySelector('iframe')).toBeNull();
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
    expect(screen.getByText('Named after our cats, Luna and Ciro.')).toBeInTheDocument();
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

  it('puts a decorative dark scrim between the art and the text', () => {
    const { container } = render(<PlanetBackdrop />);
    expect(container.querySelector('.scrim')).toHaveAttribute('aria-hidden', 'true');
  });
});

describe('App', () => {
  it('has exactly one main landmark and one h1', () => {
    render(<App />);
    expect(screen.getAllByRole('main')).toHaveLength(1);
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
  });
});
