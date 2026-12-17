import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.3/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/10.12.3/firebase-analytics.js";

const firebaseConfig = {
  apiKey: "AIzaSyALvmRWkOMiQMxZWfOvEuUJ-keFJm-JodA",
  authDomain: "elliat-nl.firebaseapp.com",
  projectId: "elliat-nl",
  storageBucket: "elliat-nl.appspot.com",
  messagingSenderId: "474235534724",
  appId: "1:474235534724:web:82768b424d7238dd4031d1",
  measurementId: "G-2XSL6WSJ8S",
};

getAnalytics(initializeApp(firebaseConfig));
