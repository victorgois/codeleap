# CodeLeap Network

A modern, feature-rich social network application built with React, showcasing all core features and bonus points from the CodeLeap frontend assessment.

## Features

### Core Features
- **User Authentication**: Persistent login/logout system using localStorage
- **Post Management**: Create, read, update, and delete posts
- **Real-time Updates**: Automatic feed refresh using React Query
- **Data Persistence**: All data syncs with the CodeLeap API

### Bonus Features (All Implemented!)
- **Likes System**: Like/unlike posts with real-time counter (localStorage)
- **Comments**: Full commenting system with mentions support
- **Mentions**: Tag users with @username in posts and comments
- **Sorting**: Sort posts by newest, oldest, or alphabetically by title
- **Filtering**: Filter posts by username
- **Infinite Scroll**: Automatic pagination with smooth loading
- **Responsive Design**: Fully responsive on mobile, tablet, and desktop
- **Animations**: Smooth transitions and hover effects throughout
- **Polish**: Attention to spacing, symmetry, and visual hierarchy

## Tech Stack

- **React 18** - UI library with hooks (no classes)
- **Vite** - Fast build tool and dev server
- **@tanstack/react-query** - Data fetching and caching
- **date-fns** - Date formatting
- **react-intersection-observer** - Infinite scroll implementation
- **CSS Variables** - Design system with consistent theming
- **Vitest** - Unit testing framework (Jest-compatible)
- **React Testing Library** - Component testing utilities

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
cd codeleap-network
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to:
```
http://localhost:5173
```

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

### Running Tests

```bash
# Run tests in watch mode
npm test

# Run tests once
npm run test:run

# Run tests with UI
npm run test:ui

# Run tests with coverage
npm run test:coverage
```

**Test Coverage:**
- ✅ 82 tests passing
- ✅ Utilities (mentions, date formatting)
- ✅ Custom hooks (useLikes, useComments)
- ✅ API service (all CRUD operations)
- ✅ Components (LoginScreen, Header, PostForm, PostCard)
- ✅ Edge cases and error handling

## Project Structure

```
src/
├── components/          # React components
│   ├── LoginScreen.jsx  # User authentication
│   ├── Header.jsx       # App header with logout
│   ├── PostForm.jsx     # Create new posts
│   ├── PostCard.jsx     # Individual post display
│   ├── CommentSection.jsx  # Comments UI
│   ├── EditModal.jsx    # Edit post modal
│   ├── DeleteModal.jsx  # Delete confirmation
│   └── Feed.jsx         # Main feed with infinite scroll
├── contexts/           # React contexts
│   └── AuthContext.jsx # Authentication state
├── hooks/              # Custom React hooks
│   ├── useLikes.js     # Likes management
│   └── useComments.js  # Comments management
├── services/           # API services
│   └── api.js          # API client
├── utils/              # Utility functions
│   ├── dateUtils.js    # Date formatting
│   └── mentions.js     # Mention parsing
├── App.jsx             # Main app component
├── main.jsx            # App entry point
└── index.css           # Global styles
```

## API Integration

The app integrates with the CodeLeap API:
- **Base URL**: `https://dev.codeleap.co.uk/careers/`
- **Endpoints**:
  - `GET /` - Fetch posts (with pagination)
  - `POST /` - Create new post
  - `PATCH /{id}/` - Update post
  - `DELETE /{id}/` - Delete post

## Features Breakdown

### Authentication
- Simple username-based login
- Persistent session using localStorage
- Clean logout that clears all user data

### Posts
- Rich text content with mention support
- Edit and delete (only for post owner)
- Timestamps with relative time display
- Character limits and validation

### Likes
- Toggle like/unlike functionality
- Real-time like counter
- Visual feedback for liked state
- Persisted in localStorage

### Comments
- Add comments to any post
- Delete own comments
- Mention support (@username)
- Nested under each post

### Sorting & Filtering
- Sort by: Newest, Oldest, Title (A-Z)
- Filter by username
- Real-time filtering as you type

### Infinite Scroll
- Automatic loading of more posts
- Intersection Observer API
- Loading indicators
- Smooth user experience

### Responsive Design
- Mobile-first approach
- Breakpoints at 768px
- Touch-friendly interactions
- Optimized layouts for all screens

### Animations
- Fade-in effects for new content
- Slide-in animations for comments
- Smooth hover transitions
- Loading spinners

## Design System

The app uses a consistent design system with:
- **Color Palette**: Primary blue, with semantic colors for success, danger, etc.
- **Typography**: System font stack with 6 size variants
- **Spacing**: 8px base unit (xs, sm, md, lg, xl, 2xl)
- **Border Radius**: 4 size options for consistency
- **Shadows**: Subtle depth with hover states

## Accessibility

- Semantic HTML
- Keyboard navigation support
- ARIA labels on interactive elements
- Focus states on all inputs
- Contrast ratios meet WCAG guidelines

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Future Enhancements

Potential features for future iterations:
- Image/media attachments
- Third-party authentication (Firebase/Auth0)
- Rich text editor
- Emoji reactions
- User profiles
- Direct messaging
- Notifications
- Dark mode toggle

## License

This project was created as part of the CodeLeap frontend assessment.

## Contact

For questions or issues, please contact: vini.garcia@codeleap.co.uk
