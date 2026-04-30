import React from 'react';
import { 
  StyleSheet, 
  View, 
  Text, 
  FlatList, 
  TouchableOpacity, 
  Platform,
  useWindowDimensions
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { router } from 'expo-router';

// 1. Datos simulados basados exactamente en tu diseño
const mockData = [
  { id: '1', nombre: 'Díaz López José Diego', edad: '7 años', genero: 'Masculino' },
  { id: '2', nombre: 'Pérez Arcos César Alan', edad: '8 años', genero: 'Masculino' },
  { id: '3', nombre: 'Santiago Ricardo Juan José', edad: '6 años', genero: 'Masculino' },
];

export default function DashboardScreen() {
  const { width } = useWindowDimensions();
  // Definimos un ancho máximo para que en web no se estire de lado a lado
  const maxWidth = width > 800 ? 700 : '90%';

  // 2. Componente que renderiza cada tarjeta individual
  const renderItem = ({ item }: { item: typeof mockData[0] }) => (
    <View style={styles.card}>
      <View style={styles.cardLeft}>
        {/* Icono de usuario a la izquierda */}
        <View style={styles.avatarContainer}>
          <MaterialCommunityIcons name="account-outline" size={24} color="#11784A" />
        </View>
        
        {/* Información del niño */}
        <View style={styles.infoContainer}>
          <Text style={styles.nameText}>{item.nombre}</Text>
          <View style={styles.badgesRow}>
            <View style={styles.ageBadge}>
              <Text style={styles.ageText}>{item.edad}</Text>
            </View>
            <View style={styles.genderBadge}>
              <Text style={styles.genderText}>{item.genero}</Text>
            </View>
          </View>
        </View>
      </View>

      {/* Botón de acción (Ver) */}
      <TouchableOpacity 
        style={styles.actionButton}
        // Usamos router.push y pasamos el ID del niño a la ruta dinámica
        onPress={() => router.push(`/nino/${item.id}`)}
      >
        <MaterialCommunityIcons name="eye" size={18} color="white" />
      </TouchableOpacity>
    </View>

    
  );

  return (
    <View style={styles.mainContainer}>
      <StatusBar style="dark" />
      
      {/* 3. Lista principal con su cabecera y pie de página integrados */}
      <FlatList
        data={mockData}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={[styles.listContainer, { width: maxWidth }]}
        showsVerticalScrollIndicator={false}
        
        // --- CABECERA DE LA LISTA ---
        ListHeaderComponent={() => (
          <View style={styles.header}>
            <View style={styles.headerIconContainer}>
              <MaterialCommunityIcons name="account-group" size={28} color="white" />
            </View>
            <Text style={styles.headerTitle}>Niños Registrados</Text>
            <Text style={styles.headerSubtitle}>Lista de niños inscritos en el programa</Text>
          </View>
        )}
        
        // --- PIE DE LA LISTA (El contador total) ---
        ListFooterComponent={() => (
          <View style={styles.footerContainer}>
            <View style={styles.totalBadge}>
              <MaterialCommunityIcons name="account-group-outline" size={16} color="#00BFA5" />
              <Text style={styles.totalText}>Total: {mockData.length} niños registrados</Text>
            </View>
          </View>
        )}
      />
    </View>
  );
}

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