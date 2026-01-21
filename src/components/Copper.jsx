import { useEffect, useRef, useState } from 'react'
import './Copper.css'
import CopperSidebar from './CopperSidebar'
import copperIcon from '../assets/copper/CopperTales@2x.webp'
import copper01 from '../assets/copper/01.webp'
import copper02 from '../assets/copper/02.webp'
import copper03 from '../assets/copper/03.webp'
import copper04 from '../assets/copper/04.webp'
import copper05 from '../assets/copper/05.webp'
import copper06 from '../assets/copper/06.webp'
import copper07 from '../assets/copper/07.webp'

function Copper() {
  const containerRef = useRef(null)
  const sidebarRef = useRef(null)
  const [isSidebarSticky, setIsSidebarSticky] = useState(false)

  // 监听滚动，控制侧边栏的定位行为
  useEffect(() => {
    const updateSidebarPosition = () => {
      if (!sidebarRef.current) return
      
      const scrollY = window.scrollY || window.pageYOffset
      const headerHeight = 131 // Header 的高度
      const viewportWidth = window.innerWidth
      const baseWidth = 1920
      const scale = viewportWidth <= baseWidth ? viewportWidth / baseWidth : 1
      
      // 计算容器的实际 left 位置（考虑居中和缩放）
      const containerWidth = 1920 * scale
      const containerLeft = Math.max(0, (viewportWidth - containerWidth) / 2)
      const sidebarLeft = containerLeft + 1454 * scale
      
      // 始终使用 fixed 定位，但动态调整 top 值
      sidebarRef.current.style.position = 'fixed'
      sidebarRef.current.style.left = `${sidebarLeft}px`
      sidebarRef.current.style.width = `${314 * scale}px`
      sidebarRef.current.style.height = '100vh'
      sidebarRef.current.style.maxHeight = `${(19745 - 131) * scale}px`
      
      // 当滚动超过 131px 时，跟随屏幕（top: 0）
      // 当滚动小于 131px 时，保持在视觉上的固定位置（与 copper-header 对齐）
      if (scrollY >= headerHeight) {
        setIsSidebarSticky(true)
        sidebarRef.current.style.top = '0px'
      } else {
        setIsSidebarSticky(false)
        // 计算 top 值，使侧边栏在视觉上与 copper-header 对齐
        // copper-header 的实际 top = headerHeight - scrollY（因为页面滚动）
        // 所以侧边栏的 top = headerHeight - scrollY，这样它就会保持在视觉上的固定位置
        sidebarRef.current.style.top = `${headerHeight - scrollY}px`
      }
    }

    const handleScroll = () => {
      updateSidebarPosition()
        }

    // 使用 setTimeout 确保 DOM 已渲染
    const timer = setTimeout(() => {
      updateSidebarPosition()
    }, 0)
    
    // 初始检查
    updateSidebarPosition()
    
    // 监听滚动事件
    window.addEventListener('scroll', handleScroll, { passive: true })
    
    // 监听窗口大小变化，重新计算
    window.addEventListener('resize', handleScroll, { passive: true })
    
    return () => {
      clearTimeout(timer)
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
    }
  }, [])

  return (
    <>
      <div 
        ref={sidebarRef}
        className={`copper-sidebar ${isSidebarSticky ? 'copper-sidebar-sticky' : ''}`}
      >
        <CopperSidebar />
      </div>
      <div ref={containerRef} className="copper-container">
      <div className="copper-header">
        <img src={copperIcon} alt="Copper Tales" className="copper-icon" />
        <h1 className="copper-title">COPPER TALES</h1>
      </div>
      <img src={copper01} alt="Copper 01" className="copper-image copper-image-01" />
      <img src={copper02} alt="Copper 02" className="copper-image copper-image-02" />
      <img src={copper03} alt="Copper 03" className="copper-image copper-image-03" />
      <img src={copper04} alt="Copper 04" className="copper-image copper-image-04" />
      <img src={copper05} alt="Copper 05" className="copper-image copper-image-05" />
      <img src={copper06} alt="Copper 06" className="copper-image copper-image-06" />
      <img src={copper07} alt="Copper 07" className="copper-image copper-image-07" />
    </div>
    </>
  )
}

export default Copper
