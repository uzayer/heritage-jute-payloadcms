'use client'

import { Link, useConfig, usePathname } from '@payloadcms/ui'
import { formatAdminURL } from 'payload/shared'
import React from 'react'

import { connectAgentPath } from './path'

/** Sidebar link, using the same classes as Payload's own nav links. */
export const ConnectAgentNavLink: React.FC = () => {
  const { config } = useConfig()
  const pathname = usePathname()
  const href = formatAdminURL({ adminRoute: config.routes.admin, path: connectAgentPath })
  const isActive = pathname === href

  return (
    <div className="nav__link-wrapper">
      <Link
        aria-current={isActive ? 'page' : undefined}
        className={`nav__link${isActive ? ' nav__link--selected' : ''}`}
        href={href}
        prefetch={false}
      >
        <span className="nav__link-label">Connect to your agent</span>
      </Link>
    </div>
  )
}
