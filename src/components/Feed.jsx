import { useState, useEffect } from 'react';
import { useInfiniteQuery } from '@tanstack/react-query';
import { useInView } from 'react-intersection-observer';
import { api } from '../services/api';
import PostCard from './PostCard';
import './Feed.css';

const Feed = () => {
  const [sortBy, setSortBy] = useState('newest');
  const [filterUsername, setFilterUsername] = useState('');
  const { ref, inView } = useInView();

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    isError,
  } = useInfiniteQuery({
    queryKey: ['posts'],
    queryFn: ({ pageParam = 0 }) => api.getPosts({ offset: pageParam, limit: 10 }),
    getNextPageParam: (lastPage, pages) => {
      if (lastPage.next) {
        const url = new URL(lastPage.next);
        return parseInt(url.searchParams.get('offset'));
      }
      return undefined;
    },
    initialPageParam: 0,
  });

  useEffect(() => {
    if (inView && hasNextPage) {
      fetchNextPage();
    }
  }, [inView, hasNextPage, fetchNextPage]);

  const allPosts = data?.pages.flatMap((page) => page.results) || [];

  // Apply filtering
  let filteredPosts = allPosts;
  if (filterUsername) {
    filteredPosts = allPosts.filter((post) =>
      post.username.toLowerCase().includes(filterUsername.toLowerCase())
    );
  }

  // Apply sorting
  const sortedPosts = [...filteredPosts].sort((a, b) => {
    switch (sortBy) {
      case 'newest':
        return new Date(b.created_datetime) - new Date(a.created_datetime);
      case 'oldest':
        return new Date(a.created_datetime) - new Date(b.created_datetime);
      case 'title':
        return a.title.localeCompare(b.title);
      default:
        return 0;
    }
  });

  if (isLoading) {
    return (
      <div className="feed-loading">
        <div className="spinner"></div>
        <p>Loading posts...</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="feed-error">
        <p>Failed to load posts. Please try again later.</p>
      </div>
    );
  }

  return (
    <div className="feed">
      <div className="feed-controls">
        <div className="filter-group">
          <label htmlFor="filter">Filter by username</label>
          <input
            id="filter"
            type="text"
            value={filterUsername}
            onChange={(e) => setFilterUsername(e.target.value)}
            placeholder="Search @username"
          />
        </div>

        <div className="sort-group">
          <label htmlFor="sort">Sort by</label>
          <select id="sort" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
            <option value="title">Title (A-Z)</option>
          </select>
        </div>
      </div>

      {sortedPosts.length === 0 ? (
        <div className="feed-empty">
          <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <h3>No posts found</h3>
          <p className="text-secondary">
            {filterUsername
              ? 'Try adjusting your filter'
              : 'Be the first to share something!'}
          </p>
        </div>
      ) : (
        <>
          <div className="posts-list">
            {sortedPosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>

          {hasNextPage && (
            <div ref={ref} className="load-more">
              {isFetchingNextPage && (
                <>
                  <div className="spinner"></div>
                  <p>Loading more posts...</p>
                </>
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Feed;
