import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useFinance } from './FinanceContext';

type CostItem = {
  id: string;
  label: string;
  valueBRL: number;
  custom?: boolean;
};

const INITIAL_COSTS: CostItem[] = [
  { id: '1', label: 'Agência + Seguro', valueBRL: 17000 },
  { id: '2', label: 'Passagem', valueBRL: 5000 },
  { id: '3', label: 'Taxas de Visto + Passaporte', valueBRL: 2100 },
  { id: '4', label: 'Mercado (3 meses)', valueBRL: 3900 },
  { id: '5', label: 'Housing (10 semanas)', valueBRL: 5200 },
  { id: '6', label: 'Internet', valueBRL: 250 },
];

function formatBRL(value: number) {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}

function formatUSD(value: number) {
  return value.toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
  });
}

export default function CustosScreen() {
  const [costs, setCosts] = useState<CostItem[]>(INITIAL_COSTS);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingText, setEditingText] = useState('');
  const [dollarRate, setDollarRate] = useState<number | null>(null);
  const [loadingRate, setLoadingRate] = useState(true);
  const [rateError, setRateError] = useState(false);
  


  // Campos do formulário de novo item
  const [showAddForm, setShowAddForm] = useState(false);
  const [newLabel, setNewLabel] = useState('');
  const [newValue, setNewValue] = useState('');
  useEffect(() => {
    fetchDollarRate();
  }, []);

  async function fetchDollarRate() {
    setLoadingRate(true);
    setRateError(false);
    try {
      const response = await fetch(
        'https://economia.awesomeapi.com.br/json/last/USD-BRL'
      );
      const data = await response.json();
      const rate = parseFloat(data.USDBRL.bid);
      setDollarRate(rate);
    } catch {
      setRateError(true);
      setDollarRate(5.4); // valor de fallback, caso a API falhe
    } finally {
      setLoadingRate(false);
    }
  }

  function startEditing(item: CostItem) {
    setEditingId(item.id);
    setEditingText(String(item.valueBRL));
  }

  function confirmEditing(id: string) {
    const parsed = parseFloat(editingText.replace(',', '.'));
    if (!isNaN(parsed) && parsed >= 0) {
      setCosts((prev) =>
        prev.map((item) =>
          item.id === id ? { ...item, valueBRL: parsed } : item
        )
      );
    }
    setEditingId(null);
    setEditingText('');
  }

  function addNewItem() {
    const parsedValue = parseFloat(newValue.replace(',', '.'));
    if (!newLabel.trim() || isNaN(parsedValue) || parsedValue < 0) {
      return;
    }
    const newItem: CostItem = {
      id: Date.now().toString(),
      label: newLabel.trim(),
      valueBRL: parsedValue,
      custom: true,
    };
    setCosts((prev) => [...prev, newItem]);
    setNewLabel('');
    setNewValue('');
    setShowAddForm(false);
  }

  function removeItem(id: string) {
    setCosts((prev) => prev.filter((item) => item.id !== id));
  }

  const totalBRL = costs.reduce((sum, item) => sum + item.valueBRL, 0);
  const totalUSD = dollarRate ? totalBRL / dollarRate : 0;
  const { setTotalCustosBRL } = useFinance();
  useEffect(() => {
  setTotalCustosBRL(totalBRL);
  }, [totalBRL]);

  return (
    <ThemedView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={true}
      >
        <ThemedText type="title" style={styles.title}>
          Custos Estimados
        </ThemedText>

        <ThemedText style={styles.subtitle}>
          ✏️ Toque em qualquer valor em Reais para editar. Você também pode
          adicionar seus próprios gastos na lista.
        </ThemedText>

        <View style={styles.rateBox}>
          {loadingRate ? (
            <ActivityIndicator size="small" />
          ) : (
            <ThemedText style={styles.rateText}>
              💵 Dólar hoje: {dollarRate ? formatBRL(dollarRate) : '—'}
              {rateError && ' (valor aproximado, sem conexão)'}
            </ThemedText>
          )}
        </View>

        {/* Cabeçalho da tabela */}
        <View style={styles.row}>
          <ThemedText style={[styles.cell, styles.headerCell, styles.labelCell]}>
            Item
          </ThemedText>
          <ThemedText style={[styles.cell, styles.headerCell]}>USD</ThemedText>
          <ThemedText style={[styles.cell, styles.headerCell]}>BRL</ThemedText>
          <View style={styles.deleteColumnHeader} />
        </View>

        {costs.map((item) => {
          const valueUSD = dollarRate ? item.valueBRL / dollarRate : 0;
          const isEditing = editingId === item.id;

          return (
            <View key={item.id} style={styles.row}>
              <ThemedText style={[styles.cell, styles.labelCell]}>
                {item.label}
              </ThemedText>

              <ThemedText style={styles.cell}>
                {dollarRate ? formatUSD(valueUSD) : '—'}
              </ThemedText>

              {isEditing ? (
                <TextInput
                  style={[styles.cell, styles.input]}
                  value={editingText}
                  onChangeText={setEditingText}
                  keyboardType="numeric"
                  autoFocus
                  onBlur={() => confirmEditing(item.id)}
                  onSubmitEditing={() => confirmEditing(item.id)}
                />
              ) : (
                <TouchableOpacity
                  style={[styles.cell, styles.editableCellBox]}
                  onPress={() => startEditing(item)}
                >
                  <ThemedText style={styles.editableCellText}>
                    {formatBRL(item.valueBRL)}
                  </ThemedText>
                  <ThemedText style={styles.pencilIcon}>✏️</ThemedText>
                </TouchableOpacity>
              )}

              {item.custom ? (
                <TouchableOpacity
                  style={styles.deleteButton}
                  onPress={() => removeItem(item.id)}
                >
                  <ThemedText style={styles.deleteButtonText}>✕</ThemedText>
                </TouchableOpacity>
              ) : (
                <View style={styles.deleteColumnHeader} />
              )}
            </View>
          );
        })}

        {/* Formulário para adicionar novo item */}
        {showAddForm ? (
          <View style={styles.addForm}>
            <TextInput
              style={styles.addInput}
              placeholder="Nome do gasto (ex: Roupas)"
              placeholderTextColor="#888"
              value={newLabel}
              onChangeText={setNewLabel}
            />
            <TextInput
              style={styles.addInput}
              placeholder="Valor em R$"
              placeholderTextColor="#888"
              value={newValue}
              onChangeText={setNewValue}
              keyboardType="numeric"
            />
            <View style={styles.addFormButtons}>
              <TouchableOpacity
                style={[styles.addFormButton, styles.confirmButton]}
                onPress={addNewItem}
              >
                <ThemedText style={styles.addFormButtonText}>
                  Adicionar
                </ThemedText>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.addFormButton, styles.cancelButton]}
                onPress={() => {
                  setShowAddForm(false);
                  setNewLabel('');
                  setNewValue('');
                }}
              >
                <ThemedText style={styles.addFormButtonText}>
                  Cancelar
                </ThemedText>
              </TouchableOpacity>
            </View>
          </View>
        ) : (
          <TouchableOpacity
            style={styles.addItemButton}
            onPress={() => setShowAddForm(true)}
          >
            <ThemedText style={styles.addItemButtonText}>
              + Adicionar novo gasto
            </ThemedText>
          </TouchableOpacity>
        )}

        {/* Linha de total */}
        <View style={[styles.row, styles.totalRow]}>
          <ThemedText style={[styles.cell, styles.labelCell, styles.totalText]}>
            Total
          </ThemedText>
          <ThemedText style={[styles.cell, styles.totalText]}>
            {dollarRate ? formatUSD(totalUSD) : '—'}
          </ThemedText>
          <ThemedText style={[styles.cell, styles.totalText]}>
            {formatBRL(totalBRL)}
          </ThemedText>
          <View style={styles.deleteColumnHeader} />
        </View>

        {rateError && (
          <ThemedText style={styles.retryText} onPress={fetchDollarRate}>
            Não foi possível buscar a cotação. Toque para tentar novamente.
          </ThemedText>
        )}
        
        {(() => {
          const { totalCustosBRL, totalGanhosBRL } = useFinance();
          const saldo = totalGanhosBRL - totalCustosBRL;
          const isLucro = saldo >= 0;

          return (
            <View style={[styles.row, styles.saldoRow]}>
              <ThemedText style={[styles.cell, styles.labelCell, styles.totalText]}>
                Saldo (Ganhos - Custos)
              </ThemedText>
              <ThemedText
                style={[
                  styles.cell,
                  styles.totalText,
                  { color: isLucro ? '#2ECC71' : '#E74C3C' },
                ]}
              >
                {formatBRL(saldo)}
              </ThemedText>
            </View>
          );
        })()}
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  saldoRow: {
  marginTop: 8,
  borderTopWidth: 1,
  borderBottomWidth: 0,
  borderColor: '#888',
  paddingTop: 12,
  },
  scrollContent: {
    padding: 20,
    paddingTop: 60,
    paddingBottom: 40,
  },
  title: {
    marginTop: 10,
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    marginBottom: 16,
    opacity: 0.7,
    lineHeight: 20,
  },
  rateBox: {
    marginBottom: 16,
    padding: 10,
    borderRadius: 10,
    backgroundColor: 'rgba(74, 144, 217, 0.12)',
    alignItems: 'center',
  },
  rateText: {
    fontWeight: '600',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderColor: '#ccc',
    paddingVertical: 10,
  },
  cell: {
    flex: 1,
    textAlign: 'center',
    fontSize: 14,
  },
  labelCell: {
    flex: 1.6,
    textAlign: 'left',
    fontSize: 14,
  },
  headerCell: {
    fontWeight: '700',
    opacity: 0.6,
    fontSize: 13,
  },
  editableCellBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    borderWidth: 1,
    borderColor: 'rgba(74, 144, 217, 0.5)',
    borderRadius: 8,
    backgroundColor: 'rgba(74, 144, 217, 0.08)',
    paddingVertical: 6,
    paddingHorizontal: 4,
  },
  editableCellText: {
    color: '#4A90D9',
    fontSize: 13,
    fontWeight: '600',
  },
  pencilIcon: {
    fontSize: 11,
  },
  input: {
    borderBottomWidth: 1,
    borderColor: '#4A90D9',
    paddingVertical: 2,
    textAlign: 'center',
    color: '#fff',
  },
  deleteColumnHeader: {
    width: 22,
  },
  deleteButton: {
    width: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  deleteButtonText: {
    color: '#D9534F',
    fontSize: 14,
    fontWeight: '700',
  },
  addItemButton: {
    marginTop: 14,
    paddingVertical: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#4A90D9',
    alignItems: 'center',
  },
  addItemButtonText: {
    color: '#4A90D9',
    fontWeight: '600',
  },
  addForm: {
    marginTop: 14,
    padding: 14,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#4A90D9',
    gap: 10,
  },
  addInput: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 8,
    fontSize: 14,
    color: '#fff',
  },
  addFormButtons: {
    flexDirection: 'row',
    gap: 10,
  },
  addFormButton: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  confirmButton: {
    backgroundColor: '#4A90D9',
  },
  cancelButton: {
    backgroundColor: '#999',
  },
  addFormButtonText: {
    color: '#fff',
    fontWeight: '600',
  },
  totalRow: {
    marginTop: 8,
    borderTopWidth: 1,
    borderBottomWidth: 0,
    borderColor: '#888',
    paddingTop: 12,
  },
  totalText: {
    fontWeight: '700',
    fontSize: 15,
  },
  retryText: {
    marginTop: 12,
    textAlign: 'center',
    color: '#4A90D9',
    textDecorationLine: 'underline',
  },
});
