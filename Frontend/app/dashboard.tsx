import React, { useState } from 'react';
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
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function DashboardScreen() {
  const { width } = useWindowDimensions();
  const isDesktop = width > 1024;
  const isMobile = width < 768;
  const insets = useSafeAreaInsets();
  
  const [isSidebarOpen, setIsSidebarOpen] = useState(!isMobile);
  const [activeMenu, setActiveMenu] = useState('dashboard');
  const sidebarWidth = isSidebarOpen ? 260 : 80;

  // --- TARJETAS SUPERIORES ---
  const StatCard = ({ title, value, subtext, icon, trendUp }: any) => (
    <View style={styles.statCard}>
      <View style={styles.statHeader}>
        <View>
          <Text style={styles.statTitle}>{title}</Text>
          <Text style={styles.statValue}>{value}</Text>
        </View>
        <View style={styles.iconCircleLight}>
          <MaterialCommunityIcons name={icon} size={24} color="#00BFA5" />
        </View>
      </View>
      <View style={styles.statFooter}>
        <MaterialCommunityIcons name={trendUp ? "arrow-top-right" : "arrow-bottom-right"} size={14} color={trendUp ? "#00BFA5" : "#EF4444"} />
        <Text style={[styles.statSubtext, { color: trendUp ? '#00BFA5' : '#EF4444' }]}>{subtext}</Text>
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

      {/* --- DASHBOARD CONTENT --- */}
      <View style={styles.contentArea}>
        {!isDesktop && (
          <View style={[styles.mobileHeader, { height: 60 + insets.top, paddingTop: insets.top }]}>
            <TouchableOpacity onPress={() => setIsSidebarOpen(!isSidebarOpen)}>
              <MaterialCommunityIcons name="menu" size={28} color="#0F172A" />
            </TouchableOpacity>
            <Text style={styles.mobileTitle}>Dashboard</Text>
          </View>
        )}

        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          {isDesktop && (
            <View style={styles.pageHeader}>
              <Text style={styles.pageTitle}>Dashboard</Text>
              <Text style={styles.pageSubtitle}>Resumen general del programa</Text>
            </View>
          )}

          {/* 1. FILA DE 4 TARJETAS */}
          <View style={[styles.gridRow, { flexDirection: isDesktop ? 'row' : 'column' }]}>
            <View style={styles.gridCol}><StatCard title="Niños Inscritos" value="550" subtext="+12 este mes" icon="account-group" trendUp={true} /></View>
            <View style={styles.gridCol}><StatCard title="Asistencia Promedio" value="91%" subtext="+2% vs mes anterior" icon="calendar-check" trendUp={true} /></View>
            <View style={styles.gridCol}><StatCard title="Donativos del Mes" value="$28,000" subtext="Meta: $30,000" icon="currency-usd" trendUp={false} /></View>
            <View style={styles.gridCol}><StatCard title="Fondo Acumulado" value="$138,500" subtext="Total del año" icon="cash-multiple" trendUp={true} /></View>
          </View>

          {/* 2. FILA DE GRÁFICOS (BARRAS Y LÍNEAS) */}
          <View style={[styles.gridRow, { flexDirection: isDesktop ? 'row' : 'column' }]}>
            <View style={styles.chartCard}>
              <View style={styles.cardHeader}>
                <MaterialCommunityIcons name="chart-bar" size={20} color="#00BFA5" />
                <Text style={styles.cardTitle}>Asistencia Semanal</Text>
              </View>
              <View style={styles.barChartContainer}>
                <View style={styles.barsArea}>
                  {[95, 88, 92, 98, 85, 94].map((h, i) => (
                    <View key={i} style={styles.barWrapper}>
                      <View style={[styles.bar, { height: `${h}%` }]} />
                      <Text style={styles.barLabel}>Sem {i+1}</Text>
                    </View>
                  ))}
                </View>
              </View>
            </View>

            <View style={styles.chartCard}>
              <View style={styles.cardHeader}>
                <MaterialCommunityIcons name="chart-line" size={20} color="#F59E0B" />
                <Text style={styles.cardTitle}>Donativos Mensuales</Text>
              </View>
              <View style={styles.placeholderChart}>
                <MaterialCommunityIcons name="chart-bell-curve" size={80} color="#FDE68A" />
                <Text style={{color: '#94A3B8', marginTop: 10, fontSize: 13}}>Gráfico a inyectar con librería</Text>
              </View>
            </View>
          </View>

          {/* 3. FILA INFERIOR (CIRCULAR Y ACCIÓN) */}
          <View style={[styles.gridRow, { flexDirection: isDesktop ? 'row' : 'column' }]}>
             <View style={styles.chartCard}>
                <View style={styles.cardHeader}>
                  <MaterialCommunityIcons name="chart-pie" size={20} color="#00BFA5" />
                  <Text style={styles.cardTitle}>Distribución de Fondos</Text>
                </View>
                <View style={styles.placeholderChart}>
                  <MaterialCommunityIcons name="chart-donut" size={100} color="#6EE7B7" />
                  <View style={{flexDirection: 'row', gap: 15, marginTop: 15}}>
                    <Text style={{fontSize: 12, color: '#64748B'}}><MaterialCommunityIcons name="circle" color="#00BFA5"/> Alimentación</Text>
                    <Text style={{fontSize: 12, color: '#64748B'}}><MaterialCommunityIcons name="circle" color="#93C5FD"/> Material</Text>
                  </View>
                </View>
             </View>

             <View style={styles.actionCard}>
                <View style={styles.iconCircleDark}>
                  <MaterialCommunityIcons name="account-group" size={30} color="white" />
                </View>
                <Text style={styles.actionTitle}>Gestión de Niños</Text>
                <Text style={styles.actionDesc}>Accede a la lista completa de niños registrados, consulta sus datos y más información.</Text>
                <TouchableOpacity style={styles.actionButton} onPress={() => router.push('/ninos' as any)}>
                  <Text style={styles.actionButtonText}>Ver Lista de Niños</Text>
                  <MaterialCommunityIcons name="arrow-right" size={20} color="white" />
                </TouchableOpacity>
             </View>
          </View>
          
        </ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  mainWrapper: { flex: 1, backgroundColor: '#E6FDF9', flexDirection: 'row' },
  
  // -- SIDEBAR --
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

  // -- CONTENIDO --
  contentArea: { flex: 1 },
  mobileHeader: { height: 60, backgroundColor: 'white', flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, borderBottomWidth: 1, borderBottomColor: '#E2E8F0' },
  mobileTitle: { fontSize: 18, fontWeight: '700', color: '#0F172A', marginLeft: 15 },
  scrollContent: { padding: 30 },
  pageHeader: { marginBottom: 30 },
  pageTitle: { fontSize: 28, fontWeight: '800', color: '#0F172A' },
  pageSubtitle: { fontSize: 15, color: '#64748B', marginTop: 4 },

  gridRow: { gap: 20, marginBottom: 20 },
  gridCol: { flex: 1 },

  statCard: { backgroundColor: 'white', borderRadius: 20, padding: 20, borderWidth: 1, borderColor: '#F1F5F9', ...Platform.select({ web: { boxShadow: '0 4px 15px rgba(0,0,0,0.03)' } }) },
  statHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 15 },
  statTitle: { fontSize: 13, color: '#64748B', fontWeight: '600', marginBottom: 6 },
  statValue: { fontSize: 24, fontWeight: '800', color: '#0F172A' },
  iconCircleLight: { width: 44, height: 44, backgroundColor: '#E6FDF9', borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
  statFooter: { flexDirection: 'row', alignItems: 'center' },
  statSubtext: { fontSize: 12, fontWeight: '600', marginLeft: 4 },

  chartCard: { flex: 1, backgroundColor: 'white', borderRadius: 24, padding: 25, minHeight: 320, borderWidth: 1, borderColor: '#F1F5F9' },
  cardHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  cardTitle: { fontSize: 16, fontWeight: '700', color: '#0F172A', marginLeft: 8 },
  
  barChartContainer: { flex: 1, justifyContent: 'flex-end', paddingTop: 20 },
  barsArea: { flexDirection: 'row', justifyContent: 'space-around', alignItems: 'flex-end', height: '100%', borderBottomWidth: 1, borderBottomColor: '#E2E8F0', paddingBottom: 30 },
  barWrapper: { alignItems: 'center', width: 40, height: '100%', justifyContent: 'flex-end' },
  bar: { width: 30, backgroundColor: '#00BFA5', borderTopLeftRadius: 6, borderTopRightRadius: 6 },
  barLabel: { fontSize: 11, color: '#94A3B8', position: 'absolute', bottom: -25 },

  placeholderChart: { flex: 1, justifyContent: 'center', alignItems: 'center' },

  actionCard: { flex: 1, backgroundColor: '#D1F4E0', borderRadius: 24, padding: 30, justifyContent: 'center' },
  iconCircleDark: { width: 56, height: 56, backgroundColor: '#00BFA5', borderRadius: 16, justifyContent: 'center', alignItems: 'center', marginBottom: 20 },
  actionTitle: { fontSize: 20, fontWeight: '800', color: '#0F172A', marginBottom: 10 },
  actionDesc: { fontSize: 14, color: '#334155', lineHeight: 22, marginBottom: 20 },
  actionButton: { backgroundColor: '#00BFA5', flexDirection: 'row', padding: 16, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
  actionButtonText: { color: 'white', fontWeight: '700', fontSize: 15, marginRight: 8 }
}); 