// app.js - comparte datos y funciones para index, services y detail
const SERVICES_KEY = 'tn_services_v1';

const defaultServices = [
  {id:1,name:'Desarrollo Web',price:1200,qty:10,desc:'Aplicaciones web a medida',promo:false},
  {id:2,name:'Mantenimiento',price:250,qty:50,desc:'Soporte técnico mensual',promo:true},
  {id:3,name:'Integración API',price:800,qty:15,desc:'Conexión con terceros',promo:false},
  {id:4,name:'Consultoría',price:600,qty:20,desc:'Estrategia tecnológica',promo:false},
  {id:5,name:'UI/UX Design',price:700,qty:8,desc:'Diseño centrado en el usuario',promo:true},
  {id:6,name:'QA y Testing',price:400,qty:30,desc:'Pruebas automatizadas y manuales',promo:false},
  {id:7,name:'DevOps',price:900,qty:5,desc:'Pipelines y despliegue',promo:false},
  {id:8,name:'Migración Cloud',price:1500,qty:3,desc:'Migración a la nube',promo:true},
  {id:9,name:'Seguridad',price:1100,qty:12,desc:'Auditoría de seguridad',promo:false},
  {id:10,name:'Soporte en sitio',price:300,qty:25,desc:'Intervenciones presenciales',promo:false}
];

function loadServices(){
  const raw = localStorage.getItem(SERVICES_KEY);
  if(!raw){
    localStorage.setItem(SERVICES_KEY, JSON.stringify(defaultServices));
    return JSON.parse(JSON.stringify(defaultServices));
  }
  try{ return JSON.parse(raw); } catch(e){ localStorage.setItem(SERVICES_KEY, JSON.stringify(defaultServices)); return JSON.parse(JSON.stringify(defaultServices)); }
}

function saveServices(list){
  localStorage.setItem(SERVICES_KEY, JSON.stringify(list));
}

function findServiceById(id){
  const list = loadServices();
  return list.find(s => s.id === Number(id));
}

document.addEventListener('DOMContentLoaded', ()=>{
  const y = new Date().getFullYear();
  if(document.getElementById('year')) document.getElementById('year').textContent = y;
  if(document.getElementById('year2')) document.getElementById('year2').textContent = y;
  if(document.getElementById('year3')) document.getElementById('year3').textContent = y;

  const slides = Array.from(document.querySelectorAll('.slide'));
  if(slides.length){
    let i=0;
    setInterval(()=>{ slides[i].classList.remove('active'); i=(i+1)%slides.length; slides[i].classList.add('active'); }, 3000);
  }

  const featuredEl = document.getElementById('featured-cards');
  if(featuredEl){
    const services = loadServices();
    services.slice(0,3).forEach(s=>{
      const div = document.createElement('div');
      div.className='card';
      div.innerHTML = `<h3>${s.name}</h3><p>${s.desc}</p><p><strong>$${s.price}</strong></p><a href="service-detail.html?id=${s.id}" class="btn">Ver</a>`;
      featuredEl.appendChild(div);
    });
  }

  const listEl = document.getElementById('services-list');
  if(listEl){
    const services = loadServices();
    listEl.innerHTML = '';
    services.forEach(s=>{
      const div = document.createElement('div');
      div.className='service-item';
      div.innerHTML = `<h3>${s.name}${s.promo? ' <span style="color:crimson"> (Promoción)</span>':''}</h3>
                       <p>${s.desc}</p><p>Precio: $${s.price}</p><p>Cantidad: ${s.qty}</p>
                       <a href="service-detail.html?id=${s.id}">Detalle</a>`;
      listEl.appendChild(div);
    });
  }

  const params = new URLSearchParams(location.search);
  const id = params.get('id');
  if(id){
    const svc = findServiceById(id);
    const dc = document.getElementById('detail-card');
    if(!svc){
      if(dc) dc.innerHTML = '<p>Servicio no encontrado.</p>';
    } else if (dc) {
      dc.innerHTML = `<h2>${svc.name} ${svc.promo?'<span style="color:crimson">(En promoción)</span>':''}</h2>
                      <p><strong>Precio:</strong> $${svc.price}</p>
                      <p><strong>Cantidad disponible:</strong> ${svc.qty}</p>
                      <p><strong>Descripción:</strong> ${svc.desc}</p>
                      <p><a href="services.html">Volver a servicios</a></p>`;
      document.title = `Detalle - ${svc.name}`;
    }
  }
});
