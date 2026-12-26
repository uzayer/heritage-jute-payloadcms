import type { ServerProps } from 'payload'

import { Link } from '@payloadcms/ui'
import { Banner } from '@payloadcms/ui/elements/Banner'
import { Bot } from 'lucide-react'
import { formatAdminURL } from 'payload/shared'
import React from 'react'

import { connectAgentPath } from '../admin/ConnectAgent/path'

import './index.css'

const baseClass = 'before-dashboard'

const BeforeDashboard: React.FC<ServerProps> = ({ payload }) => {
  return (
    <div className={baseClass}>
      <Banner className={`${baseClass}__banner`} type="success">
        <h4>Heritage Jute Fibers</h4>
      </Banner>
      Everything the public site shows is edited here:
      <ul className={`${baseClass}__instructions`}>
        <li>
          <strong>Products</strong> holds the export catalogue — buyer copy, specification groups,
          and variants.
        </li>
        <li>
          <strong>Pages</strong> holds the fixed Home, About, Contact, Privacy, and Terms pages.
          Each has its own form; there is no page builder to break.
        </li>
        <li>
          <strong>Site content</strong> holds the company details, header, and footer shared by
          every page.
        </li>
      </ul>
      Save a draft to review a change privately, then publish when it is ready.
      <section className={`card ${baseClass}__agent`}>
        <Bot aria-hidden size={24} />
        <div>
          <h2>Edit by asking your AI agent</h2>
          <p>“Check our home page for typos, and show me the fixes before you save them.”</p>
        </div>
        <Link
          href={formatAdminURL({
            adminRoute: payload.config.routes.admin,
            path: connectAgentPath,
          })}
        >
          Connect your agent
        </Link>
      </section>
    </div>
  )
}

export default BeforeDashboard
