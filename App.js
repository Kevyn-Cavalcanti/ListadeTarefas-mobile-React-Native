import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet, Alert, Platform, Keyboard, StatusBar } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

export default function App() {
  const [texto, setTexto] = useState('');
  const [itens, setItens] = useState([]);

  const adicionarItem = () => {
    if (!texto.trim()) return;
    setItens([...itens, { id: Math.random().toString(), titulo: texto.trim() }]);
    setTexto('');
    Keyboard.dismiss();
  };

  const removerItem = (id, titulo) => {
    if (Platform.OS === 'web') {
      if (window.confirm(`Deseja remover: "${titulo}"?`)) {
        setItens(itens.filter((t) => t.id !== id));
      }
    } else {
      Alert.alert(
        'Remover item',
        `Deseja excluir: "${titulo}"?`,
        [
          { text: 'Cancelar', style: 'cancel' },
          {
            text: 'Excluir',
            onPress: () => setItens(itens.filter((t) => t.id !== id)),
            style: 'destructive',
          },
        ],
        { cancelable: true }
      );
    }
  };

  const renderItem = ({ item }) => (
    <View style={estilos.itemBox}>
      <View style={estilos.itemConteudo}>
        <MaterialIcons name="check-circle" size={22} color="#22C55E" style={{ marginRight: 10 }} />
        <Text style={estilos.itemTexto}>{item.titulo}</Text>
      </View>
      <TouchableOpacity
        style={estilos.botaoExcluir}
        onPress={() => removerItem(item.id, item.titulo)}
      >
        <MaterialIcons name="delete" size={22} color="#fff" />
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={estilos.app}>
      <StatusBar barStyle="dark-content" backgroundColor="#ECFDF5" />
      <Text style={estilos.titulo}>Tarefas</Text>

      <View style={estilos.inputContainer}>
        <TextInput
          style={estilos.input}
          placeholder="Digite algo a fazer..."
          placeholderTextColor="#9CA3AF"
          value={texto}
          onChangeText={setTexto}
          onSubmitEditing={adicionarItem}
          returnKeyType="done"
        />
        <TouchableOpacity
          style={[estilos.botaoAdd, !texto.trim() && estilos.botaoDesativado]}
          onPress={adicionarItem}
          disabled={!texto.trim()}
        >
          <MaterialIcons name="add" size={26} color="#fff" />
        </TouchableOpacity>
      </View>

      <View style={{ flex: 1 }}>
        {itens.length > 0 ? (
          <FlatList
            data={itens}
            renderItem={renderItem}
            keyExtractor={(item) => item.id}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 24, paddingTop: 10, paddingBottom: 40 }}
            keyboardShouldPersistTaps="handled"
          />        
        ) : (
          <View style={estilos.vazioContainer}>
            <MaterialIcons
              name="checklist"
              size={60}
              color="#A3A3A3"
              style={{ marginBottom: 12 }}
            />
            <Text style={estilos.vazioTexto}>
              Nenhuma tarefa adicionada ainda...
            </Text>
          </View>
        )}
      </View>
    </View>
  );
}

const estilos = StyleSheet.create({
  app: {
    flex: 1,
    backgroundColor: '#ECFDF5',
    paddingTop: 50,
  },
  titulo: {
    fontSize: 28,
    fontWeight: '700',
    color: '#16A34A',
    textAlign: 'center',
    marginBottom: 25,
    letterSpacing: 0.5,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 24,
    marginBottom: 24,
  },
  input: {
    flex: 1,
    height: 48,
    borderWidth: 1,
    borderColor: '#86EFAC',
    borderRadius: 12,
    paddingHorizontal: 14,
    backgroundColor: '#FFFFFF',
    fontSize: 15,
    color: '#111827',
    marginRight: 10,
  },
  botaoAdd: {
    width: 50,
    height: 50,
    borderRadius: 12,
    backgroundColor: '#16A34A',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 3,
  },
  botaoDesativado: {
    backgroundColor: '#D1D5DB',
  },
  itemBox: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 12,
    marginBottom: 14,
    borderLeftWidth: 5,
    borderLeftColor: '#22C55E',
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 2,
  },
  itemConteudo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  itemTexto: {
    fontSize: 15,
    color: '#1F2937',
    fontWeight: '500',
  },
  botaoExcluir: {
    padding: 8,
    borderRadius: 8,
    backgroundColor: '#EF4444',
  },
  vazioContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 50,
  },
  vazioTexto: {
    textAlign: 'center',
    fontSize: 15,
    color: '#6B7280',
    lineHeight: 22,
  },
});
