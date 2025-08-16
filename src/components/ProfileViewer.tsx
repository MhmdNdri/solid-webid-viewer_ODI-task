import { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { useWebIDProfile } from "@/hooks/useWebIDProfile";
import { useProfileStore } from "@/store/profileStore";
import ComprehensiveProfileCard from "@/components/ComprehensiveProfileCard";
import LoadingSpinner from "@/components/LoadingSpinner";
import ErrorDisplay from "@/components/ErrorDisplay";
import WebIDInput from "@/components/WebIDInput";

const DEFAULT_WEBID = "https://timbl.solidcommunity.net/profile/card#me";

const ProfileViewer = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [currentWebID, setCurrentWebID] = useState<string | null>(null);

  const { setProfile, setLoading, setError, clearProfile } = useProfileStore();
  useEffect(() => {
    const webidParam = searchParams.get("webid");
    const webidToUse = webidParam || DEFAULT_WEBID;

    if (!webidParam) {
      navigate(`/?webid=${encodeURIComponent(DEFAULT_WEBID)}`, {
        replace: true,
      });
    }

    setCurrentWebID(webidToUse);
  }, [searchParams, navigate]);

  const {
    data: profile,
    isLoading,
    error,
    refetch,
  } = useWebIDProfile(currentWebID);
  useEffect(() => {
    if (profile) {
      setProfile(profile);
    } else if (error) {
      setError(error.message);
    }
    setLoading(isLoading);
  }, [profile, error, isLoading, setProfile, setError, setLoading]);

  const handleWebIDChange = (newWebID: string) => {
    clearProfile();
    navigate(`/?webid=${encodeURIComponent(newWebID)}`);
  };

  const handleRetry = () => {
    refetch();
  };

  const handleChangeWebID = () => {
    clearProfile();
    navigate(`/?webid=${encodeURIComponent(DEFAULT_WEBID)}`);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <LoadingSpinner />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <ErrorDisplay
            error={error.message}
            onRetry={handleRetry}
            onChangeWebID={handleChangeWebID}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="text-center space-y-4 fade-in">
          <h1 className="text-4xl md:text-6xl font-bold text-white">
            Solid WebID
          </h1>
          <p className="text-xl text-white/80">Profile Viewer</p>
          <div className="w-24 h-1 bg-gradient-to-r from-white/20 to-white/60 mx-auto rounded-full"></div>
        </div>

        <div className="slide-up">
          <WebIDInput
            currentWebID={currentWebID || ""}
            onWebIDChange={handleWebIDChange}
          />
        </div>

        {profile && (
          <div className="slide-up">
            <ComprehensiveProfileCard profile={profile} />
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfileViewer;
