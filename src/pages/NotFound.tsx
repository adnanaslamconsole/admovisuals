import { Link } from "react-router-dom";
import { Home } from "lucide-react";
import { Button } from "@/components/ui/button";

const NotFound = () => {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="text-center px-6">
        <div className="text-8xl font-display font-bold text-secondary mb-4">404</div>
        <h1 className="text-3xl font-display font-semibold text-foreground mb-4">Page Not Found</h1>
        <p className="text-muted-foreground mb-8">The page you're looking for doesn't exist.</p>
        <Button variant="hero" asChild>
          <Link to="/"><Home className="w-5 h-5" /> Back to Home</Link>
        </Button>
      </div>
    </div>
  );
};

export default NotFound;
