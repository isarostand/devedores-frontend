import { Text, View } from 'react-native';

interface AvatarProps {
    initial: string;
    variant?: 'primary' | 'secondary';
}

export function Avatar({ initial, variant = 'primary' }: AvatarProps) {
    const bgColor = variant === 'primary'
        ? 'bg-[rgba(193,30,30,0.9)]'
        : 'bg-[rgba(220,60,60,0.9)]';

    return (
        <View className={`w-[60px] h-[60px] rounded-full ${bgColor} items-center justify-center border-2 border-white/30`}>
            <Text className="text-[28px] font-bold text-white">
                {initial}
            </Text>
        </View>
    );
}
