import { useEffect, useRef, useState } from 'react'
import './Log.css'
import Sidebar from './Sidebar'
import log1 from '../assets/log/log1.webp'
import log2 from '../assets/log/log2.webp'
import log3 from '../assets/log/log3.webp'
import log4 from '../assets/log/log4.webp'
import log5 from '../assets/log/log5.webp'
import log6 from '../assets/log/log6.png'

function Log() {
  const logImages = [log1, log2, log3, log4, log5, log6]
  const headerRef = useRef(null)
  const sidebarRef = useRef(null)
  const imageRefs = useRef([])
  const [activeSection, setActiveSection] = useState('log')
  const [selectedPart, setSelectedPart] = useState(null)
  const [selectedLog, setSelectedLog] = useState(null)
  const [isSidebarSticky, setIsSidebarSticky] = useState(false)

  // 动态计算并设置图片的位置
  useEffect(() => {
    const updateImagePositions = () => {
      const firstImageTop = 51 // log-header-image 的 top 值
      let currentTop = firstImageTop

      // 设置每张图片的位置
      imageRefs.current.forEach((ref, index) => {
        if (ref) {
          const img = ref
          // log5 (索引 4) 使用固定位置
          if (index === 4) {
            img.style.top = '14800px'
          } else if (index === 5) {
            // log6 (索引 5) 使用固定位置
            img.style.top = '15350px'
          } else {
            const imgHeight = img.offsetHeight || img.naturalHeight
            if (imgHeight) {
              img.style.top = `${currentTop}px`
              currentTop += imgHeight
            }
          }
        }
      })
    }

    // 等待所有图片加载完成
    const imageRefsArray = imageRefs.current.filter(Boolean)

    if (imageRefsArray.length === 0) return

    let loadedCount = 0
    const checkAllLoaded = () => {
      loadedCount++
      if (loadedCount === imageRefsArray.length) {
        // 使用 setTimeout 确保 DOM 已更新
        setTimeout(updateImagePositions, 100)
      }
    }

    imageRefsArray.forEach(img => {
      if (img.complete) {
        checkAllLoaded()
      } else {
        img.addEventListener('load', checkAllLoaded, { once: true })
        img.addEventListener('error', checkAllLoaded, { once: true })
      }
    })

    // 监听窗口大小变化
    window.addEventListener('resize', updateImagePositions)
    
    return () => {
      window.removeEventListener('resize', updateImagePositions)
    }
  }, [])

  // 监听滚动，控制侧边栏的定位行为
  useEffect(() => {
    const getHeaderHeight = () => {
      // 动态获取 Header 的实际高度（考虑缩放后的高度）
      const headerElement = document.querySelector('.header') || document.querySelector('header')
      if (headerElement) {
        // 使用 getBoundingClientRect 获取实际渲染高度（考虑 transform scale）
        const rect = headerElement.getBoundingClientRect()
        return rect.height
      }
      // 如果找不到 header，返回默认值
      return 658
    }

    const getFirstImageTop = () => {
      // 获取第一张图片的实际位置（考虑缩放）
      const firstImage = imageRefs.current[0]
      if (firstImage) {
        const rect = firstImage.getBoundingClientRect()
        const scrollY = window.scrollY || document.documentElement.scrollTop
        // 返回图片相对于文档顶部的绝对位置
        return rect.top + scrollY
      }
      // 如果图片还没加载，返回默认值（考虑缩放）
      const viewportWidth = window.innerWidth
      const baseWidth = 1920
      const scale = viewportWidth <= baseWidth ? viewportWidth / baseWidth : 1
      const headerHeight = getHeaderHeight()
      return headerHeight + 51 * scale
    }

    const updateSidebarPosition = () => {
      if (!sidebarRef.current) return
      
      const scrollY = window.scrollY || window.pageYOffset
      // 获取第一张图片的顶部位置
      const firstImageTop = getFirstImageTop()
      const viewportWidth = window.innerWidth
      const baseWidth = 1920
      const scale = viewportWidth <= baseWidth ? viewportWidth / baseWidth : 1
      
      // 计算容器的实际 left 位置（考虑居中和缩放）
      const containerWidth = 1920 * scale
      const containerLeft = Math.max(0, (viewportWidth - containerWidth) / 2)
      let sidebarLeft = containerLeft + 1520 * scale
      const sidebarWidth = 345 * scale
      
      // 确保侧边栏不会超出视口右侧
      if (sidebarLeft + sidebarWidth > viewportWidth) {
        sidebarLeft = Math.max(0, viewportWidth - sidebarWidth - 10) // 留10px边距
      }
      
      // 确保侧边栏不会超出视口左侧
      if (sidebarLeft < 0) {
        sidebarLeft = 10 // 留10px边距
      }
      
      // 始终使用 fixed 定位，但动态调整 top 值
      sidebarRef.current.style.position = 'fixed'
      sidebarRef.current.style.left = `${sidebarLeft}px`
      sidebarRef.current.style.width = `${sidebarWidth}px`
      sidebarRef.current.style.zIndex = '1000'
      sidebarRef.current.style.visibility = 'visible'
      sidebarRef.current.style.opacity = '1'
      
      // 计算 log-header 的总高度（动态获取所有图片的总高度）
      let logHeaderHeight = 0
      if (imageRefs.current.length > 0) {
        const firstImageTopValue = 51
        let currentTop = firstImageTopValue
        imageRefs.current.forEach((ref) => {
          if (ref) {
            const imgHeight = ref.offsetHeight || ref.naturalHeight
            if (imgHeight) {
              currentTop += imgHeight
            }
          }
        })
        logHeaderHeight = currentTop
      }
      
      // 计算第一张图片相对于视口的位置
      const firstImageTopInViewport = firstImageTop - scrollY
      
      // 当滚动超过第一张图片顶部时，跟随屏幕（top: 0）
      // 当滚动小于第一张图片顶部时，保持在视觉上的固定位置（与第一张图片对齐）
      if (scrollY >= firstImageTop) {
        setIsSidebarSticky(true)
        sidebarRef.current.style.top = '0px'
        sidebarRef.current.style.height = '100vh'
        sidebarRef.current.style.maxHeight = `${(logHeaderHeight - firstImageTop) * scale}px`
      } else {
        setIsSidebarSticky(false)
        // 计算 top 值，使侧边栏在视觉上与第一张图片对齐
        sidebarRef.current.style.top = `${firstImageTopInViewport}px`
        // 初始状态，侧边栏高度为内容高度
        if (logHeaderHeight > 0) {
          sidebarRef.current.style.height = `${(logHeaderHeight - firstImageTop) * scale}px`
          sidebarRef.current.style.maxHeight = `${(logHeaderHeight - firstImageTop) * scale}px`
        } else {
          sidebarRef.current.style.height = '100vh'
          sidebarRef.current.style.maxHeight = '100vh'
        }
      }
    }

    const handleScroll = () => {
      updateSidebarPosition()
    }

    const handleResize = () => {
      // 窗口大小变化时，重新计算 header 高度和 sidebar 位置
      updateSidebarPosition()
    }

    // 等待 Header 和第一张图片加载完成后再计算
    const waitForImages = () => {
      const headerImage = document.querySelector('.header-image')
      const firstImage = imageRefs.current[0]
      
      let headerLoaded = false
      let firstImageLoaded = false
      
      const checkAndUpdate = () => {
        if (headerLoaded && firstImageLoaded) {
          setTimeout(updateSidebarPosition, 100)
        }
      }
      
      // 检查 Header 图片
      if (headerImage) {
        if (headerImage.complete) {
          headerLoaded = true
          checkAndUpdate()
        } else {
          headerImage.addEventListener('load', () => {
            headerLoaded = true
            checkAndUpdate()
          }, { once: true })
          headerImage.addEventListener('error', () => {
            headerLoaded = true
            checkAndUpdate()
          }, { once: true })
        }
      } else {
        headerLoaded = true
        checkAndUpdate()
      }
      
      // 检查第一张图片
      if (firstImage) {
        if (firstImage.complete) {
          firstImageLoaded = true
          checkAndUpdate()
        } else {
          firstImage.addEventListener('load', () => {
            firstImageLoaded = true
            checkAndUpdate()
          }, { once: true })
          firstImage.addEventListener('error', () => {
            firstImageLoaded = true
            checkAndUpdate()
          }, { once: true })
        }
      } else {
        firstImageLoaded = true
        checkAndUpdate()
      }
    }

    // 使用 setTimeout 确保 DOM 已渲染
    const timer = setTimeout(() => {
      waitForImages()
    }, 0)
    
    // 初始检查
    waitForImages()
    
    // 监听滚动事件
    window.addEventListener('scroll', handleScroll, { passive: true })
    
    // 监听窗口大小变化，重新计算
    window.addEventListener('resize', handleResize, { passive: true })
    
    return () => {
      clearTimeout(timer)
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  const handleDesignClick = () => {
    setActiveSection('design')
  }

  const handleLogClick = () => {
    setActiveSection('log')
  }

  const handlePartSelect = (partNumber) => {
    setSelectedPart(partNumber)
  }

  const handleLogSelect = (logItem) => {
    setSelectedLog(logItem)
    // 滚动到对应的图片
    if (logItem === 1 && imageRefs.current[0]) {
      // 滚动到第一个图片 (log1.png)
      imageRefs.current[0].scrollIntoView({ behavior: 'smooth', block: 'start' })
    } else if (logItem === 2 && imageRefs.current[5]) {
      // 滚动到最后一个图片 (log6.png)
      imageRefs.current[5].scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const handleNavigateToQA = () => {
    window.location.hash = '#qa'
  }

  const handleNavigateToLog = (logItem) => {
    // 如果不在 Log 页面，先跳转到 Log 页面
    if (window.location.hash !== '#log') {
      window.location.hash = '#log'
      // 如果指定了 logItem，等待页面加载后滚动到对应图片
      if (logItem) {
        setTimeout(() => {
          window.dispatchEvent(new CustomEvent('scrollToLogImage', { detail: { logItem } }))
        }, 200)
      }
    } else {
      // 如果已经在 Log 页面，直接滚动到对应图片
      if (logItem) {
        setTimeout(() => {
          if (logItem === 1 && imageRefs.current[0]) {
            imageRefs.current[0].scrollIntoView({ behavior: 'smooth', block: 'start' })
          } else if (logItem === 2 && imageRefs.current[5]) {
            imageRefs.current[5].scrollIntoView({ behavior: 'smooth', block: 'start' })
          }
        }, 100)
      }
    }
  }

  // 监听从 QA 页面跳转过来的滚动事件
  useEffect(() => {
    const handleScrollToLogImage = (event) => {
      const { logItem } = event.detail
      if (logItem === 1 && imageRefs.current[0]) {
        imageRefs.current[0].scrollIntoView({ behavior: 'smooth', block: 'start' })
      } else if (logItem === 2 && imageRefs.current[5]) {
        imageRefs.current[5].scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    }

    window.addEventListener('scrollToLogImage', handleScrollToLogImage)
    
    return () => {
      window.removeEventListener('scrollToLogImage', handleScrollToLogImage)
    }
  }, [])

  return (
    <>
      <div 
        ref={sidebarRef}
        className={`log-sidebar ${isSidebarSticky ? 'log-sidebar-sticky' : ''}`}
      >
        <Sidebar 
          onDesignClick={handleDesignClick}
          onLogClick={handleLogClick}
          activeSection={activeSection}
          selectedPart={selectedPart}
          selectedLog={selectedLog}
          onPartSelect={handlePartSelect}
          onLogSelect={handleLogSelect}
          onNavigateToQA={handleNavigateToQA}
          onNavigateToLog={handleNavigateToLog}
        />
      </div>
      <div className="log-container">
        <div ref={headerRef} className="log-header">
          <div className="log-header-image-wrapper">
            {logImages.map((img, index) => (
              <img
                style={{ width: '60%', marginLeft: '120px', marginTop: '105px' }}
                key={index} 
                ref={(el) => (imageRefs.current[index] = el)}
                src={img} 
                alt={`Log ${index + 1}`} 
              />
            ))}
          </div>
        </div>
      </div>
    </>
  )
}

export default Log
