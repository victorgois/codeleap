import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AuthProvider } from '../contexts/AuthContext';
import PostCard from './PostCard';

const createTestQueryClient = () =>
  new QueryClient({
    defaultOptions: {
      queries: { retry: false },
      mutations: { retry: false },
    },
  });

const mockPost = {
  id: 1,
  username: 'john',
  title: 'Test Post',
  content: 'This is a test post with @jane mention',
  created_datetime: new Date().toISOString(),
};

const renderWithProviders = (component, username = 'john') => {
  const queryClient = createTestQueryClient();
  localStorage.setItem('codeleap_user', username);
  return render(
    <QueryClientProvider client={queryClient}>
      <AuthProvider>{component}</AuthProvider>
    </QueryClientProvider>
  );
};

describe('PostCard', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('should render post title', () => {
    renderWithProviders(<PostCard post={mockPost} />);
    expect(screen.getByText('Test Post')).toBeInTheDocument();
  });

  it('should render post content', () => {
    renderWithProviders(<PostCard post={mockPost} />);
    expect(screen.getByText(/This is a test post/)).toBeInTheDocument();
  });

  it('should render post author', () => {
    renderWithProviders(<PostCard post={mockPost} />);
    expect(screen.getByText('@john')).toBeInTheDocument();
  });

  it('should render like button', () => {
    renderWithProviders(<PostCard post={mockPost} />);
    const likeButtons = screen.getAllByRole('button');
    const likeButton = likeButtons.find((btn) => btn.title === 'Like' || btn.title === 'Unlike');
    expect(likeButton).toBeInTheDocument();
  });

  it('should render comment button', () => {
    renderWithProviders(<PostCard post={mockPost} />);
    const buttons = screen.getAllByRole('button');
    const commentButton = buttons.find(
      (btn) => btn.title === 'Show comments' || btn.title === 'Hide comments'
    );
    expect(commentButton).toBeInTheDocument();
  });

  it('should show edit and delete buttons for post owner', () => {
    renderWithProviders(<PostCard post={mockPost} />, 'john');
    const editButton = screen.getByTitle('Edit post');
    const deleteButton = screen.getByTitle('Delete post');
    expect(editButton).toBeInTheDocument();
    expect(deleteButton).toBeInTheDocument();
  });

  it('should not show edit and delete buttons for non-owner', () => {
    renderWithProviders(<PostCard post={mockPost} />, 'jane');
    const editButton = screen.queryByTitle('Edit post');
    const deleteButton = screen.queryByTitle('Delete post');
    expect(editButton).not.toBeInTheDocument();
    expect(deleteButton).not.toBeInTheDocument();
  });

  it('should highlight mentions in content', () => {
    renderWithProviders(<PostCard post={mockPost} />);
    const mention = screen.getByText('@jane');
    expect(mention).toHaveClass('mention');
  });

  it('should toggle like on click', () => {
    renderWithProviders(<PostCard post={mockPost} />);
    const buttons = screen.getAllByRole('button');
    const likeButton = buttons.find((btn) => btn.title === 'Like');

    fireEvent.click(likeButton);

    expect(likeButton.title).toBe('Unlike');
  });

  it('should toggle comments section on click', () => {
    renderWithProviders(<PostCard post={mockPost} />);
    const buttons = screen.getAllByRole('button');
    const commentButton = buttons.find((btn) => btn.title === 'Show comments');

    expect(screen.queryByPlaceholderText(/write a comment/i)).not.toBeInTheDocument();

    fireEvent.click(commentButton);

    expect(screen.getByPlaceholderText(/write a comment/i)).toBeInTheDocument();
  });

  it('should display initial like count as 0', () => {
    renderWithProviders(<PostCard post={mockPost} />);
    const buttons = screen.getAllByRole('button');
    const likeButton = buttons.find((btn) => btn.title === 'Like');
    expect(likeButton.textContent).toContain('0');
  });

  it('should display initial comment count as 0', () => {
    renderWithProviders(<PostCard post={mockPost} />);
    const buttons = screen.getAllByRole('button');
    const commentButton = buttons.find((btn) => btn.title === 'Show comments');
    expect(commentButton.textContent).toContain('0');
  });
});
