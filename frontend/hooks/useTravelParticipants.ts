import { useCallback, useEffect, useState } from "react";
import { getTravelParticipants } from "@/services/api/travel";

type Participant = {
  id_client: number;
  username: string;
  background?: string;
};

type TravelState =
  | { status: "loading" }
  | { status: "error"; error: Error }
  | { status: "success"; data: Record<string, Participant> };

export function useTravelParticipants(travelId?: string, search = "") {
  const [state, setState] = useState<TravelState>({ status: "loading" });
  const [requestVersion, setRequestVersion] = useState(0);

  const retry = useCallback(() => {
    setState({ status: "loading" });
    setRequestVersion(version => version + 1);
  }, []);

  useEffect(() => {
    let ignore = false;

    async function loadParticipants() {
      /*
      if (!travelId) {
        setState({
          status: "error",
          error: new Error("A trip ID is required to load participants"),
        });
        return;
      }
      */

      setState({ status: "loading" });

      try {
        const results = await getTravelParticipants(travelId ?? "0", search);
        if (ignore) return;
        
        const data: Record<string, Participant> = {};
        for (const participant of results) {
          data[String(participant.id_user)] = {
            id_client: participant.id_user,
            username: participant.username,
            background: participant.image,
          };
        }

        setState({
          status: "success",
          data,
        });
      } catch (error) {
        if (ignore) return;

        setState({
          status: "error",
          error: error instanceof Error ? error : new Error("Failed to load participants"),
        });
      }
    }

    void loadParticipants();

    return () => {
      ignore = true;
    };
  }, [travelId, search, requestVersion]);

  return { state, retry };
}
