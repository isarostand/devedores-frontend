import { LinearGradient } from 'expo-linear-gradient';
import { Text, View } from 'react-native';
import { Avatar } from './Avatar';

interface DebtCardProps {
    name: 'Fabricio' | 'Isabelli';
    debt: number;
    initial: string;
}

export function DebtCard({ name, debt, initial }: DebtCardProps) {
    const gradientColors: [string, string] = name === 'Fabricio'
        ? ['rgba(255, 100, 100, 0.2)', 'rgba(200, 50, 50, 0.1)']
        : ['rgba(255, 150, 150, 0.2)', 'rgba(220, 100, 100, 0.1)'];

    const avatarVariant = name === 'Fabricio' ? 'primary' : 'secondary';

    return (
        <View className="flex-1 rounded-[20px] overflow-hidden shadow-lg">
            <LinearGradient
                colors={gradientColors}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                className="p-5 rounded-[20px] border border-white/10 items-center min-h-[200px] justify-between"
            >
                <Avatar initial={initial} variant={avatarVariant} />

                <Text className="text-lg font-semibold text-white mb-4">
                    {name}
                </Text>

                <View className="items-center">
                    <Text className="text-xs text-white/60 mb-1 uppercase tracking-wider">
                        Deve
                    </Text>
                    <Text className="text-2xl font-bold text-white m-2 tracking-tight">
                        R$ {debt.toFixed(2)}
                    </Text>
                </View>
            </LinearGradient>
        </View>
    );
}