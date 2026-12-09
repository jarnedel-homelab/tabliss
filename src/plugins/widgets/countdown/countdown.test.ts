import { daysUntil, formatMessage } from "./countdown";

describe("countdown/daysUntil", () => {
  it("should count calendar days until the date", () => {
    expect(daysUntil("2027-02-25", new Date(2026, 11, 9, 8, 0))).toBe(78);
  });

  it("should not depend on the time of day", () => {
    expect(daysUntil("2027-02-25", new Date(2027, 1, 24, 0, 0))).toBe(1);
    expect(daysUntil("2027-02-25", new Date(2027, 1, 24, 23, 59))).toBe(1);
  });

  it("should be zero on the day and negative after it", () => {
    expect(daysUntil("2027-02-25", new Date(2027, 1, 25, 12, 0))).toBe(0);
    expect(daysUntil("2027-02-25", new Date(2027, 1, 27, 12, 0))).toBe(-2);
  });

  it("should return null for a missing or invalid date", () => {
    expect(daysUntil("", new Date())).toBeNull();
    expect(daysUntil("not a date", new Date())).toBeNull();
  });
});

describe("countdown/formatMessage", () => {
  it("should replace every {days} placeholder", () => {
    expect(formatMessage("Nog {days} dagen tot Thailand", 78)).toBe(
      "Nog 78 dagen tot Thailand",
    );
    expect(formatMessage("{days}, {days}", 3)).toBe("3, 3");
  });

  it("should leave text without a placeholder alone", () => {
    expect(formatMessage("Thailand!", 0)).toBe("Thailand!");
  });
});
