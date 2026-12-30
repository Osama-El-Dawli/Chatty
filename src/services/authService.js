import {
  createUserWithEmailAndPassword,
  deleteUser,
  getAuth,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from '@react-native-firebase/auth';
import {
  doc,
  getDoc,
  getFirestore,
  setDoc,
} from '@react-native-firebase/firestore';

export async function register({ name, email, password }) {
  const { user } = await createUserWithEmailAndPassword(
    getAuth(),
    email.trim(),
    password,
  );

  try {
    await updateProfile(user, { displayName: name.trim() });
    await setDoc(doc(getFirestore(), 'users', user.uid), {
      uid: user.uid,
      name: name.trim(),
      email: user.email,
    });
  } catch (error) {
    await deleteUser(user);
    throw error;
  }
  return user;
}

export async function login({ email, password }) {
  const { user } = await signInWithEmailAndPassword(
    getAuth(),
    email.trim(),
    password,
  );

  try {
    const snapshot = await getDoc(doc(getFirestore(), 'users', user.uid));
    return snapshot.exists() ? snapshot.data() : null;
  } catch (error) {
    await signOut(getAuth());
    throw error;
  }
}

export const logout = () => signOut(getAuth());

export function getAuthError(error) {
  const messages = {
    'auth/email-already-in-use': 'This email is already registered',
    'auth/invalid-email': 'Invalid email address',
    'auth/invalid-credential': 'Wrong email or password',
    'auth/user-disabled': 'This account has been disabled',
    'auth/weak-password': 'Password is too weak',
    'auth/network-request-failed': 'Check your internet connection',
    'auth/too-many-requests': 'Too many attempts, try again later',
    'firestore/permission-denied': 'You do not have permission',
    'firestore/unavailable': 'Service unavailable, check your connection',
  };
  return messages[error?.code] ?? 'Something went wrong';
}
