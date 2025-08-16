import { Button } from "@/components/ui/button";
import { AlertTriangle, RefreshCw, Edit } from "lucide-react";

interface ErrorDisplayProps {
  error: string;
  onRetry: () => void;
  onChangeWebID: () => void;
}

const ErrorDisplay = ({ error, onRetry, onChangeWebID }: ErrorDisplayProps) => {
  const getErrorIcon = () => {
    if (error.includes("404") || error.includes("not found")) {
      return <AlertTriangle className="w-12 h-12 text-red-400" />;
    }
    if (error.includes("parse") || error.includes("format")) {
      return <AlertTriangle className="w-12 h-12 text-yellow-400" />;
    }
    return <AlertTriangle className="w-12 h-12 text-red-400" />;
  };

  const getErrorTitle = () => {
    if (error.includes("404") || error.includes("not found")) {
      return "WebID Not Found";
    }
    if (error.includes("parse") || error.includes("format")) {
      return "Invalid WebID Format";
    }
    if (error.includes("network") || error.includes("fetch")) {
      return "Network Error";
    }
    return "Error Loading Profile";
  };

  const getErrorDescription = () => {
    if (error.includes("404") || error.includes("not found")) {
      return "The WebID you entered could not be found. Please check the URL and try again.";
    }
    if (error.includes("parse") || error.includes("format")) {
      return "The WebID data could not be parsed. The profile might not contain valid RDF data.";
    }
    if (error.includes("network") || error.includes("fetch")) {
      return "Unable to connect to the WebID. Please check your internet connection and try again.";
    }
    return "An unexpected error occurred while loading the profile.";
  };

  const getSuggestions = () => {
    const suggestions = [];

    if (error.includes("404") || error.includes("not found")) {
      suggestions.push("Verify the WebID URL is correct");
      suggestions.push("Check if the WebID server is accessible");
      suggestions.push("Try a different WebID");
    } else if (error.includes("parse") || error.includes("format")) {
      suggestions.push("Ensure the WebID returns valid RDF data");
      suggestions.push(
        "Check if the WebID supports text/turtle or application/ld+json"
      );
      suggestions.push(
        "Try a different WebID that follows Solid specifications"
      );
    } else {
      suggestions.push("Check your internet connection");
      suggestions.push("Try again in a few moments");
      suggestions.push("Try a different WebID");
    }

    return suggestions;
  };

  return (
    <div className="glass-card rounded-2xl p-8 text-center space-y-6">
      {/* Error Icon */}
      <div className="flex justify-center">{getErrorIcon()}</div>

      {/* Error Title */}
      <div className="space-y-2">
        <h3 className="text-2xl font-bold text-white">{getErrorTitle()}</h3>
        <p className="text-white/80">{getErrorDescription()}</p>
      </div>

      {/* Error Details */}
      <div className="glass rounded-xl p-4">
        <p className="text-sm text-white/60 font-mono break-all">{error}</p>
      </div>

      {/* Suggestions */}
      <div className="text-left space-y-3">
        <h4 className="text-lg font-semibold text-white">Suggestions:</h4>
        <ul className="space-y-2">
          {getSuggestions().map((suggestion, index) => (
            <li
              key={index}
              className="flex items-start space-x-2 text-white/80"
            >
              <span className="text-white/40 mt-1">•</span>
              <span className="text-sm">{suggestion}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-3 pt-4">
        <Button onClick={onRetry} className="flex-1" size="lg">
          <RefreshCw className="w-4 h-4 mr-2" />
          Try Again
        </Button>

        <Button
          onClick={onChangeWebID}
          variant="outline"
          className="flex-1"
          size="lg"
        >
          <Edit className="w-4 h-4 mr-2" />
          Change WebID
        </Button>
      </div>
    </div>
  );
};

export default ErrorDisplay;
