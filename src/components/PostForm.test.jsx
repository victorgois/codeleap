import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AuthProvider } from '../contexts/AuthContext';
import PostForm from './PostForm';

const createTestQueryClient = () =>
  new QueryClient({
    defaultOptions: {
      queries: { retry: false },
      mutations: { retry: false },
    },
  });

const renderWithProviders = (component) => {
  const queryClient = createTestQueryClient();
  localStorage.setItem('codeleap_user', 'john');
  return render(
    <QueryClientProvider client={queryClient}>
      <AuthProvider>{component}</AuthProvider>
    </QueryClientProvider>
  );
};

describe('PostForm', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('should render form heading', () => {
    renderWithProviders(<PostForm />);
    expect(screen.getByText("What's on your mind?")).toBeInTheDocument();
  });

  it('should render title input', () => {
    renderWithProviders(<PostForm />);
    const input = screen.getByLabelText(/title/i);
    expect(input).toBeInTheDocument();
    expect(input).toHaveAttribute('placeholder', 'Hello world');
  });

  it('should render content textarea', () => {
    renderWithProviders(<PostForm />);
    const textarea = screen.getByLabelText(/content/i);
    expect(textarea).toBeInTheDocument();
    expect(textarea).toHaveAttribute('placeholder');
  });

  it('should render create button', () => {
    renderWithProviders(<PostForm />);
    const button = screen.getByRole('button', { name: /create/i });
    expect(button).toBeInTheDocument();
  });

  it('should disable submit button when form is empty', () => {
    renderWithProviders(<PostForm />);
    const button = screen.getByRole('button', { name: /create/i });
    expect(button).toBeDisabled();
  });

  it('should disable submit button when title is empty', () => {
    renderWithProviders(<PostForm />);
    const content = screen.getByLabelText(/content/i);
    const button = screen.getByRole('button', { name: /create/i });

    fireEvent.change(content, { target: { value: 'Some content' } });

    expect(button).toBeDisabled();
  });

  it('should disable submit button when content is empty', () => {
    renderWithProviders(<PostForm />);
    const title = screen.getByLabelText(/title/i);
    const button = screen.getByRole('button', { name: /create/i });

    fireEvent.change(title, { target: { value: 'Some title' } });

    expect(button).toBeDisabled();
  });

  it('should enable submit button when both fields are filled', () => {
    renderWithProviders(<PostForm />);
    const title = screen.getByLabelText(/title/i);
    const content = screen.getByLabelText(/content/i);
    const button = screen.getByRole('button', { name: /create/i });

    fireEvent.change(title, { target: { value: 'Test Title' } });
    fireEvent.change(content, { target: { value: 'Test Content' } });

    expect(button).not.toBeDisabled();
  });

  it('should update title input value on change', () => {
    renderWithProviders(<PostForm />);
    const input = screen.getByLabelText(/title/i);

    fireEvent.change(input, { target: { value: 'New Title' } });

    expect(input).toHaveValue('New Title');
  });

  it('should update content textarea value on change', () => {
    renderWithProviders(<PostForm />);
    const textarea = screen.getByLabelText(/content/i);

    fireEvent.change(textarea, { target: { value: 'New Content' } });

    expect(textarea).toHaveValue('New Content');
  });

  it('should have maxLength attribute on title input', () => {
    renderWithProviders(<PostForm />);
    const input = screen.getByLabelText(/title/i);
    expect(input).toHaveAttribute('maxLength', '100');
  });

  it('should mention placeholders in content', () => {
    renderWithProviders(<PostForm />);
    const textarea = screen.getByLabelText(/content/i);
    expect(textarea.placeholder).toContain('@username');
  });
});
