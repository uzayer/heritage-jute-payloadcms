import type { AdminViewServerProps } from 'payload'

import { CopyToClipboard, Gutter, SetStepNav } from '@payloadcms/ui'
import { DefaultTemplate } from '@payloadcms/ui/rsc'
import { redirect } from 'next/navigation'
import { formatAdminURL } from 'payload/shared'
import React from 'react'

import { getServerSideURL } from '@/utilities/getURL'

import './index.css'
import { connectAgentPath } from './path'

const baseClass = 'connect-agent'

/** What the site is called inside the agent. */
const serverName = 'heritage'

const Snippet: React.FC<{ value: string }> = ({ value }) => (
  <div className={`${baseClass}__snippet`}>
    <pre>
      <code>{value}</code>
    </pre>
    <CopyToClipboard value={value} />
  </div>
)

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
      <SetStepNav nav={[{ label: 'Connect to your agent' }]} />
      <Gutter className={baseClass}>
        <h1>Connect to your agent</h1>
        <p>
          Let an AI agent such as Claude read and edit this site for you. It signs in as you, so
          there is no key to copy or keep safe.
        </p>

        <h2>Your connection address</h2>
        <Snippet value={url} />

        <h2>Claude on the web or desktop</h2>
        <ol>
          <li>In Claude&apos;s settings, open Connectors and add a custom connector.</li>
          <li>Name it {serverName} and paste the address above.</li>
          <li>Choose Connect, sign in here if asked, then choose Allow.</li>
        </ol>

        <h2>Claude Code</h2>
        <p>Run this in your terminal:</p>
        <Snippet value={`claude mcp add --transport http ${serverName} ${url}`} />
        <p>
          Then type <code>/mcp</code> in Claude Code, pick {serverName} and sign in.
        </p>

        <h2>Cursor</h2>
        <p>
          Add this to <code>~/.cursor/mcp.json</code>, then sign in when Cursor asks:
        </p>
        <Snippet value={JSON.stringify({ mcpServers: { [serverName]: { url } } }, null, 2)} />
        <p>
          Any other agent that supports remote MCP servers with sign-in can use the same address.
        </p>

        <h2>What it can do</h2>
        <ul>
          <li>Read, create and edit pages, posts, products, categories and media.</li>
          <li>Edit the header, footer and company details.</li>
          <li>It cannot delete anything or see user accounts.</li>
        </ul>
        <p>
          Its edits can appear on the public site straight away. Ask it to save a draft when you
          want to review a page, post or product first.
        </p>
      </Gutter>
    </DefaultTemplate>
  )
}
