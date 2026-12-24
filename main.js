const $ = id => document.getElementById(id);
const page = location.pathname.split('/').pop() || 'index.html';
const links = [['index.html','হোম'],['notice.html','নোটিশ'],['result.html','ফলাফল'],['admission.html','ভর্তি'],['contact.html','যোগাযোগ']];
document.body.insertAdjacentHTML('afterbegin', `<nav><b>সানাবিল একাডেমি</b>${links.map(([h,t])=>`<a href="${h}" class="${h===page?'on':''}">${t}</a>`).join('')}</nav>`);
document.body.insertAdjacentHTML('beforeend', `<footer>${SCHOOL.name}<br>${SCHOOL.address}, ফোন: ${SCHOOL.phone}</footer>`);
const card = n => `<a class="card" href="notice.html"><small>${n.date}</small><h3>${n.title}</h3><p>${n.body}</p></a>`;
if ($('latest')) $('latest').innerHTML = NOTICES.slice(0,8).map(card).join('');
if ($('all')) {
  const show = q => $('all').innerHTML = NOTICES.filter(n=>(n.title+n.body).includes(q)).map(card).join('') || 'কোনো নোটিশ পাওয়া যায়নি।';
  show(''); $('q').oninput = e => show(e.target.value);
}
if ($('rf')) $('rf').onsubmit = e => {
  e.preventDefault();
  const roll = $('roll').value.trim().replace(/[০-৯]/g, d => '০১২৩৪৫৬৭৮৯'.indexOf(d));
  const r = RESULTS.find(x => x.cls===$('cls').value && x.roll===roll);
  $('out').innerHTML = r ? `<h2>${r.name}, জিপিএ ${r.gpa}</h2><table>${Object.entries(r.marks).map(([s,m])=>`<tr><td>${s}</td><td>${m}</td></tr>`).join('')}</table>` : '<p>ফলাফল পাওয়া যায়নি। শ্রেণি ও রোল আবার দেখুন।</p>';
};
if ($('af')) $('af').onsubmit = e => {
  e.preventDefault();
  if (SCHOOL.whatsapp.includes('X')) return alert('data.js ফাইলে WhatsApp নম্বর বসান।');
  const text = 'ভর্তি আবেদন\n' + [...new FormData(e.target)].map(([k,v])=>`${k}: ${v}`).join('\n');
  location.href = `https://wa.me/${SCHOOL.whatsapp}?text=${encodeURIComponent(text)}`;
};
