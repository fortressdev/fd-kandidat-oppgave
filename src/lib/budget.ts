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
  _totalBudgetNok: number,
  _slots: BudgetSlotInput[]
): Result<BudgetAllocation[]> {
  return { ok: false, error: 'Not implemented' };
}
