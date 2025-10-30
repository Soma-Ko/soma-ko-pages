// Firebase Configuration
// Import the functions you need from the SDKs you need
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.7.0/firebase-app.js';
import { getFirestore, collection, addDoc, serverTimestamp } from 'https://www.gstatic.com/firebasejs/10.7.0/firebase-firestore.js';
import { getAnalytics } from 'https://www.gstatic.com/firebasejs/10.7.0/firebase-analytics.js';

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  // Replace with your actual Firebase config
  apiKey: "AIzaSyAZApQ9vW90ILMl3585h3PgDHgAcezfDo4",
  authDomain: "somako-2bdf8.firebaseapp.com",
  projectId: "somako-2bdf8",
  storageBucket: "somako-2bdf8.firebasestorage.app",
  messagingSenderId: "1013773608417",
  appId: "1:1013773608417:web:c8f1b8917b371837d59ea0",
  measurementId: "G-F37R9RMXSD"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const analytics = getAnalytics(app);

// Export functions for use in other files
window.firebaseApp = app;
window.firebaseDB = db;

// Application submission functions
window.submitToFirebase = async function(collectionName, data) {
  try {
    // Add timestamp to data
    const dataWithTimestamp = {
      ...data,
      submittedAt: serverTimestamp(),
      status: 'pending'
    };

    // Add document to Firestore
    const docRef = await addDoc(collection(db, collectionName), dataWithTimestamp);
    console.log("Document written with ID: ", docRef.id);
    
    return {
      success: true,
      id: docRef.id,
      message: 'Application submitted successfully!'
    };
  } catch (error) {
    console.error("Error adding document: ", error);
    return {
      success: false,
      error: error.message,
      message: 'Error submitting application. Please try again.'
    };
  }
};

// Driver application submission
window.submitDriverApplication = async function(formData) {
  return await window.submitToFirebase('driver-applications', formData);
};

// Restaurant application submission
window.submitRestaurantApplication = async function(formData) {
  return await window.submitToFirebase('restaurant-applications', formData);
};

// Partner application submission
window.submitPartnerApplication = async function(formData) {
  return await window.submitToFirebase('partner-applications', formData);
};

// Contact form submission
window.submitContactForm = async function(formData) {
  return await window.submitToFirebase('contact-submissions', formData);
};

// Advertising inquiry submission
window.submitAdvertisingInquiry = async function(formData) {
  return await window.submitToFirebase('advertising-inquiries', formData);
};

// Utility function to convert FormData to object
window.formDataToObject = function(formData) {
  const object = {};
  for (const [key, value] of formData.entries()) {
    if (object[key]) {
      // Handle multiple values (like checkboxes)
      if (Array.isArray(object[key])) {
        object[key].push(value);
      } else {
        object[key] = [object[key], value];
      }
    } else {
      object[key] = value;
    }
  }
  return object;
};

// Show loading state
window.showLoadingState = function(button) {
  button.dataset.originalText = button.innerHTML;
  button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Submitting...';
  button.disabled = true;
};

// Reset loading state
window.resetLoadingState = function(button) {
  button.innerHTML = button.dataset.originalText;
  button.disabled = false;
};

console.log('Firebase configuration loaded successfully');