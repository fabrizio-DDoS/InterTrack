import { Image } from 'expo-image';
import { Link } from 'expo-router';
import { StyleSheet } from 'react-native';

import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

type ProgramCardProps = {
  href: '/estudos' | '/workandtravel' | '/highschool';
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

export default function HomeScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
      headerImage={
        <Image
          source={require('@/assets/images/intercãmbio-foto.jpeg')}
          style={styles.headerImage}
          contentFit="cover"
        />
}
    >
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">InterTrack - Bem Vindo!</ThemedText>
      </ThemedView>

      <ThemedText style={styles.subtitle}>
        Escolha o programa de intercâmbio que combina com você:
      </ThemedText>

      <ProgramCard
        href="/estudos"
        title="Estudos / Cultura"
        description="O objetivo principal é aprender ou aperfeiçoar uma habilidade enquanto estuda e convive com a comunidade local."
      />

      <ProgramCard
        href="/workandtravel"
        title="Work and Travel"
        description="Um intercâmbio de férias voltado para estudantes universitários trabalharem legalmente nos Estados Unidos durante as férias da faculdade."
      />

      <ProgramCard
        href="/highschool"
        title="Highschool"
        description="Um intercâmbio para jovens de 14 a 18 anos cursando o ensino médio. O estudante mora com uma família local ou em alojamento, frequentando as aulas como um aluno nativo."
      />
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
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
  }}
);