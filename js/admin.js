const ADMIN_USER = 'admin';
const ADMIN_PASS = 'admin123';

function requireAdminPage(){
  if(!sessionStorage.getItem('tn_admin_auth')){
    location.href = 'admin-login.html';
  }
}

function initLogin(){
  const form = document.getElementById('login-form');
  if(!form) return;
  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    const u = document.getElementById('username').value.trim();
    const p = document.getElementById('password').value;
    if(u === ADMIN_USER && p === ADMIN_PASS){
      sessionStorage.setItem('tn_admin_auth','1');
      location.href = 'admin-crud.html';
    } else {
      alert('Credenciales incorrectas');
    }
  });
}

function renderAdminList(){
  const container = document.getElementById('admin-list');
  if(!container) return;
  const services = loadServices();
  container.innerHTML = '';
  services.forEach(s=>{
    const div = document.createElement('div');
    div.className = 'service-item';
    div.style.display = 'flex';
    div.style.justifyContent = 'space-between';
    div.style.alignItems = 'center';
    div.style.marginBottom = '8px';
    div.innerHTML = `<div>
        <strong>${s.name}</strong> <small>${s.promo? '(Promoción)':''}</small>
        <div>Precio: $${s.price} — Cant: ${s.qty}</div>
      </div>
      <div>
        <button data-edit="${s.id}">Editar</button>
        <button data-delete="${s.id}">Eliminar</button>
      </div>`;
    container.appendChild(div);
  });

  container.querySelectorAll('button[data-edit]').forEach(btn=>{
    btn.addEventListener('click', (e)=>{
      const id = e.target.getAttribute('data-edit');
      populateFormForEdit(id);
    });
  });

  container.querySelectorAll('button[data-delete]').forEach(btn=>{
    btn.addEventListener('click', (e)=>{
      const id = Number(e.target.getAttribute('data-delete'));
      if(confirm('¿Eliminar servicio?')){
        const list = loadServices().filter(s=>s.id !== id);
        saveServices(list);
        renderAdminList();
        alert('Eliminado');
      }
    });
  });
}

function populateFormForEdit(id){
  const svc = findServiceById(id);
  if(!svc) return;
  document.getElementById('service-id').value = svc.id;
  document.getElementById('s-name').value = svc.name;
  document.getElementById('s-price').value = svc.price;
  document.getElementById('s-qty').value = svc.qty;
  document.getElementById('s-promo').value = svc.promo ? 'true' : 'false';
  document.getElementById('s-desc').value = svc.desc;
}

function clearForm(){
  document.getElementById('service-id').value = '';
  document.getElementById('s-name').value = '';
  document.getElementById('s-price').value = '';
  document.getElementById('s-qty').value = '';
  document.getElementById('s-promo').value = 'false';
  document.getElementById('s-desc').value = '';
}

function initAdminCRUD(){
  requireAdminPage();

  const form = document.getElementById('service-form');
  const clearBtn = document.getElementById('clear-btn');

  renderAdminList();

  if(form){
    form.addEventListener('submit', (e)=>{
      e.preventDefault();
      const idRaw = document.getElementById('service-id').value;
      const name = document.getElementById('s-name').value.trim();
      const price = Number(document.getElementById('s-price').value);
      const qty = Number(document.getElementById('s-qty').value);
      const promo = document.getElementById('s-promo').value === 'true';
      const desc = document.getElementById('s-desc').value.trim();

      let list = loadServices();
      if(idRaw){
        const id = Number(idRaw);
        list = list.map(s => s.id === id ? { ...s, name, price, qty, promo, desc } : s);
        saveServices(list);
        alert('Servicio actualizado');
      } else {
        const newId = (list.reduce((m,s)=> Math.max(m,s.id), 0) || 0) + 1;
        const newSvc = { id: newId, name, price, qty, promo, desc };
        list.push(newSvc);
        saveServices(list);
        alert('Servicio creado');
      }
      clearForm();
      renderAdminList();
    });
  }

  if(clearBtn){
    clearBtn.addEventListener('click', (e)=>{
      e.preventDefault();
      clearForm();
    });
  }
}

document.addEventListener('DOMContentLoaded', ()=>{
  initLogin();
  try { initAdminCRUD(); } catch(e){}
});
