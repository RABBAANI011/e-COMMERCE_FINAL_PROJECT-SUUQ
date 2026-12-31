import { Link } from 'react-router-dom';
import EmptyState from '../components/EmptyState';
export default function NotFound() {
  return (
    <div className="wrap">
      <EmptyState icon="search" title="Page not found" text="This page or product does not exist.">
        <Link to="/" className="btn btn-primary">Back to home</Link>
      </EmptyState>
    </div>
  );
}
