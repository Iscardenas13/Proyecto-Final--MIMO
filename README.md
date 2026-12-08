# MIMO - Aplicación móvil de bienestar y hábitos

MIMO es una aplicación móvil desarrollada con **React Native** y **Expo** para dar seguimiento a hábitos diarios y al estado de ánimo. Usa una mascota virtual personalizable como motivación: al cuidarse, el usuario gana monedas y experiencia (XP) que puede gastar en accesorios y decoración.

## Funcionalidades

- **Cuenta local:** registro, inicio de sesión con validación y recuperación de contraseña en 3 pasos.
- **Onboarding:** elegir compañero (Perrito o Criatura Mimo), ponerle nombre y seleccionar hábitos.
- **Hábitos diarios:** marcar hábitos, crear hábitos propios, registrar vasos de agua con meta ajustable y usar 1 día libre por semana.
- **Calendario real** del mes con el avance de cada día.
- **Check-in emocional:** ánimo, energía, etiquetas y notas, seguido de un ejercicio de respiración guiada de 2 minutos.
- **Mascota:** interactuar (jugar, alimentar, acariciar), ver su cuarto en vivo, subir de nivel y comprar y equipar accesorios y decoraciones.
- **Estadísticas reales:** avance semanal y mensual, estados de ánimo registrados y racha de días.
- **Economía:** monedas y XP por completar hábitos, check-in y recompensa diaria (con topes diarios para evitar abusos).
- **Configuración:** modo oscuro en toda la app, preferencias de recordatorios, exportar datos en JSON, cerrar sesión y borrar cuenta.
- **Guardado automático:** todo el progreso se conserva al cerrar la app (AsyncStorage). Los hábitos y el agua se reinician cada día.

## Requisitos previos

1. **Node.js** (versión LTS): https://nodejs.org
2. **Git**: https://git-scm.com
3. En un teléfono físico (opcional): la app **Expo Go** (Android o iOS).

## Cómo ejecutar el proyecto

```bash
# 1. Clonar el repositorio
git clone https://github.com/Iscardenas13/Proyecto-Final--MIMO.git

# 2. Entrar a la carpeta
cd Proyecto-Final--MIMO

# 3. Instalar dependencias
npm install

# 4. Iniciar el servidor de Expo
npx expo start
```

Después de iniciar el servidor:

- **Celular:** abre Expo Go y escanea el código QR de la terminal (teléfono y computadora en la misma red Wi-Fi).
- **Navegador:** presiona la tecla `w` en la terminal.
- **Emulador:** presiona `a` (Android) o `i` (iOS).

### Problemas comunes

| Problema | Solución |
| --- | --- |
| Errores visuales después de instalar paquetes | `npx expo start -c` (limpia la caché) |
| El QR no carga en el teléfono (firewall o red) | `npx expo start --tunnel` |

## Primer uso

1. Toca **Regístrate** y crea tu cuenta (nombre, correo, contraseña de mínimo 6 caracteres).
2. Elige a tu compañero, ponle nombre y selecciona tus hábitos.
3. Completa hábitos para ganar monedas y XP, y visita el espacio de tu mascota para gastarlas en la tienda.

Para crear otra cuenta en el mismo dispositivo, primero usa **Configuración → Borrar mi cuenta**.

## Estructura del proyecto

```
.
├── App.js                      # Punto de entrada: proveedor de estado + navegación
├── index.js
├── app.json
└── src/
    ├── navigation/             # Stack (flujos) y Bottom Tabs (secciones principales)
    ├── context/AppContext.js   # Estado global, reglas del juego y guardado
    ├── screens/
    │   ├── auth/               # Inicio de sesión, registro y recuperar contraseña (3 pasos)
    │   ├── onboarding/         # Bienvenida y selección de hábitos
    │   ├── main/               # Inicio, Mis hábitos y Tomar agua
    │   ├── checkin/            # Check-in y respiración guiada
    │   ├── space/              # Espacio de la mascota, Personalizar y Tienda
    │   └── extra/              # Estadísticas y Configuración
    ├── components/             # MimoAvatar, MimoRoomScene, PrimaryButton, MimoInput, AuthHeader, CategoryTabs
    ├── hooks/                  # useThemedStyles (estilos según modo claro/oscuro)
    ├── data/                   # Catálogo de la tienda y hábitos por defecto
    ├── constants/              # Recompensas y estados de ánimo
    ├── utils/                  # Fechas, estadísticas, validaciones y alertas
    └── theme/colors.js         # Paletas clara y oscura
```

## Pantallas (20)

Inicio de sesión · Registro · Recuperar contraseña (3 pasos) · Bienvenida · Selección de hábitos · Inicio · Mis hábitos · Tomar agua · Check-in · Respiración guiada · Espacio de la mascota · Personalizar · Tienda · Estadísticas · Configuración

## Tecnologías utilizadas

- **React Native** y **Expo**
- **React Navigation** (Stack y Bottom Tabs)
- **React Context API** para el estado global
- **AsyncStorage** para guardar el progreso en el dispositivo
- **Expo Vector Icons**

## Alcance y limitaciones

- La cuenta y los datos se guardan **solo en el dispositivo**; no hay servidor. Las contraseñas se almacenan en texto plano localmente, por lo que esta versión es una demostración académica.
- La recuperación de contraseña es **simulada**: como no hay servidor de correo, el código de 6 dígitos se muestra en pantalla.
- Los interruptores de **notificaciones** guardan la preferencia del usuario, pero la app todavía no programa notificaciones del sistema.
