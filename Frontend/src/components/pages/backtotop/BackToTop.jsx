import React, {useEffect} from 'react'
import './backtotop.scss'

const BackToTop = () => {
    useEffect(() => {
      const handleScroll = () => {
        const btn = document.querySelector('.back-to-top')
        if (btn) {
          if (window.scrollY > 300) {
            btn.style.display = 'block'
          } else {
            btn.style.display = 'none'
          }
        }
      }
    
      window.addEventListener('scroll', handleScroll)
      return () => window.removeEventListener('scroll', handleScroll)
    }, [])

  return (
    <div>
      <button
  className="back-to-top"
  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
>
  <i class="fa-solid fa-caret-up"></i>
</button>
    </div>
  )
}

export default BackToTop
