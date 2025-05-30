import { computeMeasurementsStats, isOutlier } from "@services/statsService";
import { MeasurementDAO } from "@dao/MeasurementDAO";
import {Stats as StatsDTO} from "@dto/Stats"

describe("computeMeasurementsStats", () => {
  const createMeasurement = (value: number, date: string): MeasurementDAO => {
    const m = new MeasurementDAO();
    m.value = value;
    m.createdAt = new Date(date);
    return m;
  };

  it("should compute correct stats for given measurements", () => {
    const measurements = [
      createMeasurement(10, "2025-01-01T10:00:00Z"),
      createMeasurement(20, "2025-01-01T11:00:00Z"),
      createMeasurement(30, "2025-01-01T12:00:00Z"),
    ];

    const stats = computeMeasurementsStats(measurements);

    expect(stats.mean).toBeCloseTo(20);
    expect(stats.variance).toBeCloseTo(66.666, 2);
    expect(stats.upperThreshold).toBeCloseTo(20 + 2 * Math.sqrt(66.666), 1);
    expect(stats.lowerThreshold).toBeCloseTo(20 - 2 * Math.sqrt(66.666), 1);
    expect(stats.startDate.toISOString()).toBe("2025-01-01T10:00:00.000Z");
    expect(stats.endDate.toISOString()).toBe("2025-01-01T12:00:00.000Z");
  });

  it("should include optional new value in stats", () => {
    const measurements = [
      createMeasurement(10, "2025-01-01T10:00:00Z"),
      createMeasurement(20, "2025-01-01T11:00:00Z"),
    ];

    const stats = computeMeasurementsStats(measurements, 40);

    expect(stats.mean).toBeCloseTo((10 + 20 + 40) / 3);
  });

  it("should return zero stats if no measurements are provided", () => {
    const stats = computeMeasurementsStats([]);

    expect(stats.mean).toBe(0);
    expect(stats.variance).toBe(0);
    expect(stats.upperThreshold).toBe(0);
    expect(stats.lowerThreshold).toBe(0);
    expect(stats.startDate).toBeUndefined();
    expect(stats.endDate).toBeUndefined();
  });

  it("should handle null or undefined additional value gracefully", () => {
    const measurements = [
      createMeasurement(15, "2025-01-01T10:00:00Z"),
    ];

    const statsWithNull = computeMeasurementsStats(measurements, null as any);
    const statsWithUndefined = computeMeasurementsStats(measurements, undefined);

    expect(statsWithNull.mean).toBe(15);
    expect(statsWithUndefined.mean).toBe(15);
  });

});

    describe("isOutlier", () => {
    const baseStats: StatsDTO = {
        mean: 10,
        variance: 25,
        upperThreshold: 20,
        lowerThreshold: 0,
        startDate: new Date(),
        endDate: new Date(),
    };

    it("should return false if value is within thresholds", () => {
        expect(isOutlier(10, baseStats)).toBe(false);
        expect(isOutlier(0.1, baseStats)).toBe(false);
        expect(isOutlier(19.9, baseStats)).toBe(false);
    });

    it("should return true if value is above upper threshold", () => {
    expect(isOutlier(25, baseStats)).toBe(true);
  });

  it("should return true if value is below lower threshold", () => {
    expect(isOutlier(-5, baseStats)).toBe(true);
  });

  it("should return false if value is null or undefined", () => {
    expect(isOutlier(null as any, baseStats)).toBe(false);
    expect(isOutlier(undefined as any, baseStats)).toBe(false);
  });
});