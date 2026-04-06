import { Link } from '@/i18n/navigation';
import { Button } from '@/components/ui/Button';
import { Home, ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-hero flex items-center justify-center px-4">
      <div className="text-center">
        <div className="font-heading text-9xl font-bold text-white/20 mb-4">404</div>
        <h1 className="font-heading text-3xl font-bold text-white mb-4">Page Not Found</h1>
        <p className="text-primary-200 text-lg mb-8 max-w-md mx-auto">
          The page you're looking for doesn't exist. It may have been moved or the URL might be incorrect.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button href="/" size="lg">
            <Home className="w-5 h-5" /> Go Home
          </Button>
          <Button href="/products" variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-primary-900">
            <ArrowLeft className="w-5 h-5" /> Browse Products
          </Button>
        </div>
      </div>
    </div>
  );
}
