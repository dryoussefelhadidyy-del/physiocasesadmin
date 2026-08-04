import { auth, db } from '../../js/firebase-init.js';
import { signInWithEmailAndPassword, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { doc, getDoc } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// لو مسجل دخول بالفعل وهو أدمن، وديه على طول للوحة الحالات
onAuthStateChanged(auth, async (user) => {
  if (!user) return;
  const snap = await getDoc(doc(db, 'users', user.uid));
  if (snap.exists() && snap.data().role === 'admin') {
    window.location.href = 'cases.html';
  }
});

const form = document.getElementById('adminForm');
const formError = document.getElementById('formError');
const submitBtn = document.getElementById('submitBtn');

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  formError.classList.remove('show');
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value;

  submitBtn.disabled = true;
  submitBtn.textContent = 'جاري التحقق...';

  try {
    const cred = await signInWithEmailAndPassword(auth, email, password);
    const snap = await getDoc(doc(db, 'users', cred.user.uid));
    const role = snap.exists() ? snap.data().role : 'student';

    if (role !== 'admin') {
      formError.textContent = 'الحساب ده مش عنده صلاحية أدمن.';
      formError.classList.add('show');
      submitBtn.disabled = false;
      submitBtn.textContent = 'دخول';
      return;
    }
    window.location.href = 'cases.html';
  } catch (err) {
    formError.textContent = 'بيانات الدخول غلط.';
    formError.classList.add('show');
    submitBtn.disabled = false;
    submitBtn.textContent = 'دخول';
  }
});
