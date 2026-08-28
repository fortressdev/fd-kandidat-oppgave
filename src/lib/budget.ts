import type { Result } from '@/types';

export type BudgetSlotInput = {
  id: string;
  share: number;
};

export type BudgetAllocation = {
  id: string;
  amountNok: number;
};

/**
 * Split an integer budget across slots according to their shares.
 *
 * Rules:
 * - `totalBudgetNok` must be a non-negative integer.
 * - There must be at least one slot.
 * - Every `share` must be a finite number greater than 0.
 * - Shares must sum to 1, within ±0.01.
 * - Returned amounts are integers (whole kroner).
 * - Returned amounts must sum *exactly* to `totalBudgetNok`.
 *   Do not leave leftover kroner on the table, and do not over-allocate.
 * - Preserve input order.
 *
 * Rounding: naive `Math.round(share * total)` will fail for some inputs
 * (e.g. 100 kr split three ways). Use a method that distributes the
 * remainder fairly — largest remainder is one valid approach.
 */
export function allocateBudgets(
  totalBudgetNok: number,
  slots: BudgetSlotInput[]
): Result<BudgetAllocation[]> {
  if (slots.length === 0) {
    return { ok: false, error: 'At least one slot is required' };
  }
  if (totalBudgetNok < 0) {
    return { ok: false, error: 'Total budget cannot be negative' };
  }
  for (const slot of slots) {
    if (!Number.isFinite(slot.share) || slot.share <= 0) {
      return { ok: false, error: `Invalid share for slot ${slot.id}` };
    }
  }
  const shareSum = slots.reduce((sum, slot) => sum + slot.share, 0);
  if (Math.abs(shareSum - 1) > 0.01) {
    return { ok: false, error: 'Shares must sum to 1' };
  }

  // Largest remainder method: floor each ideal share, then distribute
  // the leftover kroner one at a time to the slots with the biggest
  // fractional remainder - this guarantees the sum matches exactly.
  const slotsWithRemainder = slots.map((slot) => {
    const ideal = slot.share * totalBudgetNok;
    const floored = Math.floor(ideal);
    const remainder = ideal - floored;
    return { id: slot.id, floored, remainder };
  });

  const totalFloored = slotsWithRemainder.reduce((sum, item) => sum + item.floored, 0);
  const leftover = totalBudgetNok - totalFloored;

  // Sort a copy (not the original) so the final result preserves input order
  const sortedByRemainder = [...slotsWithRemainder].sort((a, b) => b.remainder - a.remainder);
  const slotsGettingBonus = sortedByRemainder.slice(0, leftover);
  const bonusIds = new Set(slotsGettingBonus.map((item) => item.id));

  const result = slotsWithRemainder.map((item) => ({
    id: item.id,
    amountNok: item.floored + (bonusIds.has(item.id) ? 1 : 0),
  }));

  return { ok: true, value: result };
}