import React, { useState } from 'react';
import { 
  StyleSheet, 
  View, 
  Text, 
  ScrollView, 
  TouchableOpacity, 
  Platform,
  useWindowDimensions,
  TextInput,
  Modal
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// Datos iniciales de prueba
const initialDonations = [
  { id: '104', donor: 'Brandon Gael Quijano Saavedra', date: '29 Abr 2026', time: '10:30 AM', amount: 40000, method: 'Transferencia', status: 'Completado' },
  { id: '103', donor: 'Empresa Local S.A. de C.V.', date: '28 Abr 2026', time: '16:45 PM', amount: 15000, method: 'Cheque', status: 'Completado' },
  { id: '102', donor: 'Anónimo', date: '28 Abr 2026', time: '09:15 AM', amount: 800, method: 'Efectivo', status: 'Pendiente' },
  { id: '101', donor: 'María Fernanda López', date: '27 Abr 2026', time: '12:00 PM', amount: 1200, method: 'Tarjeta', status: 'Completado' },
];

export default function DonativosScreen() {
  const { width } = useWindowDimensions();
  const isDesktop = width > 1024;
  const isMobile = width < 768;
  const insets = useSafeAreaInsets();
  
  const [isSidebarOpen, setIsSidebarOpen] = useState(!isMobile);
  const [activeMenu, setActiveMenu] = useState('donativos'); 
  const sidebarWidth = isSidebarOpen ? 260 : 80;

  // Estados para la Lista y el Buscador
  const [donations, setDonations] = useState(initialDonations);
  const [searchQuery, setSearchQuery] = useState('');

  // Estados para el Modal de Nuevo Donativo
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [newDonor, setNewDonor] = useState('');
  const [newAmount, setNewAmount] = useState('');
  const [newMethod, setNewMethod] = useState('Efectivo');
  const [newStatus, setNewStatus] = useState('Completado');

  // Lógica del Buscador en Vivo
  const filteredDonations = donations.filter(item => 
    item.donor.toLowerCase().includes(searchQuery.toLowerCase()) || 
    item.id.includes(searchQuery)
  );

  // Función para guardar el nuevo donativo
  const handleSaveDonation = () => {
    if (!newDonor || !newAmount) {
      alert("Por favor ingresa el nombre y el monto.");
      return;
    }

    const newDonation = {
      id: Math.floor(Math.random() * 1000).toString(),
      donor: newDonor,
      date: '29 Abr 2026', // En producción esto será dinámico
      time: '12:00 PM',
      amount: parseFloat(newAmount),
      method: newMethod,
      status: newStatus
    };

    // Agregamos el nuevo donativo al inicio de la lista
    setDonations([newDonation, ...donations]);
    
    // Limpiamos el formulario y cerramos el modal
    setNewDonor('');
    setNewAmount('');
    setNewMethod('Efectivo');
    setNewStatus('Completado');
    setIsModalVisible(false);
  };

  const MetricCard = ({ title, amount, subtitle, icon, color }: any) => (
    <View style={styles.metricCard}>
      <View style={[styles.iconContainer, { backgroundColor: `${color}15` }]}>
        <MaterialCommunityIcons name={icon} size={28} color={color} />
      </View>
      <View style={styles.metricInfo}>
        <Text style={styles.metricTitle}>{title}</Text>
        <Text style={styles.metricAmount}>{amount}</Text>
        <Text style={styles.metricSubtitle}>{subtitle}</Text>
      </View>
    </View>
  );

  return (
    <View style={styles.mainWrapper}>
      <StatusBar style="dark" />

      {/* --- SIDEBAR --- */}
      {(isDesktop || isSidebarOpen) && (
        <>
          {isMobile && isSidebarOpen && (
            <TouchableOpacity 
              style={styles.sidebarOverlay} 
              onPress={() => setIsSidebarOpen(false)} 
              activeOpacity={1}
            />
          )}
          <View style={[styles.sidebar, { 
            width: isDesktop ? sidebarWidth : 260, 
            position: isMobile ? 'absolute' : isDesktop ? 'relative' : 'absolute', 
            zIndex: 101,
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

              {(isDesktop || isMobile) && (
                <TouchableOpacity 
                  style={styles.collapseBtn} 
                  onPress={() => setIsSidebarOpen(!isSidebarOpen)}
                >
                  <MaterialCommunityIcons 
                    name={isMobile ? "close" : (isSidebarOpen ? "chevron-left" : "menu")} 
                    size={20} 
                    color="#64748B" 
                  />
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
                  { id: 'perfil', icon: 'shield-account-outline', label: 'Mi Cuenta', route: '/perfil' },
                  { id: 'usuarios', icon: 'account-multiple-plus', label: 'Usuarios', route: '/usuarios' },
                  { id: 'config', icon: 'cog-outline', label: 'Configuración', route: null },
                ].map((item) => (
                  <TouchableOpacity 
                    key={item.id}
                    style={[styles.menuItem, activeMenu === item.id && styles.menuItemActive, !isSidebarOpen && { justifyContent: 'center' }]}
                    onPress={() => {
                      setActiveMenu(item.id);
                      if (item.route) router.push(item.route as any);
                      if (isMobile) setIsSidebarOpen(false);
                    }}
                  >
                    <MaterialCommunityIcons name={item.icon as any} size={22} color={activeMenu === item.id ? 'white' : '#64748B'} />
                    {isSidebarOpen && <Text style={[styles.menuText, activeMenu === item.id && styles.menuTextActive]}>{item.label}</Text>}
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            <View style={styles.sidebarFooter}>
              <View style={[styles.profileTag, !isSidebarOpen && { justifyContent: 'center', paddingHorizontal: 0 }]}>
                <MaterialCommunityIcons name="shield-account" size={20} color="#00BFA5" />
                {isSidebarOpen && <Text style={styles.profileName} numberOfLines={1}>Yeyo Diaz I.S.C.</Text>}
              </View>
              <TouchableOpacity style={[styles.logoutBtn, !isSidebarOpen && { justifyContent: 'center' }]} onPress={() => router.replace('/login')}>
                <MaterialCommunityIcons name="logout" size={20} color="#64748B" />
                {isSidebarOpen && <Text style={styles.menuText}>Cerrar Sesión</Text>}
              </TouchableOpacity>
            </View>
          </View>
        </>
      )}

      {/* --- CONTENIDO --- */}
      <View style={styles.contentArea}>
        {!isDesktop && (
          <View style={[styles.mobileHeader, { height: 60 + insets.top, paddingTop: insets.top }]}>
            <TouchableOpacity onPress={() => setIsSidebarOpen(!isSidebarOpen)}>
              <MaterialCommunityIcons name="menu" size={28} color="#0F172A" />
            </TouchableOpacity>
            <Text style={styles.mobileTitle}>Donativos</Text>
          </View>
        )}

        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          
          <View style={[styles.headerContainer, { flexDirection: isDesktop ? 'row' : 'column', alignItems: isDesktop ? 'center' : 'flex-start' }]}>
            <View>
              <Text style={styles.pageTitle}>Control de Donativos</Text>
              <Text style={styles.pageSubtitle}>Analíticas e historial de aportaciones financieras</Text>
            </View>
            
            {/* BOTÓN PARA ABRIR MODAL */}
            <TouchableOpacity 
              style={[styles.primaryButton, { marginTop: isDesktop ? 0 : 20 }]}
              onPress={() => setIsModalVisible(true)}
            >
              <MaterialCommunityIcons name="plus-circle-outline" size={20} color="white" />
              <Text style={styles.primaryButtonText}>Registrar Donativo</Text>
            </TouchableOpacity>
          </View>

          <View style={[styles.metricsRow, { flexDirection: isDesktop ? 'row' : 'column' }]}>
            <View style={styles.gridCol}><MetricCard title="Recaudado este mes" amount="$28,000.00" subtitle="Meta: $30,000.00" icon="cash-multiple" color="#00BFA5" /></View>
            <View style={styles.gridCol}><MetricCard title="Donantes Activos" amount="124" subtitle="+5 nuevos esta semana" icon="hand-heart" color="#3B82F6" /></View>
            <View style={styles.gridCol}><MetricCard title="Pendientes" amount="$800.00" subtitle="1 donativo por confirmar" icon="clock-outline" color="#F59E0B" /></View>
          </View>

          {/* GRÁFICA */}
          <View style={styles.chartSection}>
            <View style={[styles.historyHeader, { flexDirection: isDesktop ? 'row' : 'column', alignItems: isDesktop ? 'center' : 'stretch' }]}>
              <View>
                <Text style={styles.sectionTitle}>Tendencia de Recaudación</Text>
                <Text style={styles.metricSubtitle}>Últimos 6 meses de flujo de caja</Text>
              </View>
              <View style={[styles.chartLegend, { marginTop: isDesktop ? 0 : 10, alignSelf: isDesktop ? 'auto' : 'flex-start' }]}>
                <MaterialCommunityIcons name="circle" size={10} color="#00BFA5" />
                <Text style={styles.legendText}>Ingresos Completados</Text>
              </View>
            </View>

            <View style={styles.barChartContainer}>
              <View style={styles.yAxis}>
                <Text style={styles.axisText}>$30k</Text>
                <Text style={styles.axisText}>$20k</Text>
                <Text style={styles.axisText}>$10k</Text>
                <Text style={styles.axisText}>$0</Text>
              </View>

              <View style={styles.barsArea}>
                <View style={styles.gridLine} />
                <View style={[styles.gridLine, { bottom: '33%' }]} />
                <View style={[styles.gridLine, { bottom: '66%' }]} />
                <View style={[styles.gridLine, { bottom: '100%' }]} />

                {[
                  { month: 'Nov', val: '45%' }, { month: 'Dic', val: '80%' }, 
                  { month: 'Ene', val: '30%' }, { month: 'Feb', val: '65%' }, 
                  { month: 'Mar', val: '50%' }, { month: 'Abr', val: '92%' }
                ].map((item, index) => (
                  <View key={index} style={styles.barWrapper}>
                    <View style={styles.barTrack}>
                      <View style={[styles.barFill, { height: item.val as any }]} />
                    </View>
                    <Text style={styles.barLabel}>{item.month}</Text>
                  </View>
                ))}
              </View>
            </View>
          </View>

          {/* HISTORIAL Y BUSCADOR */}
          <View style={styles.historySection}>
            <View style={[styles.historyHeader, { flexDirection: isDesktop ? 'row' : 'column', alignItems: isDesktop ? 'center' : 'stretch' }]}>
              <Text style={styles.sectionTitle}>Historial de Transacciones</Text>
              
              <View style={[styles.searchBar, { width: isDesktop ? 300 : 'auto', marginTop: isDesktop ? 0 : 15 }]}>
                <MaterialCommunityIcons name="magnify" size={20} color="#94A3B8" />
                <TextInput 
                  style={styles.searchInput as any} 
                  placeholder="Buscar donante o folio..." 
                  placeholderTextColor="#94A3B8"
                  value={searchQuery}
                  onChangeText={setSearchQuery} // Vinculado al estado de búsqueda
                />
              </View>
            </View>

            <View style={styles.listContainer}>
              {/* Iteramos sobre los donativos FILTRADOS */}
              {filteredDonations.length > 0 ? (
                filteredDonations.map((item) => (
                  <View key={item.id} style={styles.donationRow}>
                    <View style={styles.methodIcon}>
                      <MaterialCommunityIcons 
                        name={item.method === 'Efectivo' ? 'cash' : item.method === 'Transferencia' ? 'bank-transfer' : 'credit-card-outline'} 
                        size={24} 
                        color="#64748B" 
                      />
                    </View>

                    <View style={styles.donorInfo}>
                      <Text style={styles.donorName}>{item.donor}</Text>
                      <View style={styles.dateTimeContainer}>
                        <MaterialCommunityIcons name="calendar-blank" size={12} color="#94A3B8" />
                        <Text style={styles.dateText}>{item.date} • {item.time}</Text>
                        <Text style={styles.methodText}> • {item.method}</Text>
                      </View>
                    </View>

                    <View style={styles.amountInfo}>
                      <Text style={styles.amountText}>${item.amount.toLocaleString('en-US', {minimumFractionDigits: 2})}</Text>
                      <View style={[styles.statusBadge, { backgroundColor: item.status === 'Completado' ? '#D1FAE5' : '#FEF3C7' }]}>
                        <Text style={[styles.statusText, { color: item.status === 'Completado' ? '#065F46' : '#92400E' }]}>{item.status}</Text>
                      </View>
                    </View>
                  </View>
                ))
              ) : (
                <View style={{ padding: 30, alignItems: 'center' }}>
                  <MaterialCommunityIcons name="file-search-outline" size={40} color="#CBD5E1" />
                  <Text style={{ marginTop: 10, color: '#94A3B8' }}>No se encontraron donativos</Text>
                </View>
              )}
            </View>
          </View>
        </ScrollView>
      </View>

      {/* --- MODAL FLOTANTE: REGISTRO DE DONATIVO --- */}
      <Modal
        visible={isModalVisible}
        transparent={true}
        animationType="fade"
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Registrar Donativo</Text>
              <TouchableOpacity onPress={() => setIsModalVisible(false)}>
                <MaterialCommunityIcons name="close" size={24} color="#64748B" />
              </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
              <Text style={styles.inputLabel}>Nombre del Donante</Text>
              <TextInput 
                style={styles.modalInput as any}
                placeholder="Ej. Empresa Local S.A."
                value={newDonor}
                onChangeText={setNewDonor}
              />

              <Text style={styles.inputLabel}>Monto (MXN)</Text>
              <TextInput 
                style={styles.modalInput as any}
                placeholder="Ej. 1500"
                keyboardType="numeric"
                value={newAmount}
                onChangeText={setNewAmount}
              />

              <Text style={styles.inputLabel}>Método de Pago</Text>
              <View style={styles.pillContainer}>
                {['Efectivo', 'Transferencia', 'Tarjeta'].map((method) => (
                  <TouchableOpacity 
                    key={method}
                    style={[styles.pillBtn, newMethod === method && styles.pillBtnActive]}
                    onPress={() => setNewMethod(method)}
                  >
                    <Text style={[styles.pillText, newMethod === method && styles.pillTextActive]}>{method}</Text>
                  </TouchableOpacity>
                ))}
              </View>

              <Text style={styles.inputLabel}>Estatus</Text>
              <View style={styles.pillContainer}>
                {['Completado', 'Pendiente'].map((status) => (
                  <TouchableOpacity 
                    key={status}
                    style={[styles.pillBtn, newStatus === status && styles.pillBtnActive]}
                    onPress={() => setNewStatus(status)}
                  >
                    <Text style={[styles.pillText, newStatus === status && styles.pillTextActive]}>{status}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </ScrollView>

            <View style={styles.modalFooter}>
              <TouchableOpacity style={styles.cancelBtn} onPress={() => setIsModalVisible(false)}>
                <Text style={styles.cancelBtnText}>Cancelar</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.saveBtn} onPress={handleSaveDonation}>
                <Text style={styles.saveBtnText}>Guardar Donativo</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

    </View>
  );
}

const styles = StyleSheet.create({
  mainWrapper: { flex: 1, backgroundColor: '#F8FAFC', flexDirection: 'row' },
  
  // -- Sidebar & Layout General (Sin cambios) --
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
  sidebarFooter: { borderTopWidth: 1, borderTopColor: '#F1F5F9', paddingTop: 20, paddingHorizontal: 10 },
  profileTag: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#E6FDF9', padding: 12, borderRadius: 12, marginBottom: 10 },
  profileName: { fontSize: 13, fontWeight: '700', color: '#0F172A', marginLeft: 10, flex: 1 },
  logoutBtn: { flexDirection: 'row', alignItems: 'center', padding: 12 },

  contentArea: { flex: 1 },
  mobileHeader: { height: 60, backgroundColor: 'white', flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, borderBottomWidth: 1, borderBottomColor: '#E2E8F0' },
  mobileTitle: { fontSize: 18, fontWeight: '700', color: '#0F172A', marginLeft: 15 },
  scrollContent: { padding: 30 },
  
  headerContainer: { justifyContent: 'space-between', marginBottom: 30 },
  pageTitle: { fontSize: 28, fontWeight: '800', color: '#0F172A' },
  pageSubtitle: { fontSize: 15, color: '#64748B', marginTop: 4 },
  primaryButton: { backgroundColor: '#00BFA5', flexDirection: 'row', paddingHorizontal: 20, paddingVertical: 14, borderRadius: 12, alignItems: 'center', ...Platform.select({ web: { cursor: 'pointer' } }) },
  primaryButtonText: { color: 'white', fontWeight: '700', fontSize: 15, marginLeft: 8 },

  metricsRow: { gap: 20, marginBottom: 25 },
  gridCol: { flex: 1 },
  metricCard: { backgroundColor: 'white', borderRadius: 20, padding: 20, flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#E2E8F0', ...Platform.select({ web: { boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)' } }) },
  iconContainer: { width: 54, height: 54, borderRadius: 16, justifyContent: 'center', alignItems: 'center', marginRight: 15 },
  metricInfo: { flex: 1 },
  metricTitle: { fontSize: 13, color: '#64748B', fontWeight: '600', marginBottom: 4 },
  metricAmount: { fontSize: 22, fontWeight: '800', color: '#0F172A', marginBottom: 2 },
  metricSubtitle: { fontSize: 12, color: '#94A3B8' },

  chartSection: { backgroundColor: 'white', borderRadius: 24, padding: 25, borderWidth: 1, borderColor: '#E2E8F0', marginBottom: 25, ...Platform.select({ web: { boxShadow: '0 4px 15px rgba(0,0,0,0.03)' } }) },
  chartLegend: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F1F5F9', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20 },
  legendText: { fontSize: 12, color: '#64748B', marginLeft: 6, fontWeight: '600' },
  barChartContainer: { height: 220, flexDirection: 'row', marginTop: 10 },
  yAxis: { justifyContent: 'space-between', paddingRight: 15, paddingBottom: 25 },
  axisText: { fontSize: 11, color: '#94A3B8', fontWeight: '600' },
  barsArea: { flex: 1, flexDirection: 'row', justifyContent: 'space-around', alignItems: 'flex-end', borderLeftWidth: 1, borderBottomWidth: 1, borderColor: '#E2E8F0', paddingBottom: 25 },
  gridLine: { position: 'absolute', left: 0, right: 0, height: 1, backgroundColor: '#F1F5F9', zIndex: -1 },
  barWrapper: { alignItems: 'center', width: 45, height: '100%', justifyContent: 'flex-end' },
  barTrack: { width: 32, height: '100%', backgroundColor: '#F1F5F9', borderRadius: 6, justifyContent: 'flex-end', overflow: 'hidden' },
  barFill: { width: '100%', backgroundColor: '#00BFA5', borderRadius: 6 },
  barLabel: { fontSize: 11, color: '#64748B', position: 'absolute', bottom: -25, fontWeight: '600' },

  historySection: { flex: 1, backgroundColor: 'white', borderRadius: 24, padding: 25, borderWidth: 1, borderColor: '#E2E8F0', ...Platform.select({ web: { boxShadow: '0 4px 15px rgba(0,0,0,0.03)' } }) },
  historyHeader: { justifyContent: 'space-between', marginBottom: 25, gap: 15 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: '#0F172A' },
  searchBar: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F1F5F9', borderRadius: 10, paddingHorizontal: 15, height: 44 },
  searchInput: { flex: 1, marginLeft: 10, fontSize: 14, color: '#0F172A', ...Platform.select({ web: { outlineStyle: 'none' } }) },

  listContainer: { flex: 1 },
  donationRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: '#F1F5F9' },
  methodIcon: { width: 48, height: 48, backgroundColor: '#F8FAFC', borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginRight: 15, borderWidth: 1, borderColor: '#E2E8F0' },
  donorInfo: { flex: 1, justifyContent: 'center' },
  donorName: { fontSize: 15, fontWeight: '700', color: '#0F172A', marginBottom: 4 },
  dateTimeContainer: { flexDirection: 'row', alignItems: 'center' },
  dateText: { fontSize: 12, color: '#64748B', marginLeft: 4 },
  methodText: { fontSize: 12, color: '#94A3B8', fontWeight: '500' },
  amountInfo: { alignItems: 'flex-end', justifyContent: 'center' },
  amountText: { fontSize: 16, fontWeight: '800', color: '#00BFA5', marginBottom: 6 },
  statusBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 6 },
  statusText: { fontSize: 11, fontWeight: '700' },

  // -- ESTILOS DEL MODAL --
  modalOverlay: { flex: 1, backgroundColor: 'rgba(15, 23, 42, 0.5)', justifyContent: 'center', alignItems: 'center', padding: 20 },
  modalContainer: { width: '100%', maxWidth: 500, backgroundColor: 'white', borderRadius: 24, padding: 30, maxHeight: '90%', ...Platform.select({ web: { boxShadow: '0 10px 25px rgba(0,0,0,0.1)' } }) },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 25 },
  modalTitle: { fontSize: 20, fontWeight: '800', color: '#0F172A' },
  inputLabel: { fontSize: 13, fontWeight: '600', color: '#64748B', marginBottom: 8, marginTop: 15 },
  modalInput: { backgroundColor: '#F8FAFC', borderWidth: 1, borderColor: '#E2E8F0', borderRadius: 10, padding: 12, fontSize: 15, color: '#0F172A', ...Platform.select({ web: { outlineStyle: 'none' } }) },
  
  pillContainer: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  pillBtn: { paddingHorizontal: 16, paddingVertical: 10, borderRadius: 20, backgroundColor: '#F1F5F9', borderWidth: 1, borderColor: '#E2E8F0' },
  pillBtnActive: { backgroundColor: '#E6FDF9', borderColor: '#00BFA5' },
  pillText: { fontSize: 13, fontWeight: '600', color: '#64748B' },
  pillTextActive: { color: '#00BFA5' },

  modalFooter: { flexDirection: 'row', justifyContent: 'flex-end', gap: 15, marginTop: 30, paddingTop: 20, borderTopWidth: 1, borderTopColor: '#F1F5F9' },
  cancelBtn: { paddingVertical: 12, paddingHorizontal: 20, borderRadius: 10 },
  cancelBtnText: { color: '#64748B', fontWeight: '600', fontSize: 15 },
  saveBtn: { backgroundColor: '#00BFA5', paddingVertical: 12, paddingHorizontal: 20, borderRadius: 10 },
  saveBtnText: { color: 'white', fontWeight: '700', fontSize: 15 },
});