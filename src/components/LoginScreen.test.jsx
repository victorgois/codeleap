import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { AuthProvider } from '../contexts/AuthContext';
import LoginScreen from './LoginScreen';

const renderWithAuth = (component) => {
  return render(<AuthProvider>{component}</AuthProvider>);
};

describe('LoginScreen', () => {
  it('should render welcome message', () => {
    renderWithAuth(<LoginScreen />);
    expect(screen.getByText('Welcome to CodeLeap network!')).toBeInTheDocument();
  });

  it('should render username input', () => {
    renderWithAuth(<LoginScreen />);
    const input = screen.getByLabelText(/username/i);
    expect(input).toBeInTheDocument();
    expect(input).toHaveAttribute('type', 'text');
  });

  it('should render submit button', () => {
    renderWithAuth(<LoginScreen />);
    const button = screen.getByRole('button', { name: /enter/i });
    expect(button).toBeInTheDocument();
  });

  it('should disable submit button when username is empty', () => {
    renderWithAuth(<LoginScreen />);
    const button = screen.getByRole('button', { name: /enter/i });
    expect(button).toBeDisabled();
  });

  it('should enable submit button when username is entered', () => {
    renderWithAuth(<LoginScreen />);
    const input = screen.getByLabelText(/username/i);
    const button = screen.getByRole('button', { name: /enter/i });

    fireEvent.change(input, { target: { value: 'john' } });

    expect(button).not.toBeDisabled();
  });

  it('should update input value on change', () => {
    renderWithAuth(<LoginScreen />);
    const input = screen.getByLabelText(/username/i);

    fireEvent.change(input, { target: { value: 'john' } });

    expect(input).toHaveValue('john');
  });

  it('should trim whitespace from username', () => {
    renderWithAuth(<LoginScreen />);
    const input = screen.getByLabelText(/username/i);
    const button = screen.getByRole('button', { name: /enter/i });

    fireEvent.change(input, { target: { value: '   ' } });

    expect(button).toBeDisabled();
  });

  it('should have autofocus on username input', () => {
    renderWithAuth(<LoginScreen />);
    const input = screen.getByLabelText(/username/i);
    expect(input).toHaveFocus();
  });

  it('should have required attribute on input', () => {
    renderWithAuth(<LoginScreen />);
    const input = screen.getByLabelText(/username/i);
    expect(input).toBeRequired();
  });
});
