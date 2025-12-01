// script.js - shared behavior: mobile nav, contact form, blogs fetch
document.addEventListener('DOMContentLoaded', function(){
  // set year
  var y = document.getElementById('year');
  if(y) y.textContent = new Date().getFullYear();

  // mobile nav toggles (bind to all mobile toggle buttons)
  document.querySelectorAll('.mobile-toggle').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      document.querySelector('.main-nav')?.classList.toggle('open');
      btn.classList.toggle('open');
    });
  });

  // basic client-side fetch for contact form (calls /api/contact)
  var contactForm = document.getElementById('contactForm');
  if(contactForm){
    contactForm.addEventListener('submit', async function(e){
      e.preventDefault();
      var status = document.getElementById('contactStatus');
      status.textContent = 'Sending...';
      var formData = new FormData(contactForm);
      var payload = Object.fromEntries(formData.entries());
      try{
        var res = await fetch('/api/contact', {
          method:'POST',
          headers:{ 'Content-Type':'application/json' },
          body: JSON.stringify(payload)
        });
        var data = await res.json();
        if(!res.ok) throw data;
        status.textContent = 'Thanks — we received your message!';
        contactForm.reset();
      }catch(err){
        status.textContent = err?.message || 'Failed to send. (If running static, replace with your form endpoint)';
        console.error(err);
      }
    });
  }

  // blogs page: create blog (admin) and load blogs if endpoint exists
  var createForm = document.getElementById('createBlogForm');
  if(createForm){
    createForm.addEventListener('submit', async function(e){
      e.preventDefault();
      var s = document.getElementById('createStatus');
      s.textContent = 'Creating...';
      var fd = new FormData(createForm);
      var payload = Object.fromEntries(fd.entries());
      try{
        var key = prompt('Enter ADMIN API KEY (demo only)');
        if(!key) { s.textContent = 'API key required.'; return; }
        var res = await fetch('/api/createBlog', {
          method:'POST',
          headers:{ 'Content-Type':'application/json', 'x-admin-key': key },
          body: JSON.stringify(payload)
        });
        var data = await res.json();
        if(!res.ok) throw data;
        s.textContent = 'Created ✓';
        createForm.reset();
        location.reload();
      }catch(err){
        s.textContent = err?.message || 'Failed to create';
        console.error(err);
      }
    });
  }

  // Optionally load blogs (if /api/getBlogs exists)
  var blogsList = document.getElementById('blogsList');
  if(blogsList){
    fetch('/api/getBlogs').then(r=>r.json()).then(data=>{
      if(Array.isArray(data)){
        blogsList.innerHTML = data.map(b=>`<article class="blog-item"><h3><a href="/blog.html?id=${b.id}">${escapeHtml(b.title)}</a></h3><p class="muted">${escapeHtml(b.excerpt||'')}</p></article>`).join('');
      }
    }).catch(()=>{/* ignore if endpoint missing */});
  }
});

// small helper
function escapeHtml(str){ return String(str||'').replace(/[&<>"']/g, s=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":"&#39;"}[s])); }
