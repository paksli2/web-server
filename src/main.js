const out = document.getElementById('out');
document.getElementById('checkBtn').addEventListener('click', async ()=>{
  out.textContent = 'Checking...';
  try{
    const res = await fetch('/', {cache:'no-store'});
    const text = await res.text();
    out.textContent = `Status: ${res.status} ${res.statusText}\n\n${text.slice(0,1000)}`;
  }catch(err){
    out.textContent = 'Error: '+err.message;
  }
});