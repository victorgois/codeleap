import { describe, it, expect, beforeEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useComments } from './useComments';

describe('useComments hook', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('should initialize with empty comments', () => {
    const { result } = renderHook(() => useComments());
    expect(result.current.getComments(1)).toEqual([]);
  });

  it('should add a comment to a post', () => {
    const { result } = renderHook(() => useComments());

    act(() => {
      result.current.addComment(1, {
        username: 'john',
        content: 'Great post!',
      });
    });

    const comments = result.current.getComments(1);
    expect(comments).toHaveLength(1);
    expect(comments[0].username).toBe('john');
    expect(comments[0].content).toBe('Great post!');
    expect(comments[0].id).toBeDefined();
    expect(comments[0].created_datetime).toBeDefined();
  });

  it('should add multiple comments to a post', () => {
    const { result } = renderHook(() => useComments());

    act(() => {
      result.current.addComment(1, {
        username: 'john',
        content: 'First comment',
      });
      result.current.addComment(1, {
        username: 'jane',
        content: 'Second comment',
      });
    });

    const comments = result.current.getComments(1);
    expect(comments).toHaveLength(2);
    expect(comments[0].content).toBe('First comment');
    expect(comments[1].content).toBe('Second comment');
  });

  it('should handle comments for multiple posts', () => {
    const { result } = renderHook(() => useComments());

    act(() => {
      result.current.addComment(1, {
        username: 'john',
        content: 'Comment on post 1',
      });
      result.current.addComment(2, {
        username: 'jane',
        content: 'Comment on post 2',
      });
    });

    expect(result.current.getComments(1)).toHaveLength(1);
    expect(result.current.getComments(2)).toHaveLength(1);
    expect(result.current.getComments(1)[0].content).toBe('Comment on post 1');
    expect(result.current.getComments(2)[0].content).toBe('Comment on post 2');
  });

  it('should delete a comment', () => {
    const { result } = renderHook(() => useComments());

    act(() => {
      result.current.addComment(1, {
        username: 'john',
        content: 'To be deleted',
      });
    });

    expect(result.current.getComments(1)).toHaveLength(1);

    const commentId = result.current.getComments(1)[0].id;

    act(() => {
      result.current.deleteComment(1, commentId);
    });

    expect(result.current.getComments(1)).toHaveLength(0);
  });

  it('should only delete the specified comment', () => {
    const { result } = renderHook(() => useComments());

    act(() => {
      result.current.addComment(1, {
        username: 'john',
        content: 'First comment',
      });
      result.current.addComment(1, {
        username: 'jane',
        content: 'Second comment',
      });
    });

    const commentId = result.current.getComments(1)[0].id;

    act(() => {
      result.current.deleteComment(1, commentId);
    });

    const comments = result.current.getComments(1);
    expect(comments).toHaveLength(1);
    expect(comments[0].content).toBe('Second comment');
  });

  it('should persist comments to localStorage', () => {
    const { result } = renderHook(() => useComments());

    act(() => {
      result.current.addComment(1, {
        username: 'john',
        content: 'Test comment',
      });
    });

    const stored = JSON.parse(localStorage.getItem('codeleap_comments'));
    expect(stored).toBeDefined();
    expect(stored[1]).toHaveLength(1);
    expect(stored[1][0].content).toBe('Test comment');
  });

  it('should load comments from localStorage on mount', () => {
    const mockComments = {
      1: [
        {
          id: 123,
          username: 'john',
          content: 'Stored comment',
          created_datetime: new Date().toISOString(),
        },
      ],
    };
    localStorage.setItem('codeleap_comments', JSON.stringify(mockComments));

    const { result } = renderHook(() => useComments());

    const comments = result.current.getComments(1);
    expect(comments).toHaveLength(1);
    expect(comments[0].content).toBe('Stored comment');
  });

  it('should handle invalid localStorage data gracefully', () => {
    localStorage.setItem('codeleap_comments', 'invalid-json');

    const { result } = renderHook(() => useComments());

    expect(result.current.getComments(1)).toEqual([]);
  });
});
