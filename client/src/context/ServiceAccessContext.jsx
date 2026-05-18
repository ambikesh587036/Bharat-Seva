import { createContext, useCallback, useContext, useState } from 'react'
import { useAuth } from './AuthContext'
import { useUserActivity } from './UserActivityContext'

const ServiceAccessContext = createContext(null)

export function ServiceAccessProvider({ children }) {
  const { isAuthenticated, openAuth, setAuthMode } = useAuth()
  const { recordVisit } = useUserActivity()
  const [pendingService, setPendingService] = useState(null)
  const [gateOpen, setGateOpen] = useState(false)

  const launchService = useCallback(
    (service) => {
      recordVisit(service)
      window.open(service.url, '_blank', 'noopener,noreferrer')
      setGateOpen(false)
      setPendingService(null)
    },
    [recordVisit]
  )

  const requestServiceAccess = useCallback(
    (service) => {
      if (!service?.url) return
      if (isAuthenticated) {
        launchService(service)
        return
      }
      setPendingService(service)
      setGateOpen(true)
    },
    [isAuthenticated, launchService]
  )

  const cancelGate = useCallback(() => {
    setGateOpen(false)
    setPendingService(null)
  }, [])

  const closeGate = cancelGate

  const onAuthSuccess = useCallback(() => {
    if (pendingService) launchService(pendingService)
  }, [pendingService, launchService])

  const promptLogin = useCallback(() => {
    setGateOpen(false)
    setAuthMode('login')
    openAuth()
  }, [openAuth, setAuthMode])

  const promptSignup = useCallback(() => {
    setGateOpen(false)
    setAuthMode('signup')
    openAuth()
  }, [openAuth, setAuthMode])

  return (
    <ServiceAccessContext.Provider
      value={{
        pendingService,
        gateOpen,
        requestServiceAccess,
        closeGate,
        launchService,
        onAuthSuccess,
        promptLogin,
        promptSignup,
      }}
    >
      {children}
    </ServiceAccessContext.Provider>
  )
}

export function useServiceAccess() {
  const ctx = useContext(ServiceAccessContext)
  if (!ctx) throw new Error('useServiceAccess must be used within ServiceAccessProvider')
  return ctx
}
