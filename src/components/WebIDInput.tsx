import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Search, Globe, RotateCcw } from "lucide-react";

interface WebIDInputProps {
  currentWebID: string;
  onWebIDChange: (webid: string) => void;
}

const EXAMPLE_WEBIDS = [
  {
    url: "https://timbl.solidcommunity.net/profile/card#me",
    label: "Tim Berners-Lee (SolidCommunity)",
    description: "Creator of the World Wide Web",
  },
  {
    url: "https://id.inrupt.com/timbl",
    label: "Tim Berners-Lee (Inrupt)",
    description: "Alternative WebID format",
  },
  {
    url: "https://csarven.ca/#i",
    label: "Sarven Capadisli",
    description: "Solid Protocol specification editor",
  },
  {
    url: "https://ruben.verborgh.org/profile/#me",
    label: "Ruben Verborgh",
    description: "Linked Data researcher",
  },
  {
    url: "https://melvincarvalho.com/#me",
    label: "Melvin Carvalho",
    description: "Solid community contributor",
  },
];

const WebIDInput = ({ currentWebID, onWebIDChange }: WebIDInputProps) => {
  const [inputValue, setInputValue] = useState(currentWebID);
  const [isExpanded, setIsExpanded] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim() && inputValue !== currentWebID) {
      onWebIDChange(inputValue.trim());
    }
  };

  const handleExampleClick = (webid: string) => {
    setInputValue(webid);
    onWebIDChange(webid);
    setIsExpanded(false);
  };

  const resetToDefault = () => {
    const defaultWebID = "https://timbl.solidcommunity.net/profile/card#me";
    setInputValue(defaultWebID);
    onWebIDChange(defaultWebID);
  };

  return (
    <div className="w-full max-w-2xl mx-auto space-y-4">
      {/* Main Input */}
      <div className="glass-card rounded-2xl p-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex items-center space-x-2 mb-4">
            <Globe className="w-5 h-5 text-white/80" />
            <h3 className="text-lg font-semibold text-white">Enter WebID</h3>
          </div>

          <div className="flex space-x-3">
            <div className="flex-1 relative">
              <input
                type="url"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="https://example.com/profile#me"
                className="w-full px-4 py-3 rounded-xl glass text-white placeholder-white/50 border-white/20 focus:border-white/40 focus:ring-2 focus:ring-white/20 focus:outline-none transition-all"
                required
              />
            </div>

            <Button
              type="submit"
              size="lg"
              className="px-6"
              disabled={!inputValue.trim() || inputValue === currentWebID}
            >
              <Search className="w-4 h-4 mr-2" />
              Load
            </Button>
          </div>
        </form>

        {/* Action Buttons */}
        <div className="flex items-center justify-between mt-4 pt-4 border-t border-white/10">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-white/80 hover:text-white"
          >
            {isExpanded ? "Hide" : "Show"} Examples
          </Button>

          <Button
            variant="ghost"
            size="sm"
            onClick={resetToDefault}
            className="text-white/80 hover:text-white"
          >
            <RotateCcw className="w-4 h-4 mr-2" />
            Reset to Default
          </Button>
        </div>
      </div>

      {/* Example WebIDs */}
      {isExpanded && (
        <div className="glass-card rounded-2xl p-6 space-y-4 fade-in">
          <h4 className="text-lg font-semibold text-white mb-4">
            Example WebIDs
          </h4>

          <div className="space-y-3">
            {EXAMPLE_WEBIDS.map((example, index) => (
              <div
                key={index}
                className="group glass rounded-xl p-4 hover:bg-white/10 transition-all duration-300 cursor-pointer"
                onClick={() => handleExampleClick(example.url)}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <h5 className="font-medium text-white group-hover:text-white/90 transition-colors">
                      {example.label}
                    </h5>
                    <p className="text-sm text-white/60 mt-1">
                      {example.description}
                    </p>
                    <p className="text-xs text-white/40 mt-2 font-mono break-all">
                      {example.url}
                    </p>
                  </div>

                  <Button
                    variant="ghost"
                    size="sm"
                    className="opacity-0 group-hover:opacity-100 transition-opacity ml-4"
                  >
                    Load
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default WebIDInput;
