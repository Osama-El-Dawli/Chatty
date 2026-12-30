import SplashScreen from '../features/splash/SplashScreen';
import LoginScreen from '../features/auth/LoginScreen';
import RegisterScreen from '../features/auth/RegisterScreen';

export const screens = [
  {
    name: 'splash',
    component: SplashScreen,
  },
  {
    name: 'login',
    component: LoginScreen,
  },
  {
    name: 'register',
    component: RegisterScreen,
  },
];
