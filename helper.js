let btns = Array.from(document.querySelectorAll('.first')) 
   let closeBtn = Array.from(document.querySelectorAll('.second')).slice(0, 4)
   let table = Array.from(document.querySelectorAll('.tableDiv'))

   btns.forEach(x => x.addEventListener('click', show)) 
  function show(e){
    let i = btns.indexOf(e.target)
    if(i !== -1){
      table[i].style.display = 'block'
      document.querySelectorAll('section').forEach(x => x.style.filter = 'blur(4px)')
      document.querySelectorAll('.mainImg').forEach(x => x.style.filter = 'blur(4px)')
      document.querySelectorAll('.playBtn').forEach(x => x.style.display = 'none')
    }
  }

   closeBtn.forEach(x => x.addEventListener('click', hide)) 
  function hide(e){
    let i = closeBtn.indexOf(e.target)
    if(i !== -1){
      table[i].style.display = 'none'
      document.querySelectorAll('section').forEach(x => x.style.filter = 'blur(0px)')
      document.querySelectorAll('.mainImg').forEach(x => x.style.filter = 'blur(0px)')
      document.querySelectorAll('.playBtn').forEach(x => x.style.display = 'block')
    }
  }
  
  