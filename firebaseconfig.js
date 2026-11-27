
// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-analytics.js";
import { getFirestore, collection, addDoc, getDocs, deleteDoc, doc, updateDoc } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js"
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDEO4daCYIn2YCC7OrnzeW_6uBPVSnzUyM",
  authDomain: "todo-list-4def1.firebaseapp.com",
  projectId: "todo-list-4def1",
  storageBucket: "todo-list-4def1.firebasestorage.app",
  messagingSenderId: "148954889521",
  appId: "1:148954889521:web:87a72526c58dff0a0dc410",
  measurementId: "G-YN32CHD24N"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getFirestore(app)


export { db, collection, addDoc, getDocs, deleteDoc, doc, updateDoc, }