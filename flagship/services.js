// Local examples only. A selection never submits an enquiry.
{
  const tk=value=>'Tk '+value.toLocaleString('en-US')
  const usage=document.querySelector('#sv-usage')
  const range=usage.querySelector('input')
  function showUsage(){
    const count=Number(range.value), limit=Number(usage.querySelector('select').value)
    const balance=limit-count
    const result=balance<0?`${-balance} extra · ${tk(-balance*Number(usage.dataset.extra))} extra cost`:`${balance} remaining`
    usage.querySelector('output').textContent=`${count} updates · ${result}`
    range.setAttribute('aria-valuetext',`${count} updates, ${result}`)
  }
  usage.addEventListener('input',showUsage)
  usage.hidden=false
  showUsage()

  const picker=document.querySelector('.sv-picker')
  const site=picker.querySelector('select')
  const brand=picker.querySelector('#sv-brand')
  const choices=[...picker.querySelectorAll('fieldset input')]
  const toggle=picker.querySelector('button')
  const receipt=document.querySelector('#sv-total')
  const bundle=Number(picker.dataset.bundle)
  const sum=items=>items.reduce((amount,box)=>amount+Number(box.value),0)

  function showPrice(){
    const included=choices.filter(box=>box.hasAttribute('data-included') && site.selectedIndex>=2)
    for(const box of choices){
      const part=included.includes(box)
      if(part!==box.disabled){
        if(part) box.dataset.previous=String(box.checked)
        box.checked=part || box.dataset.previous==='true'
        box.disabled=part
      }
      box.nextElementSibling.textContent=part?'Included':tk(Number(box.value))
    }
    const all=choices.every(box=>box.checked)
    toggle.textContent=all?'Clear optional profiles':'Select all five'
    const selected=choices.filter(box=>box.checked && !box.disabled)
    const separate=sum(selected)
    const offer=bundle-sum(included)
    const charge=all?offer:separate
    const lines=receipt.querySelector('dl')
    lines.replaceChildren()
    function line(label,value){
      const dt=document.createElement('dt'), dd=document.createElement('dd')
      dt.textContent=label
      dd.textContent=value
      lines.append(dt,dd)
    }
    if(+site.value) line(site.selectedOptions[0].textContent.split(' · ')[0]+' website',tk(+site.value))
    if(included.length) line('Facebook and Google','Included')
    if(brand.checked) line('Branding',tk(+brand.value))
    if(selected.length) line(all?(included.length?'Three more profiles':'Five profiles'):selected.length+(selected.length===1?' profile':' profiles'),tk(charge))
    const total=Number(site.value)+(brand.checked?Number(brand.value):0)+charge
    receipt.querySelector('strong').textContent=tk(total)
    const notes=[]
    if(!total) notes.push('Select a service to start.')
    if(all) notes.push('Bundle savings of '+tk(separate-charge)+'.')
    if(!all && separate>offer) notes.push('Choose all five and save '+tk(separate-offer)+'.')
    if(site.selectedIndex===1 && choices.slice(0,2).every(box=>box.checked)) notes.push('Professional gives you up to seven pages for the same total.')
    receipt.querySelector('p').textContent=notes.join(' ')
  }
  toggle.addEventListener('click',()=>{
    const select=!choices.every(box=>box.checked)
    for(const box of choices) if(!box.disabled) box.checked=select
    showPrice()
  })
  picker.addEventListener('change',showPrice)
  window.addEventListener('pageshow',()=>{showPrice();showUsage()})
  showPrice()
  picker.hidden=receipt.hidden=false
}
