
document.addEventListener("DOMContentLoaded",()=>{
  const toggle=document.querySelector(".menu-toggle");
  const nav=document.querySelector(".nav-links");
  if(toggle&&nav){toggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));toggle.textContent=open?"×":"☰";});}
  document.querySelectorAll("[data-year]").forEach(el=>el.textContent=new Date().getFullYear());
  document.querySelectorAll("form[data-whatsapp-form]").forEach(form=>{
    form.addEventListener("submit",e=>{
      e.preventDefault();
      if(!form.reportValidity()) return;
      const data=new FormData(form);
      const lines=[
        "Hello AR IT & Cloud Solutions,",
        "",
        "I would like to enquire about your services.",
        "Name: "+(data.get("name")||""),
        "Phone: "+(data.get("phone")||""),
        "Email: "+(data.get("email")||""),
        "Service: "+(data.get("service")||""),
        "Message: "+(data.get("message")||"")
      ];
      window.open("https://wa.me/919869364962?text="+encodeURIComponent(lines.join("\n")),"_blank","noopener");
    });
  });
});
