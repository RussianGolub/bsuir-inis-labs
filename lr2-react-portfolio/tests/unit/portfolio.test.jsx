import React from 'react';
import { render, screen } from '@testing-library/react';
import ProjectCard from '../../src/components/ProjectCard/ProjectCard';
import { validateEmail } from '../../src/data/validateEmail';

describe('validateEmail', () => {
  it.each(['dev@example.org', ' dev+portfolio@example.org '])('accepts %s', email => {
    expect(validateEmail(email)).toBe(true);
  });
  it.each(['test', 'a@example', 'a b@example.org', 'a@@example.org', '', null])('rejects %s', email => {
    expect(validateEmail(email)).toBe(false);
  });
});

describe('ProjectCard', () => {
  it('renders the title, description and image from props', () => {
    render(<ProjectCard title="Delivery pipeline" description="Repeatable builds" imageUrl="/pipeline.svg" />);
    expect(screen.getByRole('heading', { name: 'Delivery pipeline' })).toBeTruthy();
    expect(screen.getByText('Repeatable builds')).toBeTruthy();
    expect(screen.getByRole('img', { name: 'Delivery pipeline' }).getAttribute('src')).toBe('/pipeline.svg');
  });
});
