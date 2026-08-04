import { auth, db, getCairoDateString } from '../../js/firebase-init.js';
import { onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { doc, getDoc, setDoc, collection, getDocs, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

document.getElementById('logoutBtn').addEventListener('click', async () => {
  await signOut(auth);
  window.location.href = 'index.html';
});

let adminUid = null;

onAuthStateChanged(auth, async (user) => {
  if (!user) { window.location.href = 'index.html'; return; }
  const snap = await getDoc(doc(db, 'users', user.uid));
  if (!snap.exists() || snap.data().role !== 'admin') {
    window.location.href = 'index.html';
    return;
  }
  adminUid = user.uid;
  document.getElementById('adminEmail').textContent = user.email;
  await loadTodayBanner();
  await loadCases();
});

async function loadTodayBanner() {
  const todayStr = getCairoDateString();
  const banner = document.getElementById('todayBanner');
  const snap = await getDoc(doc(db, 'daily_config', todayStr));
  if (snap.exists()) {
    banner.innerHTML = `<div style="font-size:13px; color:var(--sage-200); margin-bottom:6px;">حالة اليوم (${todayStr})</div><div class="id">${snap.data().case_id}</div>`;
  } else {
    banner.innerHTML = `<div style="font-size:13px; color:var(--sage-200); margin-bottom:6px;">حالة اليوم (${todayStr})</div><div style="font-size:15px;">لسه معملتش تحديد لحالة النهاردة</div>`;
  }
}

async function loadCases() {
  const snaps = await getDocs(collection(db, 'cases'));
  const list = document.getElementById('casesList');

  if (snaps.empty) {
    list.innerHTML = `<p style="color:var(--maroon-700); font-size:14px;">مفيش حالات مرفوعة لسه. استخدم صفحة <code>seed.html</code> في الموقع الرئيسي عشان ترفعهم الأول.</p>`;
    return;
  }

  const cases = snaps.docs.map(d => ({ id: d.id, ...d.data() }));
  cases.sort((a, b) => (a.id > b.id ? 1 : -1));

  list.innerHTML = cases.map(c => `
    <div class="case-row">
      <div class="info">
        <div class="id">${c.id} — ${c.region}</div>
        <div class="diag">${c.diagnosis}</div>
      </div>
      <button class="btn-primary" style="font-size:13px; padding:8px 16px;" onclick="window.__setDaily('${c.id}', '${c.region}')">اجعلها حالة اليوم</button>
    </div>
  `).join('');
}

window.__setDaily = async function (caseId, region) {
  const todayStr = getCairoDateString();
  await setDoc(doc(db, 'daily_config', todayStr), {
    date: todayStr,
    case_id: caseId,
    region: region,
    set_by: adminUid,
    set_at: serverTimestamp()
  });
  await loadTodayBanner();
  alert(`تم تحديد ${caseId} كحالة اليوم.`);
};
