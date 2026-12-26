import axios from "axios";
import { v4 as uuid } from "uuid";
import { env } from "../config/env.js";
import type { PredictionItem, RoomSnapshot } from "../types/system.js";

function heuristicPredictions(rooms: RoomSnapshot[]): PredictionItem[] {
  return [...rooms]
    .sort((left, right) => right.motionScore + right.occupancy - (left.motionScore + left.occupancy))
    .slice(0, 3)
    .map((room, index) => ({
      id: uuid(),
      roomName: room.name,
      title:
        index === 0
          ? "Elevated intrusion probability"
          : index === 1
            ? "Occupancy crest expected"
            : "Signal instability likely",
      horizon: index === 0 ? "Next 15 minutes" : index === 1 ? "Next 30 minutes" : "Next 20 minutes",
      probability: Number(Math.min(0.93, 0.45 + room.motionScore / 120 + room.occupancy / 100).toFixed(2)),
      recommendedAction:
        room.motionScore > 70
          ? "Escalate operator review and verify camera context."
          : "Monitor room status and prepare response staff."
    }));
}

export async function generatePredictions(rooms: RoomSnapshot[]): Promise<PredictionItem[]> {
  try {
    const responses = await Promise.all(
      rooms.slice(0, 3).map(async (room) => {
        const response = await axios.post(
          `${env.aiServiceUrl}/predict/forecast`,
          {
            room_name: room.name,
            motion_score: room.motionScore,
            occupancy: room.occupancy,
            signal_strength: room.signalStrength
          },
          {
            timeout: 1200
          }
        );

        const payload = response.data as {
          label: string;
          probability: number;
          horizon: string;
          recommended_action: string;
        };

        return {
          id: uuid(),
          roomName: room.name,
          title: payload.label,
          horizon: payload.horizon,
          probability: payload.probability,
          recommendedAction: payload.recommended_action
        } satisfies PredictionItem;
      })
    );

    return responses;
  } catch {
    return heuristicPredictions(rooms);
  }
}

