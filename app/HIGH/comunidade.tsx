import { useMemo, useState } from 'react';
import {
    FlatList,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

type Post = {
  id: string;
  author: string;
  title: string;
  body: string;
  tags: string[];
  createdAt: string;
};

const INITIAL_POSTS: Post[] = [
  {
    id: '1',
    author: 'Marina S.',
    title: 'Dúvida sobre o SSN',
    body: 'Alguém sabe quanto tempo demora pra sair o Social Security Number depois que a gente chega? Comecei a trabalhar e ainda não recebi.',
    tags: ['duvida', 'ssn', 'documentacao'],
    createdAt: '2 dias atrás',
  },
  {
    id: '2',
    author: 'Lucas P.',
    title: 'Minha experiência em Orlando',
    body: 'Trabalhei em um parque temático em Orlando e recomendo muito! O time é bem receptivo com brasileiros e dá pra fazer horas extras nos feriados.',
    tags: ['experiencia', 'orlando', 'parque'],
    createdAt: '5 dias atrás',
  },
  {
    id: '3',
    author: 'Beatriz A.',
    title: 'Dá pra conseguir second job em estação de esqui?',
    body: 'Estou indo pro Colorado e queria saber se é comum conseguir um segundo emprego lá, ou se a rotina é muito puxada pra isso.',
    tags: ['duvida', 'colorado', 'second-job'],
    createdAt: '1 semana atrás',
  },
];

function normalize(text: string) {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

export default function ComunidadeScreen() {
  const [posts, setPosts] = useState<Post[]>(INITIAL_POSTS);
  const [searchText, setSearchText] = useState('');

  const [showForm, setShowForm] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newBody, setNewBody] = useState('');
  const [newTags, setNewTags] = useState('');

  const filteredPosts = useMemo(() => {
    if (!searchText.trim()) return posts;
    const query = normalize(searchText);
    return posts.filter((post) => {
      const haystack = normalize(
        `${post.title} ${post.body} ${post.tags.join(' ')}`
      );
      return haystack.includes(query);
    });
  }, [posts, searchText]);

  function addPost() {
    if (!newTitle.trim() || !newBody.trim()) return;

    const parsedTags = newTags
      .split(',')
      .map((tag) => tag.trim().toLowerCase().replace(/\s+/g, '-'))
      .filter(Boolean);

    const newPost: Post = {
      id: Date.now().toString(),
      author: 'Você',
      title: newTitle.trim(),
      body: newBody.trim(),
      tags: parsedTags,
      createdAt: 'agora',
    };

    setPosts((prev) => [newPost, ...prev]);
    setNewTitle('');
    setNewBody('');
    setNewTags('');
    setShowForm(false);
  }

  function removePost(id: string) {
    setPosts((prev) => prev.filter((post) => post.id !== id));
  }

  return (
    <ThemedView style={styles.container}>
      <View style={styles.headerArea}>
        <ThemedText type="title" style={styles.title}>
          Comunidade
        </ThemedText>
        <ThemedText style={styles.subtitle}>
          Tire dúvidas e compartilhe experiências com outros participantes.
        </ThemedText>

        <TextInput
          style={styles.searchInput}
          placeholder="🔍 Buscar por palavra-chave ou tag..."
          placeholderTextColor="#888"
          value={searchText}
          onChangeText={setSearchText}
        />

        {showForm ? (
          <View style={styles.addForm}>
            <TextInput
              style={styles.addInput}
              placeholder="Título"
              placeholderTextColor="#888"
              value={newTitle}
              onChangeText={setNewTitle}
            />
            <TextInput
              style={[styles.addInput, styles.addInputMultiline]}
              placeholder="Conte sua dúvida ou experiência..."
              placeholderTextColor="#888"
              value={newBody}
              onChangeText={setNewBody}
              multiline
              numberOfLines={4}
            />
            <TextInput
              style={styles.addInput}
              placeholder="Tags separadas por vírgula (ex: duvida, visto)"
              placeholderTextColor="#888"
              value={newTags}
              onChangeText={setNewTags}
            />
            <View style={styles.addFormButtons}>
              <TouchableOpacity
                style={[styles.addFormButton, styles.confirmButton]}
                onPress={addPost}
              >
                <ThemedText style={styles.addFormButtonText}>
                  Publicar
                </ThemedText>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.addFormButton, styles.cancelButton]}
                onPress={() => {
                  setShowForm(false);
                  setNewTitle('');
                  setNewBody('');
                  setNewTags('');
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
            style={styles.newPostButton}
            onPress={() => setShowForm(true)}
          >
            <ThemedText style={styles.newPostButtonText}>
              + Nova publicação
            </ThemedText>
          </TouchableOpacity>
        )}
      </View>

      <FlatList
        data={filteredPosts}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <ThemedText style={styles.emptyText}>
            Nenhuma publicação encontrada para "{searchText}".
          </ThemedText>
        }
        renderItem={({ item }) => (
          <View style={styles.postCard}>
            <View style={styles.postHeader}>
              <ThemedText style={styles.postAuthor}>{item.author}</ThemedText>
              <ThemedText style={styles.postDate}>{item.createdAt}</ThemedText>
            </View>

            <ThemedText type="subtitle" style={styles.postTitle}>
              {item.title}
            </ThemedText>
            <ThemedText style={styles.postBody}>{item.body}</ThemedText>

            {item.tags.length > 0 && (
              <View style={styles.tagRow}>
                {item.tags.map((tag) => (
                  <TouchableOpacity
                    key={tag}
                    style={styles.tag}
                    onPress={() => setSearchText(tag)}
                  >
                    <ThemedText style={styles.tagText}>#{tag}</ThemedText>
                  </TouchableOpacity>
                ))}
              </View>
            )}

            {item.author === 'Você' && (
              <TouchableOpacity
                style={styles.deletePostButton}
                onPress={() => removePost(item.id)}
              >
                <ThemedText style={styles.deletePostText}>
                  Excluir publicação
                </ThemedText>
              </TouchableOpacity>
            )}
          </View>
        )}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  headerArea: {
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 12,
  },
  title: {
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    marginBottom: 16,
    opacity: 0.7,
    textAlign: 'center',
    lineHeight: 20,
  },
  searchInput: {
    borderWidth: 1,
    borderColor: '#4A90D9',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 14,
    color: '#fff',
    marginBottom: 12,
  },
  newPostButton: {
    paddingVertical: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#4A90D9',
    alignItems: 'center',
  },
  newPostButtonText: {
    color: '#4A90D9',
    fontWeight: '600',
  },
  addForm: {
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
  addInputMultiline: {
    minHeight: 80,
    textAlignVertical: 'top',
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
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  emptyText: {
    textAlign: 'center',
    opacity: 0.6,
    marginTop: 30,
  },
  postCard: {
    marginBottom: 14,
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(74, 144, 217, 0.35)',
    backgroundColor: 'rgba(74, 144, 217, 0.06)',
  },
  postHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  postAuthor: {
    fontWeight: '700',
    fontSize: 13,
  },
  postDate: {
    fontSize: 12,
    opacity: 0.6,
  },
  postTitle: {
    marginBottom: 6,
    fontSize: 16,
  },
  postBody: {
    lineHeight: 20,
    fontSize: 14,
    marginBottom: 10,
  },
  tagRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  tag: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    backgroundColor: 'rgba(74, 144, 217, 0.2)',
  },
  tagText: {
    fontSize: 12,
    color: '#4A90D9',
    fontWeight: '600',
  },
  deletePostButton: {
    marginTop: 10,
    alignSelf: 'flex-start',
  },
  deletePostText: {
    fontSize: 12,
    color: '#E74C3C',
    textDecorationLine: 'underline',
  },
});