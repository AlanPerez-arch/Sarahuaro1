import { Redirect } from 'expo-router';

export default function Index() {
  // Redirige automáticamente a la pantalla de login apenas se abre la app
  return <Redirect href="/login" />;
}