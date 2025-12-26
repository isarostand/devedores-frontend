export interface DebtData {
    fabricioDebt: number;
    isabelliDebt: number;
}

export interface DebtCalculation {
    netBalance: number;
    whoOwes: 'Fabricio' | 'Isabelli';
    netAmount: number;
}

export interface Person {
    name: 'Fabricio' | 'Isabelli';
    debt: number;
    initial: string;
}