(() => {
  const promo = document.querySelector('#discount')
  const video = document.querySelector('#lesson')
  const key = 'gc_discount_popup_shown'
  const once = () => {
    try { return sessionStorage.getItem(key) } catch { return false }
  }
  let elapsed = 0
  let last = performance.now()
  let countdown
  const tick = setInterval(() => {
    const now = performance.now()
    if (!document.hidden) elapsed += Math.min(now - last, 1500)
    last = now
    if (elapsed < 60000 || document.hidden || !video.paused ||
        document.querySelector('dialog[open]') || document.activeElement?.matches('input')) return
    clearInterval(tick)
    if (once()) return
    try { sessionStorage.setItem(key,'1') } catch {}
    promo.showModal()
    const end = Date.now()+60000
    countdown = setInterval(() => {
      const s = Math.ceil((end-Date.now())/1000)
      if (s <= 0) return promo.close()
      document.querySelector('#time').textContent = s === 60 ? '01:00' : '00:'+String(s).padStart(2,'0')
    }, 250)
  }, 1000)
  promo.querySelectorAll('button').forEach(btn => btn.onclick = () => promo.close())
  promo.onclose = () => clearInterval(countdown)
  promo.onclick = e => { if(e.target===promo) promo.close() }
  const deadline = Date.parse('2027-01-01T00:00:00-03:00')
  function endCampaign() {
    if (Date.now() < deadline) return
    clearInterval(tick)
    promo.close()
    document.querySelectorAll('.year-end, .deadline, .price s').forEach(el => el.remove())
    document.querySelectorAll('.price strong').forEach(el => el.textContent = 'R$ 297')
    document.querySelectorAll('main a[href^="https://pay.cakto.com.br/32gibnw"]').forEach(link => {
      link.href = link.href.replace('/32gibnw', '/a4ocx66')
    })
    document.removeEventListener('visibilitychange', endCampaign)
    window.removeEventListener('pageshow', endCampaign)
  }
  if (Date.now() >= deadline) endCampaign()
  else {
    setTimeout(endCampaign, Math.min(deadline - Date.now(), 2147483647))
    document.addEventListener('visibilitychange', endCampaign)
    window.addEventListener('pageshow', endCampaign)
  }
  // Keep in-page navigation out of the exit flow.
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      if (e.ctrlKey || e.metaKey || e.shiftKey) return
      const target = document.getElementById(link.hash.slice(1)) || document.body
      e.preventDefault()
      target.scrollIntoView()
    })
  })
  let armed = false
  function arm(){
    if (armed || history.state?.gcBack || location.pathname !== '/') return
    history.pushState({gcBack:true},'',location.href)
    armed = true
  }
  for(const name of ['pointerdown','keydown','touchend']) addEventListener(name,arm,{capture:true,once:true})
  addEventListener('popstate', () => {
    if (!armed || history.state?.gcBack) return
    armed = false
    const dialog = document.querySelector('dialog[open]')
    if(dialog){ dialog.close(); return }
    if(document.fullscreenElement || !video.paused){video.pause();return}
    location.replace('/oferta-especial/'+location.search)
  })
})()
