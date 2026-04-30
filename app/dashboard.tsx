import React from 'react';
import { 
  StyleSheet, View, Text, FlatList, TouchableOpacity, Platform, useWindowDimensions,
  Alert
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { router } from 'expo-router';

const mockData = [
  { id: '1', nombre: 'Díaz López José Diego', edad: '7 años', genero: 'Masculino' },
  { id: '2', nombre: 'Pérez Arcos César Alan', edad: '8 años', genero: 'Masculino' },
  { id: '3', nombre: 'Santiago Ricardo Juan José', edad: '6 años', genero: 'Masculino' },
];

export default function DashboardScreen() {
  const { width } = useWindowDimensions();
  const maxWidth = width > 800 ? 700 : '90%';

  const renderItem = ({ item }: { item: typeof mockData[0] }) => (
    <View style={styles.card}>
      <View style={styles.cardLeft}>
        <View style={styles.avatarContainer}>
          <MaterialCommunityIcons name="account-outline" size={24} color="#11784A" />
        </View>
        <View style={styles.infoContainer}>
          <Text style={styles.nameText}>{item.nombre}</Text>
          <View style={styles.badgesRow}>
            <View style={styles.ageBadge}><Text style={styles.ageText}>{item.edad}</Text></View>
            <View style={styles.genderBadge}><Text style={styles.genderText}>{item.genero}</Text></View>
          </View>
        </View>
      </View>
      <TouchableOpacity style={styles.actionButton} onPress={() => Alert.alert("Detalles", "Ver perfil de " + item.nombre)}>
        <MaterialCommunityIcons name="eye" size={18} color="white" />
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.mainContainer}>
      <StatusBar style="dark" />
      <FlatList
        data={mockData}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={[styles.listContainer, { width: maxWidth }]}
        ListHeaderComponent={() => (
          <View style={styles.header}>
            <View style={styles.headerIconContainer}>
              <MaterialCommunityIcons name="account-group" size={28} color="white" />
            </View>
            <Text style={styles.headerTitle}>Niños Registrados</Text>
            <Text style={styles.headerSubtitle}>Sistema Proyecto Impacto</Text>
            
            {/* BOTÓN PARA CERRAR SESIÓN (OPCIONAL) */}
            <TouchableOpacity onPress={() => router.replace('/')} style={{marginTop: 10}}>
                <Text style={{color: '#00BFA5', fontWeight: '600'}}>Cerrar Sesión</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

// ... (Pega aquí los estilos 'const styles = StyleSheet.create({...})' que tenías para el Dashboard)
const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: '#E6FDF9', // Fondo general azul verdoso claro
    alignItems: 'center', // Centra el FlatList en la pantalla
  },
  listContainer: {
    paddingVertical: 40,
    alignSelf: 'center', // Asegura que en web el contenedor mantenga su maxWidth centrado
  },
  // Estilos de la Cabecera
  header: {
    alignItems: 'center',
    marginBottom: 30,
  },
  headerIconContainer: {
    width: 50,
    height: 50,
    backgroundColor: '#00BFA5', // Verde principal
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#0F172A',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#64748B',
    marginTop: 4,
    textAlign: 'center',
  },
  // Estilos de la Tarjeta (Card)
  card: {
    flexDirection: 'row',
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 15,
    marginBottom: 15,
    alignItems: 'center',
    justifyContent: 'space-between',
    ...Platform.select({
      ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.05, shadowRadius: 8 },
      android: { elevation: 3 },
      // @ts-ignore
      web: { boxShadow: '0px 4px 15px rgba(0,0,0,0.04)' }
    }),
  },
  cardLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1, // Para que empuje al botón de acción a la derecha
  },
  avatarContainer: {
    width: 48,
    height: 48,
    backgroundColor: '#D1F4E0', // Verde muy claro
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  infoContainer: {
    justifyContent: 'center',
  },
  nameText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 6,
  },
  badgesRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ageBadge: {
    backgroundColor: '#D1F4E0', // Verde claro
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    marginRight: 8,
  },
  ageText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#11784A', // Verde oscuro
  },
  genderBadge: {
    backgroundColor: '#FDE8C4', // Naranja/Amarillo claro
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  genderText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#B36B00', // Naranja/Café oscuro
  },
  actionButton: {
    width: 36,
    height: 36,
    backgroundColor: '#00BFA5',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  // Estilos del Pie de Página (Total)
  footerContainer: {
    alignItems: 'center',
    marginTop: 10,
  },
  totalBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  totalText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#64748B',
    marginLeft: 6,
  }
});