import { Loader2, Globe } from "lucide-react";

const LoadingSpinner = () => {
  return (
    <div className="glass-card rounded-2xl p-8 text-center space-y-6 max-w-md mx-auto">
      <div className="relative">
        {/* Outer spinning ring */}
        <div className="w-16 h-16 mx-auto relative">
          <Loader2 className="w-16 h-16 text-white/60 animate-spin" />
          <Globe className="w-8 h-8 text-white absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
        </div>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-semibold text-white">Loading Profile</h3>
        <p className="text-white/70">
          Fetching WebID data and parsing profile information...
        </p>
      </div>

      {/* Loading steps */}
      <div className="space-y-2 text-sm text-white/60">
        <div className="flex items-center justify-center space-x-2">
          <div className="w-2 h-2 bg-white/40 rounded-full animate-pulse"></div>
          <span>Connecting to WebID</span>
        </div>
        <div className="flex items-center justify-center space-x-2">
          <div
            className="w-2 h-2 bg-white/40 rounded-full animate-pulse"
            style={{ animationDelay: "0.2s" }}
          ></div>
          <span>Parsing RDF data</span>
        </div>
        <div className="flex items-center justify-center space-x-2">
          <div
            className="w-2 h-2 bg-white/40 rounded-full animate-pulse"
            style={{ animationDelay: "0.4s" }}
          ></div>
          <span>Extracting profile information</span>
        </div>
      </div>
    </div>
  );
};

export default LoadingSpinner;
