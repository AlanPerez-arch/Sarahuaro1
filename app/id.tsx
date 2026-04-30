import React from 'react';
import { 
  StyleSheet, 
  View, 
  Text, 
  ScrollView, 
  TouchableOpacity, 
  Platform,
  useWindowDimensions 
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';

export default function NinoDetalleScreen() {
  // Extraemos el ID de la URL (aunque por ahora usaremos datos estáticos para el prototipo)
  const { id } = useLocalSearchParams();
  const { width } = useWindowDimensions();
  const isDesktop = width > 800;
  const maxWidth = isDesktop ? 800 : '95%';

  // Helper para renderizar los días de asistencia
  const renderDay = (day: string, status: 'present' | 'absent') => {
    const isPresent = status === 'present';
    return (
      <View style={[styles.dayBox, isPresent ? styles.dayPresentBg : styles.dayAbsentBg]}>
        <Text style={[styles.dayText, isPresent ? styles.dayPresentText : styles.dayAbsentText]}>
          {day}
        </Text>
        <MaterialCommunityIcons 
          name={isPresent ? "check-circle-outline" : "close-circle-outline"} 
          size={20} 
          color={isPresent ? "#11784A" : "#EF4444"} 
        />
      </View>
    );
  };

  return (
    <View style={styles.mainContainer}>
      <StatusBar style="dark" />
      
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={[styles.contentWrapper, { width: maxWidth }]}>
          
          {/* BOTÓN VOLVER */}
          <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
            <MaterialCommunityIcons name="arrow-left" size={20} color="#64748B" />
            <Text style={styles.backButtonText}>Volver a la lista</Text>
          </TouchableOpacity>

          {/* TARJETA PRINCIPAL (HEADER) */}
          <View style={styles.card}>
            <View style={styles.headerLayout}>
              <View style={styles.largeAvatar}>
                <MaterialCommunityIcons name="account-outline" size={40} color="#11784A" />
              </View>
              <View style={styles.headerInfo}>
                <Text style={styles.mainName}>Díaz López José Diego</Text>
                <View style={styles.badgesRow}>
                  <View style={[styles.badge, { backgroundColor: '#D1F4E0' }]}>
                    <Text style={[styles.badgeText, { color: '#11784A' }]}>7 años</Text>
                  </View>
                  <View style={[styles.badge, { backgroundColor: '#FDE8C4' }]}>
                    <Text style={[styles.badgeText, { color: '#B36B00' }]}>Masculino</Text>
                  </View>
                  <View style={[styles.badge, { backgroundColor: '#FEE2E2' }]}>
                    <MaterialCommunityIcons name="alert-outline" size={12} color="#EF4444" style={{marginRight: 4}} />
                    <Text style={[styles.badgeText, { color: '#EF4444' }]}>Tiene alergias</Text>
                  </View>
                </View>
                <Text style={styles.attendanceText}>Porcentaje de asistencia: <Text style={{fontWeight: '700'}}>80%</Text></Text>
              </View>
            </View>
          </View>

          {/* SECCIÓN DIVIDIDA (DATOS PERSONALES Y TUTORES) */}
          <View style={[styles.splitSection, { flexDirection: isDesktop ? 'row' : 'column' }]}>
            
            {/* TARJETA: Datos Personales */}
            <View style={[styles.card, styles.flexHalf]}>
              <View style={styles.sectionHeader}>
                <MaterialCommunityIcons name="account-details-outline" size={20} color="#00BFA5" />
                <Text style={styles.sectionTitle}>Datos Personales</Text>
              </View>
              
              <View style={styles.infoBlock}>
                <MaterialCommunityIcons name="account-outline" size={16} color="#94A3B8" />
                <View style={styles.infoContent}>
                  <Text style={styles.infoLabel}>Nombre completo</Text>
                  <Text style={styles.infoValue}>José Diego Díaz López</Text>
                </View>
              </View>

              <View style={styles.infoBlock}>
                <MaterialCommunityIcons name="calendar-blank-outline" size={16} color="#94A3B8" />
                <View style={styles.infoContent}>
                  <Text style={styles.infoLabel}>Fecha de nacimiento</Text>
                  <Text style={styles.infoValue}>14 de mayo de 2018</Text>
                </View>
              </View>

              <View style={styles.infoBlock}>
                <MaterialCommunityIcons name="map-marker-outline" size={16} color="#94A3B8" />
                <View style={styles.infoContent}>
                  <Text style={styles.infoLabel}>Dirección</Text>
                  <Text style={styles.infoValue}>Calle Reforma #123, Col. Centro, CDMX</Text>
                </View>
              </View>

              <View style={styles.infoBlock}>
                <MaterialCommunityIcons name="phone-outline" size={16} color="#94A3B8" />
                <View style={styles.infoContent}>
                  <Text style={styles.infoLabel}>Teléfono</Text>
                  <Text style={styles.infoValue}>55 1234 5678</Text>
                </View>
              </View>

              <View style={[styles.infoBlock, styles.noBorder]}>
                <MaterialCommunityIcons name="alert-outline" size={16} color="#EF4444" />
                <View style={styles.infoContent}>
                  <Text style={[styles.infoLabel, {color: '#EF4444'}]}>Alergias alimentarias</Text>
                  <Text style={[styles.infoValue, {color: '#EF4444'}]}>Alérgico a las nueces</Text>
                </View>
              </View>
            </View>

            {/* TARJETA: Tutores */}
            <View style={[styles.card, styles.flexHalf]}>
              <View style={styles.sectionHeader}>
                <MaterialCommunityIcons name="account-multiple-outline" size={20} color="#00BFA5" />
                <Text style={styles.sectionTitle}>Tutores</Text>
              </View>

              <View style={styles.tutorBlock}>
                <View style={styles.tutorHeader}>
                  <Text style={styles.tutorName}>María López García</Text>
                  <View style={[styles.badge, { backgroundColor: '#D1F4E0' }]}>
                    <Text style={[styles.badgeText, { color: '#11784A' }]}>Madre</Text>
                  </View>
                </View>
                <View style={styles.tutorContact}>
                  <MaterialCommunityIcons name="phone-outline" size={14} color="#94A3B8" />
                  <Text style={styles.tutorContactText}>55 1111 2222</Text>
                </View>
                <View style={styles.tutorContact}>
                  <MaterialCommunityIcons name="email-outline" size={14} color="#94A3B8" />
                  <Text style={styles.tutorContactText}>maria.lopez@email.com</Text>
                </View>
              </View>

              <View style={[styles.tutorBlock, styles.noBorder]}>
                <View style={styles.tutorHeader}>
                  <Text style={styles.tutorName}>Carlos Díaz Hernández</Text>
                  <View style={[styles.badge, { backgroundColor: '#D1F4E0' }]}>
                    <Text style={[styles.badgeText, { color: '#11784A' }]}>Padre</Text>
                  </View>
                </View>
                <View style={styles.tutorContact}>
                  <MaterialCommunityIcons name="phone-outline" size={14} color="#94A3B8" />
                  <Text style={styles.tutorContactText}>55 3333 4444</Text>
                </View>
                <View style={styles.tutorContact}>
                  <MaterialCommunityIcons name="email-outline" size={14} color="#94A3B8" />
                  <Text style={styles.tutorContactText}>carlos.diaz@email.com</Text>
                </View>
              </View>
            </View>

          </View>

          {/* TARJETA: Historial de Asistencias */}
          <View style={styles.card}>
            <View style={styles.sectionHeader}>
              <MaterialCommunityIcons name="calendar-check-outline" size={20} color="#00BFA5" />
              <Text style={styles.sectionTitle}>Historial de Asistencias</Text>
            </View>

            {/* Semana 1 */}
            <View style={styles.weekBlock}>
              <View style={styles.weekHeader}>
                <View>
                  <Text style={styles.weekTitle}>Semana 1</Text>
                  <Text style={styles.weekDates}>7 ene - 11 ene 2024</Text>
                </View>
                <View style={[styles.badge, { backgroundColor: '#FDE8C4' }]}>
                  <Text style={[styles.badgeText, { color: '#B36B00' }]}>4/5 días</Text>
                </View>
              </View>
              <View style={styles.daysRow}>
                {renderDay('Lun', 'present')}
                {renderDay('Mar', 'present')}
                {renderDay('Mié', 'present')}
                {renderDay('Jue', 'absent')}
                {renderDay('Vie', 'present')}
              </View>
            </View>

            {/* Semana 2 */}
            <View style={styles.weekBlock}>
              <View style={styles.weekHeader}>
                <View>
                  <Text style={styles.weekTitle}>Semana 2</Text>
                  <Text style={styles.weekDates}>14 ene - 18 ene 2024</Text>
                </View>
                <View style={[styles.badge, { backgroundColor: '#00BFA5' }]}>
                  <Text style={[styles.badgeText, { color: 'white' }]}>5/5 días</Text>
                </View>
              </View>
              <View style={styles.daysRow}>
                {renderDay('Lun', 'present')}
                {renderDay('Mar', 'present')}
                {renderDay('Mié', 'present')}
                {renderDay('Jue', 'present')}
                {renderDay('Vie', 'present')}
              </View>
            </View>

            {/* Semana 3 */}
            <View style={[styles.weekBlock, styles.noBorder]}>
              <View style={styles.weekHeader}>
                <View>
                  <Text style={styles.weekTitle}>Semana 3</Text>
                  <Text style={styles.weekDates}>21 ene - 25 ene 2024</Text>
                </View>
                <View style={[styles.badge, { backgroundColor: '#FDE8C4' }]}>
                  <Text style={[styles.badgeText, { color: '#B36B00' }]}>3/5 días</Text>
                </View>
              </View>
              <View style={styles.daysRow}>
                {renderDay('Lun', 'present')}
                {renderDay('Mar', 'absent')}
                {renderDay('Mié', 'present')}
                {renderDay('Jue', 'present')}
                {renderDay('Vie', 'absent')}
              </View>
            </View>

          </View>
          
          {/* Espaciador al final */}
          <View style={{height: 40}} />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  mainContainer: { flex: 1, backgroundColor: '#E6FDF9' },
  scrollContent: { alignItems: 'center', paddingVertical: 30 },
  contentWrapper: { width: '100%' },
  
  // Botón Volver
  backButton: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F1F5F9', alignSelf: 'flex-start', paddingHorizontal: 16, paddingVertical: 10, borderRadius: 20, marginBottom: 20 },
  backButtonText: { color: '#64748B', fontWeight: '600', marginLeft: 8 },
  
  // Tarjetas Globales
  card: { backgroundColor: 'white', borderRadius: 24, padding: 25, marginBottom: 20,
    ...Platform.select({
      ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.05, shadowRadius: 8 },
      android: { elevation: 3 },
      web: { boxShadow: '0px 4px 15px rgba(0,0,0,0.04)' }
    })
  },
  splitSection: { gap: 20, marginBottom: 20},
  flexHalf: { flex: 1, marginBottom: 0 },
  
  // Header Avatar
  headerLayout: { flexDirection: 'row', alignItems: 'center' },
  largeAvatar: { width: 90, height: 90, backgroundColor: '#D1F4E0', borderRadius: 24, justifyContent: 'center', alignItems: 'center', marginRight: 20 },
  headerInfo: { flex: 1, justifyContent: 'center' },
  mainName: { fontSize: 24, fontWeight: '700', color: '#0F172A', marginBottom: 8 },
  badgesRow: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 10, gap: 8 },
  badge: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  badgeText: { fontSize: 12, fontWeight: '700' },
  attendanceText: { fontSize: 14, color: '#64748B' },
  
  // Secciones
  sectionHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: '#0F172A', marginLeft: 8 },
  
  // Datos Personales
  infoBlock: { flexDirection: 'row', alignItems: 'flex-start', borderBottomWidth: 1, borderBottomColor: '#F1F5F9', paddingBottom: 15, marginBottom: 15 },
  infoContent: { marginLeft: 12, flex: 1 },
  infoLabel: { fontSize: 12, color: '#94A3B8', marginBottom: 2 },
  infoValue: { fontSize: 14, color: '#0F172A', fontWeight: '500' },
  
  // Tutores
  tutorBlock: { borderBottomWidth: 1, borderBottomColor: '#F1F5F9', paddingBottom: 15, marginBottom: 15 },
  tutorHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  tutorName: { fontSize: 15, fontWeight: '600', color: '#0F172A' },
  tutorContact: { flexDirection: 'row', alignItems: 'center', marginTop: 4 },
  tutorContactText: { fontSize: 13, color: '#64748B', marginLeft: 8 },
  
  // Asistencias
  weekBlock: { borderBottomWidth: 1, borderBottomColor: '#F1F5F9', paddingBottom: 20, marginBottom: 20 },
  weekHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 },
  weekTitle: { fontSize: 15, fontWeight: '600', color: '#0F172A' },
  weekDates: { fontSize: 13, color: '#94A3B8', marginTop: 2 },
  daysRow: { flexDirection: 'row', justifyContent: 'space-between', gap: 10 },
  dayBox: { flex: 1, height: 60, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
  dayPresentBg: { backgroundColor: '#D1F4E0' },
  dayAbsentBg: { backgroundColor: '#FEE2E2' },
  dayText: { fontSize: 12, fontWeight: '600', marginBottom: 4 },
  dayPresentText: { color: '#11784A' },
  dayAbsentText: { color: '#EF4444' },
  
  noBorder: { borderBottomWidth: 0, paddingBottom: 0, marginBottom: 0 }
});