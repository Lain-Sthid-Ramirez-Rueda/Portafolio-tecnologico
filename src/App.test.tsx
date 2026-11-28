import { describe, expect, it } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import { App } from './App';

describe('App', () => {
  it('renders the full page tree without throwing', () => {
    render(<App />);

    expect(screen.getByRole('banner')).toBeInTheDocument();
    expect(screen.getAllByText('Lain Sthid Ramirez Rueda').length).toBeGreaterThan(0);
    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument();
  });

  it('renders all main sections', () => {
    render(<App />);

    expect(document.getElementById('hero')).toBeInTheDocument();
    expect(document.getElementById('about')).toBeInTheDocument();
    expect(document.getElementById('skills')).toBeInTheDocument();
    expect(document.getElementById('projects')).toBeInTheDocument();
    expect(document.getElementById('contact')).toBeInTheDocument();
  });

  it('lists the SENA Congress 2026 site as a project with a live demo', () => {
    render(<App />);
    const projects = document.getElementById('projects')!;
    expect(within(projects).getByRole('heading', { name: 'Congreso SENA 2026' })).toBeInTheDocument();
    expect(within(projects).getByRole('button', { name: 'Probar demo de Congreso SENA 2026 en vivo' })).toBeInTheDocument();
  });

  it('links GitHub only under the current username', () => {
    render(<App />);
    const githubLinks = [...document.querySelectorAll<HTMLAnchorElement>('a[href*="github.com"]')];
    expect(githubLinks.length).toBeGreaterThan(0);
    for (const link of githubLinks) {
      expect(link.href).toMatch(/^https:\/\/github\.com\/Lain-Sthid-Ramirez-Rueda(\/|$)/);
    }
  });

  it('renders the footer with the current year', () => {
    render(<App />);
    const footer = screen.getByRole('contentinfo');
    expect(within(footer).getByText(String(new Date().getFullYear()))).toBeInTheDocument();
  });

  it('renders interactive demo preview frames and terminal simulators for all projects', () => {
    render(<App />);
    const projects = document.getElementById('projects')!;

    const previewFrames = projects.querySelectorAll('.project-preview-frame');
    expect(previewFrames.length).toBe(4);

    expect(within(projects).getByText('congreso-sena.vercel.app')).toBeInTheDocument();
    expect(within(projects).getByText('proassist-r1q6.onrender.com')).toBeInTheDocument();
    expect(within(projects).getByText('appfocus-core-v3.0.sh')).toBeInTheDocument();
    expect(within(projects).getByText('app.ursaconsultores.com')).toBeInTheDocument();
    expect(within(projects).queryByText('orchestrator.sandbox.py')).not.toBeInTheDocument();
  });

  it('links the URSA Consultores production platform instead of an upcoming placeholder', () => {
    render(<App />);
    const projects = document.getElementById('projects')!;
    expect(within(projects).getByRole('heading', { name: 'URSA Consultores' })).toBeInTheDocument();
    const links = within(projects).getAllByRole('link', { name: /Visit site/ });
    expect(links.length).toBeGreaterThan(0);
    for (const link of links) {
      expect(link).toHaveAttribute('href', 'https://app.ursaconsultores.com');
      expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    }
  });

  // jsdom reports an English navigator.language, so the page renders in English here.
  it('lists both SENA honorary recognitions with a document viewer button', () => {
    render(<App />);
    const about = document.getElementById('about')!;
    expect(within(about).getByRole('heading', { name: 'Honors & Awards' })).toBeInTheDocument();
    expect(within(about).getByRole('heading', { name: 'Developer of the official 2026 Congress website' })).toBeInTheDocument();
    expect(within(about).getByRole('heading', { name: 'Outstanding performance in the ADSO program' })).toBeInTheDocument();
    expect(
      within(about).getByRole('button', { name: 'View document: Developer of the official 2026 Congress website' })
    ).toBeInTheDocument();
  });

  it('does not mount any dialog until it has been opened (lazy-loaded)', () => {
    render(<App />);
    for (const id of ['cv-dialog', 'terminal-dialog', 'project-modal', 'cert-modal', 'demo-modal']) {
      expect(document.getElementById(id)).not.toBeInTheDocument();
    }
  });
});
