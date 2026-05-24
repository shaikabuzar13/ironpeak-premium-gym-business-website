import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import GlobalLayout from './layouts/GlobalLayout';
import Home from './pages/Home';
import ProgramsPage from './pages/ProgramsPage';
import TrainersPage from './pages/TrainersPage';
import SchedulePage from './pages/SchedulePage';
import TransformationsPage from './pages/TransformationsPage';
import TourPage from './pages/TourPage';
import BlogsPage from './pages/BlogsPage';
import BlogPostPage from './pages/BlogPostPage';
import JoinPage from './pages/JoinPage';

function App() {
  const [currentPath, setCurrentPath] = useState(window.location.pathname);

  // Monitor pathname updates to render correct responsive subpage reactively
  useEffect(() => {
    const handleLocationChange = () => {
      setCurrentPath(window.location.pathname);
      // Smoothly reset viewport to top instantly on routing triggers
      window.scrollTo({ top: 0, behavior: 'instant' });
    };

    window.addEventListener('popstate', handleLocationChange);
    return () => {
      window.removeEventListener('popstate', handleLocationChange);
    };
  }, []);

  // Match BlogPost route structure
  const blogMatch = currentPath.match(/^\/blog\/([^/]+)/);
  const blogSlug = blogMatch ? blogMatch[1] : '';

  // Determine current active page view to render
  const renderActivePage = () => {
    switch (currentPath) {
      case '/':
        return <Home />;
      case '/programs':
        return <ProgramsPage />;
      case '/trainers':
        return <TrainersPage />;
      case '/schedule':
        return <SchedulePage />;
      case '/transformations':
        return <TransformationsPage />;
      case '/tour':
        return <TourPage />;
      case '/blogs':
        return <BlogsPage />;
      case '/join':
        return <JoinPage />;
      default:
        if (blogSlug) {
          return <BlogPostPage slug={blogSlug} />;
        }
        return <Home />; // Fallback to Home
    }
  };

  return (
    <GlobalLayout>
      <Helmet>
        <title>IRONPEAK // Kurnool's Elite Luxury Cinematic Gym</title>
        <meta name="description" content="Kurnool's premiere elite luxury fitness destination. Crafted to engineer absolute physical transformations with premium equipment, expert trainers, and visual depth." />
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
      </Helmet>

      {/* Render selected active luxury subpage */}
      {renderActivePage()}
    </GlobalLayout>
  );
}

export default App;
export { App };
