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
const initialBeneficiaries = [
  { id: 'BEN-001', folio: 'F-1024', name: 'Mateo Ruiz', regDate: '25 Abr 2026', status: 'Activo', gender: 'Niño', weight: '24', height: '120', diet: 'Ninguna' },
  { id: 'BEN-002', folio: 'F-1025', name: 'Sofía Martínez', regDate: '26 Abr 2026', status: 'Activo', gender: 'Niña', weight: '22', height: '118', diet: 'Alérgica a la lactosa' },
  { id: 'BEN-003', folio: 'F-1026', name: 'Luis Fernando Gómez', regDate: '27 Abr 2026', status: 'Inactivo', gender: 'Niño', weight: '26', height: '125', diet: 'Intolerante al gluten' },
];

export default function BeneficiariosScreen() {
  const { width } = useWindowDimensions();
  const isDesktop = width > 1024;
  const isMobile = width < 768;
  const insets = useSafeAreaInsets();
  
  const [isSidebarOpen, setIsSidebarOpen] = useState(!isMobile);
  const [activeMenu, setActiveMenu] = useState('beneficiarios'); 
  const sidebarWidth = isSidebarOpen ? 260 : 80;

  const [beneficiaries, setBeneficiaries] = useState(initialBeneficiaries);
  const [searchQuery, setSearchQuery] = useState('');

  // Estados del Formulario (Modal)
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [newId, setNewId] = useState('');
  const [newFolio, setNewFolio] = useState('');
  const [newName, setNewName] = useState('');
  const [newRegDate, setNewRegDate] = useState('30/04/2026');
  const [newBirthdate, setNewBirthdate] = useState('');
  const [newGender, setNewGender] = useState('Niño');
  const [newWeight, setNewWeight] = useState('');
  const [newHeight, setNewHeight] = useState('');
  const [newDiet, setNewDiet] = useState('Ninguna');
  const [newStatus, setNewStatus] = useState('Activo');

  const filteredBeneficiaries = beneficiaries.filter(b => 
    b.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    b.folio.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleRegisterBeneficiary = () => {
    if (!newFolio || !newName || !newBirthdate) {
      alert("Por favor completa al menos el Folio, Nombre y Fecha de Nacimiento.");
      return;
    }

    const newBeneficiary = {
      id: newId || `BEN-00${beneficiaries.length + 1}`,
      folio: newFolio,
      name: newName,
      regDate: newRegDate,
      status: newStatus,
      gender: newGender,
      weight: newWeight,
      height: newHeight,
      diet: newDiet
    };

    setBeneficiaries([newBeneficiary, ...beneficiaries]);
    
    // Limpiar formulario
    setNewId(''); setNewFolio(''); setNewName(''); setNewBirthdate('');
    setNewWeight(''); setNewHeight(''); setNewDiet('Ninguna');
    setNewGender('Niño'); setNewStatus('Activo');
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
          <View style={[styles.mobileHeader, { height: 60 + insets.top, paddingTop: 12 + insets.top }]}>
            <TouchableOpacity onPress={() => setIsSidebarOpen(!isSidebarOpen)}>
              <MaterialCommunityIcons name={isSidebarOpen ? "close" : "menu"} size={28} color="#0F172A" />
            </TouchableOpacity>
            <Text style={styles.mobileTitle}>Beneficiarios</Text>
          </View>
        )}

        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          
          <View style={[styles.headerContainer, { flexDirection: isDesktop ? 'row' : 'column', alignItems: isDesktop ? 'center' : 'flex-start' }]}>
            <View>
              <Text style={styles.pageTitle}>Registro de Beneficiarios</Text>
              <Text style={styles.pageSubtitle}>Altas y expedientes clínicos de los niños</Text>
            </View>
            
            <TouchableOpacity 
              style={[styles.primaryButton, { marginTop: isDesktop ? 0 : 20 }]}
              onPress={() => setIsModalVisible(true)}
            >
              <MaterialCommunityIcons name="file-document-edit-outline" size={20} color="white" />
              <Text style={styles.primaryButtonText}>Registrar Alta</Text>
            </TouchableOpacity>
          </View>

          <View style={[styles.metricsRow, { flexDirection: isDesktop ? 'row' : 'column' }]}>
            <View style={styles.gridCol}><MetricCard title="Total Registrados" amount={beneficiaries.length.toString()} subtitle="Histórico del programa" icon="clipboard-list-outline" color="#3B82F6" /></View>
            <View style={styles.gridCol}><MetricCard title="Beneficiarios Activos" amount={beneficiaries.filter(b => b.status === 'Activo').length.toString()} subtitle="Asistiendo actualmente" icon="account-check-outline" color="#00BFA5" /></View>
            <View style={styles.gridCol}><MetricCard title="Dietas Especiales" amount={beneficiaries.filter(b => b.diet !== 'Ninguna').length.toString()} subtitle="Requieren menú adaptado" icon="food-apple-outline" color="#F59E0B" /></View>
          </View>

          {/* LISTA DE BENEFICIARIOS */}
          <View style={styles.historySection}>
            <View style={[styles.historyHeader, { flexDirection: isDesktop ? 'row' : 'column', alignItems: isDesktop ? 'center' : 'stretch' }]}>
              <Text style={styles.sectionTitle}>Expedientes Activos</Text>
              
              <View style={[styles.searchBar, { width: isDesktop ? 300 : 'auto', marginTop: isDesktop ? 0 : 15 }]}>
                <MaterialCommunityIcons name="magnify" size={20} color="#94A3B8" />
                <TextInput 
                  style={styles.searchInput as any} 
                  placeholder="Buscar por folio o nombre..." 
                  placeholderTextColor="#94A3B8"
                  value={searchQuery}
                  onChangeText={setSearchQuery}
                />
              </View>
            </View>

            <View style={styles.listContainer}>
              {filteredBeneficiaries.length > 0 ? (
                filteredBeneficiaries.map((b) => (
                  <View key={b.id} style={styles.donationRow}>
                    <View style={[styles.methodIcon, { backgroundColor: b.gender === 'Niña' ? '#FDF2F8' : '#EFF6FF', borderColor: b.gender === 'Niña' ? '#FBCFE8' : '#BFDBFE' }]}>
                      <MaterialCommunityIcons name={b.gender === 'Niña' ? 'face-woman' : 'face-man'} size={26} color={b.gender === 'Niña' ? '#EC4899' : '#3B82F6'} />
                    </View>

                    <View style={styles.donorInfo}>
                      <Text style={styles.donorName}>{b.name}</Text>
                      <View style={styles.dateTimeContainer}>
                        <View style={styles.folioBadge}>
                          <Text style={styles.folioText}>Folio: {b.folio}</Text>
                        </View>
                        <Text style={styles.dateText}> • Ingreso: {b.regDate}</Text>
                      </View>
                    </View>

                    <View style={{ flex: 1, alignItems: 'flex-start', justifyContent: 'center' }}>
                      {b.diet !== 'Ninguna' && (
                        <View style={styles.alertBadge}>
                          <MaterialCommunityIcons name="alert-circle-outline" size={14} color="#B45309" style={{ marginRight: 4 }} />
                          <Text style={styles.alertText} numberOfLines={1}>{b.diet}</Text>
                        </View>
                      )}
                    </View>

                    <View style={styles.amountInfo}>
                      <View style={[styles.statusBadge, { backgroundColor: b.status === 'Activo' ? '#D1FAE5' : '#F1F5F9' }]}>
                        <Text style={[styles.statusText, { color: b.status === 'Activo' ? '#065F46' : '#64748B' }]}>{b.status}</Text>
                      </View>
                    </View>
                  </View>
                ))
              ) : (
                <View style={{ padding: 30, alignItems: 'center' }}>
                  <MaterialCommunityIcons name="folder-search-outline" size={40} color="#CBD5E1" />
                  <Text style={{ marginTop: 10, color: '#94A3B8' }}>No se encontraron expedientes</Text>
                </View>
              )}
            </View>
          </View>
        </ScrollView>
      </View>

      {/* --- MODAL FLOTANTE: REGISTRO DE BENEFICIARIO --- */}
      <Modal visible={isModalVisible} transparent={true} animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainerLarge}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Alta de Beneficiario</Text>
              <TouchableOpacity onPress={() => setIsModalVisible(false)}>
                <MaterialCommunityIcons name="close" size={24} color="#64748B" />
              </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 20 }}>
              
              <Text style={styles.sectionDividerText}>1. Datos del Sistema</Text>
              <View style={styles.formRow}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.inputLabel}>ID Interno</Text>
                  <TextInput style={styles.modalInput as any} placeholder="Ej. BEN-050" value={newId} onChangeText={setNewId} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.inputLabel}>Folio Físico *</Text>
                  <TextInput style={styles.modalInput as any} placeholder="Ej. F-203" value={newFolio} onChangeText={setNewFolio} />
                </View>
              </View>
              
              <View style={styles.formRow}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.inputLabel}>Fecha de Registro</Text>
                  <TextInput style={styles.modalInput as any} value={newRegDate} onChangeText={setNewRegDate} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.inputLabel}>Estatus</Text>
                  <View style={styles.pillContainer}>
                    {['Activo', 'Inactivo'].map((status) => (
                      <TouchableOpacity key={status} style={[styles.pillBtn, newStatus === status && styles.pillBtnActive]} onPress={() => setNewStatus(status)}>
                        <Text style={[styles.pillText, newStatus === status && styles.pillTextActive]}>{status}</Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                </View>
              </View>

              <Text style={styles.sectionDividerText}>2. Datos Personales</Text>
              <Text style={styles.inputLabel}>Nombre Completo *</Text>
              <TextInput style={styles.modalInput as any} placeholder="Nombre y apellidos" value={newName} onChangeText={setNewName} />

              <View style={styles.formRow}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.inputLabel}>Fecha de Nacimiento *</Text>
                  <TextInput style={styles.modalInput as any} placeholder="DD/MM/AAAA" value={newBirthdate} onChangeText={setNewBirthdate} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.inputLabel}>Género</Text>
                  <View style={styles.pillContainer}>
                    {['Niño', 'Niña'].map((g) => (
                      <TouchableOpacity key={g} style={[styles.pillBtn, newGender === g && {backgroundColor: g === 'Niña' ? '#FDF2F8' : '#EFF6FF', borderColor: g === 'Niña' ? '#FBCFE8' : '#BFDBFE'}]} onPress={() => setNewGender(g)}>
                        <Text style={[styles.pillText, newGender === g && {color: g === 'Niña' ? '#DB2777' : '#2563EB'}]}>{g}</Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                </View>
              </View>

              <Text style={styles.sectionDividerText}>3. Salud y Biometría</Text>
              <View style={styles.formRow}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.inputLabel}>Peso (kg)</Text>
                  <TextInput style={styles.modalInput as any} placeholder="Ej. 24.5" keyboardType="numeric" value={newWeight} onChangeText={setNewWeight} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.inputLabel}>Estatura (cm)</Text>
                  <TextInput style={styles.modalInput as any} placeholder="Ej. 120" keyboardType="numeric" value={newHeight} onChangeText={setNewHeight} />
                </View>
              </View>

              <Text style={styles.inputLabel}>Restricciones Alimenticias / Alergias</Text>
              <TextInput 
                style={[styles.modalInput as any, { height: 80, textAlignVertical: 'top' }]} 
                multiline 
                placeholder="Escribe 'Ninguna' si no tiene alergias..." 
                value={newDiet} 
                onChangeText={setNewDiet} 
              />

            </ScrollView>

            <View style={styles.modalFooter}>
              <TouchableOpacity style={styles.cancelBtn} onPress={() => setIsModalVisible(false)}>
                <Text style={styles.cancelBtnText}>Cancelar</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.saveBtn} onPress={handleRegisterBeneficiary}>
                <Text style={styles.saveBtnText}>Guardar Expediente</Text>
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
  sidebarFooter: { borderTopWidth: 1, borderTopColor: '#F1F5F9', paddingTop: 20, paddingHorizontal: 10 },
  profileTag: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#E6FDF9', padding: 12, borderRadius: 12, marginBottom: 10 },
  profileName: { fontSize: 13, fontWeight: '700', color: '#0F172A', marginLeft: 10, flex: 1 },
  logoutBtn: { flexDirection: 'row', alignItems: 'center', padding: 12 },

  contentArea: { flex: 1 },
  mobileHeader: { height: 60, backgroundColor: 'white', flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, paddingTop: 12, borderBottomWidth: 1, borderBottomColor: '#E2E8F0' },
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

  historySection: { flex: 1, backgroundColor: 'white', borderRadius: 24, padding: 25, borderWidth: 1, borderColor: '#E2E8F0', ...Platform.select({ web: { boxShadow: '0 4px 15px rgba(0,0,0,0.03)' } }) },
  historyHeader: { justifyContent: 'space-between', marginBottom: 25, gap: 15 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: '#0F172A' },
  searchBar: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F1F5F9', borderRadius: 10, paddingHorizontal: 15, height: 44 },
  searchInput: { flex: 1, marginLeft: 10, fontSize: 14, color: '#0F172A', ...Platform.select({ web: { outlineStyle: 'none' } }) },

  listContainer: { flex: 1 },
  donationRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: '#F1F5F9' },
  methodIcon: { width: 44, height: 44, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginRight: 15, borderWidth: 1 },
  donorInfo: { flex: 2, justifyContent: 'center' },
  donorName: { fontSize: 15, fontWeight: '700', color: '#0F172A', marginBottom: 6 },
  dateTimeContainer: { flexDirection: 'row', alignItems: 'center' },
  folioBadge: { backgroundColor: '#F1F5F9', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 6 },
  folioText: { fontSize: 11, fontWeight: '700', color: '#475569' },
  dateText: { fontSize: 12, color: '#64748B', marginLeft: 4 },
  
  alertBadge: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FEF3C7', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8, maxWidth: 200 },
  alertText: { fontSize: 11, color: '#92400E', fontWeight: '600', flexShrink: 1 },

  amountInfo: { alignItems: 'flex-end', justifyContent: 'center', marginLeft: 10 },
  statusBadge: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8 },
  statusText: { fontSize: 12, fontWeight: '700' },

  // -- Modal Grande --
  modalOverlay: { flex: 1, backgroundColor: 'rgba(15, 23, 42, 0.5)', justifyContent: 'center', alignItems: 'center', padding: 20 },
  modalContainerLarge: { width: '100%', maxWidth: 650, backgroundColor: 'white', borderRadius: 24, padding: 30, maxHeight: '95%', ...Platform.select({ web: { boxShadow: '0 10px 25px rgba(0,0,0,0.1)' } }) },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 },
  modalTitle: { fontSize: 20, fontWeight: '800', color: '#0F172A' },
  
  sectionDividerText: { fontSize: 15, fontWeight: '700', color: '#00BFA5', marginTop: 15, marginBottom: 10, borderBottomWidth: 1, borderBottomColor: '#E6FDF9', paddingBottom: 5 },
  formRow: { flexDirection: 'row', gap: 15 },
  
  inputLabel: { fontSize: 13, fontWeight: '600', color: '#64748B', marginBottom: 8, marginTop: 10 },
  modalInput: { backgroundColor: '#F8FAFC', borderWidth: 1, borderColor: '#E2E8F0', borderRadius: 10, padding: 12, fontSize: 15, color: '#0F172A', ...Platform.select({ web: { outlineStyle: 'none' } }) },
  
  pillContainer: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  pillBtn: { paddingHorizontal: 16, paddingVertical: 10, borderRadius: 20, backgroundColor: '#F1F5F9', borderWidth: 1, borderColor: '#E2E8F0' },
  pillBtnActive: { backgroundColor: '#E6FDF9', borderColor: '#00BFA5' },
  pillText: { fontSize: 13, fontWeight: '600', color: '#64748B' },
  pillTextActive: { color: '#00BFA5' },

  modalFooter: { flexDirection: 'row', justifyContent: 'flex-end', gap: 15, marginTop: 20, paddingTop: 20, borderTopWidth: 1, borderTopColor: '#F1F5F9' },
  cancelBtn: { paddingVertical: 12, paddingHorizontal: 20, borderRadius: 10 },
  cancelBtnText: { color: '#64748B', fontWeight: '600', fontSize: 15 },
  saveBtn: { backgroundColor: '#00BFA5', paddingVertical: 12, paddingHorizontal: 20, borderRadius: 10 },
  saveBtnText: { color: 'white', fontWeight: '700', fontSize: 15 },
});