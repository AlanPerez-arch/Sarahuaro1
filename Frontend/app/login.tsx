import React, { useState } from 'react';
import { 
  StyleSheet, 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  Image, 
  KeyboardAvoidingView, 
  Platform, 
  useWindowDimensions,
  ScrollView,
  Alert 
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { router } from 'expo-router';

export default function LoginScreen() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [secureTextEntry, setSecureTextEntry] = useState(true);
  
  const { width } = useWindowDimensions();
  const isDesktop = width > 800; 

  const handleLogin = async () => {
    if (!username || !password) {
      Alert.alert("Atención", "Ingresa tu usuario y contraseña.");
      return;
    }

    try {
      // Cambia "localhost" por la IP de tu computadora si pruebas en tu celular físico
      const respuesta = await fetch('http://192.168.1.66:3000/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: username, password: password }), 
      });

      const datos = await respuesta.json();

      if (respuesta.ok) {
        // 'replace' en lugar de 'push' para que el usuario no pueda 
        // darle "atrás" y regresar al login una vez dentro.
        router.replace('/dashboard'); 
      } else {
        Alert.alert("Error", datos.mensaje);
      }
    } catch (error) {
      Alert.alert("Error de conexión", "Asegúrate de que tu servidor backend esté encendido.");
    }
  };

  return (
    <View style={styles.mainContainer}>
      <StatusBar style="dark" />
      
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView 
          contentContainerStyle={{ flexGrow: 1 }} 
          bounces={false}
          showsVerticalScrollIndicator={false}
        >
          <View style={[
            styles.wrapper, 
            { flexDirection: isDesktop ? 'row' : 'column' }
          ]}>
            
            <View style={[
              styles.section, 
              styles.leftSection, 
              { minHeight: isDesktop ? '100%' : 300 }
            ]}>
              <View style={styles.brandingContent}>
                <View style={styles.logoCard}>
                  <Image
                    source={require('../assets/images/sarahuaro.png')}
                    style={styles.logoImage}
                    resizeMode="contain"
                  />
                </View>
                <Text style={styles.mainTitle}>Proyecto Impacto</Text>
                <Text style={styles.subTitle}>Sistema de registro y seguimiento de niños</Text>
              </View>
            </View>

            <View style={[styles.section, styles.rightSection]}>
              <View style={[
                styles.formCard, 
                { width: isDesktop ? '80%' : '100%', maxWidth: 480 }
              ]}>
                <View style={styles.formHeader}>
                  <View style={styles.iconCircle}>
                    <MaterialCommunityIcons name="login" size={28} color="white" />
                  </View>
                  <Text style={styles.formTitle}>Iniciar Sesión</Text>
                  <Text style={styles.formDesc}>Ingresa tus credenciales para acceder</Text>
                </View>

                <View style={styles.inputContainer}>
                  <Text style={styles.label}>Usuario</Text>
                  <View style={styles.inputWrapper}>
                    <MaterialCommunityIcons name="account-outline" size={20} color="#94A3B8" />
                    <TextInput
                      style={styles.input}
                      placeholder="Tu nombre de usuario"
                      value={username}
                      onChangeText={setUsername}
                      autoCapitalize="none"
                    />
                  </View>
                </View>

                <View style={styles.inputContainer}>
                  <Text style={styles.label}>Contraseña</Text>
                  <View style={styles.inputWrapper}>
                    <MaterialCommunityIcons name="lock-outline" size={20} color="#94A3B8" />
                    <TextInput
                      style={styles.input}
                      placeholder="Tu contraseña"
                      value={password}
                      onChangeText={setPassword}
                      secureTextEntry={secureTextEntry}
                    />
                    <TouchableOpacity onPress={() => setSecureTextEntry(!secureTextEntry)}>
                      <MaterialCommunityIcons 
                        name={secureTextEntry ? "eye-outline" : "eye-off-outline"} 
                        size={20} 
                        color="#94A3B8" 
                      />
                    </TouchableOpacity>
                  </View>
                </View>

                <TouchableOpacity style={styles.mainButton} onPress={handleLogin}>
                  <View style={styles.buttonInner}>
                    <Text style={styles.buttonText}>Ingresar</Text>
                    <MaterialCommunityIcons name="arrow-right" size={20} color="white" />
                  </View>
                </TouchableOpacity>

                <Text style={styles.footerNote}>
                  Sistema exclusivo para personal autorizado
                </Text>
              </View>
            </View>

          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  wrapper: {
    flex: 1,
  },
  section: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 30,
  },
  leftSection: {
    backgroundColor: '#E6FDF9',
  },
  rightSection: {
    backgroundColor: '#FFFFFF',
  },
  brandingContent: {
    alignItems: 'center',
  },
  logoCard: {
    backgroundColor: 'white',
    borderRadius: 28,
    padding: 15,
    marginBottom: 25,
    ...Platform.select({
      ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.1, shadowRadius: 12 },
      android: { elevation: 8 },
      // @ts-ignore
      web: { boxShadow: '0px 10px 25px rgba(0,0,0,0.08)' }
    }),
  },
  logoImage: {
    width: 260,
    height: 160,
  },
  mainTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 10,
  },
  subTitle: {
    fontSize: 16,
    color: '#64748B',
    textAlign: 'center',
  },
  formCard: {
    paddingVertical: 20,
    alignItems: 'center',
  },
  formHeader: {
    alignItems: 'center',
    marginBottom: 35,
  },
  iconCircle: {
    width: 56,
    height: 56,
    backgroundColor: '#00BFA5',
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },
  formTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#0F172A',
  },
  formDesc: {
    fontSize: 14,
    color: '#94A3B8',
    marginTop: 5,
  },
  inputContainer: {
    width: '100%',
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#334155',
    marginBottom: 8,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 14,
    paddingHorizontal: 16,
    height: 56,
  },
  input: {
      flex: 1,
      paddingHorizontal: 12,
      fontSize: 15,
      color: '#1E293B',
      ...Platform.select({
        web: { 
          outlineStyle: 'none' as any 
        }
      }),
    },
  mainButton: {
    width: '100%',
    backgroundColor: '#00BFA5',
    borderRadius: 14,
    height: 56,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 15,
    shadowColor: '#00BFA5',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  buttonInner: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '700',
    marginRight: 10,
  },
  footerNote: {
    marginTop: 30,
    fontSize: 12,
    color: '#94A3B8',
    fontWeight: '500',
  }
});