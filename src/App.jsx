import { useState, useEffect } from 'react'
import './App.css'
import Header from './components/Header'
import QA from './components/QA'
import Log from './components/Log'
import Paper from './components/Paper'
import Copper from './components/Copper'
import CopperHome from './components/CopperHome'
import LeeKuanHome from './components/LeeKuanHome'
import CrisisAndControl from './components/CrisisAndControl'
import ReformMeasures from './components/ReformMeasures'
import OutcomesAndLimitations from './components/OutcomesAndLimitations'
import SingaporeParadox from './components/SingaporeParadox'

function App() {
  const [currentPage, setCurrentPage] = useState('qa')

  useEffect(() => {
    const pageMap = {
      'log': 'log',
      'qa': 'qa',
      'paper': 'paper',
      'copper': 'copper',
      'copperhome': 'copperHome',
      'leekuanhome': 'leeKuanHome',
      'crisisandcontrol': 'crisisAndControl',
      'reformmeasures': 'reformMeasures',
      'outcomesandlimitations': 'outcomesAndLimitations',
      'singaporeparadox': 'singaporeParadox'
    }

    const normalizeHashToKey = () => {
      // hash 可能是：
      // #LeeKuanHome
      // #/LeeKuanHome
      // #/copperHome
      const raw = window.location.hash || ''          // "#/LeeKuanHome"
      let h = raw.replace(/^#/, '')                   // "/LeeKuanHome"
      h = h.trim()

      if (!h) return ''                               // 空：默认页

      // 去掉开头的 /
      if (h.startsWith('/')) h = h.slice(1)           // "LeeKuanHome"

      // 只取路径部分，忽略 query（如果你未来加 ?x=1）
      h = h.split('?')[0]

      // 统一小写匹配
      return h.toLowerCase()
    }

    const updatePage = () => {
      const key = normalizeHashToKey()

      if (!key) {
        // 没有 hash：默认 QA（你也可以改成 log）
        setCurrentPage('qa')
        return
      }

      const mapped = pageMap[key]
      if (mapped) {
        setCurrentPage(mapped)
        return
      }

      // hash 存在但不认识：统一跳回 log（避免落到默认 QA 让你误判）
      setCurrentPage('log')
      // 同步把地址也改掉（可选，建议开着）
      if (window.location.hash !== '#/log') {
        window.location.hash = '#/log'
      }
    }

    updatePage()
    window.addEventListener('hashchange', updatePage)
    return () => window.removeEventListener('hashchange', updatePage)
  }, [])

  const renderPage = () => {
    switch (currentPage) {
      case 'log':
        return <Log />
      case 'paper':
        return <Paper />
      case 'copper':
        return <Copper />
      case 'copperHome':
        return <CopperHome />
      case 'leeKuanHome':
        return <LeeKuanHome />
      case 'crisisAndControl':
        return <CrisisAndControl />
      case 'reformMeasures':
        return <ReformMeasures />
      case 'outcomesAndLimitations':
        return <OutcomesAndLimitations />
      case 'singaporeParadox':
        return <SingaporeParadox />
      case 'qa':
      default:
        return <QA />
    }
  }

  const hideHeaderPages = new Set([
    'paper',
    'copper',
    'copperHome',
    'leeKuanHome',
    'crisisAndControl',
    'reformMeasures',
    'outcomesAndLimitations',
    'singaporeParadox'
  ])

  return (
    <div className="app">
      {!hideHeaderPages.has(currentPage) && <Header />}
      <main className="main-content">
        {renderPage()}
      </main>
    </div>
  )
}

export default App