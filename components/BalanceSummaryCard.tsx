import { LinearGradient } from 'expo-linear-gradient';
import { Text, View } from 'react-native';

interface BalanceSummaryCardProps {
    netAmount: number;
    whoOwes: 'Fabricio' | 'Isabelli';
}

export function BalanceSummaryCard({ netAmount, whoOwes }: BalanceSummaryCardProps) {
    const owesTo = whoOwes === 'Fabricio' ? 'Isabelli' : 'Fabricio';

    return (
        <View className="mx-6 mb-6 rounded-3xl overflow-hidden shadow-2xl">
            <LinearGradient
                colors={['rgba(255, 255, 255, 0.15)', 'rgba(255, 255, 255, 0.05)']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                className="p-7 rounded-3xl border border-white/10 items-center"
            >
                <Text className="text-sm text-white/70 m-2 font-medium uppercase tracking-widest text-center">
                    Saldo Líquido
                </Text>
                <Text className="text-5xl font-extrabold text-white m-2 tracking-tighter text-center">
                    R$ {netAmount.toFixed(2)}
                </Text>
                <Text className="text-base text-white/80 m-2 font-medium text-center">
                    {whoOwes} deve para {owesTo}
                </Text>
            </LinearGradient>
        </View>
    );
}
