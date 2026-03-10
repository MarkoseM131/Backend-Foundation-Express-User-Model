import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div>
      <h2>404 - Page Not Found</h2>
      <p>The page you're looking for doesn't exist.</p>
      <p><Link to="/">Go back to Home</Link></p>
    </div>
  );
};

export default NotFound;