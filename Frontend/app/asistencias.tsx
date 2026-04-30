import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Platform,
  useWindowDimensions,
  TextInput
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// Registros iniciales (Simulando el día actual)
const initialLogs = [
  { id: '1003', beneficiaryId: 'BEN-005', name: 'Carlos Ruiz', date: '29 Abr 2026', time: '14:15 PM', type: 'Salida' },
  { id: '1002', beneficiaryId: 'BEN-002', name: 'Sofía Martínez', date: '29 Abr 2026', time: '08:20 AM', type: 'Entrada' },
  { id: '1001', beneficiaryId: 'BEN-001', name: 'Mateo Ruiz', date: '29 Abr 2026', time: '08:15 AM', type: 'Entrada' },
];

export default function AsistenciasScreen() {
  const { width } = useWindowDimensions();
  const isDesktop = width > 1024;
  const isMobile = width < 768;
  const insets = useSafeAreaInsets();

  const [isSidebarOpen, setIsSidebarOpen] = useState(!isMobile);
  const [activeMenu, setActiveMenu] = useState('asistencias');
  const sidebarWidth = isSidebarOpen ? 260 : 80;

  // Estado para el reloj en vivo
  const [currentTime, setCurrentTime] = useState(new Date());

  // Estados para el registro rápido
  const [logs, setLogs] = useState(initialLogs);
  const [scanId, setScanId] = useState('');
  const [scanType, setScanType] = useState('Entrada');

  // Efecto para actualizar el reloj cada segundo
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Formatear hora y fecha actual
  const timeString = currentTime.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  const dateString = currentTime.toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

  const handleQuickScan = () => {
    if (!scanId) {
      alert("Ingresa un ID de beneficiario para registrar.");
      return;
    }

    const newLog = {
      id: Math.floor(Math.random() * 10000).toString(),
      beneficiaryId: scanId.toUpperCase(),
      name: 'Usuario Registrado', // En un sistema real, esto buscaría el nombre en la BD
      date: '29 Abr 2026',
      time: currentTime.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      type: scanType
    };

    setLogs([newLog, ...logs]);
    setScanId('');
  };

  return (
    <View style={styles.mainWrapper}>
      <StatusBar style="dark" />

      {/* --- SIDEBAR --- */}
      {(isDesktop || isSidebarOpen) && (
        <View style={[styles.sidebar, { 
          width: isDesktop ? sidebarWidth : 260, 
          position: isDesktop ? 'relative' : 'absolute', 
          zIndex: 100,
          height: isMobile ? '100%' : 'auto',
          paddingTop: isMobile ? insets.top + 20 : 20 
        }]}>
          <View style={styles.sidebarTop}>
            <View style={styles.sidebarHeader}>
              <View style={styles.logoMini}>
                <MaterialCommunityIcons name="view-dashboard" size={24} color="white" />
              </View>
              {isSidebarOpen && (
                <View>
                  <Text style={styles.brandTitle}>Proyecto Impacto</Text>
                  <Text style={styles.brandSubtitle}>Panel de Control</Text>
                </View>
              )}
            </View>

            {isDesktop && (
              <TouchableOpacity style={styles.collapseBtn} onPress={() => setIsSidebarOpen(!isSidebarOpen)}>
                <MaterialCommunityIcons name={isSidebarOpen ? "chevron-left" : "menu"} size={20} color="#64748B" />
              </TouchableOpacity>
            )}

            <View style={styles.menuContainer}>
              {[
                { id: 'dashboard', icon: 'view-dashboard-outline', label: 'Dashboard', route: '/dashboard' },
                { id: 'ninos', icon: 'account-group-outline', label: 'Niños', route: '/ninos' },
                { id: 'beneficiarios', icon: 'card-account-details-outline', label: 'Beneficiarios', route: '/beneficiarios' },
                { id: 'asistencias', icon: 'clock-check-outline', label: 'Asistencias', route: '/asistencias' },
                { id: 'donativos', icon: 'currency-usd', label: 'Donativos', route: '/donativos' },
                { id: 'gastos', icon: 'cart-arrow-up', label: 'Gastos', route: '/gastos' },
                { id: 'usuarios', icon: 'account-multiple-plus', label: 'Usuarios', route: '/usuarios' },
                { id: 'perfil', icon: 'shield-account-outline', label: 'Mi Cuenta', route: '/perfil' },
                { id: 'config', icon: 'cog-outline', label: 'Configuración', route: null },
              ].map((item) => (
                <TouchableOpacity
                  key={item.id}
                  style={[styles.menuItem, activeMenu === item.id && styles.menuItemActive, !isSidebarOpen && { justifyContent: 'center' }]}
                  onPress={() => {
                    setActiveMenu(item.id);
                    if (item.route) router.push(item.route as any);
                  }}
                >
                  <MaterialCommunityIcons name={item.icon as any} size={22} color={activeMenu === item.id ? 'white' : '#64748B'} />
                  {isSidebarOpen && <Text style={[styles.menuText, activeMenu === item.id && styles.menuTextActive]}>{item.label}</Text>}
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>
      )}

      {/* --- CONTENIDO DE ASISTENCIA --- */}
      <View style={styles.contentArea}>
        {!isDesktop && (
          <View style={[styles.mobileHeader, { height: 60 + insets.top, paddingTop: 12 + insets.top }]}>
            <TouchableOpacity onPress={() => setIsSidebarOpen(!isSidebarOpen)}>
              <MaterialCommunityIcons name={isSidebarOpen ? "close" : "menu"} size={28} color="#0F172A" />
            </TouchableOpacity>
            <Text style={styles.mobileTitle}>Asistencias</Text>
          </View>
        )}

        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

          <View style={styles.pageHeader}>
            <Text style={styles.pageTitle}>Terminal de Accesos</Text>
            <Text style={styles.pageSubtitle}>Registro en tiempo real de entradas y salidas</Text>
          </View>

          {/* DISEÑO DIVIDIDO (SORPRESA) */}
          <View style={[styles.splitLayout, { flexDirection: isDesktop ? 'row' : 'column' }]}>

            {/* COLUMNA IZQUIERDA: Panel de Registro Rápido */}
            <View style={styles.leftCol}>
              <View style={styles.scannerCard}>

                {/* Reloj en vivo */}
                <View style={styles.clockContainer}>
                  <MaterialCommunityIcons name="clock-outline" size={24} color="#00BFA5" />
                  <Text style={styles.clockTime}>{timeString}</Text>
                  <Text style={styles.clockDate}>{dateString.charAt(0).toUpperCase() + dateString.slice(1)}</Text>
                </View>

                <View style={styles.scannerDivider} />

                {/* Formulario de Escaneo */}
                <Text style={styles.scanLabel}>Escanear o ingresar ID del Beneficiario</Text>
                <View style={styles.scanInputWrapper}>
                  <MaterialCommunityIcons name="barcode-scan" size={22} color="#94A3B8" style={styles.scanIcon} />
                  <TextInput
                    style={styles.scanInput as any}
                    placeholder="Ej. BEN-001"
                    placeholderTextColor="#64748B"
                    value={scanId}
                    onChangeText={setScanId}
                    autoCapitalize="characters"
                  />
                </View>

                <Text style={styles.scanLabel}>Tipo de Registro</Text>
                <View style={styles.typeSelectorRow}>
                  <TouchableOpacity
                    style={[styles.typeBtn, scanType === 'Entrada' && styles.typeBtnIn]}
                    onPress={() => setScanType('Entrada')}
                  >
                    <MaterialCommunityIcons name="login" size={20} color={scanType === 'Entrada' ? '#065F46' : '#64748B'} />
                    <Text style={[styles.typeBtnText, scanType === 'Entrada' && { color: '#065F46' }]}>Entrada</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={[styles.typeBtn, scanType === 'Salida' && styles.typeBtnOut]}
                    onPress={() => setScanType('Salida')}
                  >
                    <MaterialCommunityIcons name="logout" size={20} color={scanType === 'Salida' ? '#991B1B' : '#64748B'} />
                    <Text style={[styles.typeBtnText, scanType === 'Salida' && { color: '#991B1B' }]}>Salida</Text>
                  </TouchableOpacity>
                </View>

                <TouchableOpacity style={styles.registerBtn} onPress={handleQuickScan}>
                  <Text style={styles.registerBtnText}>Registrar Asistencia</Text>
                  <MaterialCommunityIcons name="check-circle-outline" size={20} color="white" />
                </TouchableOpacity>

              </View>
            </View>

            {/* COLUMNA DERECHA: Línea de Tiempo (Live Feed) */}
            <View style={styles.rightCol}>
              <View style={styles.feedCard}>
                <View style={styles.feedHeader}>
                  <Text style={styles.feedTitle}>Historial del Día</Text>
                  <View style={styles.liveIndicator}>
                    <View style={styles.liveDot} />
                    <Text style={styles.liveText}>En vivo</Text>
                  </View>
                </View>

                <View style={styles.timelineContainer}>
                  {logs.map((log, index) => (
                    <View key={log.id} style={styles.timelineItem}>

                      {/* Nodo y línea vertical */}
                      <View style={styles.timelineNodeContainer}>
                        <View style={[styles.timelineNode, { backgroundColor: log.type === 'Entrada' ? '#10B981' : '#EF4444' }]} />
                        {/* No mostrar línea debajo del último elemento */}
                        {index !== logs.length - 1 && <View style={styles.timelineLine} />}
                      </View>

                      {/* Tarjeta del registro */}
                      <View style={styles.timelineContent}>
                        <View style={styles.logHeader}>
                          <Text style={styles.logTime}>{log.time}</Text>
                          <View style={[styles.typeBadge, { backgroundColor: log.type === 'Entrada' ? '#D1FAE5' : '#FEE2E2' }]}>
                            <Text style={[styles.typeBadgeText, { color: log.type === 'Entrada' ? '#065F46' : '#991B1B' }]}>{log.type}</Text>
                          </View>
                        </View>
                        <Text style={styles.logName}>{log.name}</Text>
                        <View style={styles.logIdContainer}>
                          <MaterialCommunityIcons name="card-account-details-outline" size={14} color="#94A3B8" />
                          <Text style={styles.logIdText}>ID: {log.beneficiaryId}</Text>
                          <Text style={styles.logDateText}> • {log.date}</Text>
                        </View>
                      </View>

                    </View>
                  ))}
                </View>

              </View>
            </View>

          </View>
        </ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  mainWrapper: { flex: 1, backgroundColor: '#F8FAFC', flexDirection: 'row' },

  sidebarOverlay: { position: 'absolute', width: '100%', height: '100%', backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 100 },
  sidebar: { height: '100%', backgroundColor: 'white', paddingVertical: 20, borderRightWidth: 1, borderRightColor: '#E2E8F0', justifyContent: 'space-between', ...Platform.select({ web: { position: 'sticky', top: 0 } }) },
  sidebarTop: { flex: 1 },
  sidebarHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 30, paddingHorizontal: 20 },
  logoMini: { width: 40, height: 40, backgroundColor: '#00BFA5', borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  brandTitle: { fontSize: 15, fontWeight: '800', color: '#0F172A' },
  brandSubtitle: { fontSize: 11, color: '#64748B' },
  collapseBtn: { alignSelf: 'center', padding: 8, backgroundColor: '#F1F5F9', borderRadius: 8, marginBottom: 20 },
  menuContainer: { paddingHorizontal: 10 },
  menuItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12, paddingHorizontal: 15, borderRadius: 12, marginBottom: 4 },
  menuItemActive: { backgroundColor: '#00BFA5' },
  menuText: { fontSize: 14, fontWeight: '600', color: '#64748B', marginLeft: 12 },
  menuTextActive: { color: 'white' },

  contentArea: { flex: 1 },
  mobileHeader: { height: 60, backgroundColor: 'white', flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, paddingTop: 12, borderBottomWidth: 1, borderBottomColor: '#E2E8F0' },
  mobileTitle: { fontSize: 18, fontWeight: '700', color: '#0F172A', marginLeft: 15 },
  scrollContent: { padding: 30 },

  pageHeader: { marginBottom: 30 },
  pageTitle: { fontSize: 28, fontWeight: '800', color: '#0F172A' },
  pageSubtitle: { fontSize: 15, color: '#64748B', marginTop: 4 },

  // -- DISEÑO DIVIDIDO --
  splitLayout: { gap: 25 },
  leftCol: { flex: 1 },
  rightCol: { flex: 1.5 },

  // -- Panel de Escaneo (Izquierda) --
  scannerCard: { backgroundColor: '#0F172A', borderRadius: 24, padding: 30, ...Platform.select({ web: { boxShadow: '0 10px 25px rgba(0,0,0,0.1)' } }) },
  clockContainer: { alignItems: 'center', marginBottom: 15 },
  clockTime: { fontSize: 48, fontWeight: '800', color: 'white', letterSpacing: 2, marginTop: 10 },
  clockDate: { fontSize: 14, color: '#94A3B8', fontWeight: '500', marginTop: 4 },
  scannerDivider: { height: 1, backgroundColor: '#1E293B', marginVertical: 25 },

  scanLabel: { fontSize: 13, fontWeight: '600', color: '#94A3B8', marginBottom: 10 },
  scanInputWrapper: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#1E293B', borderRadius: 12, paddingHorizontal: 15, marginBottom: 25, borderWidth: 1, borderColor: '#334155' },
  scanIcon: { marginRight: 10 },
  scanInput: { flex: 1, height: 55, color: 'white', fontSize: 18, fontWeight: '700', letterSpacing: 1, ...Platform.select({ web: { outlineStyle: 'none' } }) },

  typeSelectorRow: { flexDirection: 'row', gap: 10, marginBottom: 30 },
  typeBtn: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 14, borderRadius: 12, backgroundColor: '#1E293B', borderWidth: 1, borderColor: '#334155' },
  typeBtnIn: { backgroundColor: '#D1FAE5', borderColor: '#10B981' },
  typeBtnOut: { backgroundColor: '#FEE2E2', borderColor: '#EF4444' },
  typeBtnText: { fontSize: 15, fontWeight: '700', color: '#94A3B8', marginLeft: 8 },

  registerBtn: { backgroundColor: '#00BFA5', flexDirection: 'row', justifyContent: 'center', alignItems: 'center', paddingVertical: 18, borderRadius: 14, gap: 10 },
  registerBtnText: { color: 'white', fontSize: 16, fontWeight: '800' },

  // -- Timeline Feed (Derecha) --
  feedCard: { flex: 1, backgroundColor: 'white', borderRadius: 24, padding: 30, borderWidth: 1, borderColor: '#E2E8F0', ...Platform.select({ web: { boxShadow: '0 4px 15px rgba(0,0,0,0.02)' } }) },
  feedHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 30 },
  feedTitle: { fontSize: 18, fontWeight: '700', color: '#0F172A' },
  liveIndicator: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FEF2F2', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 10 },
  liveDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#EF4444', marginRight: 6 },
  liveText: { fontSize: 12, fontWeight: '700', color: '#EF4444' },

  timelineContainer: { paddingLeft: 10 },
  timelineItem: { flexDirection: 'row', marginBottom: 20 },

  timelineNodeContainer: { alignItems: 'center', width: 20, marginRight: 15 },
  timelineNode: { width: 14, height: 14, borderRadius: 7, zIndex: 2, borderWidth: 3, borderColor: 'white', ...Platform.select({ web: { boxShadow: '0 0 0 1px #E2E8F0' } }) },
  timelineLine: { position: 'absolute', top: 14, bottom: -25, width: 2, backgroundColor: '#E2E8F0', zIndex: 1 },

  timelineContent: { flex: 1, backgroundColor: '#F8FAFC', padding: 15, borderRadius: 16, borderWidth: 1, borderColor: '#F1F5F9', marginTop: -5 },
  logHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 },
  logTime: { fontSize: 14, fontWeight: '700', color: '#0F172A' },
  typeBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 6 },
  typeBadgeText: { fontSize: 11, fontWeight: '800' },

  logName: { fontSize: 16, fontWeight: '700', color: '#334155', marginBottom: 8 },
  logIdContainer: { flexDirection: 'row', alignItems: 'center' },
  logIdText: { fontSize: 13, color: '#64748B', marginLeft: 4, fontWeight: '600' },
  logDateText: { fontSize: 12, color: '#94A3B8' },
});