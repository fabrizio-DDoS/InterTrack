import { Link } from 'expo-router';
import { ScrollView, StyleSheet } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';


type ProgramCardProps = {
  href: '/EST/custos' | '/index';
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


export default function HighSchoolScreen() {
  return (
    <ThemedView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={true}
      >
        <ThemedText type="title" style={styles.title}>
          High School
        </ThemedText>

        <ProgramCard
          href="/HIGH/instrucoes"
          title="É esse!"
          description="entrar no intercâmbio."
        />

        <ThemedText style={styles.intro}>
          Programa voltado para jovens de 14 a 18 anos que querem cursar um
          ou mais anos do ensino médio no exterior, morando com uma família
          local e vivendo a rotina de um aluno nativo. Costuma levar de 6 a
          12 meses de preparação. Veja o passo a passo:
        </ThemedText>

        <ThemedText type="subtitle" style={styles.sectionTitle}>
          1. Comprovação de Requisitos
        </ThemedText>
        <ThemedText style={styles.item}>
          • Idade: geralmente entre 14 e 18 anos (varia conforme o país de
          destino).
        </ThemedText>
        <ThemedText style={styles.item}>
          • Escolaridade: estar cursando o ensino fundamental ou médio no
          Brasil, com bom histórico escolar.
        </ThemedText>
        <ThemedText style={styles.item}>
          • Idioma: nível básico a intermediário, avaliado por teste da
          agência.
        </ThemedText>

        <ThemedText type="subtitle" style={styles.sectionTitle}>
          2. Inscrição na Agência
        </ThemedText>
        <ThemedText style={styles.item}>
          • Escolha da agência: contratar uma agência credenciada para
          programas de intercâmbio estudantil.
        </ThemedText>
        <ThemedText style={styles.item}>
          • Entrevista com os pais: reunião obrigatória para alinhar
          expectativas do programa.
        </ThemedText>
        <ThemedText style={styles.item}>
          • Pagamento: taxa de inscrição e valor do programa escolhido.
        </ThemedText>

        <ThemedText type="subtitle" style={styles.sectionTitle}>
          3. Escolha do Destino e Modalidade
        </ThemedText>
        <ThemedText style={styles.item}>
          • País de destino: opções como Estados Unidos, Canadá, Irlanda,
          entre outros.
        </ThemedText>
        <ThemedText style={styles.item}>
          • Modalidade de moradia: família anfitriã (homestay) ou
          alojamento/boarding school.
        </ThemedText>
        <ThemedText style={styles.item}>
          • Duração: semestral (5 a 6 meses) ou anual (10 a 12 meses).
        </ThemedText>

        <ThemedText type="subtitle" style={styles.sectionTitle}>
          4. Documentação e Visto
        </ThemedText>
        <ThemedText style={styles.item}>
          • Matrícula escolar: confirmação da escola no exterior que vai
          receber o aluno.
        </ThemedText>
        <ThemedText style={styles.item}>
          • Visto de estudante: solicitação no consulado, com autorização
          dos responsáveis legais.
        </ThemedText>
        <ThemedText style={styles.item}>
          • Seguro saúde: contratação obrigatória para todo o período do
          intercâmbio.
        </ThemedText>

        <ThemedText type="subtitle" style={styles.sectionTitle}>
          5. Preparativos Finais
        </ThemedText>
        <ThemedText style={styles.item}>
          • Passagens aéreas: compra dos voos após aprovação do visto.
        </ThemedText>
        <ThemedText style={styles.item}>
          • Família anfitriã: contato prévio para conhecer a família antes
          da viagem.
        </ThemedText>
        <ThemedText style={styles.item}>
          • Bagagem e adaptação: orientações da agência sobre clima, cultura
          e regras da escola.
        </ThemedText>

        <ThemedText type="subtitle" style={styles.sectionTitle}>
          6. Período de Intercâmbio
        </ThemedText>
        <ThemedText style={styles.item}>
          • Aulas regulares: frequência como aluno nativo, seguindo o
          currículo da escola local.
        </ThemedText>
        <ThemedText style={styles.item}>
          • Acompanhamento: suporte da agência e da escola durante toda a
          estadia.
        </ThemedText>

        <ThemedText type="subtitle" style={styles.sectionTitle}>
          7. Retorno
        </ThemedText>
        <ThemedText style={styles.item}>
          • Certificado: recebimento do histórico escolar do período
          cursado no exterior.
        </ThemedText>
        <ThemedText style={styles.item}>
          • Volta ao Brasil: reintegração ao ano letivo brasileiro conforme
          a duração do programa.
        </ThemedText>

        <ProgramCard
          href="/HIGH/instrucoes"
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