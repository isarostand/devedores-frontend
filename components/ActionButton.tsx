import { LinearGradient } from 'expo-linear-gradient';
import { Text, TouchableOpacity } from 'react-native';

interface ActionButtonProps {
    onPress?: () => void;
    title: string;
}

export function ActionButton({ onPress, title }: ActionButtonProps) {
    return (
        <TouchableOpacity
            className="mx-6 mb-8 rounded-2xl overflow-hidden shadow-2xl"
            activeOpacity={0.8}
            onPress={onPress}
        >
            <LinearGradient
                colors={['#c41e1e', '#8d0202']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                className="py-[18px] px-8 items-center justify-center"
            >
                <Text className="text-lg font-bold text-white tracking-wide">
                    {title}
                </Text>
            </LinearGradient>
        </TouchableOpacity>
    );
}
