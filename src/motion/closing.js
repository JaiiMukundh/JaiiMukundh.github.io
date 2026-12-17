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
      const range=document.createRange();
      range.selectNodeContents(document.querySelector('.email'));
      range.setEnd(range.endContainer.firstChild,value.length);
      const selection=window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent='Address selected. Use your device’s Copy command.';
    }
    timer=setTimeout(()=>{copy.textContent='Copy email';status.textContent=''},2700);
  });
  document.getElementById('year').textContent=new Date().getFullYear();
}
