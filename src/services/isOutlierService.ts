import { MeasurementDAO } from "@models/dao/MeasurementDAO";
import { Stats as StatsDTO } from "@models/dto/Stats";

export function isOutlier(
  value: number,
  stats: StatsDTO
): boolean {
    if (value === undefined || value === null) {
        return false;
    }
  const { upperThreshold, lowerThreshold } = stats;

  return value > upperThreshold || value < lowerThreshold;
}