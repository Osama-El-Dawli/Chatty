import {
  doc,
  getDoc,
  getFirestore,
  setDoc,
} from '@react-native-firebase/firestore';

const db = getFirestore();

export async function setData({ path, id, data }) {
  await setDoc(doc(db, path, id), data);
}

export async function getData({ path, id }) {
  const snapshot = await getDoc(doc(db, path, id));
  return snapshot.exists ? snapshot.data() : null;
}
