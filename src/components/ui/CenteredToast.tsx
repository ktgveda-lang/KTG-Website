
"use client"

import React, { useEffect, useState } from "react"

type ToastProps = {
  type: "success" | "error"
  message: string
  durationMs?: number
}

export default function CenteredToast({
  type,
  message,
  durationMs = 3000,
}: ToastProps) {
  const [visible, setVisible] = useState(true)
  const [closing, setClosing] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setClosing(true)
    }, durationMs)

    return () => clearTimeout(timer)
  }, [durationMs])

  useEffect(() => {
    if (!closing) return

    const timer = setTimeout(() => {
      setVisible(false)
    }, 250)

    return () => clearTimeout(timer)
  }, [closing])

  if (!visible) return null

  const isSuccess = type === "success"

  const handleClose = () => {
    setClosing(true)
  }

  return (
    <div
      className="fixed top-0 left-0 right-0 z-[9999] flex justify-center px-4 pt-5 pointer-events-none"
      aria-live="polite"
      aria-atomic="true"
    >
      <div
        role={isSuccess ? "status" : "alert"}
        className={`
          relative w-full max-w-md overflow-hidden
          rounded-xl border border-gray-100 bg-white
          shadow-[0_10px_40px_rgba(0,0,0,0.12)]
          pointer-events-auto
          transition-all duration-250 ease-out
          ${closing
            ? "-translate-y-4 opacity-0"
            : "translate-y-0 opacity-100 animate-[toastEnter_0.35s_ease-out]"
          }
        `}
      >
        <div className="flex items-center gap-3 px-4 py-4">
          {/* Status Icon */}
          <div
            className={`
              flex h-10 w-10 shrink-0 items-center justify-center
              rounded-full
              ${isSuccess
                ? "bg-emerald-50 text-emerald-600"
                : "bg-red-50 text-red-600"
              }
            `}
          >
            {isSuccess ? (
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                className="h-5 w-5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m5 12 4 4L19 6"
                />
              </svg>
            ) : (
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="h-5 w-5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 9v4m0 4h.01M10.3 3.9 2.6 17.3A2 2 0 0 0 4.3 20h15.4a2 2 0 0 0 1.7-2.7L13.7 3.9a2 2 0 0 0-3.4 0Z"
                />
              </svg>
            )}
          </div>

          {/* Message */}
          <div className="min-w-0 flex-1">
            <h4
              className={`text-sm font-semibold ${isSuccess ? "text-emerald-700" : "text-red-700"
                }`}
            >
              {isSuccess ? "Success!" : "Something went wrong"}
            </h4>
            <p className="mt-0.5 break-words text-sm leading-5 text-gray-600">
              {message}
            </p>
          </div>

          {/* Close Button */}
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close notification"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-700"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="h-4 w-4"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m18 6-12 12M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Auto Dismiss Progress */}
        <div className="h-1 w-full bg-gray-100">
          <div
            className={`h-full ${isSuccess ? "bg-emerald-500" : "bg-red-500"
              }`}
            style={{
              animation: `toastProgress ${durationMs}ms linear forwards`,
              animationPlayState: closing ? "paused" : "running",
            }}
          />
        </div>
      </div>

      <style jsx>{`
        @keyframes toastEnter {
          from {
            opacity: 0;
            transform: translateY(-18px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes toastProgress {
          from {
            width: 100%;
          }
          to {
            width: 0%;
          }
        }
      `}</style>
    </div>
  )
}
