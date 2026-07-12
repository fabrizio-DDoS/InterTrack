import { Link } from 'expo-router';
import { ScrollView, StyleSheet } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

type ProgramCardProps = {
  href: '/WTcomunity' | '/index';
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

export default function WorkAndTravelScreen() {
  return (
    <ThemedView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={true}
      >
        <ThemedText type="title" style={styles.title}>
          Work & Travel!
        </ThemedText>

        <ProgramCard
          href="/WT/instrucoes"
          title="É esse!"
          description="entrar no intercâmbio."
        />

        <ThemedText style={styles.intro}>
          O processo do Work & Travel (formato americano) leva cerca de 6 a 12
          meses de preparação. Veja o passo a passo:
        </ThemedText>

        <ThemedText type="subtitle" style={styles.sectionTitle}>
          1. Comprovação de Requisitos
        </ThemedText>
        <ThemedText style={styles.item}>
          • Estar na faculdade: matriculado em graduação presencial e cursando
          regularmente.
        </ThemedText>
        <ThemedText style={styles.item}>
          • Idade: entre 18 e 28 anos (média exigida pelas agências).
        </ThemedText>
        <ThemedText style={styles.item}>
          • Idioma: inglês intermediário ou avançado para as entrevistas.
        </ThemedText>

        <ThemedText type="subtitle" style={styles.sectionTitle}>
          2. Inscrição na Agência e Teste de Inglês
        </ThemedText>
        <ThemedText style={styles.item}>
          • Escolha da agência: contratar uma agência credenciada pelo governo
          americano.
        </ThemedText>
        <ThemedText style={styles.item}>
          • Entrevista de nivelamento: teste oral para avaliar seu inglês.
        </ThemedText>
        <ThemedText style={styles.item}>
          • Pagamento: taxas de inscrição do programa.
        </ThemedText>

        <ThemedText type="subtitle" style={styles.sectionTitle}>
          3. Escolha da Vaga e Entrevista de Emprego
        </ThemedText>
        <ThemedText style={styles.item}>
          • Feiras de contratação: eventos virtuais ou presenciais com
          empregadores.
        </ThemedText>
        <ThemedText style={styles.item}>
          • Seleção do emprego: escolha da vaga (esqui, resorts, hotéis,
          parques).
        </ThemedText>
        <ThemedText style={styles.item}>
          • Contrato de trabalho: entrevista em inglês e assinatura do Job
          Offer.
        </ThemedText>

        <ThemedText type="subtitle" style={styles.sectionTitle}>
          4. Emissão do DS-2019 e Visto
        </ThemedText>
        <ThemedText style={styles.item}>
          • Documento oficial: recebimento do DS-2019 pelo Sponsor.
        </ThemedText>
        <ThemedText style={styles.item}>
          • Taxa SEVIS: pagamento da taxa de segurança do governo dos EUA.
        </ThemedText>
        <ThemedText style={styles.item}>
          • Consulado: agendamento e entrevista do visto J-1.
        </ThemedText>

        <ThemedText type="subtitle" style={styles.sectionTitle}>
          5. Preparativos Finais
        </ThemedText>
        <ThemedText style={styles.item}>
          • Passagens aéreas: compra dos voos após aprovação do visto.
        </ThemedText>
        <ThemedText style={styles.item}>
          • Seguro saúde: ativação do seguro viagem obrigatório.
        </ThemedText>
        <ThemedText style={styles.item}>
          • Moradia: confirmação do local (indicado pelo empregador).
        </ThemedText>

        <ThemedText type="subtitle" style={styles.sectionTitle}>
          6. Embarque e Período de Trabalho (até 4 meses)
        </ThemedText>
        <ThemedText style={styles.item}>
          • Chegada: desembarque entre novembro e dezembro.
        </ThemedText>
        <ThemedText style={styles.item}>
          • Trabalho: jornada contratada, salário em dólar, gastos locais.
        </ThemedText>

        <ThemedText type="subtitle" style={styles.sectionTitle}>
          7. Grace Period e Retorno (até 30 dias)
        </ThemedText>
        <ThemedText style={styles.item}>
          • Turismo: 30 dias adicionais para viajar pelo país (opcional).
        </ThemedText>
        <ThemedText style={styles.item}>
          • Volta: retorno ao Brasil antes do novo semestre.
        </ThemedText>

        <ProgramCard
          href="/WT/instrucoes"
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
