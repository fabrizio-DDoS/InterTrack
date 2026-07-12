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
      'Idade: geralmente entre 14 e 18 anos (varia conforme o país e a modalidade do programa).',
      'Escolaridade: estar cursando o ensino fundamental ou médio no Brasil, com bom histórico escolar e poucas reprovações.',
      'Idioma: nível básico a intermediário costuma ser aceito, já que o aprendizado acontece em imersão durante o programa.',
      'Autorização dos responsáveis legais: documento obrigatório para menores de idade solicitarem visto e viajarem sozinhos.',
      'Perfil comportamental: agências avaliam maturidade e independência do estudante, já que ele vai morar longe da família.',
      'Seguro saúde válido para todo o período do intercâmbio, obrigatório na quase totalidade dos programas.',
    ],
  },
  {
    id: 'modalidades',
    emoji: '🏠',
    title: 'Modalidades de Moradia',
    items: [
      'Família anfitriã (homestay): o estudante mora com uma família local, geralmente com filhos de idade parecida, e participa da rotina da casa.',
      'Boarding school: internato onde o estudante mora dentro da própria escola, com outros alunos de diferentes nacionalidades.',
      'Cada modalidade tem um perfil diferente: homestay costuma ser mais econômico e imersivo culturalmente, enquanto boarding school tem estrutura mais controlada.',
      'A escolha da família ou instituição geralmente é feita pela agência, mas é possível solicitar preferências (cidade, tipo de família, atividades).',
    ],
  },
  {
    id: 'melhores-lugares',
    emoji: '📍',
    title: 'Melhores Destinos',
    items: [
      'Estados Unidos: maior variedade de escolas e regiões, mas o processo de visto costuma ser mais rigoroso para menores de idade.',
      'Canadá: ambiente considerado seguro e acolhedor, com boa estrutura para estudantes internacionais e clima frio na maior parte do ano.',
      'Irlanda: opção mais econômica dentro da Europa, com escolas que recebem bem estudantes brasileiros.',
      'Nova Zelândia: programas com forte contato com a natureza e turmas menores, ótimo para quem busca uma experiência mais tranquila.',
      'Considere: clima da região, distância do Brasil (tempo de voo em caso de emergência) e perfil da cidade (grande ou pequena).',
    ],
  },
  {
    id: 'documentacao',
    emoji: '🛂',
    title: 'Documentação e Visto',
    items: [
      'Matrícula escolar: confirmação da escola no exterior que vai receber o aluno antes de iniciar o processo de visto.',
      'Visto de estudante: solicitado no consulado, com a presença ou autorização formal dos responsáveis legais.',
      'Termo de responsabilidade: documento que autoriza a família anfitriã ou a instituição a tomar decisões em situações de emergência.',
      'Guarde cópias digitais de todos os documentos (passaporte, matrícula, seguro) em nuvem, e deixe uma cópia física com os pais no Brasil.',
    ],
  },
  {
    id: 'preparativos',
    emoji: '🧳',
    title: 'Preparativos Finais',
    items: [
      'Contato prévio com a família anfitriã: converse por chamada de vídeo antes da viagem para já criar um vínculo inicial.',
      'Bagagem: siga as orientações da agência sobre clima da região e itens permitidos/proibidos no país de destino.',
      'Cartão internacional: configure um cartão pré-pago ou conta digital que os pais possam gerenciar remotamente para mesada.',
      'Combine com a família no Brasil uma rotina de contato (chamada semanal, por exemplo) para acompanhar a adaptação sem exagerar.',
    ],
  },
  {
    id: 'na-escola',
    emoji: '🎓',
    title: 'Na Escola',
    items: [
      'O estudante frequenta as aulas como um aluno nativo, seguindo o currículo normal da escola local.',
      'É comum ter um período de adaptação de algumas semanas até acompanhar bem as aulas no idioma estrangeiro.',
      'Participar de atividades extracurriculares (esportes, clubes) ajuda bastante na integração social e no aprendizado do idioma.',
      'A escola costuma ter um coordenador de intercâmbio, ponto de contato para qualquer dúvida ou dificuldade durante o programa.',
    ],
  },
  {
    id: 'retorno',
    emoji: '🔄',
    title: 'Retorno e Reintegração',
    items: [
      'Histórico escolar: ao final do programa, o estudante recebe o histórico das disciplinas cursadas no exterior.',
      'Equivalência escolar: verifique com a escola no Brasil, antes da viagem, como será feita a equivalência de matérias ao retornar.',
      'É normal sentir um pequeno choque cultural reverso ao voltar — dar tempo para se readaptar à rotina brasileira faz parte do processo.',
      'Mantenha contato com a família anfitriã e amigos feitos no intercâmbio; muitas amizades duram e viram motivo de futuras viagens.',
    ],
  },
];

export default function HighSchoolInstrucoesScreen() {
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
