import {useEffect} from 'react'

// Enhance visible HTML progressively. Content never depends on finding an observer.
export function useScrollReveal(pathname) {
  useEffect(()=>{
    const reduce=window.matchMedia('(prefers-reduced-motion: reduce)')
    if(reduce.matches||!('IntersectionObserver' in window))return
    const root=document.querySelector('main')
    if(!root)return
    const targetSelector=[
      '.hero-copy','.hero-visual','.page-hero-inner > div','.section-title','.service-card',
      '.price-card','.case-card','.process-grid article','.cta-panel','.home-pricing .shell > div',
      '.contact-grid > div','.contact-form','.detail-price','.detail-list article','.case-large',
      '.case-details article','.extra-prices a','.faq details','.identity-card','.project-card',
      '.portal-top','.brief-card','.portal-notice','.portal-sidebar'
    ].join(',')
    const known=new Set()
    const show=node=>{node.classList.remove('reveal-pending');node.classList.add('reveal-shown')}
    const observer=new IntersectionObserver(entries=>{
      for(const entry of entries)if(entry.isIntersecting){show(entry.target);observer.unobserve(entry.target)}
    },{rootMargin:'0px 0px -3% 0px',threshold:0.035})
    const scan=()=>{
      for(const el of root.querySelectorAll(targetSelector)){
        if(known.has(el))continue
        known.add(el)
        const parent=el.parentElement
        const i=parent ? [...parent.children].indexOf(el) : 0
        el.style.setProperty('--reveal-delay',Math.min(i*65,195)+'ms')
        el.classList.add('reveal')
        if(el.getBoundingClientRect().top<=window.innerHeight*0.94){el.classList.add('reveal-enter');show(el)}
        else{el.classList.add('reveal-pending');observer.observe(el)}
      }
    }
    const onFocus=event=>{const node=event.target.closest('.reveal-pending');if(node){show(node);observer.unobserve(node)}}
    root.addEventListener('focusin',onFocus)
    const mutation=new MutationObserver(scan)
    const frame=requestAnimationFrame(()=>{scan();mutation.observe(root,{childList:true,subtree:true})})
    const handleMotion=()=>{if(reduce.matches){observer.disconnect();for(const el of known)show(el)}}
    reduce.addEventListener?.('change',handleMotion)
    return ()=>{cancelAnimationFrame(frame);observer.disconnect();mutation.disconnect();root.removeEventListener('focusin',onFocus);reduce.removeEventListener?.('change',handleMotion);for(const el of known){el.classList.remove('reveal','reveal-pending','reveal-shown','reveal-enter');el.style.removeProperty('--reveal-delay')}}
  },[pathname])
}
