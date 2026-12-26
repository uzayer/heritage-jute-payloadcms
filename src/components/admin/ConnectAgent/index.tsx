import type { AdminViewServerProps } from 'payload'

import { DefaultTemplate } from '@payloadcms/ui/rsc'
import { redirect } from 'next/navigation'
import { formatAdminURL } from 'payload/shared'
import React from 'react'

import { getServerSideURL } from '@/utilities/getURL'

import { ConnectAgent } from './ConnectAgent'
import './index.css'
import { connectAgentPath } from './path'

/** Admin page with the steps for connecting an AI agent to this site through the MCP plugin. */
export const ConnectAgentView: React.FC<AdminViewServerProps> = ({
  initPageResult,
  params,
  searchParams,
  user,
}) => {
  const { locale, permissions, req, visibleEntities } = initPageResult
  const { admin: adminRoute, api: apiRoute } = req.payload.config.routes

  // Custom views are public unless they check for themselves.
  if (!req.user) {
    const path = formatAdminURL({ adminRoute, path: connectAgentPath })
    redirect(
      `${formatAdminURL({ adminRoute, path: '/login' })}?redirect=${encodeURIComponent(path)}`,
    )
  }

  const url = `${getServerSideURL()}${apiRoute}/mcp`

  return (
    <DefaultTemplate
      i18n={req.i18n}
      locale={locale}
      params={params}
      payload={req.payload}
      permissions={permissions}
      searchParams={searchParams}
      user={user}
      visibleEntities={visibleEntities}
    >
      <ConnectAgent url={url} />
    </DefaultTemplate>
  )
}
