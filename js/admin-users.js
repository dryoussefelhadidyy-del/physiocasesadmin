import { auth, db, getCairoDateString } from '../../js/firebase-init.js';
import { onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { doc, getDoc, collection, getDocs, query, where, orderBy } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

document.getElementById('logoutBtn').addEventListener('click', async () => {
  await signOut(auth);
  window.location.href = 'index.html';
});

onAuthStateChanged(auth, async (user) => {
  if (!user) { window.location.href = 'index.html'; return; }
  const snap = await getDoc(doc(db, 'users', user.uid));
  if (!snap.exists() || snap.data().role !== 'admin') {
    window.location.href = 'index.html';
    return;
  }
  document.getElementById('adminEmail').textContent = user.email;
  await loadUsers();
  await loadTodayScores();
});

async function loadUsers() {
  const snaps = await getDocs(collection(db, 'users'));
  const el = document.getElementById('usersTable');

  if (snaps.empty) {
    el.innerHTML = `<p style="color:var(--maroon-700); font-size:14px;">مفيش مستخدمين لسه.</p>`;
    return;
  }

  const rows = snaps.docs.map(d => d.data()).map(u => {
    const avg = u.cases_completed ? Math.round((u.score_sum || 0) / u.cases_completed) : '—';
    return `
      <tr>
        <td>${u.name || '—'}${u.role === 'admin' ? ' 👑' : ''}</td>
        <td>${u.email || 'زائر'}</td>
        <td class="num">${u.total_xp || 0}</td>
        <td class="num">${u.cases_completed || 0}</td>
        <td class="num">${avg}${avg !== '—' ? '%' : ''}</td>
      </tr>
    `;
  }).join('');

  el.innerHTML = `
    <table>
      <thead><tr><th>الاسم</th><th>الإيميل</th><th>XP</th><th>حالات مكتملة</th><th>متوسط الدرجات</th></tr></thead>
      <tbody>${rows}</tbody>
    </table>
  `;
}

async function loadTodayScores() {
  const todayStr = getCairoDateString();
  document.getElementById('todayLabel').textContent = `التاريخ: ${todayStr}`;
  const el = document.getElementById('scoresTable');

  try {
    const q = query(collection(db, 'daily_scores'), where('date', '==', todayStr), orderBy('score', 'desc'));
    const snaps = await getDocs(q);

    if (snaps.empty) {
      el.innerHTML = `<p style="color:var(--maroon-700); font-size:14px;">محدش خلّص حالة اليوم لسه.</p>`;
      return;
    }

    const rows = snaps.docs.map(d => d.data()).map((s, i) => `
      <tr>
        <td class="num">${i + 1}</td>
        <td>${s.user_name}</td>
        <td>${s.diagnosis}</td>
        <td class="num">${s.score}%</td>
      </tr>
    `).join('');

    el.innerHTML = `
      <table>
        <thead><tr><th>#</th><th>الاسم</th><th>الحالة</th><th>الدرجة</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
    `;
  } catch (err) {
    el.innerHTML = `<p style="color:var(--danger); font-size:13px;">حصل خطأ، ممكن تحتاج تعمل Firestore Index (هيديك لينك في الـ Console).</p>`;
  }
}
