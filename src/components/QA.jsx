import { useState, useRef, useEffect } from 'react'
import './QA.css'
import qaImage1 from '../assets/QA/1.webp'
import qaImage2 from '../assets/QA/2.webp'
import qaImage3 from '../assets/QA/3.webp'
import qaImage4 from '../assets/QA/4.webp'
import Sidebar from './Sidebar'

function QA() {
  const [activeSection, setActiveSection] = useState('design')
  const [selectedPart, setSelectedPart] = useState(null)
  const [selectedLog, setSelectedLog] = useState(null)
  const [isSidebarSticky, setIsSidebarSticky] = useState(false)
  const part1Ref = useRef(null)
  const part2Ref = useRef(null)
  const part3Ref = useRef(null)
  const part4Ref = useRef(null)
  const qaImage1Ref = useRef(null)
  const qaImage2Ref = useRef(null)
  const qaImage3Ref = useRef(null)
  const qaImage4Ref = useRef(null)
  const sidebarRef = useRef(null)

  const handleDesignClick = () => {
    setActiveSection('design')
    if (selectedPart === null) {
      setSelectedPart(1)
    }
  }

  const handleLogClick = () => {
    setActiveSection('log')
  }

  const handlePartSelect = (partNumber) => {
    console.log(`Selected part: ${partNumber}`)
    setSelectedPart(partNumber)
    // 使用锚点滚动到对应的图片
    const scrollToImage = () => {
      const imageId = `qa-image-${partNumber}`
      const targetElement = document.getElementById(imageId)
      
      if (targetElement) {
        // 确保图片已加载
        const img = targetElement
        if (img.complete) {
          // 图片已加载，直接滚动
          performScroll(targetElement)
        } else {
          // 等待图片加载完成后再滚动
          img.addEventListener('load', () => {
            performScroll(targetElement)
          }, { once: true })
          img.addEventListener('error', () => {
            // 即使加载失败也尝试滚动
            performScroll(targetElement)
          }, { once: true })
        }
      }
    }
    
    const performScroll = (element) => {
      // 获取图片相对于视口的位置
      const rect = element.getBoundingClientRect()
      // 获取当前滚动位置
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop
      // 计算目标滚动位置（图片顶部位置 + 当前滚动位置 - 偏移量）
      const targetScrollTop = rect.top + scrollTop - 50
      
      // 平滑滚动到目标位置
      window.scrollTo({
        top: targetScrollTop,
        behavior: 'smooth'
      })
    }
    
    // 等待 DOM 更新
    setTimeout(scrollToImage, 100)
  }

  // 动态计算并设置图片的位置
  useEffect(() => {
    const updateImagePositions = () => {
      // 设置每张图片的固定位置
      const imagePositions = [
        { ref: qaImage1Ref, top: 105 },
        { ref: qaImage2Ref, top: 1480 },
        { ref: qaImage3Ref, top: 5450 },
        { ref: qaImage4Ref, top: 9100 }
      ]

      imagePositions.forEach(({ ref, top }) => {
        if (ref.current) {
          ref.current.style.top = `${top}px`
        }
      })

      // 更新透明锚点的位置，使其对应到正确的图片位置
      // 锚点位置与图片位置保持一致
      const anchorPositions = [
        { ref: part1Ref, top: 551 },
        { ref: part2Ref, top: 1480 },
        { ref: part3Ref, top: 6950 },
        { ref: part4Ref, top: 9100 }
      ]

      anchorPositions.forEach(({ ref, top }) => {
        if (ref.current) {
          ref.current.style.top = `${top}px`
        }
      })
    }

    // 等待所有图片加载完成
    const imageRefs = [
      qaImage1Ref.current,
      qaImage2Ref.current,
      qaImage3Ref.current,
      qaImage4Ref.current
    ].filter(Boolean)

    if (imageRefs.length === 0) return

    let loadedCount = 0
    const checkAllLoaded = () => {
      loadedCount++
      if (loadedCount === imageRefs.length) {
        // 使用 setTimeout 确保 DOM 已更新
        setTimeout(updateImagePositions, 100)
      }
    }

    imageRefs.forEach(img => {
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

  // 监听从其他页面跳转过来的 Part 选择事件
  useEffect(() => {
    const handlePartSelectEvent = (event) => {
      const { partNumber } = event.detail
      setSelectedPart(partNumber)
      // 滚动到对应的图片锚点
      setTimeout(() => {
        let targetRef = null
        switch (partNumber) {
          case 1:
            targetRef = part1Ref
            break
          case 2:
            targetRef = part2Ref
            break
          case 3:
            targetRef = part3Ref
            break
          case 4:
            targetRef = part4Ref
            break
          default:
            return
        }
        
        if (targetRef && targetRef.current) {
          // 使用 scrollIntoView 平滑滚动到锚点位置
          targetRef.current.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          })
          // 添加一个小的偏移量，确保图片上方有适当间距
          setTimeout(() => {
            window.scrollBy(0, -50)
          }, 100)
        }
      }, 100)
    }

    window.addEventListener('selectPart', handlePartSelectEvent)
    
    return () => {
      window.removeEventListener('selectPart', handlePartSelectEvent)
    }
  }, [])

  const handleLogSelect = (logItem) => {
    setSelectedLog(logItem)
  }

  const handleNavigateToLog = (logItem) => {
    // 跳转到 Log 页面
    window.location.hash = '#log'
    // 如果指定了 logItem，等待页面加载后滚动到对应图片
    if (logItem) {
      setTimeout(() => {
        // 触发自定义事件，通知 Log 页面滚动到指定图片
        window.dispatchEvent(new CustomEvent('scrollToLogImage', { detail: { logItem } }))
      }, 100)
    }
  }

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
      return 656
    }

    const getFirstImageTop = () => {
      // 获取第一张图片的实际位置（考虑缩放）
      if (qaImage1Ref.current) {
        const rect = qaImage1Ref.current.getBoundingClientRect()
        const scrollY = window.scrollY || document.documentElement.scrollTop
        // 返回图片相对于文档顶部的绝对位置
        return rect.top + scrollY
      }
      // 如果图片还没加载，返回默认值（考虑缩放）
      const viewportWidth = window.innerWidth
      const baseWidth = 1920
      const scale = viewportWidth <= baseWidth ? viewportWidth / baseWidth : 1
      const headerHeight = getHeaderHeight()
      return headerHeight + 105 * scale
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
      
      // 计算最后一张图片的底部位置
      let totalHeight = 9100 // 第四张图片的 top
      if (qaImage4Ref.current) {
        const imgHeight = qaImage4Ref.current.offsetHeight || qaImage4Ref.current.naturalHeight
        if (imgHeight) {
          totalHeight = 9100 + imgHeight
        }
      }
      
      // 始终使用 fixed 定位，但动态调整 top 值
      sidebarRef.current.style.position = 'fixed'
      sidebarRef.current.style.left = `${sidebarLeft}px`
      sidebarRef.current.style.width = `${sidebarWidth}px`
      sidebarRef.current.style.zIndex = '1000'
      sidebarRef.current.style.visibility = 'visible'
      sidebarRef.current.style.opacity = '1'
      sidebarRef.current.style.height = '100vh'
      sidebarRef.current.style.maxHeight = `${(totalHeight - firstImageTop) * scale}px`
      
      // 计算第一张图片相对于视口的位置
      const firstImageTopInViewport = firstImageTop - scrollY
      
      // 当滚动超过第一张图片顶部时，跟随屏幕（top: 0）
      // 当滚动小于第一张图片顶部时，保持在视觉上的固定位置（与第一张图片对齐）
      if (scrollY >= firstImageTop) {
        setIsSidebarSticky(true)
        sidebarRef.current.style.top = '0px'
      } else {
        setIsSidebarSticky(false)
        // 计算 top 值，使侧边栏在视觉上与第一张图片对齐
        // 第一张图片的实际 top = firstImageTop - scrollY（因为页面滚动）
        // 所以侧边栏的 top = firstImageTop - scrollY，这样它就会保持在视觉上与第一张图片对齐
        sidebarRef.current.style.top = `${firstImageTopInViewport}px`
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
      const firstImage = qaImage1Ref.current
      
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

  return (
    <>
      <div 
        ref={sidebarRef}
        className={`qa-sidebar ${isSidebarSticky ? 'qa-sidebar-sticky' : ''}`}
      >
        <Sidebar 
          onDesignClick={handleDesignClick}
          onLogClick={handleLogClick}
          activeSection={activeSection}
          selectedPart={selectedPart}
          selectedLog={selectedLog}
          onPartSelect={handlePartSelect}
          onLogSelect={handleLogSelect}
          onNavigateToLog={handleNavigateToLog}
        />
      </div>
      <div className="qa-container">
        <img id="qa-image-1" ref={qaImage1Ref} src={qaImage1} alt="QA 1"  />
        <img id="qa-image-2" ref={qaImage2Ref} src={qaImage2} alt="QA 2" />
        <img id="qa-image-3" ref={qaImage3Ref} src={qaImage3} alt="QA 3" />
        <img id="qa-image-4" ref={qaImage4Ref} src={qaImage4} alt="QA 4" />
      </div>
    </>
  )
}

export default QA
