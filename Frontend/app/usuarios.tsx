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
const initialUsers = [
  { id: 'ADM-001', username: 'Yeyo Diaz I.S.C.', role: 'Administrador', status: 'Activo' },
  { id: 'COL-042', username: 'Brandon Gael Quijano', role: 'Colaborador', status: 'Activo' },
  { id: 'LEC-015', username: 'María Fernanda López', role: 'Lector', status: 'Activo' },
  { id: 'COL-008', username: 'Carlos Ruiz', role: 'Colaborador', status: 'Inactivo' },
];

export default function UsuariosScreen() {
  const { width } = useWindowDimensions();
  const isDesktop = width > 1024;
  const isMobile = width < 768;
  const insets = useSafeAreaInsets();
  
  const [isSidebarOpen, setIsSidebarOpen] = useState(!isMobile);
  const [activeMenu, setActiveMenu] = useState('usuarios'); 
  const sidebarWidth = isSidebarOpen ? 260 : 80;

  const [users, setUsers] = useState(initialUsers);
  const [searchQuery, setSearchQuery] = useState('');

  // Estados del Formulario (Modal)
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [newId, setNewId] = useState('');
  const [newUsername, setNewUsername] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [newRole, setNewRole] = useState('Colaborador');
  const [newStatus, setNewStatus] = useState('Activo');

  const filteredUsers = users.filter(user => 
    user.username.toLowerCase().includes(searchQuery.toLowerCase()) || 
    user.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleRegisterUser = () => {
    if (!newId || !newUsername || !newPassword) {
      alert("Por favor completa el ID, Nombre de Usuario y Contraseña.");
      return;
    }

    const newUser = {
      id: newId.toUpperCase(),
      username: newUsername,
      role: newRole,
      status: newStatus
    };

    setUsers([newUser, ...users]);
    
    // Limpiar formulario
    setNewId('');
    setNewUsername('');
    setNewPassword('');
    setNewRole('Colaborador');
    setNewStatus('Activo');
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

  const getRoleTheme = (role: string) => {
    switch(role) {
      case 'Administrador': return { color: '#00BFA5', icon: 'shield-star', bg: '#E6FDF9' };
      case 'Colaborador': return { color: '#3B82F6', icon: 'account-edit', bg: '#EFF6FF' };
      case 'Lector': return { color: '#8B5CF6', icon: 'eye', bg: '#F5F3FF' };
      default: return { color: '#64748B', icon: 'account', bg: '#F1F5F9' };
    }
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

      {/* --- CONTENIDO --- */}
      <View style={styles.contentArea}>
        {!isDesktop && (
          <View style={[styles.mobileHeader, { height: 60 + insets.top, paddingTop: insets.top }]}>
            <TouchableOpacity onPress={() => setIsSidebarOpen(!isSidebarOpen)}>
              <MaterialCommunityIcons name="menu" size={28} color="#0F172A" />
            </TouchableOpacity>
            <Text style={styles.mobileTitle}>Usuarios</Text>
          </View>
        )}

        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          
          <View style={[styles.headerContainer, { flexDirection: isDesktop ? 'row' : 'column', alignItems: isDesktop ? 'center' : 'flex-start' }]}>
            <View>
              <Text style={styles.pageTitle}>Gestión de Usuarios</Text>
              <Text style={styles.pageSubtitle}>Administra quién tiene acceso a la plataforma</Text>
            </View>
            
            <TouchableOpacity 
              style={[styles.primaryButton, { marginTop: isDesktop ? 0 : 20 }]}
              onPress={() => setIsModalVisible(true)}
            >
              <MaterialCommunityIcons name="account-plus-outline" size={20} color="white" />
              <Text style={styles.primaryButtonText}>Registrar Usuario</Text>
            </TouchableOpacity>
          </View>

          {/* MÉTRICAS */}
          <View style={[styles.metricsRow, { flexDirection: isDesktop ? 'row' : 'column' }]}>
            <View style={styles.gridCol}><MetricCard title="Usuarios Totales" amount={users.length.toString()} subtitle="Cuentas registradas" icon="account-group" color="#3B82F6" /></View>
            <View style={styles.gridCol}><MetricCard title="Administradores" amount={users.filter(u => u.role === 'Administrador').length.toString()} subtitle="Con acceso total" icon="shield-star" color="#00BFA5" /></View>
            <View style={styles.gridCol}><MetricCard title="Cuentas Inactivas" amount={users.filter(u => u.status === 'Inactivo').length.toString()} subtitle="Acceso revocado" icon="account-off" color="#EF4444" /></View>
          </View>

          {/* LISTA DE USUARIOS */}
          <View style={styles.historySection}>
            <View style={[styles.historyHeader, { flexDirection: isDesktop ? 'row' : 'column', alignItems: isDesktop ? 'center' : 'stretch' }]}>
              <Text style={styles.sectionTitle}>Directorio de Accesos</Text>
              
              <View style={[styles.searchBar, { width: isDesktop ? 300 : 'auto', marginTop: isDesktop ? 0 : 15 }]}>
                <MaterialCommunityIcons name="magnify" size={20} color="#94A3B8" />
                <TextInput 
                  style={styles.searchInput as any} 
                  placeholder="Buscar por ID o nombre..." 
                  placeholderTextColor="#94A3B8"
                  value={searchQuery}
                  onChangeText={setSearchQuery}
                />
              </View>
            </View>

            <View style={styles.listContainer}>
              {filteredUsers.length > 0 ? (
                filteredUsers.map((user) => {
                  const roleTheme = getRoleTheme(user.role);
                  return (
                    <View key={user.id} style={styles.donationRow}>
                      <View style={[styles.methodIcon, { backgroundColor: roleTheme.bg, borderColor: roleTheme.bg }]}>
                        <Text style={{ fontSize: 16, fontWeight: '800', color: roleTheme.color }}>{user.username.charAt(0).toUpperCase()}</Text>
                      </View>

                      <View style={styles.donorInfo}>
                        <Text style={styles.donorName}>{user.username}</Text>
                        <View style={styles.dateTimeContainer}>
                          <MaterialCommunityIcons name="identifier" size={14} color="#94A3B8" />
                          <Text style={styles.dateText}>{user.id}</Text>
                        </View>
                      </View>

                      <View style={{ flex: 1, alignItems: 'center' }}>
                        <View style={[styles.categoryPill, { backgroundColor: roleTheme.bg }]}>
                          <MaterialCommunityIcons name={roleTheme.icon as any} size={14} color={roleTheme.color} style={{ marginRight: 4 }} />
                          <Text style={[styles.categoryPillText, { color: roleTheme.color }]}>{user.role}</Text>
                        </View>
                      </View>

                      <View style={styles.amountInfo}>
                        <View style={[styles.statusBadge, { backgroundColor: user.status === 'Activo' ? '#D1FAE5' : '#FEE2E2' }]}>
                          <Text style={[styles.statusText, { color: user.status === 'Activo' ? '#065F46' : '#991B1B' }]}>{user.status}</Text>
                        </View>
                      </View>
                    </View>
                  );
                })
              ) : (
                <View style={{ padding: 30, alignItems: 'center' }}>
                  <MaterialCommunityIcons name="account-search" size={40} color="#CBD5E1" />
                  <Text style={{ marginTop: 10, color: '#94A3B8' }}>No se encontraron usuarios</Text>
                </View>
              )}
            </View>
          </View>
        </ScrollView>
      </View>

      {/* --- MODAL FLOTANTE: REGISTRO DE USUARIO --- */}
      <Modal visible={isModalVisible} transparent={true} animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Registrar Nuevo Usuario</Text>
              <TouchableOpacity onPress={() => setIsModalVisible(false)}>
                <MaterialCommunityIcons name="close" size={24} color="#64748B" />
              </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
              <Text style={styles.inputLabel}>ID de Empleado / Usuario</Text>
              <TextInput 
                style={styles.modalInput as any}
                placeholder="Ej. COL-050"
                value={newId}
                onChangeText={setNewId}
                autoCapitalize="characters"
              />

              <Text style={styles.inputLabel}>Nombre de Usuario</Text>
              <TextInput 
                style={styles.modalInput as any}
                placeholder="Ej. Juan Pérez"
                value={newUsername}
                onChangeText={setNewUsername}
              />

              <Text style={styles.inputLabel}>Contraseña de Acceso</Text>
              <TextInput 
                style={styles.modalInput as any}
                placeholder="Asigna una contraseña segura"
                secureTextEntry
                value={newPassword}
                onChangeText={setNewPassword}
              />

              <Text style={styles.inputLabel}>Rol del Sistema</Text>
              <View style={styles.pillContainer}>
                {['Administrador', 'Colaborador', 'Lector'].map((role) => (
                  <TouchableOpacity 
                    key={role}
                    style={[styles.pillBtn, newRole === role && { backgroundColor: getRoleTheme(role).bg, borderColor: getRoleTheme(role).color }]}
                    onPress={() => setNewRole(role)}
                  >
                    <MaterialCommunityIcons name={getRoleTheme(role).icon as any} size={16} color={newRole === role ? getRoleTheme(role).color : '#64748B'} style={{ marginRight: 6 }} />
                    <Text style={[styles.pillText, newRole === role && { color: getRoleTheme(role).color }]}>{role}</Text>
                  </TouchableOpacity>
                ))}
              </View>

              <Text style={styles.inputLabel}>Estatus de la Cuenta</Text>
              <View style={styles.pillContainer}>
                {['Activo', 'Inactivo'].map((status) => (
                  <TouchableOpacity 
                    key={status}
                    style={[styles.pillBtn, newStatus === status && { backgroundColor: status === 'Activo' ? '#D1FAE5' : '#FEE2E2', borderColor: status === 'Activo' ? '#10B981' : '#EF4444' }]}
                    onPress={() => setNewStatus(status)}
                  >
                    <Text style={[styles.pillText, newStatus === status && { color: status === 'Activo' ? '#065F46' : '#991B1B' }]}>{status}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </ScrollView>

            <View style={styles.modalFooter}>
              <TouchableOpacity style={styles.cancelBtn} onPress={() => setIsModalVisible(false)}>
                <Text style={styles.cancelBtnText}>Cancelar</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.saveBtn, { backgroundColor: '#3B82F6' }]} onPress={handleRegisterUser}>
                <Text style={styles.saveBtnText}>Crear Usuario</Text>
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
  primaryButton: { backgroundColor: '#3B82F6', flexDirection: 'row', paddingHorizontal: 20, paddingVertical: 14, borderRadius: 12, alignItems: 'center', ...Platform.select({ web: { cursor: 'pointer' } }) },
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
  donorInfo: { flex: 1, justifyContent: 'center' },
  donorName: { fontSize: 15, fontWeight: '700', color: '#0F172A', marginBottom: 6 },
  dateTimeContainer: { flexDirection: 'row', alignItems: 'center' },
  categoryPill: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  categoryPillText: { fontSize: 12, fontWeight: '700' },
  dateText: { fontSize: 13, color: '#64748B', marginLeft: 4, fontWeight: '600' },
  amountInfo: { alignItems: 'flex-end', justifyContent: 'center' },
  statusBadge: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8 },
  statusText: { fontSize: 12, fontWeight: '700' },

  // -- Modal --
  modalOverlay: { flex: 1, backgroundColor: 'rgba(15, 23, 42, 0.5)', justifyContent: 'center', alignItems: 'center', padding: 20 },
  modalContainer: { width: '100%', maxWidth: 500, backgroundColor: 'white', borderRadius: 24, padding: 30, maxHeight: '90%', ...Platform.select({ web: { boxShadow: '0 10px 25px rgba(0,0,0,0.1)' } }) },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 25 },
  modalTitle: { fontSize: 20, fontWeight: '800', color: '#0F172A' },
  inputLabel: { fontSize: 13, fontWeight: '600', color: '#64748B', marginBottom: 8, marginTop: 15 },
  modalInput: { backgroundColor: '#F8FAFC', borderWidth: 1, borderColor: '#E2E8F0', borderRadius: 10, padding: 12, fontSize: 15, color: '#0F172A', ...Platform.select({ web: { outlineStyle: 'none' } }) },
  
  pillContainer: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  pillBtn: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 10, borderRadius: 20, backgroundColor: '#F1F5F9', borderWidth: 1, borderColor: '#E2E8F0' },
  pillText: { fontSize: 13, fontWeight: '600', color: '#64748B' },

  modalFooter: { flexDirection: 'row', justifyContent: 'flex-end', gap: 15, marginTop: 30, paddingTop: 20, borderTopWidth: 1, borderTopColor: '#F1F5F9' },
  cancelBtn: { paddingVertical: 12, paddingHorizontal: 20, borderRadius: 10 },
  cancelBtnText: { color: '#64748B', fontWeight: '600', fontSize: 15 },
  saveBtn: { paddingVertical: 12, paddingHorizontal: 20, borderRadius: 10 },
  saveBtnText: { color: 'white', fontWeight: '700', fontSize: 15 },
});