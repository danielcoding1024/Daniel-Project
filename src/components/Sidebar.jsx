import { useState, useEffect } from 'react'
import './Sidebar.css'
import designIcon from '../assets/log/image.webp'
import logIcon from '../assets/log/image copy.webp'
import discordIcon from '../assets/log/discord.webp'
import githubIcon from '../assets/log/github.webp'

function Sidebar({ onDesignClick, onLogClick, activeSection, selectedPart, selectedLog, onPartSelect, onLogSelect, onNavigateToQA, onNavigateToLog }) {
  const [isPartExpanded, setIsPartExpanded] = useState(activeSection === 'design')
  const [isLogExpanded, setIsLogExpanded] = useState(activeSection === 'log')
  const isDesignActive = activeSection === 'design'
  const isLogActive = activeSection === 'log'

  // 当 activeSection 变化时，更新展开状态
  useEffect(() => {
    setIsPartExpanded(activeSection === 'design')
    setIsLogExpanded(activeSection === 'log')
  }, [activeSection])

  const handleDesignClick = () => {
    setIsPartExpanded(!isPartExpanded)
    setIsLogExpanded(false)
    if (onDesignClick) {
      onDesignClick()
    }
    // 如果展开且没有选中任何 Part，默认选中 Part 1
    if (!isPartExpanded && selectedPart === null && onPartSelect) {
      onPartSelect(1)
    }
    // 如果在 Log 页面，跳转到 QA 页面
    if (onNavigateToQA) {
      onNavigateToQA()
    }
  }

  const handleLogClick = () => {
    // 切换展开状态
    setIsLogExpanded(!isLogExpanded)
    setIsPartExpanded(false)
    // 调用父组件的 onLogClick，这会设置 activeSection
    if (onLogClick) {
      onLogClick()
    }
    // 如果在 QA 页面（Design Philosophy 激活），点击 LOG 时跳转到 Log 页面
    if (isDesignActive) {
      if (onNavigateToLog) {
        onNavigateToLog()
      } else {
        window.location.hash = '#log'
      }
    }
  }

  const handlePartClick = (partNumber) => {
    if (onPartSelect) {
      onPartSelect(partNumber)
    }
  }

  const handleLogItemClick = (logItem) => {
    if (onLogSelect) {
      onLogSelect(logItem)
    }
    // 如果在 QA 页面，跳转到 Log 页面并滚动到对应图片
    if (onNavigateToLog) {
      onNavigateToLog(logItem)
    }
  }

  return (
    <div className="sidebar-container">
      {/* Design Philosophy Card */}
      <div 
        className={`sidebar-card ${isDesignActive ? 'active' : ''} ${isLogActive ? 'inactive' : ''}`}
        onClick={handleDesignClick}
      >
        <div className="sidebar-icon">
          <img src={designIcon} alt="Design" className="sidebar-icon-image" />
        </div>
        <div className="sidebar-text">
          <span>Design</span>
          <span>Philosophy</span>
        </div>
      </div>

      {/* Part 1-4 Card */}
      {isPartExpanded && (
        <div 
          className="sidebar-card part-card"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="part-content">
            <div 
              className={`part-item ${selectedPart === 1 ? 'part-item-main selected' : ''}`}
              onClick={(e) => {
                e.stopPropagation()
                handlePartClick(1)
              }}
            >
              Part 1
            </div>
            <div className="part-divider"></div>
            <div 
              className={`part-item ${selectedPart === 2 ? 'part-item-main selected' : ''}`}
              onClick={(e) => {
                e.stopPropagation()
                handlePartClick(2)
              }}
            >
              Part 2
            </div>
            <div className="part-divider"></div>
            <div 
              className={`part-item ${selectedPart === 3 ? 'part-item-main selected' : ''}`}
              onClick={(e) => {
                e.stopPropagation()
                handlePartClick(3)
              }}
            >
              Part 3
            </div>
            <div className="part-divider"></div>
            <div 
              className={`part-item ${selectedPart === 4 ? 'part-item-main selected' : ''}`}
              onClick={(e) => {
                e.stopPropagation()
                handlePartClick(4)
              }}
            >
              Part 4
            </div>
          </div>
        </div>
      )}

      {/* LOG Card */}
      <div 
        className={`sidebar-card ${isLogActive ? 'active' : ''} ${isDesignActive ? 'inactive' : ''}`}
        onClick={(e) => {
          e.preventDefault()
          e.stopPropagation()
          handleLogClick()
        }}
        style={{ cursor: 'pointer', pointerEvents: 'auto' }}
      >
        <div className="sidebar-icon">
          <img src={logIcon} alt="Log" className="sidebar-icon-image" />
        </div>
        <div className="sidebar-text">
          <span>LOG</span>
        </div>
      </div>

      {/* LOG Sub-items Card */}
      {isLogExpanded && (
        <div 
          className="sidebar-card log-card"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="log-content">
            <div 
              className={`log-item ${selectedLog === 1 ? 'selected' : ''}`}
              onClick={(e) => {
                e.stopPropagation()
                handleLogItemClick(1)
              }}
            >
              (2025)Lines of History 1 Development Log
            </div>
            <div className="log-divider"></div>
            <div 
              className={`log-item ${selectedLog === 2 ? 'selected' : ''}`}
              onClick={(e) => {
                e.stopPropagation()
                handleLogItemClick(2)
              }}
            >
              (2026)Lines of History 2 Development Logxq
            </div>
          </div>
        </div>
      )}

      {/* Join Server Card */}
      <div 
        className="sidebar-card inactive"
        onClick={(e) => {
          e.preventDefault()
          e.stopPropagation()
          // 可以在这里添加点击事件处理
        }}
        style={{ cursor: 'pointer', pointerEvents: 'auto' }}
      >
        <div className="sidebar-icon">
          <img src={discordIcon} alt="Join Server" className="sidebar-icon-image" />
        </div>
        <div className="sidebar-text">
          <span>Join Server</span>
        </div>
      </div>

      {/* Github Card */}
      <div 
        className="sidebar-card inactive"
        onClick={(e) => {
          e.preventDefault()
          e.stopPropagation()
          // 可以在这里添加点击事件处理
        }}
        style={{ cursor: 'pointer', pointerEvents: 'auto' }}
      >
        <div className="sidebar-icon">
          <img src={githubIcon} alt="Github" className="sidebar-icon-image" />
        </div>
        <div className="sidebar-text">
          <span>Github</span>
        </div>
      </div>
    </div>
  )
}

export default Sidebar
