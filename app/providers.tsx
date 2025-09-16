'use client'

import React from 'react'
import { Toaster } from "@/components/ui/toaster"
import { Toaster as Sonner } from "@/components/ui/sonner"
import { TooltipProvider } from "@/components/ui/tooltip"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { SessionProvider } from "next-auth/react"
import { AuthProvider } from "@/contexts/AuthContext"
import { NotificationProvider } from "@/contexts/NotificationContext"
import { FlagBlockProvider } from "@/contexts/FlagBlockContext"

const queryClient = new QueryClient()

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <TooltipProvider>
        <QueryClientProvider client={queryClient}>
          <AuthProvider>
            <FlagBlockProvider>
              <NotificationProvider>
                {children}
                <Toaster />
                <Sonner />
              </NotificationProvider>
            </FlagBlockProvider>
          </AuthProvider>
        </QueryClientProvider>
      </TooltipProvider>
    </SessionProvider>
  )
}
