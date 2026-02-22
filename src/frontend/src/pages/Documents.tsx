import DocumentList from '../components/DocumentList';
import StorageDashboard from '../components/StorageDashboard';

export default function Documents() {
  return (
    <div className="space-y-8 animate-slide-in">
      <StorageDashboard />
      <DocumentList />
    </div>
  );
}

