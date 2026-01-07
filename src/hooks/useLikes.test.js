import { describe, it, expect, beforeEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useLikes } from './useLikes';

describe('useLikes hook', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('should initialize with empty likes', () => {
    const { result } = renderHook(() => useLikes());
    expect(result.current.getLikesCount(1)).toBe(0);
    expect(result.current.hasUserLiked(1, 'john')).toBe(false);
  });

  it('should toggle like for a post', () => {
    const { result } = renderHook(() => useLikes());

    act(() => {
      result.current.toggleLike(1, 'john');
    });

    expect(result.current.getLikesCount(1)).toBe(1);
    expect(result.current.hasUserLiked(1, 'john')).toBe(true);
  });

  it('should unlike a post when toggled again', () => {
    const { result } = renderHook(() => useLikes());

    act(() => {
      result.current.toggleLike(1, 'john');
    });

    expect(result.current.hasUserLiked(1, 'john')).toBe(true);

    act(() => {
      result.current.toggleLike(1, 'john');
    });

    expect(result.current.getLikesCount(1)).toBe(0);
    expect(result.current.hasUserLiked(1, 'john')).toBe(false);
  });

  it('should handle multiple users liking the same post', () => {
    const { result } = renderHook(() => useLikes());

    act(() => {
      result.current.toggleLike(1, 'john');
      result.current.toggleLike(1, 'jane');
      result.current.toggleLike(1, 'bob');
    });

    expect(result.current.getLikesCount(1)).toBe(3);
    expect(result.current.hasUserLiked(1, 'john')).toBe(true);
    expect(result.current.hasUserLiked(1, 'jane')).toBe(true);
    expect(result.current.hasUserLiked(1, 'bob')).toBe(true);
  });

  it('should handle likes for multiple posts', () => {
    const { result } = renderHook(() => useLikes());

    act(() => {
      result.current.toggleLike(1, 'john');
      result.current.toggleLike(2, 'jane');
      result.current.toggleLike(3, 'bob');
    });

    expect(result.current.getLikesCount(1)).toBe(1);
    expect(result.current.getLikesCount(2)).toBe(1);
    expect(result.current.getLikesCount(3)).toBe(1);
  });

  it('should persist likes to localStorage', () => {
    const { result } = renderHook(() => useLikes());

    act(() => {
      result.current.toggleLike(1, 'john');
    });

    const stored = JSON.parse(localStorage.getItem('codeleap_likes'));
    expect(stored).toEqual({ 1: ['john'] });
  });

  it('should load likes from localStorage on mount', () => {
    localStorage.setItem('codeleap_likes', JSON.stringify({ 1: ['john', 'jane'] }));

    const { result } = renderHook(() => useLikes());

    expect(result.current.getLikesCount(1)).toBe(2);
    expect(result.current.hasUserLiked(1, 'john')).toBe(true);
    expect(result.current.hasUserLiked(1, 'jane')).toBe(true);
  });

  it('should handle invalid localStorage data gracefully', () => {
    localStorage.setItem('codeleap_likes', 'invalid-json');

    const { result } = renderHook(() => useLikes());

    expect(result.current.getLikesCount(1)).toBe(0);
  });
});
