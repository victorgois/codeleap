import { describe, it, expect, beforeEach, vi } from 'vitest';
import { api } from './api';

describe('API service', () => {
  beforeEach(() => {
    global.fetch = vi.fn();
  });

  describe('getPosts', () => {
    it('should fetch posts with default parameters', async () => {
      const mockResponse = {
        results: [{ id: 1, title: 'Test', content: 'Content' }],
        next: null,
      };

      global.fetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockResponse,
      });

      const result = await api.getPosts();

      expect(global.fetch).toHaveBeenCalledWith(
        'https://dev.codeleap.co.uk/careers/?offset=0&limit=10'
      );
      expect(result).toEqual(mockResponse);
    });

    it('should fetch posts with custom offset and limit', async () => {
      const mockResponse = { results: [], next: null };

      global.fetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockResponse,
      });

      await api.getPosts({ offset: 20, limit: 5 });

      expect(global.fetch).toHaveBeenCalledWith(
        'https://dev.codeleap.co.uk/careers/?offset=20&limit=5'
      );
    });

    it('should throw error when fetch fails', async () => {
      global.fetch.mockResolvedValueOnce({
        ok: false,
      });

      await expect(api.getPosts()).rejects.toThrow('Failed to fetch posts');
    });
  });

  describe('createPost', () => {
    it('should create a new post', async () => {
      const newPost = {
        username: 'john',
        title: 'New Post',
        content: 'Post content',
      };

      const mockResponse = { id: 1, ...newPost, created_datetime: new Date().toISOString() };

      global.fetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockResponse,
      });

      const result = await api.createPost(newPost);

      expect(global.fetch).toHaveBeenCalledWith(
        'https://dev.codeleap.co.uk/careers/',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(newPost),
        }
      );
      expect(result).toEqual(mockResponse);
    });

    it('should throw error when creation fails', async () => {
      global.fetch.mockResolvedValueOnce({
        ok: false,
      });

      await expect(api.createPost({})).rejects.toThrow('Failed to create post');
    });
  });

  describe('updatePost', () => {
    it('should update an existing post', async () => {
      const updateData = {
        title: 'Updated Title',
        content: 'Updated content',
      };

      const mockResponse = {
        id: 1,
        username: 'john',
        ...updateData,
        created_datetime: new Date().toISOString(),
      };

      global.fetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockResponse,
      });

      const result = await api.updatePost(1, updateData);

      expect(global.fetch).toHaveBeenCalledWith(
        'https://dev.codeleap.co.uk/careers/1/',
        {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(updateData),
        }
      );
      expect(result).toEqual(mockResponse);
    });

    it('should throw error when update fails', async () => {
      global.fetch.mockResolvedValueOnce({
        ok: false,
      });

      await expect(api.updatePost(1, {})).rejects.toThrow('Failed to update post');
    });
  });

  describe('deletePost', () => {
    it('should delete a post', async () => {
      global.fetch.mockResolvedValueOnce({
        ok: true,
      });

      const result = await api.deletePost(1);

      expect(global.fetch).toHaveBeenCalledWith(
        'https://dev.codeleap.co.uk/careers/1/',
        {
          method: 'DELETE',
        }
      );
      expect(result).toBe(true);
    });

    it('should throw error when deletion fails', async () => {
      global.fetch.mockResolvedValueOnce({
        ok: false,
      });

      await expect(api.deletePost(1)).rejects.toThrow('Failed to delete post');
    });
  });
});
