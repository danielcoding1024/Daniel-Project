import { useState, useEffect } from 'react'
import './LeeKuanHome.css'
import leeKuanImage from '../assets/leekuanhome/image.webp'
import imagemain from '../assets/leekuanhome/imagemain.webp'

function LeeKuanHome() {
  const [activeNav, setActiveNav] = useState('homepageHook')
  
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
    <div className="lee-kuan-home-container">
      {/* 顶部Header区域 */}
      <div className="lee-kuan-home-header-wrapper">
        <img src={leeKuanImage} alt="Lee Kuan" className="lee-kuan-home-header-image" />
        <div className="lee-kuan-home-title-section">
          <h1 className="lee-kuan-home-main-title">Policies of Lee Kuan Yew</h1>
          <p className="lee-kuan-home-subtitle">Singapore's Multi-Racial Transformation (1965 to1971）</p>
        </div>
        <div className="lee-kuan-home-keywords">
          <span className="lee-kuan-home-keyword-red">Revolution</span>
          <span className="lee-kuan-home-keyword-white"> Reaction </span>
          <span className="lee-kuan-home-keyword-red">Reform</span>
        </div>
        
        <div className="lee-kuan-home-overlay-box">
          <nav className="lee-kuan-home-nav">
            {navItems.map((item) => (
              <button
                key={item.id}
                className={`lee-kuan-home-nav-item ${activeNav === item.id ? 'active' : ''}`}
                onClick={() => handleNavClick(item.id)}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      </div>
      
      {/* 白色背景内容区域 - 自适应高度 */}
      <div className="lee-kuan-home-white-box">
        <img src={imagemain} alt="Main" className="lee-kuan-home-content-image" />
      </div>
    </div>
  )
}

export default LeeKuanHome
