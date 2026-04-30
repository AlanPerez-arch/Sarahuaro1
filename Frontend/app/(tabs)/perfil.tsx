import { View, Text, StyleSheet } from 'react-native';

export default function Perfil() {
  return (
    <View style={styles.contenedor}>
      <Text style={styles.titulo}>Esta es la pantalla de tu Perfil 👤</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#e6f7ff' },
  titulo: { fontSize: 20 }
});