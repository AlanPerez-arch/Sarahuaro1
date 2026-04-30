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

// Datos iniciales de prueba para Gastos
const initialExpenses = [
  { id: '501', concept: 'Compra de Despensa Mensual', date: '29 Abr 2026', category: 'Alimentación', amount: 8500, status: 'Pagado' },
  { id: '502', concept: 'Combustible Camioneta', date: '28 Abr 2026', category: 'Transporte', amount: 1200, status: 'Pagado' },
  { id: '503', concept: 'Libretas y Colores', date: '27 Abr 2026', category: 'Material', amount: 3400, status: 'Pagado' },
  { id: '504', concept: 'Mantenimiento de Instalaciones', date: '25 Abr 2026', category: 'Operativo', amount: 2500, status: 'Pendiente' },
];

export default function GastosScreen() {
  const { width } = useWindowDimensions();
  const isDesktop = width > 1024;
  const isMobile = width < 768;
  const insets = useSafeAreaInsets();
  
  const [isSidebarOpen, setIsSidebarOpen] = useState(!isMobile);
  const [activeMenu, setActiveMenu] = useState('gastos'); 
  const sidebarWidth = isSidebarOpen ? 260 : 80;

  const [expenses, setExpenses] = useState(initialExpenses);
  const [searchQuery, setSearchQuery] = useState('');

  // Estados del Modal
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [newConcept, setNewConcept] = useState('');
  const [newAmount, setNewAmount] = useState('');
  const [newCategory, setNewCategory] = useState('Alimentación');
  const [newStatus, setNewStatus] = useState('Pagado');

  // Buscador
  const filteredExpenses = expenses.filter(item => 
    item.concept.toLowerCase().includes(searchQuery.toLowerCase()) || 
    item.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSaveExpense = () => {
    if (!newConcept || !newAmount) {
      alert("Por favor ingresa el concepto y el monto.");
      return;
    }

    const newExpense = {
      id: Math.floor(Math.random() * 1000).toString(),
      concept: newConcept,
      date: '30 Abr 2026',
      category: newCategory,
      amount: parseFloat(newAmount),
      status: newStatus
    };

    setExpenses([newExpense, ...expenses]);
    
    setNewConcept('');
    setNewAmount('');
    setNewCategory('Alimentación');
    setNewStatus('Pagado');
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

  // Función para asignar color e icono según la categoría del gasto
  const getCategoryTheme = (category: string) => {
    switch(category) {
      case 'Alimentación': return { color: '#F59E0B', icon: 'food-apple' }; // Naranja
      case 'Transporte': return { color: '#3B82F6', icon: 'bus-school' }; // Azul
      case 'Material': return { color: '#8B5CF6', icon: 'book-open-variant' }; // Morado
      default: return { color: '#64748B', icon: 'cog' }; // Gris (Operativo)
    }
  };

  return (
    <View style={styles.mainWrapper}>
      <StatusBar style="dark" />

      {/* --- SIDEBAR ACTUALIZADA --- */}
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
      )}

      {/* --- CONTENIDO DE GASTOS --- */}
      <View style={styles.contentArea}>
        {!isDesktop && (
          <View style={[styles.mobileHeader, { height: 60 + insets.top, paddingTop: insets.top }]}>
            <TouchableOpacity onPress={() => setIsSidebarOpen(!isSidebarOpen)}>
              <MaterialCommunityIcons name="menu" size={28} color="#0F172A" />
            </TouchableOpacity>
            <Text style={styles.mobileTitle}>Gastos</Text>
          </View>
        )}

        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          
          <View style={[styles.headerContainer, { flexDirection: isDesktop ? 'row' : 'column', alignItems: isDesktop ? 'center' : 'flex-start' }]}>
            <View>
              <Text style={styles.pageTitle}>Gastos Operativos</Text>
              <Text style={styles.pageSubtitle}>Control de salidas y distribución del presupuesto</Text>
            </View>
            
            <TouchableOpacity 
              style={[styles.primaryButton, { marginTop: isDesktop ? 0 : 20 }]}
              onPress={() => setIsModalVisible(true)}
            >
              <MaterialCommunityIcons name="minus-circle-outline" size={20} color="white" />
              <Text style={styles.primaryButtonText}>Registrar Gasto</Text>
            </TouchableOpacity>
          </View>

          {/* MÉTRICAS (Enfoque en Egresos) */}
          <View style={[styles.metricsRow, { flexDirection: isDesktop ? 'row' : 'column' }]}>
            <View style={styles.gridCol}><MetricCard title="Total Gastado (Mes)" amount="$15,600.00" subtitle="52% del presupuesto" icon="wallet-outline" color="#EF4444" /></View>
            <View style={styles.gridCol}><MetricCard title="Categoría Mayor" amount="Alimentación" subtitle="$8,500.00 invertidos" icon="chart-pie" color="#F59E0B" /></View>
            <View style={styles.gridCol}><MetricCard title="Pagos Pendientes" amount="$2,500.00" subtitle="1 factura por liquidar" icon="file-document-outline" color="#64748B" /></View>
          </View>

          {/* GRÁFICA HORIZONTAL (Distribución de Gastos) */}
          <View style={styles.chartSection}>
            <View style={styles.historyHeader}>
              <View>
                <Text style={styles.sectionTitle}>Distribución del Presupuesto</Text>
                <Text style={styles.metricSubtitle}>Desglose de egresos por categoría principal</Text>
              </View>
            </View>

            <View style={styles.horizontalChartContainer}>
              {[
                { name: 'Alimentación', percent: '55%', color: '#F59E0B', amount: '$8,500' },
                { name: 'Material Didáctico', percent: '22%', color: '#8B5CF6', amount: '$3,400' },
                { name: 'Operativo', percent: '16%', color: '#64748B', amount: '$2,500' },
                { name: 'Transporte', percent: '7%', color: '#3B82F6', amount: '$1,200' },
              ].map((cat, index) => (
                <View key={index} style={styles.progressRow}>
                  <View style={styles.progressLabelArea}>
                    <Text style={styles.progressLabel}>{cat.name}</Text>
                    <Text style={styles.progressAmount}>{cat.amount}</Text>
                  </View>
                  <View style={styles.progressTrack}>
                    <View style={[styles.progressFill, { width: cat.percent as any, backgroundColor: cat.color }]} />
                  </View>
                </View>
              ))}
            </View>
          </View>

          {/* HISTORIAL DE GASTOS */}
          <View style={styles.historySection}>
            <View style={[styles.historyHeader, { flexDirection: isDesktop ? 'row' : 'column', alignItems: isDesktop ? 'center' : 'stretch' }]}>
              <Text style={styles.sectionTitle}>Historial de Salidas</Text>
              
              <View style={[styles.searchBar, { width: isDesktop ? 300 : 'auto', marginTop: isDesktop ? 0 : 15 }]}>
                <MaterialCommunityIcons name="magnify" size={20} color="#94A3B8" />
                <TextInput 
                  style={styles.searchInput as any} 
                  placeholder="Buscar concepto o categoría..." 
                  placeholderTextColor="#94A3B8"
                  value={searchQuery}
                  onChangeText={setSearchQuery}
                />
              </View>
            </View>

            <View style={styles.listContainer}>
              {filteredExpenses.length > 0 ? (
                filteredExpenses.map((item) => {
                  const theme = getCategoryTheme(item.category);
                  return (
                    <View key={item.id} style={styles.donationRow}>
                      <View style={[styles.methodIcon, { backgroundColor: `${theme.color}15`, borderColor: `${theme.color}30` }]}>
                        <MaterialCommunityIcons name={theme.icon as any} size={24} color={theme.color} />
                      </View>

                      <View style={styles.donorInfo}>
                        <Text style={styles.donorName}>{item.concept}</Text>
                        <View style={styles.dateTimeContainer}>
                          <View style={[styles.categoryPill, { backgroundColor: `${theme.color}15` }]}>
                            <Text style={[styles.categoryPillText, { color: theme.color }]}>{item.category}</Text>
                          </View>
                          <Text style={styles.dateText}> • {item.date}</Text>
                        </View>
                      </View>

                      <View style={styles.amountInfo}>
                        <Text style={styles.expenseText}>-${item.amount.toLocaleString('en-US', {minimumFractionDigits: 2})}</Text>
                        <View style={[styles.statusBadge, { backgroundColor: item.status === 'Pagado' ? '#F1F5F9' : '#FEF3C7' }]}>
                          <Text style={[styles.statusText, { color: item.status === 'Pagado' ? '#64748B' : '#92400E' }]}>{item.status}</Text>
                        </View>
                      </View>
                    </View>
                  );
                })
              ) : (
                <View style={{ padding: 30, alignItems: 'center' }}>
                  <MaterialCommunityIcons name="receipt" size={40} color="#CBD5E1" />
                  <Text style={{ marginTop: 10, color: '#94A3B8' }}>No se encontraron gastos</Text>
                </View>
              )}
            </View>
          </View>
        </ScrollView>
      </View>

      {/* --- MODAL FLOTANTE: REGISTRO DE GASTO --- */}
      <Modal visible={isModalVisible} transparent={true} animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Registrar Gasto</Text>
              <TouchableOpacity onPress={() => setIsModalVisible(false)}>
                <MaterialCommunityIcons name="close" size={24} color="#64748B" />
              </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
              <Text style={styles.inputLabel}>Concepto del Gasto</Text>
              <TextInput 
                style={styles.modalInput as any}
                placeholder="Ej. Compra de colores y libretas"
                value={newConcept}
                onChangeText={setNewConcept}
              />

              <Text style={styles.inputLabel}>Monto (MXN)</Text>
              <TextInput 
                style={styles.modalInput as any}
                placeholder="Ej. 1200"
                keyboardType="numeric"
                value={newAmount}
                onChangeText={setNewAmount}
              />

              <Text style={styles.inputLabel}>Categoría</Text>
              <View style={styles.pillContainer}>
                {['Alimentación', 'Transporte', 'Material', 'Operativo'].map((cat) => (
                  <TouchableOpacity 
                    key={cat}
                    style={[styles.pillBtn, newCategory === cat && { backgroundColor: getCategoryTheme(cat).color + '20', borderColor: getCategoryTheme(cat).color }]}
                    onPress={() => setNewCategory(cat)}
                  >
                    <Text style={[styles.pillText, newCategory === cat && { color: getCategoryTheme(cat).color }]}>{cat}</Text>
                  </TouchableOpacity>
                ))}
              </View>

              <Text style={styles.inputLabel}>Estatus de Pago</Text>
              <View style={styles.pillContainer}>
                {['Pagado', 'Pendiente'].map((status) => (
                  <TouchableOpacity 
                    key={status}
                    style={[styles.pillBtn, newStatus === status && { backgroundColor: status === 'Pagado' ? '#E2E8F0' : '#FEF3C7', borderColor: status === 'Pagado' ? '#94A3B8' : '#F59E0B' }]}
                    onPress={() => setNewStatus(status)}
                  >
                    <Text style={[styles.pillText, newStatus === status && { color: status === 'Pagado' ? '#475569' : '#92400E' }]}>{status}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </ScrollView>

            <View style={styles.modalFooter}>
              <TouchableOpacity style={styles.cancelBtn} onPress={() => setIsModalVisible(false)}>
                <Text style={styles.cancelBtnText}>Cancelar</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.saveBtn, { backgroundColor: '#EF4444' }]} onPress={handleSaveExpense}>
                <Text style={styles.saveBtnText}>Registrar Salida</Text>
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
  primaryButton: { backgroundColor: '#EF4444', flexDirection: 'row', paddingHorizontal: 20, paddingVertical: 14, borderRadius: 12, alignItems: 'center', ...Platform.select({ web: { cursor: 'pointer' } }) },
  primaryButtonText: { color: 'white', fontWeight: '700', fontSize: 15, marginLeft: 8 },

  metricsRow: { gap: 20, marginBottom: 25 },
  gridCol: { flex: 1 },
  metricCard: { backgroundColor: 'white', borderRadius: 20, padding: 20, flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#E2E8F0', ...Platform.select({ web: { boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)' } }) },
  iconContainer: { width: 54, height: 54, borderRadius: 16, justifyContent: 'center', alignItems: 'center', marginRight: 15 },
  metricInfo: { flex: 1 },
  metricTitle: { fontSize: 13, color: '#64748B', fontWeight: '600', marginBottom: 4 },
  metricAmount: { fontSize: 22, fontWeight: '800', color: '#0F172A', marginBottom: 2 },
  metricSubtitle: { fontSize: 12, color: '#94A3B8' },

  // -- Gráfica Horizontal --
  chartSection: { backgroundColor: 'white', borderRadius: 24, padding: 25, borderWidth: 1, borderColor: '#E2E8F0', marginBottom: 25, ...Platform.select({ web: { boxShadow: '0 4px 15px rgba(0,0,0,0.03)' } }) },
  horizontalChartContainer: { marginTop: 20, gap: 15 },
  progressRow: { marginBottom: 10 },
  progressLabelArea: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  progressLabel: { fontSize: 13, fontWeight: '600', color: '#334155' },
  progressAmount: { fontSize: 13, fontWeight: '700', color: '#0F172A' },
  progressTrack: { height: 12, backgroundColor: '#F1F5F9', borderRadius: 6, overflow: 'hidden' },
  progressFill: { height: '100%', borderRadius: 6 },

  historySection: { flex: 1, backgroundColor: 'white', borderRadius: 24, padding: 25, borderWidth: 1, borderColor: '#E2E8F0', ...Platform.select({ web: { boxShadow: '0 4px 15px rgba(0,0,0,0.03)' } }) },
  historyHeader: { justifyContent: 'space-between', marginBottom: 25, gap: 15 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: '#0F172A' },
  
  searchBar: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F1F5F9', borderRadius: 10, paddingHorizontal: 15, height: 44 },
  searchInput: { flex: 1, marginLeft: 10, fontSize: 14, color: '#0a0b0e', ...Platform.select({ web: { outlineStyle: 'none' } }) },

  listContainer: { flex: 1 },
  donationRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: '#F1F5F9' },
  methodIcon: { width: 48, height: 48, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginRight: 15, borderWidth: 1 },
  donorInfo: { flex: 1, justifyContent: 'center' },
  donorName: { fontSize: 15, fontWeight: '700', color: '#0F172A', marginBottom: 6 },
  dateTimeContainer: { flexDirection: 'row', alignItems: 'center' },
  categoryPill: { paddingHorizontal: 8, paddingVertical: 2, borderRadius: 6 },
  categoryPillText: { fontSize: 11, fontWeight: '700' },
  dateText: { fontSize: 12, color: '#64748B' },
  amountInfo: { alignItems: 'flex-end', justifyContent: 'center' },
  expenseText: { fontSize: 16, fontWeight: '800', color: '#EF4444', marginBottom: 6 },
  statusBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 6 },
  statusText: { fontSize: 11, fontWeight: '700' },

  // -- Modal --
  modalOverlay: { flex: 1, backgroundColor: 'rgba(15, 23, 42, 0.5)', justifyContent: 'center', alignItems: 'center', padding: 20 },
  modalContainer: { width: '100%', maxWidth: 500, backgroundColor: 'white', borderRadius: 24, padding: 30, maxHeight: '90%', ...Platform.select({ web: { boxShadow: '0 10px 25px rgba(0,0,0,0.1)' } }) },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 25 },
  modalTitle: { fontSize: 20, fontWeight: '800', color: '#0F172A' },
  inputLabel: { fontSize: 13, fontWeight: '600', color: '#64748B', marginBottom: 8, marginTop: 15 },
  modalInput: { backgroundColor: '#F8FAFC', borderWidth: 1, borderColor: '#E2E8F0', borderRadius: 10, padding: 12, fontSize: 15, color: '#0F172A', ...Platform.select({ web: { outlineStyle: 'none' } }) },
  
  pillContainer: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  pillBtn: { paddingHorizontal: 16, paddingVertical: 10, borderRadius: 20, backgroundColor: '#F1F5F9', borderWidth: 1, borderColor: '#E2E8F0' },
  pillText: { fontSize: 13, fontWeight: '600', color: '#64748B' },

  modalFooter: { flexDirection: 'row', justifyContent: 'flex-end', gap: 15, marginTop: 30, paddingTop: 20, borderTopWidth: 1, borderTopColor: '#F1F5F9' },
  cancelBtn: { paddingVertical: 12, paddingHorizontal: 20, borderRadius: 10 },
  cancelBtnText: { color: '#64748B', fontWeight: '600', fontSize: 15 },
  saveBtn: { paddingVertical: 12, paddingHorizontal: 20, borderRadius: 10 },
  saveBtnText: { color: 'white', fontWeight: '700', fontSize: 15 },
});