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

type ExtraIncome = {
  id: string;
  label: string;
  valueUSD: number;
  custom?: boolean;
};

const INITIAL_EXTRAS: ExtraIncome[] = [
  { id: '1', label: 'Doar Plasma', valueUSD: 500 },
  { id: '2', label: 'Second Job', valueUSD: 1320 },
  { id: '3', label: 'Abrir Contas $', valueUSD: 300 },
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

export default function GanhosScreen() {
  // Variáveis do cálculo de salário
  const [hoursPerWeek, setHoursPerWeek] = useState('40');
  const [ratePerHour, setRatePerHour] = useState('16');
  const [weeks, setWeeks] = useState('12');
  const [taxPercent, setTaxPercent] = useState('10');
  const { setTotalGanhosBRL } = useFinance();

  const [editingField, setEditingField] = useState<string | null>(null);

  // Ganhos extras
  const [extras, setExtras] = useState<ExtraIncome[]>(INITIAL_EXTRAS);
  const [editingExtraId, setEditingExtraId] = useState<string | null>(null);
  const [editingExtraText, setEditingExtraText] = useState('');

  const [showAddForm, setShowAddForm] = useState(false);
  const [newLabel, setNewLabel] = useState('');
  const [newValue, setNewValue] = useState('');

  // Cotação do dólar
  const [dollarRate, setDollarRate] = useState<number | null>(null);
  const [loadingRate, setLoadingRate] = useState(true);
  const [rateError, setRateError] = useState(false);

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

  function parseNumber(text: string) {
    const parsed = parseFloat(text.replace(',', '.'));
    return isNaN(parsed) ? 0 : parsed;
  }

  function confirmExtraEditing(id: string) {
    const parsed = parseFloat(editingExtraText.replace(',', '.'));
    if (!isNaN(parsed) && parsed >= 0) {
      setExtras((prev) =>
        prev.map((item) =>
          item.id === id ? { ...item, valueUSD: parsed } : item
        )
      );
    }
    setEditingExtraId(null);
    setEditingExtraText('');
  }

  function startExtraEditing(item: ExtraIncome) {
    setEditingExtraId(item.id);
    setEditingExtraText(String(item.valueUSD));
  }

  function addNewExtra() {
    const parsedValue = parseFloat(newValue.replace(',', '.'));
    if (!newLabel.trim() || isNaN(parsedValue) || parsedValue < 0) {
      return;
    }
    const newItem: ExtraIncome = {
      id: Date.now().toString(),
      label: newLabel.trim(),
      valueUSD: parsedValue,
      custom: true,
    };
    setExtras((prev) => [...prev, newItem]);
    setNewLabel('');
    setNewValue('');
    setShowAddForm(false);
  }

  function removeExtra(id: string) {
    setExtras((prev) => prev.filter((item) => item.id !== id));
  }

  // Cálculo do salário
  const hours = parseNumber(hoursPerWeek);
  const rate = parseNumber(ratePerHour);
  const weeksNum = parseNumber(weeks);
  const tax = parseNumber(taxPercent);

  const grossSalaryUSD = hours * rate * weeksNum;
  const netSalaryUSD = grossSalaryUSD * (1 - tax / 100);

  const extrasTotalUSD = extras.reduce((sum, item) => sum + item.valueUSD, 0);
  const totalUSD = netSalaryUSD + extrasTotalUSD;
  const totalBRL = dollarRate ? totalUSD * dollarRate : 0;

  useEffect(() => {
  setTotalGanhosBRL(totalBRL);
  }, [totalBRL]);

  return (
    <ThemedView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={true}
      >
        <ThemedText type="title" style={styles.title}>
          Ganhos Estimados
        </ThemedText>

        <ThemedText style={styles.subtitle}>
          ✏️ Toque em qualquer valor para editar. Os valores são convertidos
          automaticamente com o dólar do dia.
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

        {/* Bloco de cálculo do salário */}
        <ThemedText type="subtitle" style={styles.sectionTitle}>
          Cálculo do Salário
        </ThemedText>

        <SalaryInputRow
          label="Horas / Semana"
          value={hoursPerWeek}
          fieldKey="hours"
          editingField={editingField}
          setEditingField={setEditingField}
          onChange={setHoursPerWeek}
          suffix="h"
        />
        <SalaryInputRow
          label="$ / Hora"
          value={ratePerHour}
          fieldKey="rate"
          editingField={editingField}
          setEditingField={setEditingField}
          onChange={setRatePerHour}
          prefix="$"
        />
        <SalaryInputRow
          label="Semanas"
          value={weeks}
          fieldKey="weeks"
          editingField={editingField}
          setEditingField={setEditingField}
          onChange={setWeeks}
        />
        <SalaryInputRow
          label="Taxes"
          value={taxPercent}
          fieldKey="tax"
          editingField={editingField}
          setEditingField={setEditingField}
          onChange={setTaxPercent}
          suffix="%"
          negative
        />

        <View style={[styles.row, styles.subtotalRow]}>
          <ThemedText style={[styles.cell, styles.labelCell, styles.subtotalText]}>
            Salário Bruto
          </ThemedText>
          <ThemedText style={[styles.cell, styles.subtotalText]}>
            {formatUSD(grossSalaryUSD)}
          </ThemedText>
        </View>
        <View style={[styles.row, styles.subtotalRow]}>
          <ThemedText style={[styles.cell, styles.labelCell, styles.subtotalText]}>
            Salário Líquido
          </ThemedText>
          <ThemedText style={[styles.cell, styles.subtotalText]}>
            {formatUSD(netSalaryUSD)}
          </ThemedText>
        </View>

        {/* Bloco de ganhos extras */}
        <ThemedText type="subtitle" style={[styles.sectionTitle, styles.extraSectionTitle]}>
          Ganhos Extras
        </ThemedText>

        <View style={styles.row}>
          <ThemedText style={[styles.cell, styles.headerCell, styles.labelCell]}>
            Item
          </ThemedText>
          <ThemedText style={[styles.cell, styles.headerCell]}>USD</ThemedText>
          <View style={styles.deleteColumnHeader} />
        </View>

        {extras.map((item) => {
          const isEditing = editingExtraId === item.id;
          return (
            <View key={item.id} style={styles.row}>
              <ThemedText style={[styles.cell, styles.labelCell]}>
                {item.label}
              </ThemedText>

              {isEditing ? (
                <TextInput
                  style={[styles.cell, styles.input]}
                  value={editingExtraText}
                  onChangeText={setEditingExtraText}
                  keyboardType="numeric"
                  autoFocus
                  onBlur={() => confirmExtraEditing(item.id)}
                  onSubmitEditing={() => confirmExtraEditing(item.id)}
                />
              ) : (
                <TouchableOpacity
                  style={[styles.cell, styles.editableCellBox]}
                  onPress={() => startExtraEditing(item)}
                >
                  <ThemedText style={styles.editableCellText}>
                    {formatUSD(item.valueUSD)}
                  </ThemedText>
                  <ThemedText style={styles.pencilIcon}>✏️</ThemedText>
                </TouchableOpacity>
              )}

              {item.custom ? (
                <TouchableOpacity
                  style={styles.deleteButton}
                  onPress={() => removeExtra(item.id)}
                >
                  <ThemedText style={styles.deleteButtonText}>✕</ThemedText>
                </TouchableOpacity>
              ) : (
                <View style={styles.deleteColumnHeader} />
              )}
            </View>
          );
        })}

        {showAddForm ? (
          <View style={styles.addForm}>
            <TextInput
              style={styles.addInput}
              placeholder="Nome do ganho (ex: Freelance)"
              placeholderTextColor="#888"
              value={newLabel}
              onChangeText={setNewLabel}
            />
            <TextInput
              style={styles.addInput}
              placeholder="Valor em $"
              placeholderTextColor="#888"
              value={newValue}
              onChangeText={setNewValue}
              keyboardType="numeric"
            />
            <View style={styles.addFormButtons}>
              <TouchableOpacity
                style={[styles.addFormButton, styles.confirmButton]}
                onPress={addNewExtra}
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
              + Adicionar novo ganho
            </ThemedText>
          </TouchableOpacity>
        )}

        {/* Total geral */}
        <View style={[styles.row, styles.totalRow]}>
          <ThemedText style={[styles.cell, styles.labelCell, styles.totalText]}>
            Total
          </ThemedText>
          <ThemedText style={[styles.cell, styles.totalText]}>
            {formatUSD(totalUSD)}
          </ThemedText>
          <ThemedText style={[styles.cell, styles.totalText]}>
            {dollarRate ? formatBRL(totalBRL) : '—'}
          </ThemedText>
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

// Linha editável usada no bloco de cálculo do salário
type SalaryInputRowProps = {
  label: string;
  value: string;
  fieldKey: string;
  editingField: string | null;
  setEditingField: (key: string | null) => void;
  onChange: (text: string) => void;
  prefix?: string;
  suffix?: string;
  negative?: boolean;
};

function SalaryInputRow({
  label,
  value,
  fieldKey,
  editingField,
  setEditingField,
  onChange,
  prefix,
  suffix,
  negative,
}: SalaryInputRowProps) {
  const isEditing = editingField === fieldKey;

  return (
    <View style={styles.row}>
      <ThemedText style={[styles.cell, styles.labelCell]}>{label}</ThemedText>
      {isEditing ? (
        <TextInput
          style={[styles.cell, styles.input, styles.salaryInput]}
          value={value}
          onChangeText={onChange}
          keyboardType="numeric"
          autoFocus
          onBlur={() => setEditingField(null)}
          onSubmitEditing={() => setEditingField(null)}
        />
      ) : (
        <TouchableOpacity
          style={[styles.cell, styles.editableCellBox, styles.salaryEditableCell]}
          onPress={() => setEditingField(fieldKey)}
        >
          <ThemedText style={styles.editableCellText}>
            {negative ? '- ' : ''}
            {prefix || ''}
            {value}
            {suffix || ''}
          </ThemedText>
          <ThemedText style={styles.pencilIcon}>✏️</ThemedText>
        </TouchableOpacity>
      )}
    </View>
    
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
  sectionTitle: {
    marginTop: 8,
    marginBottom: 8,
  },
  extraSectionTitle: {
    marginTop: 24,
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
  salaryEditableCell: {
    flex: 1.4,
  },
  editableCellText: {
    color: '#fff',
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
  salaryInput: {
    flex: 1.4,
  },
  subtotalRow: {
    backgroundColor: 'rgba(74, 144, 217, 0.08)',
    borderBottomWidth: 0,
    marginTop: 2,
  },
  subtotalText: {
    fontWeight: '600',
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
