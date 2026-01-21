import { useState, useEffect } from 'react'
import './CopperSidebar.css'
import homeIcon from '../assets/copper/home.webp'
import designIcon from '../assets/log/image.webp'
import githubIcon from '../assets/log/github.webp'

function CopperSidebar() {
  // 获取当前应该激活的项
  const getActiveItem = () => {
    const hash = window.location.hash.slice(1)
    if (hash === 'copperHome') {
      return 'home'  // 在 copperHome 页面时，Home 按钮应该是 active
    } else if (hash === 'copper') {
      return 'design'  // 在 copper 页面时，Design Philosophy 按钮应该是 active
    } else if (hash === 'qa') {
      return 'design'  // 在 qa 页面时，Design Philosophy 按钮也应该是 active
    }
    // 默认情况下，如果没有 hash，返回 home
    return 'home'
  }

  // 初始化时根据当前 hash 设置选中状态
  const [activeItem, setActiveItem] = useState(() => getActiveItem())

  // 根据当前页面 hash 设置选中状态（组件挂载时立即执行）
  useEffect(() => {
    // 立即更新一次
    setActiveItem(getActiveItem())
    
    // 使用 requestAnimationFrame 确保在 DOM 完全渲染后再次检查
    const rafId = requestAnimationFrame(() => {
      setActiveItem(getActiveItem())
    })
    
    return () => {
      cancelAnimationFrame(rafId)
    }
  }, [])

  // 监听 hash 变化
  useEffect(() => {
    const handleHashChange = () => {
      setActiveItem(getActiveItem())
    }

    window.addEventListener('hashchange', handleHashChange)
    return () => {
      window.removeEventListener('hashchange', handleHashChange)
    }
  }, [])

  const handleHomeClick = () => {
    setActiveItem('home')
    window.location.hash = '#copperHome'
  }

  const handleDesignClick = () => {
    setActiveItem('design')
    window.location.hash = '#copper'
  }

  const handleGithubClick = () => {
    setActiveItem('github')
    window.open('https://github.com/danielcoding1024/copper-tales', '_blank')
  }

  return (
    <div className="copper-sidebar-container">
      {/* Home Card */}
      <div 
        className={`copper-sidebar-card ${activeItem === 'home' ? 'active' : 'inactive'}`}
        onClick={handleHomeClick}
      >
        <div className="copper-sidebar-icon">
          <img src={homeIcon} alt="Home" className="copper-sidebar-icon-image" />
        </div>
        <div className="copper-sidebar-text">
          <span>Home</span>
        </div>
      </div>

      {/* Design Philosophy Card */}
      <div 
        className={`copper-sidebar-card ${activeItem === 'design' ? 'active' : 'inactive'}`}
        onClick={handleDesignClick}
      >
        <div className="copper-sidebar-icon">
          <img src={designIcon} alt="Design Philosophy" className="copper-sidebar-icon-image" />
        </div>
        <div className="copper-sidebar-text">
          <span>Design</span>
          <span>Philosophy</span>
        </div>
      </div>

      {/* Github Card */}
      <div 
        className={`copper-sidebar-card ${activeItem === 'github' ? 'active' : 'inactive'}`}
        onClick={handleGithubClick}
      >
        <div className="copper-sidebar-icon">
          <img src={githubIcon} alt="Github" className="copper-sidebar-icon-image" />
        </div>
        <div className="copper-sidebar-text">
          <span>Github</span>
        </div>
      </div>
    </div>
  )
}

export default CopperSidebar
