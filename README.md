# MIMO - Aplicación Móvil de Bienestar y Hábitos

Aplicación móvil desarrollada en **React Native** con **Expo** enfocada en el seguimiento de hábitos diarios, bienestar emocional y gamificación mediante una mascota virtual personalizable.
---------------------------
## Requisitos previos

Antes de ejecutar el proyecto, asegúrate de tener instalado en tu computadora:
1. **Node.js** (versión LTS recomendada): [https://nodejs.org](https://nodejs.org)
2. **Git**: [https://git-scm.com](https://git-scm.com)
3. En tu teléfono físico (Android o iOS): la aplicación **Expo Go** 

---

## Instalación y ejecución paso a paso

**Clonar el repositorio**
   Abre una terminal y descarga el proyecto:
   ```bash
   git clone [https://github.com/TU-USUARIO/TU-REPOSITORIO.git](https://github.com/TU-USUARIO/TU-REPOSITORIO.git)

1. **Entrar a la carpeta del proyecto**
   cd TU-REPOSITORIO

2. **Instalar las dependencias**
   npm install
   
3. **Iniciar el servidor de desarrollo de Expo**
   npx expo start

4. Abrir la aplicación en el dispositivo
En celular físico: Abre la app Expo Go y escanea el código QR que aparece en la terminal (asegúrate de que el teléfono y la computadora estén conectados a la misma red Wi-Fi).
En navegador web (vista previa): Presiona la tecla w en la terminal.

**Solución rápida a problemas comunes:**

Limpiar caché si hay algún error visual tras instalar paquetes:
npx expo start -c

El código QR no carga en el teléfono (bloqueo de red o firewall):
Ejecuta el servidor en modo túnel con el siguiente comando:
npx expo start --tunnel

-----------------------------------------------------------------------------------------------------------------------------------------------------------------

**Funcionalidades principales**

* **Gestión de hábitos diarios:** Seguimiento de metas personalizadas (hidratación, ejercicio, respiración, descanso y estudio) con sistema de recompensas.
* **Check-In emocional:** Registro rápido del estado de ánimo diario.
* **Mascota virtual personalizable:** Interacción directa, tienda de accesorios (gorras, sombreros, lentes, corbatas, audífonos, etc.) y decoración del cuarto en tiempo real.
* **Sistema de economía y niveles:** Obtención de monedas y puntos de experiencia (XP) al completar desafíos.
* **Configuración:** Soporte para Modo Oscuro, gestión de perfil y cierre de sesión.

**Tecnologías utilizadas**

* **React Native** & **Expo**
* **React Navigation** (Stack & Bottom Tabs)
* **React Context API** (Gestión de estado global)
* **Expo Vector Icons**
