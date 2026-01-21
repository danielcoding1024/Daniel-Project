import { useEffect, useRef, useState } from 'react'
import './CopperHome.css'
import CopperSidebar from './CopperSidebar'
import copperIcon from '../assets/copper/CopperTales@2x.webp'
import videoSource from '../assets/copperHome/coppeTales.mp4'
import bigImage from '../assets/copperHome/bigImage.webp'

function CopperHome() {
  const containerRef = useRef(null)
  const sidebarRef = useRef(null)
  const videoRef = useRef(null)
  const [isSidebarSticky, setIsSidebarSticky] = useState(false)

  useEffect(() => {
    // 处理视频加载和自动播放
    const video = videoRef.current
    
    if (video) {
      // 确保视频是静音的（浏览器策略要求静音才能自动播放）
      video.muted = true
      
      const tryPlay = () => {
        // 尝试自动播放（静音模式）
        const playPromise = video.play()
        
        if (playPromise !== undefined) {
          playPromise
            .catch((error) => {
              // 如果自动播放失败，记录错误
              console.log('视频自动播放失败:', error)
            })
        }
      }
      
      // 如果视频已经加载了足够的元数据，直接播放
      if (video.readyState >= 2) { // HAVE_CURRENT_DATA
        tryPlay()
      } else {
        // 等待视频加载元数据后再播放
        video.addEventListener('loadedmetadata', tryPlay, { once: true })
        video.addEventListener('canplay', tryPlay, { once: true })
        video.addEventListener('error', () => {
          console.log('视频加载失败')
        }, { once: true })
      }
      
      // 清理函数
      return () => {
        video.removeEventListener('loadedmetadata', tryPlay)
        video.removeEventListener('canplay', tryPlay)
      }
    }
  }, [])

  // 监听滚动，控制侧边栏的定位行为
  useEffect(() => {
    const updateSidebarPosition = () => {
      if (!sidebarRef.current) return
      
      const scrollY = window.scrollY || window.pageYOffset
      const headerHeight = 171 // Header 的高度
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
      sidebarRef.current.style.maxHeight = `${(2771 - 171) * scale}px`
      
      // 当滚动超过 131px 时，跟随屏幕（top: 0）
      // 当滚动小于 131px 时，保持在视觉上的固定位置（与 copper-home-header 对齐）
      if (scrollY >= headerHeight) {
        setIsSidebarSticky(true)
        sidebarRef.current.style.top = '0px'
    } else {
        setIsSidebarSticky(false)
        // 计算 top 值，使侧边栏在视觉上与 copper-home-header 对齐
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
        className={`copper-home-sidebar ${isSidebarSticky ? 'copper-home-sidebar-sticky' : ''}`}
      >
        <CopperSidebar />
      </div>
      <div ref={containerRef} className="copper-home-container">
      <div className="copper-home-header">
        <img src={copperIcon} alt="Copper Tales" className="copper-home-icon" />
        <h1 className="copper-home-title">COPPER TALES</h1>
      </div>
      <div className="copper-home-video-wrapper">
        <video 
          ref={videoRef}
          src={videoSource} 
          className="copper-home-image copper-home-video" 
          autoPlay 
          loop 
          playsInline
          controls
          muted
        />
      </div>
      <img src={bigImage} alt="Big Image" className="copper-home-image copper-home-big-image" />
    </div>
    </>
  )
}

export default CopperHome
