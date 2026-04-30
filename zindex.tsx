import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { router } from 'expo-router';

export default function PantallaLogin() {
  const [esLogin, setEsLogin] = useState(true);
  
  // Estados para el Login
  const [usernameLogin, setUsernameLogin] = useState('');
  const [passwordLogin, setPasswordLogin] = useState('');

  // Estados para el Registro
  const [usernameRegistro, setUsernameRegistro] = useState('');
  const [passwordRegistro, setPasswordRegistro] = useState('');
  const [rolRegistro, setRolRegistro] = useState(''); 
  const [cocinaIdRegistro, setCocinaIdRegistro] = useState(''); 

  // Función para manejar el Inicio de Sesión
  const manejarLogin = async () => {
    if (!usernameLogin || !passwordLogin) {
      Alert.alert("Atención", "Ingresa tu usuario y contraseña.");
      return;
    }
    try {
      const respuesta = await fetch('http://10.0.19.168:3000/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: usernameLogin, password: passwordLogin }), 
      });
      const datos = await respuesta.json();
      if (respuesta.ok) {
        router.replace('/perfil'); // Si tiene éxito, saltamos a la pantalla Perfil
      } else {
        Alert.alert("Error", datos.mensaje);
      }
    } catch (error) {
      Alert.alert("Error de conexión", "Asegúrate de que tu servidor backend esté encendido.");
    }
  };

  // Función para manejar el Registro
  const manejarRegistro = async () => {
    // Exigimos que al menos usuario, password y rol estén llenos
    if (!usernameRegistro || !passwordRegistro || !rolRegistro) {
      Alert.alert("Atención", "Por favor llena el usuario, contraseña y rol.");
      return;
    }

    try {
      const respuesta = await fetch('http://10.0.19.168:3000/api/registro', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          username: usernameRegistro, 
          password: passwordRegistro,
          rol: rolRegistro,
          cocina_id: cocinaIdRegistro
        }),
      });

      const datos = await respuesta.json();

      if (respuesta.ok) {
        Alert.alert("¡Éxito!", datos.mensaje);
        // Limpiamos los campos y regresamos a la pantalla de Login
        setUsernameRegistro('');
        setPasswordRegistro('');
        setRolRegistro('');
        setCocinaIdRegistro('');
        setEsLogin(true); 
      } else {
        Alert.alert("Error", datos.mensaje);
      }
    } catch (error) {
      Alert.alert("Error de conexión", "No se pudo conectar con el servidor.");
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.frame}>
        
        <View style={styles.nav}>
          <TouchableOpacity onPress={() => setEsLogin(true)}>
            <Text style={esLogin ? styles.textoActivo : styles.textoInactivo}>SIGN IN</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setEsLogin(false)}>
            <Text style={!esLogin ? styles.textoActivo : styles.textoInactivo}>SIGN UP</Text>
          </TouchableOpacity>
        </View>

        {esLogin ? (
          <View style={styles.formulario}>
            <Text style={styles.label}>Username</Text>
            <TextInput 
              style={styles.input} 
              placeholder="Tu usuario" 
              value={usernameLogin}
              onChangeText={setUsernameLogin} 
              autoCapitalize="none"
            />
            
            <Text style={styles.label}>Password</Text>
            <TextInput 
              style={styles.input} 
              placeholder="Tu contraseña" 
              value={passwordLogin}
              onChangeText={setPasswordLogin} 
              secureTextEntry 
            />
            
            <TouchableOpacity style={styles.btnPrincipal} onPress={manejarLogin}>
              <Text style={styles.btnTexto}>Sign in</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.formulario}>
            <Text style={styles.label}>Username</Text>
            <TextInput 
              style={styles.input} 
              placeholder="Crea tu usuario" 
              value={usernameRegistro}
              onChangeText={setUsernameRegistro}
              autoCapitalize="none"
            />
            
            <Text style={styles.label}>Password</Text>
            <TextInput 
              style={styles.input} 
              placeholder="Crea una contraseña" 
              value={passwordRegistro}
              onChangeText={setPasswordRegistro}
              secureTextEntry
            />

            <Text style={styles.label}>Rol</Text>
            <TextInput 
              style={styles.input} 
              placeholder="Ej. Administrador o Voluntario" 
              value={rolRegistro}
              onChangeText={setRolRegistro}
            />

            <Text style={styles.label}>ID de Cocina (Opcional)</Text>
            <TextInput 
              style={styles.input} 
              placeholder="Ej. 1" 
              value={cocinaIdRegistro}
              onChangeText={setCocinaIdRegistro}
              keyboardType="numeric"
            />

            <TouchableOpacity style={styles.btnPrincipal} onPress={manejarRegistro}>
              <Text style={styles.btnTexto}>Sign up</Text>
            </TouchableOpacity>
          </View>
        )}

      </View>
    </View>
  );
}

// Bloque de Estilos (CSS adaptado a React Native)
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F6F7F9', 
  },
  frame: {
    width: 350,
    height: 500,
    backgroundColor: '#232B55',
    borderRadius: 10,
    padding: 20,
  },
  nav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 30,
  },
  textoActivo: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    borderBottomWidth: 2,
    borderBottomColor: '#1059FF',
    paddingBottom: 5,
  },
  textoInactivo: {
    color: 'rgba(255,255,255,0.5)',
  },
  formulario: {
    flex: 1,
  },
  label: {
    color: 'rgba(255,255,255,0.7)',
    marginBottom: 5,
    textTransform: 'uppercase',
    fontSize: 12,
  },
  input: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 20,
    height: 40,
    paddingHorizontal: 15,
    color: '#FFFFFF',
    marginBottom: 20,
  },
  btnPrincipal: {
    backgroundColor: '#1059FF',
    borderRadius: 20,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },
  btnTexto: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    textTransform: 'uppercase',
  }
});