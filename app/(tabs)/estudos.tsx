import { Link } from 'expo-router';
import { ScrollView, StyleSheet } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

type ProgramCardProps = {
  href: '/EST/instrucoes' | '/index';
  title: string;
  description: string;
};

function ProgramCard({ href, title, description }: ProgramCardProps) {
  return (
    <ThemedView style={styles.card}>
      <Link href={href} asChild>
        <ThemedText type="subtitle" style={styles.cardTitle}>
          {title} →
        </ThemedText>
      </Link>
      <ThemedText style={styles.cardDescription}>{description}</ThemedText>
    </ThemedView>
  );
}

export default function EstudosScreen() {
  return (
    <ThemedView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={true}
      >
        <ThemedText type="title" style={styles.title}>
          Estudos / Cultura
        </ThemedText>
        
        <ProgramCard
          href="/EST/custos"
          title="É esse!"
          description="entrar no intercâmbio."
        />

        <ThemedText style={styles.intro}>
          Esse programa é voltado para quem quer aprender ou aperfeiçoar um
          idioma, fazer um curso de curta ou longa duração no exterior, e
          viver a cultura local. Costuma levar de 3 a 6 meses de preparação.
          Veja o passo a passo:
        </ThemedText>

        <ThemedText type="subtitle" style={styles.sectionTitle}>
          1. Definição do Objetivo
        </ThemedText>
        <ThemedText style={styles.item}>
          • Tipo de curso: idioma, intercâmbio cultural, curso técnico ou
          extensão universitária.
        </ThemedText>
        <ThemedText style={styles.item}>
          • Destino: escolher o país considerando idioma, custo de vida e
          duração do curso.
        </ThemedText>
        <ThemedText style={styles.item}>
          • Duração: cursos podem variar de 2 semanas a 1 ano, dependendo do
          objetivo.
        </ThemedText>

        <ThemedText type="subtitle" style={styles.sectionTitle}>
          2. Escolha da Instituição e Agência
        </ThemedText>
        <ThemedText style={styles.item}>
          • Pesquisa de escolas: comparar instituições de idiomas
          reconhecidas no destino escolhido.
        </ThemedText>
        <ThemedText style={styles.item}>
          • Agência (opcional): contratar uma agência de intercâmbio para
          auxiliar na matrícula e documentação.
        </ThemedText>
        <ThemedText style={styles.item}>
          • Pagamento: taxa de matrícula e mensalidades do curso escolhido.
        </ThemedText>

        <ThemedText type="subtitle" style={styles.sectionTitle}>
          3. Documentação e Visto
        </ThemedText>
        <ThemedText style={styles.item}>
          • Carta de aceite: documento oficial emitido pela instituição de
          ensino.
        </ThemedText>
        <ThemedText style={styles.item}>
          • Visto de estudante: solicitação no consulado do país de destino
          (exigência varia conforme a duração do curso).
        </ThemedText>
        <ThemedText style={styles.item}>
          • Comprovação financeira: mostrar que possui recursos para se
          manter durante o período.
        </ThemedText>

        <ThemedText type="subtitle" style={styles.sectionTitle}>
          4. Preparativos Finais
        </ThemedText>
        <ThemedText style={styles.item}>
          • Passagens aéreas: compra dos voos após aprovação do visto.
        </ThemedText>
        <ThemedText style={styles.item}>
          • Seguro saúde: contratação do seguro viagem obrigatório.
        </ThemedText>
        <ThemedText style={styles.item}>
          • Moradia: escolha entre casa de família (homestay), residência
          estudantil ou apartamento compartilhado.
        </ThemedText>

        <ThemedText type="subtitle" style={styles.sectionTitle}>
          5. Período de Estudos
        </ThemedText>
        <ThemedText style={styles.item}>
          • Aulas: frequência regular no curso escolhido, com avaliações
          periódicas de nível.
        </ThemedText>
        <ThemedText style={styles.item}>
          • Imersão cultural: participação em atividades e eventos
          promovidos pela escola.
        </ThemedText>

        <ThemedText type="subtitle" style={styles.sectionTitle}>
          6. Retorno ou Extensão
        </ThemedText>
        <ThemedText style={styles.item}>
          • Certificado: recebimento do certificado de conclusão do curso.
        </ThemedText>
        <ThemedText style={styles.item}>
          • Extensão (opcional): possibilidade de renovar o curso ou migrar
          para outro programa, como Work and Travel.
        </ThemedText>

        <ProgramCard
          href="/EST/instrucoes"
          title="É esse!"
          description="entrar no intercâmbio."
        />

        <ProgramCard
          href="/"
          title="Não é pra mim"
          description="Voltar pra página principal"
        />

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
    marginBottom: 15,
    textAlign: 'center',
  },
  intro: {
    marginBottom: 10,
    lineHeight: 20,
  },
  sectionTitle: {
    marginTop: 16,
    marginBottom: 6,
  },
  item: {
    marginBottom: 4,
    lineHeight: 20,
  },
  link: {
    marginTop: 25,
    paddingVertical: 15,
    alignSelf: 'center',
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  subtitle: {
    marginBottom: 16,
    opacity: 0.7,
  },
  card: {
    gap: 6,
    marginBottom: 16,
    padding: 14,
    borderRadius: 12,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: '#ccc',
  },
  cardTitle: {
    color: '#4A90D9',
  },
  cardDescription: {
    lineHeight: 20,
    opacity: 0.85,
  },
  headerImage: {
    width: '100%',
    height: '100%',
  }
});
