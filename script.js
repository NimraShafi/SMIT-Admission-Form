import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-app.js";
import { getFirestore, collection, addDoc } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyD4ei20puTLmDe2lwzkKVQUUlgVCVN0WHA",
  authDomain: "smit-admission-form-81ea0.firebaseapp.com",
  projectId: "smit-admission-form-81ea0",
  storageBucket: "smit-admission-form-81ea0.appspot.com",
  messagingSenderId: "163251236231",
  appId: "1:163251236231:web:31984f841e0631efb73722",
  measurementId: "G-D3Z6SXRLXS"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const courseDiv = document.getElementById("course");
const optionsDiv = document.querySelector(".select .options");
let selectedCourse = "";

courseDiv.addEventListener("click", () => {
  optionsDiv.classList.toggle("show");
});

optionsDiv.querySelectorAll("div").forEach(option => {
  option.addEventListener("click", () => {
    selectedCourse = option.textContent;
    courseDiv.textContent = selectedCourse;
    optionsDiv.classList.remove("show");
  });
});

document.getElementById("admissionForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const fullName = document.getElementById("fullName").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const course = selectedCourse;
  const message = document.getElementById("message");

  if (!fullName || !email || !phone || !course) {
    message.textContent = "Please fill all required fields.";
    message.style.color = "red";
    return;
  }

  try {
    message.textContent = "Submitting...";
    message.style.color = "#ffd700";

    await addDoc(collection(db, "admissions"), {
      fullName,
      email,
      phone,
      course,
      timestamp: new Date()
    });

    message.textContent = "Application submitted successfully!";
    message.style.color = "green";

    document.getElementById("admissionForm").reset();
    courseDiv.textContent = "Choose course";
    selectedCourse = "";

  } catch (error) {
    console.error("Error submitting form:", error);
    message.textContent = "Something went wrong. Please try again.";
    message.style.color = "red";
  }
});
