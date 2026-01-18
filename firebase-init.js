// Firebase initialization module
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  onSnapshot
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDO_7jythf_hb-RnGXqJDJ-zJsfc48HhYs",
  authDomain: "cloudcomp-ef55d.firebaseapp.com",
  projectId: "cloudcomp-ef55d",
  appId: "1:123447656511:web:64e9c576f1d5210623b88a"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore
const db = getFirestore(app);

// Export Firestore functions
export { db, collection, addDoc, getDocs, deleteDoc, doc, onSnapshot };

