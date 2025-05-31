import { parseStringArrayParam, parseISODateParamToUTC } from "@utils";


describe("parseStringArrayParam", () => {
  it("should return undefined for undefined input", () => {
    expect(parseStringArrayParam(undefined)).toBeUndefined();
  });

  it("should return an empty array for empty string input", () => {
    expect(parseStringArrayParam("")).toEqual([]);
  });

  it("should return an array of trimmed strings for comma-separated input", () => {
    expect(parseStringArrayParam(" a, b , c ")).toEqual(["a", "b", "c"]);
  });

  it("should handle leading and trailing commas", () => {
    expect(parseStringArrayParam(", a, b, c, ")).toEqual(["a", "b", "c"]);
  });

  it("should handle multiple spaces between items", () => {
    expect(parseStringArrayParam([3+"a   ,   b,c", 4, {code: 2}])).toEqual(["3a", "b", "c"]);
  });

  it("should return an array with single item when input is a single string without commas", () => {
    expect(parseStringArrayParam("single")).toEqual(["single"]);
  });

  it("should return an empty array for an array with empty strings", () => {
    expect(parseStringArrayParam([""])).toEqual([]);
  });

  it("should return an array with trimmed strings from an array input", () => {
    expect(parseStringArrayParam([" a ", " b ", " c "] )).toEqual(["a", "b", "c"]);
  });
});

// test the utils function parseISODateParamToUTC in jest with full coverage

describe("parseISODateParamToUTC", () => {
  it("should return undefined for non-string input", () => {
    expect(parseISODateParamToUTC(123)).toBeUndefined();
    expect(parseISODateParamToUTC(null)).toBeUndefined();
    expect(parseISODateParamToUTC({})).toBeUndefined();
  });

  it("should return undefined for invalid date strings", () => {
    expect(parseISODateParamToUTC("invalid-date")).toBeUndefined();
  });

  it("should parse valid ISO date strings to UTC Date objects", () => {
    const date = parseISODateParamToUTC("2023-10-01T12:00:00Z");
    expect(date).toBeInstanceOf(Date);
    expect(date.toISOString()).toBe("2023-10-01T12:00:00.000Z");
  });

  it("should handle date strings with time zone offsets", () => {
    const date = parseISODateParamToUTC("2023-10-01T12:00:00+02:00");
    expect(date).toBeInstanceOf(Date);
    expect(date.toISOString()).toBe("2023-10-01T10:00:00.000Z");
  });

  it("should handle date strings without time zone information", () => {
    const date = parseISODateParamToUTC("2023-10-01");
    expect(date).toBeInstanceOf(Date);
  });
});