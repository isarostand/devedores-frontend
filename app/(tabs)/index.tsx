import { ActionButton, BalanceSummaryCard, DebtCard, EmptyState } from "@/components";
import { useDebtCalculations } from "@/hooks/useDebtCalculations";
import type { DebtData } from "@/types/debt.types";
import { LinearGradient } from "expo-linear-gradient";
import { StatusBar } from "expo-status-bar";
import { ScrollView, Text, View } from "react-native";

export default function Index() {
  // Dados de exemplo - você pode substituir por dados reais depois
  const debtData: DebtData = {
    fabricioDebt: 250.50,
    isabelliDebt: 180.00,
  };

  const { netAmount, whoOwes } = useDebtCalculations(debtData);

  const handleNewTransaction = () => {
    // TODO: Implementar navegação para tela de nova transação
    console.log('Nova transação');
  };

  return (
    <View className="flex-1 bg-black">
      <StatusBar style="light" />
      <LinearGradient
        colors={['#1a0505', '#4a0e0e', '#7d1414', '#4a0e0e']}
        style={{flex: 1}}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <ScrollView
          className="flex-1"
          contentContainerStyle={{ paddingBottom: 40 }}
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <View className="pt-[60px] px-6 pb-[30px]">
            <Text className="text-[32px] font-bold text-white mb-2 tracking-tight">
              Controle de Dívidas
            </Text>
            <Text className="text-sm text-white/60 capitalize">
              {new Date().toLocaleDateString('pt-BR', {
                weekday: 'long',
                day: 'numeric',
                month: 'long'
              })}
            </Text>
          </View>

          {/* Balance Summary Card */}
          <BalanceSummaryCard
            netAmount={netAmount}
            whoOwes={whoOwes}
          />

          {/* Individual Debt Cards */}
          <View className="flex-row px-6 gap-4 mb-6">
            <DebtCard
              name="Fabricio"
              debt={debtData.fabricioDebt}
              initial="F"
            />
            <DebtCard
              name="Isabelli"
              debt={debtData.isabelliDebt}
              initial="I"
            />
          </View>

          {/* Action Button */}
          <ActionButton
            title="+ Nova Transação"
            onPress={handleNewTransaction}
          />

          {/* Recent Activity Section */}
          <View className="px-6">
            <Text className="text-xl font-bold text-white mb-4 tracking-tight">
              Atividade Recente
            </Text>
            <EmptyState
              title="Nenhuma transação ainda"
              subtitle="Adicione uma nova transação para começar"
            />
          </View>
        </ScrollView>
      </LinearGradient>
    </View>
  );
}