import { Tabs } from 'expo-router';
import { Text } from 'react-native';
import { FinanceProvider } from './FinanceContext';

export default function WTLayout() {
  return (
    <FinanceProvider>
        <Tabs screenOptions={{ headerShown: false }}>
        <Tabs.Screen
          name="index"
          options={{
            title: 'Passo a Passo',
            tabBarIcon: () => <Text style={{ fontSize: 20 }}>🗺️</Text>,
          }}
        />
        <Tabs.Screen
          name="custos"
          options={{
            title: 'Custos',
            tabBarIcon: () => <Text style={{ fontSize: 20 }}>💰</Text>,
          }}
        />
              <Tabs.Screen
          name="ganhos"
          options={{
            title: 'Ganhos',
            tabBarIcon: () => <Text style={{ fontSize: 20 }}>💲​</Text>,
          }}
        />
        <Tabs.Screen
          name="comunidade"
          options={{
            title: 'Comunidade',
            tabBarIcon: () => <Text style={{ fontSize: 20 }}>💬</Text>,
          }}
        />
        <Tabs.Screen
          name="instrucoes"
          options={{
            title: 'Instruções',
            tabBarIcon: () => <Text style={{ fontSize: 20 }}>📋</Text>,
          }}
        />
      </Tabs>
    </FinanceProvider>
  );
}