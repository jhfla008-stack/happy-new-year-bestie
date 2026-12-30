import { useEffect, useState } from "react";

/**
 * Returns true only while the visitor's local calendar date is January 1.
 * Fireworks are gated on this value; everything else runs all year.
 */
export function isJanuaryFirst(): boolean {
  const today = new Date();

  return today.getMonth() === 0 && today.getDate() === 1;
}

export function useNewYearDate(): boolean {
  const [isNewYear, setIsNewYear] = useState<boolean>(() => isJanuaryFirst());

  useEffect(() => {
    // Re-check periodically so the celebration turns on by itself at midnight.
    const intervalId = window.setInterval(() => {
      setIsNewYear(isJanuaryFirst());
    }, 30_000);

    return () => window.clearInterval(intervalId);
  }, []);

  return isNewYear;
}
