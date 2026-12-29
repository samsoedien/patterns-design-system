'use client'

import { useEffect, useState } from 'react'

import { CookieIcon } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export function CookieConsent({
  variant = 'default',
  mode = false,
  onAcceptCallback = () => {},
  onDeclineCallback = () => {},
}) {
  const [isOpen, setIsOpen] = useState(false)
  const [hide, setHide] = useState(false)

  const accept = () => {
    setIsOpen(false)
    document.cookie = 'cookieConsent=true; expires=Fri, 31 Dec 9999 23:59:59 GMT'
    setTimeout(() => {
      setHide(true)
    }, 700)
    onAcceptCallback()
  }

  const decline = () => {
    setIsOpen(false)
    setTimeout(() => {
      setHide(true)
    }, 700)
    onDeclineCallback()
  }

  useEffect(() => {
    try {
      setIsOpen(true)
      if (document.cookie.includes('cookieConsent=true')) {
        if (!mode) {
          setIsOpen(false)
          setTimeout(() => {
            setHide(true)
          }, 700)
        }
      }
    } catch (error) {
      console.error('Error checking cookie consent:', error)
    }
  }, [])

  return variant === 'default' ? (
    <div
      className={cn(
        'cuoio:fixed cuoio:start-0 cuoio:end-0 cuoio:bottom-0 cuoio:z-200 cuoio:w-full cuoio:p-4 cuoio:duration-700 cuoio:sm:start-4 cuoio:sm:bottom-4 cuoio:sm:max-w-md cuoio:sm:p-0',
        !isOpen
          ? 'cuoio:translate-y-8 cuoio:opacity-0 cuoio:transition-[opacity,transform]'
          : 'cuoio:translate-y-0 cuoio:opacity-100 cuoio:transition-[opacity,transform]',
        hide && 'cuoio:hidden',
      )}
    >
      <div className="cuoio:rounded-lg cuoio:border cuoio:border-border cuoio:bg-background cuoio:shadow-lg cuoio:sm:rounded-md cuoio:dark:bg-card">
        <div className="cuoio:grid cuoio:gap-2">
          <div className="cuoio:flex cuoio:h-12 cuoio:items-center cuoio:justify-between cuoio:border-b cuoio:border-border cuoio:p-3 cuoio:sm:h-14 cuoio:sm:p-4">
            <h1 className="cuoio:text-base cuoio:font-medium cuoio:sm:text-lg">We use cookies</h1>
            <CookieIcon className="cuoio:h-4 cuoio:w-4 cuoio:sm:h-[1.2rem] cuoio:sm:w-[1.2rem]" />
          </div>
          <div className="cuoio:p-3 cuoio:sm:p-4">
            <p className="cuoio:text-start cuoio:text-xs cuoio:font-normal cuoio:text-muted-foreground cuoio:sm:text-sm">
              We use cookies to ensure you get the best experience on our website. For more
              information on how we use cookies, please see our cookie policy.
              <br />
              <br />
              <span className="cuoio:text-xs">
                By clicking{' '}
                <span className="cuoio:font-medium cuoio:text-black cuoio:dark:text-white">
                  Accept
                </span>
                , you agree to our use of cookies.
              </span>
              <br />
              <a href="#" className="cuoio:text-xs cuoio:underline">
                Learn more.
              </a>
            </p>
          </div>
          <div className="cuoio:grid cuoio:grid-cols-2 cuoio:items-center cuoio:gap-2 cuoio:border-t cuoio:border-border cuoio:p-3 cuoio:sm:p-4 cuoio:sm:py-5 cuoio:dark:bg-background/20">
            <Button onClick={accept} variant="default" className="cuoio:w-full">
              Accept
            </Button>
            <Button onClick={decline} variant="outline" className="cuoio:w-full">
              Decline
            </Button>
          </div>
        </div>
      </div>
    </div>
  ) : variant === 'small' ? (
    <div
      className={cn(
        'cuoio: cuoio: cuoio:fixed cuoio:start-0 cuoio:end-0 cuoio:bottom-0 cuoio:z-200 cuoio:w-full cuoio:p-4 cuoio:duration-700 cuoio:sm:start-4 cuoio:sm:bottom-4 cuoio:sm:max-w-md cuoio:sm:p-0',
        !isOpen
          ? 'cuoio:translate-y-8 cuoio:opacity-0 cuoio:transition-[opacity,transform]'
          : 'cuoio:translate-y-0 cuoio:opacity-100 cuoio:transition-[opacity,transform]',
        hide && 'cuoio:hidden',
      )}
    >
      <div className="cuoio:m-0 cuoio:rounded-lg cuoio:border cuoio:border-border cuoio:bg-background cuoio:shadow-lg cuoio:sm:m-3 cuoio:dark:bg-card">
        <div className="cuoio:flex cuoio:items-center cuoio:justify-between cuoio:p-3">
          <h1 className="cuoio:text-base cuoio:font-medium cuoio:sm:text-lg">We use cookies</h1>
          <CookieIcon className="cuoio:h-4 cuoio:w-4 cuoio:sm:h-[1.2rem] cuoio:sm:w-[1.2rem]" />
        </div>
        <div className="cuoio:-mt-2 cuoio:p-3">
          <p className="cuoio:text-start cuoio:text-xs cuoio:text-muted-foreground cuoio:sm:text-sm">
            We use cookies to ensure you get the best experience on our website. For more
            information on how we use cookies, please see our cookie policy.
          </p>
        </div>
        <div className="cuoio:mt-2 cuoio:grid cuoio:grid-cols-2 cuoio:items-center cuoio:gap-2 cuoio:border-t cuoio:p-3">
          <Button onClick={accept} className="cuoio:w-full">
            Accept
          </Button>
          <Button onClick={decline} className="cuoio:w-full" variant="outline">
            Decline
          </Button>
        </div>
      </div>
    </div>
  ) : (
    variant === 'minimal' && (
      <div
        className={cn(
          'cuoio:fixed cuoio:start-0 cuoio:end-0 cuoio:bottom-0 cuoio:z-200 cuoio:w-full cuoio:p-4 cuoio:duration-700 cuoio:sm:start-4 cuoio:sm:bottom-4 cuoio:sm:max-w-[300px] cuoio:sm:p-0',
          !isOpen
            ? 'cuoio:translate-y-8 cuoio:opacity-0 cuoio:transition-[opacity,transform]'
            : 'cuoio:translate-y-0 cuoio:opacity-100 cuoio:transition-[opacity,transform]',
          hide && 'cuoio:hidden',
        )}
      >
        <div className="cuoio:m-0 cuoio:rounded-lg cuoio:border cuoio:border-border cuoio:bg-background cuoio:shadow-lg cuoio:sm:m-3 cuoio:dark:bg-card">
          <div className="cuoio:flex cuoio:items-center cuoio:justify-between cuoio:border-b cuoio:border-border cuoio:p-3">
            <div className="cuoio:flex cuoio:items-center cuoio:gap-2">
              <CookieIcon className="cuoio:h-3 cuoio:w-3 cuoio:sm:h-4 cuoio:sm:w-4" />
              <span className="cuoio:text-xs cuoio:font-medium cuoio:sm:text-sm">
                Cookie Notice
              </span>
            </div>
          </div>
          <div className="cuoio:p-3">
            <p className="cuoio:text-[11px] cuoio:text-muted-foreground cuoio:sm:text-xs">
              We use cookies to enhance your browsing experience.
            </p>
            <div className="cuoio:mt-3 cuoio:grid cuoio:grid-cols-2 cuoio:items-center cuoio:gap-2">
              <Button onClick={accept} variant="default" className="cuoio:w-full">
                Accept
              </Button>
              <Button onClick={decline} variant="ghost" className="cuoio:w-full">
                Decline
              </Button>
            </div>
          </div>
        </div>
      </div>
    )
  )
}
