import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';

import Home from '@/app/page';
import { formatPrice, getSetupSummary } from '@/lib/pricing';
import { initialState } from '@/lib/useWorkspace';

describe('Rent flow', () => {
  it('shows the bar total in the summary dialog and closes on Escape', async () => {
    const user = userEvent.setup();
    // Both places must show what the shared pricing helper computes.
    const expectedTotal = formatPrice(getSetupSummary(initialState).total);

    render(<Home />);

    // Before opening, the only place showing the total is the RentBar.
    expect(screen.getByText(expectedTotal)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Rent Your Setup' }));

    const dialog = screen.getByRole('dialog', { name: 'Your setup' });
    expect(within(dialog).getByText(expectedTotal)).toBeInTheDocument();

    await user.keyboard('{Escape}');

    await waitFor(() =>
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument(),
    );
  });
});
