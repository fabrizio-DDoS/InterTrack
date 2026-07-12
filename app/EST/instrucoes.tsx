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
      'Não há exigência de estar na faculdade — o programa é aberto a partir dos 16 anos, dependendo da instituição.',
      'Nível de idioma: varia por curso. Muitas escolas aceitam desde o nível iniciante, com turmas específicas para cada estágio.',
      'Passaporte válido por pelo menos 6 meses após a data de retorno.',
      'Comprovação financeira: mostrar que possui recursos para pagar o curso e se manter durante o período.',
      'Carta de aceite da instituição de ensino, exigida para solicitar o visto de estudante (quando o curso ultrapassa o limite de turismo).',
      'Seguro saúde válido para todo o período do intercâmbio, obrigatório na maioria dos países.',
    ],
  },
  {
    id: 'melhores-cursos',
    emoji: '📚',
    title: 'Melhores cursos',
    items: [
      'Cursos de idioma geral: focam em conversação, gramática e vocabulário do dia a dia, ideais para quem quer imersão rápida.',
      'Cursos intensivos: mais horas de aula por semana, indicados para quem tem pouco tempo disponível e quer evolução rápida.',
      'Cursos de preparação para certificações (IELTS, TOEFL, Cambridge): voltados para quem precisa do certificado para estudar ou trabalhar depois.',
      'Cursos combinados com atividades culturais: além do idioma, incluem passeios e imersão na cultura local, bom para quem busca experiência completa.',
      'Extensão universitária: para quem já tem inglês avançado e quer cursar disciplinas específicas em uma universidade parceira.',
    ],
  },
  {
    id: 'melhores-lugares',
    emoji: '📍',
    title: 'Melhores lugares',
    items: [
      'Irlanda (Dublin, Cork): custo de vida mais acessível que o Reino Unido, sotaque compreensível e visto facilitado para brasileiros.',
      'Canadá (Toronto, Vancouver): forte comunidade internacional, qualidade de ensino reconhecida e possibilidade de trabalhar meio período durante o curso.',
      'Malta: uma das opções mais econômicas da Europa para estudar inglês, com clima mediterrâneo e cursos mais curtos.',
      'Estados Unidos (Nova York, Miami, Boston): grande variedade de escolas e cursos, porém custo de vida mais elevado.',
      'Considere: custo de vida da cidade, clima na época do curso, e se a região tem boa comunidade de estudantes internacionais.',
    ],
  },
  {
    id: 'como-economizar',
    emoji: '💰',
    title: 'Como economizar',
    items: [
      'Escolha moradia em casa de família (homestay) em vez de apartamento próprio — costuma incluir refeições e sai mais barato.',
      'Compre passagens com antecedência e fique de olho em promoções de baixa temporada.',
      'Pesquise descontos para estudantes em transporte público, museus e atividades culturais na cidade de destino.',
      'Cozinhe em casa sempre que possível; comer fora com frequência pesa bastante no orçamento em países com câmbio alto.',
      'Verifique se o visto permite trabalho meio período — em alguns países isso ajuda a cobrir parte dos custos do dia a dia.',
    ],
  },
  {
    id: 'documentacao',
    emoji: '🛂',
    title: 'Documentação e Visto',
    items: [
      'Carta de aceite: documento oficial da escola, necessário para a maioria dos vistos de estudante.',
      'Visto de estudante: obrigatório quando o curso ultrapassa o prazo de turismo do país (geralmente acima de 90 dias).',
      'Comprovante de acomodação: alguns consulados exigem prova de onde o estudante vai morar durante o curso.',
      'Guarde cópias digitais de todos os documentos (passaporte, carta de aceite, seguro) em nuvem, caso perca o físico durante a viagem.',
    ],
  },
  {
    id: 'ao-chegar',
    emoji: '🧳',
    title: 'Ao Chegar no Destino',
    items: [
      'Cadastro na escola: comparecer no primeiro dia para o teste de nivelamento e receber o cronograma de aulas.',
      'Chip de celular: planos pré-pagos locais costumam ser mais baratos para quem fica poucos meses.',
      'Transporte: pesquise passes de estudante para ônibus e metrô, geralmente com desconto significativo.',
      'Conheça a coordenação da escola: geralmente oferecem suporte para dúvidas sobre documentação, moradia e atividades locais.',
    ],
  },
  {
    id: 'adaptacao',
    emoji: '🌎',
    title: 'Dicas de Adaptação',
    items: [
      'Participe das atividades sociais da escola — é a forma mais rápida de fazer amigos e praticar o idioma fora da sala de aula.',
      'Evite ficar só com brasileiros o tempo todo; equilibrar amizades locais e internacionais acelera o aprendizado.',
      'É normal ter dias difíceis nas primeiras semanas (saudade, choque cultural) — isso tende a melhorar com o tempo.',
      'Mantenha contato com a família e amigos no Brasil, mas sem deixar que isso atrapalhe a imersão na experiência.',
    ],
  },
];

export default function EstudosInstrucoesScreen() {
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
