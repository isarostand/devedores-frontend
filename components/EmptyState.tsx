import { Text, View } from 'react-native';

interface EmptyStateProps {
    title: string;
    subtitle: string;
}

export function EmptyState({ title, subtitle }: EmptyStateProps) {
    return (
        <View className="bg-white/5 rounded-2xl p-8 items-center border border-white/10">
            <Text className="text-base text-white/70 mb-2 font-medium">
                {title}
            </Text>
            <Text className="text-sm text-white/50 text-center">
                {subtitle}
            </Text>
        </View>
    );
}
