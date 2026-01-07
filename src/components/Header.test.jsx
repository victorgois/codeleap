import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { AuthProvider } from '../contexts/AuthContext';
import Header from './Header';

const renderWithAuth = (component) => {
  return render(<AuthProvider>{component}</AuthProvider>);
};

describe('Header', () => {
  beforeEach(() => {
    localStorage.clear();
    localStorage.setItem('codeleap_user', 'john');
  });

  it('should render app title', () => {
    renderWithAuth(<Header />);
    expect(screen.getByText('CodeLeap Network')).toBeInTheDocument();
  });

  it('should display username', () => {
    renderWithAuth(<Header />);
    expect(screen.getByText('@john')).toBeInTheDocument();
  });

  it('should render logout button', () => {
    renderWithAuth(<Header />);
    const button = screen.getByRole('button', { name: /logout/i });
    expect(button).toBeInTheDocument();
  });

  it('should clear localStorage on logout', () => {
    renderWithAuth(<Header />);
    const button = screen.getByRole('button', { name: /logout/i });

    fireEvent.click(button);

    expect(localStorage.getItem('codeleap_user')).toBeNull();
    expect(localStorage.getItem('codeleap_likes')).toBeNull();
    expect(localStorage.getItem('codeleap_comments')).toBeNull();
  });
});
