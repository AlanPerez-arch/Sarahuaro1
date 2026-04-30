import React, { useState } from 'react';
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

export default function PerfilScreen() {
  const { width } = useWindowDimensions();
  const isDesktop = width > 1024;
  const isMobile = width < 768;
  const insets = useSafeAreaInsets();
  
  const [isSidebarOpen, setIsSidebarOpen] = useState(!isMobile);
  const [activeMenu, setActiveMenu] = useState('perfil'); 
  const sidebarWidth = isSidebarOpen ? 260 : 80;

  // Estados del Formulario (Precargados con el perfil de administrador)
  const [nombreCompleto, setNombreCompleto] = useState('Jose Diego Diaz Lopez');
  const [nombreUsuario, setNombreUsuario] = useState('Yeyo Diaz I.S.C.');
  const [correo, setCorreo] = useState('admin@proyectoimpacto.com');
  
  // Seguridad
  const [passActual, setPassActual] = useState('');
  const [passNueva, setPassNueva] = useState('');
  
  // Administración
  const [rol, setRol] = useState('Administrador');
  const [estatus, setEstatus] = useState('Activo');

  const handleGuardarCambios = () => {
    alert("Perfil actualizado correctamente.");
    // Aquí iría la lógica de actualización hacia la base de datos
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
              {isSidebarOpen && <Text style={styles.profileName} numberOfLines={1}>{nombreUsuario}</Text>}
            </View>
            <TouchableOpacity style={[styles.logoutBtn, !isSidebarOpen && { justifyContent: 'center' }]} onPress={() => router.replace('/login')}>
              <MaterialCommunityIcons name="logout" size={20} color="#64748B" />
              {isSidebarOpen && <Text style={styles.menuText}>Cerrar Sesión</Text>}
            </TouchableOpacity>
          </View>
        </View>
      )}

      {/* --- CONTENIDO DE MI CUENTA --- */}
      <View style={styles.contentArea}>
        {!isDesktop && (
          <View style={[styles.mobileHeader, { height: 60 + insets.top, paddingTop: insets.top }]}>
            <TouchableOpacity onPress={() => setIsSidebarOpen(!isSidebarOpen)}>
              <MaterialCommunityIcons name="menu" size={28} color="#0F172A" />
            </TouchableOpacity>
            <Text style={styles.mobileTitle}>Mi Cuenta</Text>
          </View>
        )}

        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          
          <View style={[styles.headerContainer, { flexDirection: isDesktop ? 'row' : 'column', alignItems: isDesktop ? 'center' : 'flex-start' }]}>
            <View>
              <Text style={styles.pageTitle}>Configuración de Cuenta</Text>
              <Text style={styles.pageSubtitle}>Administra tu perfil, credenciales y permisos de acceso</Text>
            </View>
            
            <TouchableOpacity 
              style={[styles.primaryButton, { marginTop: isDesktop ? 0 : 20 }]}
              onPress={handleGuardarCambios}
            >
              <MaterialCommunityIcons name="content-save-outline" size={20} color="white" />
              <Text style={styles.primaryButtonText}>Guardar Cambios</Text>
            </TouchableOpacity>
          </View>

          <View style={[styles.mainGrid, { flexDirection: isDesktop ? 'row' : 'column' }]}>
            
            {/* COLUMNA IZQUIERDA: Perfil y Seguridad */}
            <View style={styles.leftCol}>
              
              {/* Tarjeta Visual de Perfil */}
              <View style={styles.cardSection}>
                <View style={styles.avatarRow}>
                  <View style={styles.avatarCircle}>
                    <Text style={styles.avatarInitials}>YD</Text>
                    <View style={styles.activeIndicator} />
                  </View>
                  <View style={styles.avatarInfo}>
                    <Text style={styles.avatarName}>{nombreCompleto}</Text>
                    <Text style={styles.avatarRole}>{rol} Principal</Text>
                  </View>
                  <TouchableOpacity style={styles.editAvatarBtn}>
                    <MaterialCommunityIcons name="camera-outline" size={20} color="#64748B" />
                  </TouchableOpacity>
                </View>

                <View style={styles.divider} />

                <Text style={styles.inputLabel}>Nombre Completo</Text>
                <TextInput style={styles.input as any} value={nombreCompleto} onChangeText={setNombreCompleto} />

                <Text style={styles.inputLabel}>Nombre de Usuario (Público)</Text>
                <TextInput style={styles.input as any} value={nombreUsuario} onChangeText={setNombreUsuario} />

                <Text style={styles.inputLabel}>Correo Electrónico</Text>
                <TextInput style={styles.input as any} value={correo} onChangeText={setCorreo} keyboardType="email-address" autoCapitalize="none" />
              </View>

              {/* Tarjeta de Seguridad */}
              <View style={styles.cardSection}>
                <View style={styles.cardHeader}>
                  <MaterialCommunityIcons name="lock-outline" size={22} color="#0F172A" />
                  <Text style={styles.cardTitle}>Seguridad y Contraseña</Text>
                </View>

                <Text style={styles.inputLabel}>Contraseña Actual</Text>
                <TextInput style={styles.input as any} value={passActual} onChangeText={setPassActual} secureTextEntry placeholder="••••••••" />

                <Text style={styles.inputLabel}>Nueva Contraseña</Text>
                <TextInput style={styles.input as any} value={passNueva} onChangeText={setPassNueva} secureTextEntry placeholder="••••••••" />
                <Text style={styles.helpText}>Debe contener al menos 8 caracteres, incluyendo números y símbolos.</Text>
              </View>
            </View>

            {/* COLUMNA DERECHA: Administración (Rol y Estatus) */}
            <View style={styles.rightCol}>
              <View style={styles.cardSection}>
                <View style={styles.cardHeader}>
                  <MaterialCommunityIcons name="shield-check-outline" size={22} color="#0F172A" />
                  <Text style={styles.cardTitle}>Permisos del Sistema</Text>
                </View>
                
                <View style={styles.infoBox}>
                  <MaterialCommunityIcons name="information-outline" size={20} color="#3B82F6" />
                  <Text style={styles.infoBoxText}>Como administrador, tienes acceso total a todos los módulos de lectura y escritura del sistema.</Text>
                </View>

                <Text style={styles.inputLabel}>Rol del Usuario</Text>
                <View style={styles.pillContainer}>
                  {['Administrador', 'Colaborador', 'Lector'].map((r) => (
                    <TouchableOpacity 
                      key={r}
                      style={[styles.pillBtn, rol === r && styles.pillBtnAdmin]}
                      onPress={() => setRol(r)}
                    >
                      <MaterialCommunityIcons 
                        name={r === 'Administrador' ? 'shield-star' : r === 'Colaborador' ? 'account-edit' : 'eye'} 
                        size={16} 
                        color={rol === r ? '#065F46' : '#64748B'} 
                        style={{ marginRight: 6 }}
                      />
                      <Text style={[styles.pillText, rol === r && styles.pillTextAdmin]}>{r}</Text>
                    </TouchableOpacity>
                  ))}
                </View>

                <View style={styles.divider} />

                <Text style={styles.inputLabel}>Estatus de la Cuenta</Text>
                <View style={styles.statusToggleContainer}>
                  <TouchableOpacity 
                    style={[styles.statusToggleBtn, estatus === 'Activo' && styles.statusActive]}
                    onPress={() => setEstatus('Activo')}
                  >
                    <Text style={[styles.statusToggleText, estatus === 'Activo' && { color: '#065F46' }]}>Activo</Text>
                  </TouchableOpacity>
                  
                  <TouchableOpacity 
                    style={[styles.statusToggleBtn, estatus === 'Inactivo' && styles.statusInactive]}
                    onPress={() => setEstatus('Inactivo')}
                  >
                    <Text style={[styles.statusToggleText, estatus === 'Inactivo' && { color: '#991B1B' }]}>Inactivo</Text>
                  </TouchableOpacity>
                </View>
                <Text style={styles.helpText}>Si marcas la cuenta como inactiva, se revocará el acceso inmediatamente.</Text>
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
  
  // -- SIDEBAR --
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

  // -- CONTENIDO --
  contentArea: { flex: 1 },
  mobileHeader: { height: 60, backgroundColor: 'white', flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, borderBottomWidth: 1, borderBottomColor: '#E2E8F0' },
  mobileTitle: { fontSize: 18, fontWeight: '700', color: '#0F172A', marginLeft: 15 },
  scrollContent: { padding: 30 },
  
  headerContainer: { justifyContent: 'space-between', marginBottom: 30 },
  pageTitle: { fontSize: 28, fontWeight: '800', color: '#0F172A' },
  pageSubtitle: { fontSize: 15, color: '#64748B', marginTop: 4 },
  primaryButton: { backgroundColor: '#00BFA5', flexDirection: 'row', paddingHorizontal: 20, paddingVertical: 14, borderRadius: 12, alignItems: 'center', ...Platform.select({ web: { cursor: 'pointer' } }) },
  primaryButtonText: { color: 'white', fontWeight: '700', fontSize: 15, marginLeft: 8 },

  mainGrid: { gap: 25 },
  leftCol: { flex: 2, gap: 25 },
  rightCol: { flex: 1.2 },

  cardSection: { backgroundColor: 'white', borderRadius: 24, padding: 30, borderWidth: 1, borderColor: '#E2E8F0', ...Platform.select({ web: { boxShadow: '0 4px 15px rgba(0,0,0,0.02)' } }) },
  cardHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  cardTitle: { fontSize: 18, fontWeight: '700', color: '#0F172A', marginLeft: 10 },
  divider: { height: 1, backgroundColor: '#F1F5F9', marginVertical: 25 },

  // -- Avatar Area --
  avatarRow: { flexDirection: 'row', alignItems: 'center' },
  avatarCircle: { width: 70, height: 70, backgroundColor: '#D1F4E0', borderRadius: 35, justifyContent: 'center', alignItems: 'center', position: 'relative' },
  avatarInitials: { fontSize: 24, fontWeight: '800', color: '#00BFA5' },
  activeIndicator: { width: 14, height: 14, backgroundColor: '#10B981', borderRadius: 7, position: 'absolute', bottom: 2, right: 2, borderWidth: 2, borderColor: 'white' },
  avatarInfo: { flex: 1, marginLeft: 20 },
  avatarName: { fontSize: 20, fontWeight: '800', color: '#0F172A', marginBottom: 4 },
  avatarRole: { fontSize: 14, color: '#64748B', fontWeight: '500' },
  editAvatarBtn: { padding: 10, backgroundColor: '#F1F5F9', borderRadius: 12 },

  // -- Formularios --
  inputLabel: { fontSize: 13, fontWeight: '600', color: '#475569', marginBottom: 8 },
  input: { backgroundColor: '#F8FAFC', borderWidth: 1, borderColor: '#E2E8F0', borderRadius: 12, padding: 14, fontSize: 15, color: '#0F172A', marginBottom: 20, ...Platform.select({ web: { outlineStyle: 'none' } }) },
  helpText: { fontSize: 12, color: '#94A3B8', marginTop: -12, marginBottom: 20 },

  infoBox: { flexDirection: 'row', backgroundColor: '#EFF6FF', padding: 15, borderRadius: 12, marginBottom: 25 },
  infoBoxText: { flex: 1, fontSize: 13, color: '#1D4ED8', marginLeft: 10, lineHeight: 20 },

  // -- Píldoras de Rol --
  pillContainer: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  pillBtn: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 12, borderRadius: 12, backgroundColor: '#F1F5F9', borderWidth: 1, borderColor: '#E2E8F0' },
  pillBtnAdmin: { backgroundColor: '#D1FAE5', borderColor: '#10B981' },
  pillText: { fontSize: 14, fontWeight: '600', color: '#64748B' },
  pillTextAdmin: { color: '#065F46' },

  // -- Toggle de Estatus --
  statusToggleContainer: { flexDirection: 'row', backgroundColor: '#F1F5F9', borderRadius: 12, padding: 4, marginBottom: 15 },
  statusToggleBtn: { flex: 1, paddingVertical: 12, alignItems: 'center', borderRadius: 8 },
  statusActive: { backgroundColor: 'white', ...Platform.select({ web: { boxShadow: '0 2px 4px rgba(0,0,0,0.05)' } }) },
  statusInactive: { backgroundColor: '#FEE2E2', ...Platform.select({ web: { boxShadow: '0 2px 4px rgba(0,0,0,0.05)' } }) },
  statusToggleText: { fontSize: 14, fontWeight: '700', color: '#64748B' },
});