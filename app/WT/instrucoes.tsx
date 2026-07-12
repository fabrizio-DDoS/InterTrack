import { useState } from 'react';
import { ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

type Topic = {
  id: string;
  emoji: string;
  title: string;
  items: string[];
};

const TOPICS: Topic[] = [
  {
    id: 'requisitos',
    emoji: '📋',
    title: 'O que preciso pra fazer',
    items: [
      'Estar matriculado em graduação presencial e cursando regularmente.',
      'Ter entre 18 e 28 anos (idade média exigida pelas agências).',
      'Inglês intermediário ou avançado para passar nas entrevistas de nivelamento e com empregadores.',
      'Passaporte válido por pelo menos 6 meses após a data de retorno.',
      'Disponibilidade de recursos para custos iniciais (agência, passagem, seguro) antes de começar a trabalhar.',
      'Certidão de antecedentes criminais, se exigida pela agência ou consulado.',
    ],
  },
  {
    id: 'renda-extra',
    emoji: '💵',
    title: 'Renda extra lá',
    items: [
      'Second job: muitos participantes conseguem um segundo emprego em período parcial, geralmente em restaurantes ou lojas próximas.',
      'Doação de plasma: paga bem em algumas cidades americanas, mas exige triagem médica e não é permitido em todos os estados.',
      'Gorjetas (tips): em funções como garçom, atendente ou motorista, as gorjetas podem representar uma parte significativa da renda.',
      'Horas extras: perguntar ao empregador sobre disponibilidade de overtime, que costuma pagar 1.5x a hora normal nos EUA.',
      'Abertura de conta em banco americano: alguns bancos oferecem bônus em dinheiro por abrir conta e manter um depósito mínimo.',
      'Cuidado com: nem todo trabalho extra é permitido pelo visto J-1 — confirme com a agência antes de aceitar qualquer oferta.',
    ],
  },
  {
    id: 'melhores-lugares',
    emoji: '📍',
    title: 'Melhores lugares',
    items: [
      'Estações de esqui (Colorado, Utah, Vermont): alta demanda por temporada, gorjetas boas e paisagem incrível, mas custo de vida elevado.',
      'Parques temáticos (Flórida): Orlando concentra grande volume de vagas, clima quente o ano todo e comunidade brasileira grande.',
      'Cidades litorâneas (Cape Cod, Outer Banks): trabalho sazonal de verão, praia e ambiente turístico.',
      'Grandes cidades (Nova York, Chicago): mais oportunidades de segundo emprego e vida cultural agitada, porém aluguel mais caro.',
      'Considere: clima da região na época do intercâmbio, custo de vida local e facilidade de transporte sem carro próprio.',
    ],
  },
  {
    id: 'melhores-trabalhos',
    emoji: '💼',
    title: 'Melhores trabalhos',
    items: [
      'Resorts e hotéis: geralmente incluem moradia facilitada e ambiente com outros intercambistas.',
      'Restaurantes (garçom/garçonete): boas gorjetas, mas exige inglês mais fluente para lidar com clientes.',
      'Parques de diversão: turnos variados, bom para quem gosta de trabalhar em equipe e atendimento ao público.',
      'Lojas de varejo (retail): ritmo mais tranquilo, ótimo para praticar inglês, porém salário costuma ser menor.',
      'Evite: empregos com jornada muito instável ou que dependam só de comissão, dificultam planejar o orçamento.',
    ],
  },
  {
    id: 'documentacao',
    emoji: '🛂',
    title: 'Documentação e Visto',
    items: [
      'DS-2019: documento emitido pelo Sponsor (patrocinador do programa) após a confirmação do emprego.',
      'Taxa SEVIS: taxa de segurança do governo americano, paga antes da entrevista do visto.',
      'Entrevista no consulado: leve todos os documentos originais, comprovantes financeiros e a carta de oferta de emprego.',
      'Guarde cópias digitais de todos os documentos (passaporte, DS-2019, contrato) em nuvem, caso perca o físico durante a viagem.',
    ],
  },
  {
    id: 'ao-chegar',
    emoji: '🧳',
    title: 'Ao Chegar nos EUA',
    items: [
      'Social Security Number (SSN): solicite assim que chegar, é necessário para receber salário e abrir conta bancária.',
      'Conta bancária: bancos como Chase e Bank of America têm agências em várias cidades e app em português em alguns casos.',
      'Chip de celular: planos pré-pagos (Mint Mobile, T-Mobile) costumam ser mais baratos para quem fica poucos meses.',
      'Transporte: verifique se a cidade tem transporte público ou se será necessário caronas/bicicleta para chegar ao trabalho.',
    ],
  },
  {
    id: 'grace-period',
    emoji: '🗺️',
    title: 'Grace Period (Pós-trabalho)',
    items: [
      'Você tem até 30 dias adicionais após o fim do contrato de trabalho para viajar pelos EUA (não pode mais trabalhar nesse período).',
      'Planeje com antecedência: passagens internas (ônibus, voos low-cost) costumam ficar mais baratas se compradas com semanas de antecedência.',
      'Guarde parte do dinheiro ganho especificamente para essa etapa, já que não haverá mais renda de trabalho.',
    ],
  },
];

export default function InstrucoesScreen() {
  const [expandedIds, setExpandedIds] = useState<string[]>([]);

  function toggleTopic(id: string) {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  return (
    <ThemedView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={true}
      >
        <ThemedText type="title" style={styles.title}>
          Instruções
        </ThemedText>

        <ThemedText style={styles.subtitle}>
          Toque em um tópico para ver os detalhes.
        </ThemedText>

        {TOPICS.map((topic) => {
          const isExpanded = expandedIds.includes(topic.id);

          return (
            <View key={topic.id} style={styles.topicCard}>
              <TouchableOpacity
                style={styles.topicHeader}
                onPress={() => toggleTopic(topic.id)}
                activeOpacity={0.7}
              >
                <View style={styles.topicHeaderLeft}>
                  <ThemedText style={styles.topicEmoji}>
                    {topic.emoji}
                  </ThemedText>
                  <ThemedText type="subtitle" style={styles.topicTitle}>
                    {topic.title}
                  </ThemedText>
                </View>
                <ThemedText style={styles.chevron}>
                  {isExpanded ? '▲' : '▼'}
                </ThemedText>
              </TouchableOpacity>

              {isExpanded && (
                <View style={styles.topicContent}>
                  {topic.items.map((item, index) => (
                    <ThemedText key={index} style={styles.topicItem}>
                      • {item}
                    </ThemedText>
                  ))}
                </View>
              )}
            </View>
          );
        })}
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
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
    marginBottom: 20,
    opacity: 0.7,
    textAlign: 'center',
  },
  topicCard: {
    marginBottom: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(74, 144, 217, 0.35)',
    overflow: 'hidden',
  },
  topicHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
    paddingHorizontal: 14,
    backgroundColor: 'rgba(74, 144, 217, 0.08)',
  },
  topicHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flex: 1,
  },
  topicEmoji: {
    fontSize: 20,
  },
  topicTitle: {
    fontSize: 16,
    flexShrink: 1,
  },
  chevron: {
    fontSize: 12,
    opacity: 0.6,
    marginLeft: 8,
  },
  topicContent: {
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 16,
    gap: 8,
  },
  topicItem: {
    lineHeight: 20,
    fontSize: 14,
  },
});
