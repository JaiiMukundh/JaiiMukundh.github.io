export function initClosingAndTypography(){
  const copy=document.getElementById('copy-email');
  const status=document.getElementById('copy-status');
  let timer;
  copy.addEventListener('click',async()=>{
    clearTimeout(timer);
    const value=copy.dataset.email;
    try {
      await navigator.clipboard.writeText(value);
      status.textContent='Email address copied';
      copy.textContent='Copied ✓';
    }catch{
      const tmp=document.createElement('textarea');
      tmp.value=value;
      tmp.setAttribute('readonly','');
      tmp.style.cssText='position:fixed;opacity:0;pointer-events:none';
      document.body.append(tmp);
      tmp.select();
      const copied=document.execCommand('copy');
      tmp.remove();
      if(copied){
        status.textContent='Email address copied';
        copy.textContent='Copied ✓';
      }else{
        status.textContent='Use mailto link or copy ajaiimukundh@gmail.com';
      }
    }
    timer=setTimeout(()=>{copy.textContent='Copy email';status.textContent=''},2700);
  });
  document.getElementById('year').textContent=new Date().getFullYear();
}
