import { describe, expect, it } from 'vitest';
import { allocateBudgets } from '@/lib/budget';

describe('allocateBudgets', () => {
  it('allocates clean percentages without leftover', () => {
    const result = allocateBudgets(10_000, [
      { id: 'a', share: 0.4 },
      { id: 'b', share: 0.2 },
      { id: 'c', share: 0.4 },
    ]);

    expect(result).toEqual({
      ok: true,
      value: [
        { id: 'a', amountNok: 4_000 },
        { id: 'b', amountNok: 2_000 },
        { id: 'c', amountNok: 4_000 },
      ],
    });
  });

  it('distributes remainder so integer amounts sum to the total', () => {
    const result = allocateBudgets(100, [
      { id: 'a', share: 1 / 3 },
      { id: 'b', share: 1 / 3 },
      { id: 'c', share: 1 / 3 },
    ]);

    expect(result.ok).toBe(true);
    if (!result.ok) {
      return;
    }

    expect(result.value.map((row) => row.id)).toEqual(['a', 'b', 'c']);
    expect(result.value.every((row) => Number.isInteger(row.amountNok))).toBe(
      true
    );
    expect(result.value.reduce((sum, row) => sum + row.amountNok, 0)).toBe(100);
    expect(result.value.every((row) => row.amountNok === 33 || row.amountNok === 34)).toBe(
      true
    );
  });

  it('handles a zero budget', () => {
    const result = allocateBudgets(0, [
      { id: 'a', share: 0.5 },
      { id: 'b', share: 0.5 },
    ]);

    expect(result).toEqual({
      ok: true,
      value: [
        { id: 'a', amountNok: 0 },
        { id: 'b', amountNok: 0 },
      ],
    });
  });

  it('rejects shares that do not sum to 1', () => {
    const result = allocateBudgets(1_000, [
      { id: 'a', share: 0.5 },
      { id: 'b', share: 0.2 },
    ]);

    expect(result.ok).toBe(false);
  });

  it('rejects empty slots, negative totals, and non-positive shares', () => {
    expect(allocateBudgets(100, []).ok).toBe(false);
    expect(allocateBudgets(-1, [{ id: 'a', share: 1 }]).ok).toBe(false);
    expect(allocateBudgets(100, [{ id: 'a', share: 0 }]).ok).toBe(false);
    expect(allocateBudgets(100, [{ id: 'a', share: 1.2 }]).ok).toBe(false);
  });
});
