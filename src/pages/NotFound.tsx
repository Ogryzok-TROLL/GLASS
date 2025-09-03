import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Home } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center">
        <div className="glass-elevated p-12 rounded-glass max-w-md mx-auto animate-scale-in">
          <div className="mb-6">
            <div className="w-20 h-20 mx-auto glass rounded-full flex items-center justify-center mb-4 glow-subtle">
              <span className="text-4xl text-gradient font-bold">404</span>
            </div>
            <h1 className="text-2xl font-bold text-text mb-2">Lost in Space</h1>
            <p className="text-text-muted mb-6">
              The page you're looking for has drifted into the cosmic void.
            </p>
          </div>
          
          <a 
            href="/" 
            className="inline-flex items-center space-x-2 glass px-6 py-3 rounded-glass hover:glow-subtle transition-all duration-300 focus-accent"
          >
            <Home className="w-5 h-5 text-accent" />
            <span className="text-text font-medium">Return to Nebula</span>
          </a>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
