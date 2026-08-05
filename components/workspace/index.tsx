'use client'

import React, { useState } from 'react'
import { useWorkspaceStore } from '@/lib/workspace-store'
import { OpeningSequence } from './opening-sequence'
import { WorkspaceNav } from './workspace-nav'
import { WorkspaceContent } from './workspace-content'

export function Workspace() {
  const hasEnteredWorkspace = useWorkspaceStore((state) => state.hasEnteredWorkspace)

  if (!hasEnteredWorkspace) {
    return <OpeningSequence onEnterWorkspace={() => {}} />
  }

  return (
    <div className="relative w-full h-screen bg-background overflow-hidden">
      {/* Background gradient */}
      <div className="fixed inset-0 bg-gradient-to-br from-background via-background to-graphite-light opacity-50 pointer-events-none" />

      {/* Grid background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden opacity-10">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
              <path d="M 50 0 L 0 0 0 50" fill="none" stroke="white" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* Main content */}
      <div className="relative z-10 w-full h-full flex">
        {/* Navigation */}
        <WorkspaceNav />

        {/* Content area */}
        <WorkspaceContent />
      </div>
    </div>
  )
}
