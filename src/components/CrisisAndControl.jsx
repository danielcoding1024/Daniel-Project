import { useState, useEffect } from 'react'
import './CrisisAndControl.css'
import leeKuanImage from '../assets/leekuanhome/image.webp'
import crisisImage from '../assets/crisis/image.webp'

function CrisisAndControl() {
  const [activeNav, setActiveNav] = useState('crisisAndControl')
  
  useEffect(() => {
    const hash = window.location.hash.replace('#', '').toLowerCase()
    const hashMap = {
      'leekuanhome': 'homepageHook',
      'crisisandcontrol': 'crisisAndControl',
      'reformmeasures': 'reformMeasures',
      'outcomesandlimitations': 'outcomesAndLimitations',
      'singaporeparadox': 'singaporeParadox'
    }
    if (hashMap[hash]) {
      setActiveNav(hashMap[hash])
    }
    
    const handleHashChange = () => {
      const newHash = window.location.hash.replace('#', '').toLowerCase()
      if (hashMap[newHash]) {
        setActiveNav(hashMap[newHash])
      }
    }
    
    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  const navItems = [
    { id: 'homepageHook', label: 'Homepage Hook' },
    { id: 'crisisAndControl', label: 'Crisis and Control' },
    { id: 'reformMeasures', label: 'Reform Measures' },
    { id: 'outcomesAndLimitations', label: 'Outcomes and Limitations' },
    { id: 'singaporeParadox', label: 'The Singapore Paradox' }
  ]

  const navigateToHash = (hash) => {
    window.history.pushState(null, '', `#${hash}`)
    window.dispatchEvent(new HashChangeEvent('hashchange'))
    window.scrollTo(0, 0)
  }

  const handleNavClick = (navId) => {
    setActiveNav(navId)
    if (navId === 'homepageHook') {
      navigateToHash('leeKuanHome')
    } else if (navId === 'crisisAndControl') {
      navigateToHash('crisisAndControl')
    } else if (navId === 'reformMeasures') {
      navigateToHash('reformMeasures')
    } else if (navId === 'outcomesAndLimitations') {
      navigateToHash('outcomesAndLimitations')
    } else if (navId === 'singaporeParadox') {
      navigateToHash('singaporeParadox')
    }
  }


  return (
    <div className="crisis-and-control-container">
      {/* 顶部Header区域 */}
      <div className="crisis-and-control-header-wrapper">
        <img src={leeKuanImage} alt="Lee Kuan" className="crisis-and-control-header-image" />
        <div className="crisis-and-control-title-section">
          <h1 className="crisis-and-control-main-title">Policies of Lee Kuan Yew</h1>
          <p className="crisis-and-control-subtitle">Singapore's Multi-Racial Transformation (1965 to1971）</p>
        </div>
        <div className="crisis-and-control-keywords">
          <span className="crisis-and-control-keyword-red">Revolution</span>
          <span className="crisis-and-control-keyword-white"> Reaction </span>
          <span className="crisis-and-control-keyword-red">Reform</span>
        </div>
        
        <div className="crisis-and-control-overlay-box">
          <nav className="crisis-and-control-nav">
            {navItems.map((item) => (
              <button
                key={item.id}
                className={`crisis-and-control-nav-item ${activeNav === item.id ? 'active' : ''}`}
                onClick={() => handleNavClick(item.id)}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      </div>
      
      {/* 白色背景内容区域 - 自适应高度 */}
      <div className="crisis-and-control-white-box">
        <img src={crisisImage} alt="Crisis" className="crisis-and-control-content-image" />
      </div>
    </div>
  )
}

export default CrisisAndControl
