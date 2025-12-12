const fileInput = document.getElementById('fileInput');
const photo = document.getElementById('photo');
const previewFrame = document.getElementById('previewFrame');
const downloadBtn = document.getElementById('download');
const applyBtn = document.getElementById('apply');
let selectedWidth = 350, selectedHeight = 450;
document.querySelectorAll('.preset').forEach(p => {
  p.addEventListener('click', ()=>{
    document.querySelectorAll('.preset').forEach(x=>x.classList.remove('active'));
    p.classList.add('active');
    selectedWidth = parseInt(p.dataset.w);
    selectedHeight = parseInt(p.dataset.h);
  });
});
fileInput.addEventListener('change', e=>{
  const f = e.target.files[0];
  if(!f) return;
  photo.src = URL.createObjectURL(f);
});
document.getElementById('whiteBg').addEventListener('click', ()=>{
  alert('خيار الخلفية البيضاء: سيطبق عند حفظ الصورة.');
});
downloadBtn.addEventListener('click', ()=>{
  if(!photo.src){ alert('اختار صورة اولاً'); return; }
  const canvas = document.createElement('canvas');
  canvas.width = selectedWidth;
  canvas.height = selectedHeight;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0,0,canvas.width,canvas.height);
  const img = new Image();
  img.onload = ()=>{
    const arImg = img.width / img.height;
    const arCanvas = canvas.width / canvas.height;
    let drawW, drawH, offsetX, offsetY;
    if(arImg > arCanvas){
      drawH = canvas.height;
      drawW = drawH * arImg;
      offsetX = -(drawW - canvas.width)/2;
      offsetY = 0;
    } else {
      drawW = canvas.width;
      drawH = drawW / arImg;
      offsetY = -(drawH - canvas.height)/2;
      offsetX = 0;
    }
    ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
    const link = document.createElement('a');
    link.download = `photo_${canvas.width}x${canvas.height}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };
  img.src = photo.src;
});
document.getElementById('saveBtn').addEventListener('click', ()=> downloadBtn.click());
