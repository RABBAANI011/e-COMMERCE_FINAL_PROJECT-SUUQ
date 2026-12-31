// The shared store: Firebase Authentication and Cloud Firestore.
// Who may read or change what is decided by firestore.rules, not by this file.
import { initializeApp } from 'firebase/app';
import {
  createUserWithEmailAndPassword, getAuth, onAuthStateChanged, sendPasswordResetEmail,
  signInWithEmailAndPassword, signOut as firebaseSignOut, updateProfile,
} from 'firebase/auth';
import { collection, doc, getDoc, getFirestore, onSnapshot, query, runTransaction, where } from 'firebase/firestore';
import { firebaseConfig } from '../data/firebase';
import { StoreError, buildComplaint, buildOrder } from './order';

export const demo = false;

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const MESSAGES = {
  'auth/email-already-in-use': 'This email already has an account. Log in instead.',
  'auth/invalid-credential': 'Wrong email or password.',
  'auth/wrong-password': 'Wrong email or password.',
  'auth/user-not-found': 'Wrong email or password.',
  'auth/user-disabled': 'This account has been turned off.',
  'auth/weak-password': 'Choose a stronger password.',
  'auth/password-does-not-meet-requirements': 'Choose a stronger password.',
  'auth/invalid-email': 'Enter a valid email address.',
  'auth/too-many-requests': 'Too many tries. Wait a few minutes and try again.',
  'auth/network-request-failed': 'No connection. Check your internet and try again.',
  'auth/operation-not-allowed': 'Email login is not turned on in Firebase yet.',
  'permission-denied': 'You are not allowed to do that.',
  unavailable: 'No connection. Check your internet and try again.',
};
const friendly = async (work) => {
  try {
    return await work;
  } catch (e) {
    if (e instanceof StoreError) throw e;
    console.error(e);
    throw new StoreError(MESSAGES[e.code] ?? 'Something went wrong. Try again.');
  }
};
// A transaction fails when there is no connection. A plain write would wait silently instead.
const transact = (work) => friendly(runTransaction(db, work));

let refreshUser = () => {};
export function watchUser(callback, onError) {
  let latest = 0;
  refreshUser = async () => {
    const turn = ++latest;
    const user = auth.currentUser;
    if (!user) return callback(null);
    let admin = false;
    try {
      admin = (await getDoc(doc(db, 'admins', user.uid))).exists();
    } catch (e) {
      onError(e);
    }
    if (turn === latest) callback({ uid: user.uid, name: user.displayName || user.email, email: user.email, admin });
  };
  return onAuthStateChanged(auth, () => refreshUser());
}
export const signUp = ({ name, email, password }) =>
  friendly((async () => {
    const { user } = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(user, { displayName: name });
    await runTransaction(db, async (t) => t.set(doc(db, 'users', user.uid), { name, email: user.email, date: new Date().toISOString() }));
    await refreshUser(); // the name was not there yet when the account appeared
  })());
export const signIn = ({ email, password }) => friendly(signInWithEmailAndPassword(auth, email, password));
export const signOut = () => friendly(firebaseSignOut(auth));
export const resetPassword = (email) => friendly(sendPasswordResetEmail(auth, email));

const watch = (source, key, callback, onError) =>
  onSnapshot(source, { includeMetadataChanges: true }, (snapshot) => {
    // Without a connection the first answer is an empty cache, which does not mean there is no data.
    if (snapshot.metadata.fromCache && snapshot.empty) return;
    callback(snapshot.docs.map((d) => ({ ...d.data(), [key]: d.id })));
  }, onError);
const newestFirst = (callback) => (items) => callback(items.sort((a, b) => b.date.localeCompare(a.date)));
const mine = (name, user) => (user.admin ? collection(db, name) : query(collection(db, name), where('uid', '==', user.uid)));

export const watchProducts = (callback, onError) => watch(collection(db, 'products'), 'id', (items) => callback(items.sort((a, b) => a.name.localeCompare(b.name))), onError);
export const watchOrders = (user, callback, onError) => watch(mine('orders', user), 'number', newestFirst(callback), onError);
export const watchComplaints = (user, callback, onError) => watch(mine('complaints', user), 'number', newestFirst(callback), onError);
export const watchCustomers = (callback, onError) => watch(collection(db, 'users'), 'uid', newestFirst(callback), onError);

const readProducts = async (t, ids) => {
  const found = await Promise.all(ids.map((id) => t.get(doc(db, 'products', id))));
  return new Map(found.filter((d) => d.exists()).map((d) => [d.id, d.data()]));
};

export const placeOrder = (request) =>
  transact(async (t) => {
    const products = await readProducts(t, request.cart.map((i) => i.id));
    const order = buildOrder(request, (id) => products.get(id));
    t.set(doc(db, 'orders', order.number), order);
    for (const { id, qty } of order.items) t.update(doc(db, 'products', id), { stock: products.get(id).stock - qty, lastOrder: order.number });
    return order;
  });
export const setOrderStatus = (number, status) =>
  transact(async (t) => {
    const ref = doc(db, 'orders', number);
    const order = (await t.get(ref)).data();
    if (!order || order.status === 'Cancelled') return;
    if (status === 'Cancelled') {
      const products = await readProducts(t, Object.keys(order.qty));
      for (const [id, product] of products) t.update(doc(db, 'products', id), { stock: product.stock + order.qty[id] });
    }
    t.update(ref, { status });
  });
export const addComplaint = (user, details) => {
  const complaint = buildComplaint(user, details);
  return transact(async (t) => {
    t.set(doc(db, 'complaints', complaint.number), complaint);
    return complaint;
  });
};
export const setComplaintResolved = (number, resolved) => transact(async (t) => void t.update(doc(db, 'complaints', number), { resolved }));

export const addProducts = (added) => transact(async (t) => added.forEach(({ id, ...product }) => t.set(doc(db, 'products', id), product)));
export const updateProduct = (id, changes) => transact(async (t) => void t.update(doc(db, 'products', id), changes));
export const deleteProduct = (id) => transact(async (t) => void t.delete(doc(db, 'products', id)));
