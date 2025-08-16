import { useQuery } from "@tanstack/react-query";
import { comprehensiveWebidParser } from "@/lib/comprehensive-webid-parser";
import { ProfileData } from "@/store/profileStore";

export const useWebIDProfile = (webid: string | null) => {
  return useQuery<ProfileData, Error, ProfileData>({
    queryKey: ["webid-profile", webid],
    queryFn: async () => {
      if (!webid) {
        throw new Error("WebID is required");
      }
      return await comprehensiveWebidParser.fetchWebIDProfile(webid);
    },
    enabled: !!webid,
    staleTime: 10 * 60 * 1000, // 10 minutes
    gcTime: 30 * 60 * 1000, // 30 minutes (renamed from cacheTime in v5)
    retry: (failureCount, error) => {
      // Don't retry on 404 or parsing errors
      if (error.message.includes("404") || error.message.includes("parse")) {
        return false;
      }
      return failureCount < 3;
    },
    retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
  });
};
