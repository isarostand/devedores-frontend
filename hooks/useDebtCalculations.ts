import type { DebtCalculation, DebtData } from '@/types/debt.types';
import { useMemo } from 'react';

export function useDebtCalculations(data: DebtData): DebtCalculation {
    return useMemo(() => {
        const netBalance = data.fabricioDebt - data.isabelliDebt;
        const whoOwes = netBalance > 0 ? 'Fabricio' : 'Isabelli';
        const netAmount = Math.abs(netBalance);

        return {
            netBalance,
            whoOwes,
            netAmount,
        };
    }, [data.fabricioDebt, data.isabelliDebt]);
}
