'use client'
import { Button, SetStepNav, toast } from '@payloadcms/ui'
import {
  Check,
  ChevronRight,
  Copy as CopyIcon,
  type LucideIcon,
  PencilLine,
  Phone,
  Plus,
  Search,
  TriangleAlert,
  X,
} from 'lucide-react'
import React, { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import type { IconType } from 'react-icons'
import { RiClaudeFill, RiCursorAiFill, RiOpenaiFill } from 'react-icons/ri'
import { SiClaudecode } from 'react-icons/si'

import { serverName, siteName } from './site'

type Step = { code?: string; text: React.ReactNode }
type Client = {
  Icon: IconType
  color?: string
  label: string
  note?: string
  steps: Step[]
  web?: boolean
}

const out = (href: string, text: string) => (
  <a href={href} rel="noreferrer" target="_blank">
    {text}
  </a>
)
const CLAUDE = '#d97757'
const ALLOW = 'Sign in with the account you use here, then press Allow.'

/** The server signs people in through the browser, so no step ever handles a token. */
const clients = (url: string): Client[] => [
  {
    Icon: RiClaudeFill,
    color: CLAUDE,
    label: 'Claude',
    note: 'Works on the web, desktop and phone once connected. On a Team or Enterprise plan, an owner has to add it first.',
    web: true,
    steps: [
      {
        text: (
          <>
            Open {out('https://claude.ai/customize/connectors', 'Claude’s connectors')}, press Add,
            then Add custom connector.
          </>
        ),
      },
      { code: url, text: 'Paste this link.' },
      { text: ALLOW },
    ],
  },
  {
    Icon: RiOpenaiFill,
    label: 'ChatGPT',
    note: 'Needs ChatGPT Business, Enterprise or Edu, on the web. An admin may have to add it.',
    web: true,
    steps: [
      { text: 'In ChatGPT, open Plugins, press the plus button, then Add custom MCP server.' },
      { code: url, text: `Name it ${siteName}, paste this as the server URL, and choose OAuth.` },
      { text: ALLOW },
    ],
  },
  {
    Icon: SiClaudecode,
    color: CLAUDE,
    label: 'Claude Code',
    steps: [
      {
        code: `claude mcp add --transport http --scope user ${serverName} ${url}`,
        text: 'Run this in your terminal.',
      },
      { code: `claude mcp login ${serverName}`, text: `Then this. ${ALLOW}` },
    ],
  },
  {
    Icon: RiOpenaiFill,
    label: 'Codex',
    steps: [
      { code: `codex mcp add ${serverName} --url ${url}`, text: 'Run this in your terminal.' },
      { code: `codex mcp login ${serverName}`, text: `Then this. ${ALLOW}` },
    ],
  },
  {
    Icon: RiCursorAiFill,
    label: 'Cursor',
    steps: [
      {
        code: JSON.stringify({ mcpServers: { [serverName]: { url } } }, null, 2),
        text: (
          <>
            Add this to <code>~/.cursor/mcp.json</code>.
          </>
        ),
      },
      { text: `When Cursor asks you to connect: ${ALLOW.toLowerCase()}` },
    ],
  },
]

const STEP_NAV = [{ label: 'Connect your agent' }]

type Ask = { Icon: LucideIcon; text: string }

/** One per kind of job, using only what the MCP plugin allows (src/plugins/index.ts). */
const ASKS: Ask[] = [
  { Icon: Search, text: 'List our products, and tell me which descriptions need more detail.' },
  {
    Icon: Plus,
    text: 'Write a draft post on why jute is a good alternative to plastic packaging.',
  },
  {
    Icon: PencilLine,
    text: 'Check our home page for typos, and show me the fixes before you save them.',
  },
  {
    Icon: Phone,
    text: 'Show me the phone number, email and address on our site, so I can check they’re right.',
  },
]

/** What the MCP plugin allows, in an editor's words. Change these with src/plugins/index.ts. */
const SURPRISES = [
  'Delete anything. Do that here in the admin panel.',
  'Undo a change to categories, media, the header, the footer or the company details.',
  'See or change user accounts.',
]
const CAN = [
  'Find, add and edit pages, posts, products, categories and media.',
  'Edit the header, footer and company details.',
  'Keep pages, posts and products as drafts until you’re ready. Everything else goes live when it’s saved.',
  'Bring back an earlier version of a page, post or product.',
  'Change many records in one go, so ask it to show you the list first.',
]
const CANNOT = [
  'See redirects, forms, form submissions or media folders.',
  'Do anything your own account can’t.',
]

const AGENT_KEY = 'connect-agent'
const neverChanges = () => () => {}
const lastAgent = () => {
  try {
    return localStorage.getItem(AGENT_KEY)
  } catch {
    return null
  }
}

function useCopy(code: string) {
  const [copied, setCopied] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  useEffect(() => () => clearTimeout(timer.current), [])
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code)
    } catch {
      toast.error('Your browser blocked copying. Select the text and copy it.')
      return
    }
    setCopied(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setCopied(false), 2000)
  }
  return { copied, copy }
}

/** Both words share one cell, so the button keeps its width as they swap. */
const CopyLabel = ({ copied }: { copied: boolean }) => (
  <span aria-hidden className="connect-agent__copy" data-copied={copied || undefined}>
    <span>
      <CopyIcon size={14} />
      Copy
    </span>
    <span>
      <Check size={14} />
      Copied
    </span>
  </span>
)

/** The buttons are named by what they copy, so the word “Copied” has to be said separately. */
const CopyStatus = ({ copied }: { copied: boolean }) => (
  <span className="connect-agent__status" role="status">
    {copied && 'Copied'}
  </span>
)

function Code({ code }: { code: string }) {
  const { copied, copy } = useCopy(code)
  return (
    <div className="connect-agent__code">
      <pre>{code}</pre>
      <Button aria-label="Copy command" buttonStyle="secondary" margin={false} onClick={copy}>
        <CopyLabel copied={copied} />
      </Button>
      <CopyStatus copied={copied} />
    </div>
  )
}

function Prompt({ Icon, text }: Ask) {
  const { copied, copy } = useCopy(text)
  return (
    <li>
      <button aria-label={`Copy: ${text}`} onClick={copy} type="button">
        <Icon aria-hidden size={16} />
        <span>{text}</span>
        <CopyLabel copied={copied} />
      </button>
      <CopyStatus copied={copied} />
    </li>
  )
}

const Limits = ({ can, items }: { can?: boolean; items: string[] }) => (
  <ul>
    {items.map((text) => (
      <li key={text}>
        {can ? <Check aria-hidden size={16} /> : <X aria-hidden size={16} />}
        {text}
      </li>
    ))}
  </ul>
)

/** How to connect an AI agent to this site's MCP server. */
export function ConnectAgent({ url }: { url: string }) {
  const all = clients(url)
  let hostname = ''
  try {
    hostname = new URL(url).hostname
  } catch {
    hostname = ''
  }
  const local = /^(localhost|127\.0\.0\.1)$/.test(hostname)
  // Start on one that works: a web agent can't reach a copy running on this computer.
  const works = (c: Client) => !local || !c.web
  const [chosen, setChosen] = useState<string>()
  const last = useSyncExternalStore(neverChanges, lastAgent, () => null)
  const client =
    all.find((c) => c.label === chosen) ??
    all.find((c) => c.label === last && works(c)) ??
    all.find(works)!

  const choose = (label: string) => {
    setChosen(label)
    try {
      localStorage.setItem(AGENT_KEY, label)
    } catch {
      // Not remembered, then.
    }
  }

  return (
    <div className="connect-agent">
      <SetStepNav nav={STEP_NAV} />
      <h1>Connect your agent</h1>
      <p>
        Connect it once, then change the site by asking in your own words. It can only do what your
        account can.
      </p>
      <p className="connect-agent__warning">
        <TriangleAlert aria-hidden size={16} />
        Its changes can go live as soon as they’re saved. Ask for a draft when you want to check
        first.
      </p>

      <section className="card connect-agent__card">
        <h2>1. Add {siteName} to your agent</h2>
        <div aria-label="Your agent" className="connect-agent__tabs" role="group">
          {all.map((c) => (
            <button
              aria-pressed={c === client}
              key={c.label}
              onClick={() => choose(c.label)}
              type="button"
            >
              <c.Icon aria-hidden color={c.color} size={18} />
              {c.label}
              {local && c.web && <small>Live site only</small>}
            </button>
          ))}
        </div>
        {local && client.web && (
          <p>
            This copy of the site runs on your computer, so {client.label} can’t reach it. Do this
            on your live site, or pick another agent here.
          </p>
        )}
        <ol className="connect-agent__steps" key={client.label}>
          {client.steps.map((s, i) => (
            <li key={i}>
              {s.text}
              {s.code && <Code code={s.code} />}
            </li>
          ))}
        </ol>
        {client.note && <p>{client.note}</p>}
      </section>

      <section className="card connect-agent__card">
        <h2>2. Try it</h2>
        <p>Press one to copy it into your agent, or ask in your own words.</p>
        <ul className="connect-agent__asks">
          {ASKS.map((ask) => (
            <Prompt key={ask.text} {...ask} />
          ))}
        </ul>
      </section>

      <section className="card connect-agent__card connect-agent__limits">
        <h2>What it can’t do</h2>
        <Limits items={SURPRISES} />
        <details>
          <summary>
            <ChevronRight aria-hidden size={16} />
            Everything it can and can’t do
          </summary>
          <div>
            <h3>It can</h3>
            <Limits can items={CAN} />
            <h3>It also can’t</h3>
            <Limits items={CANNOT} />
          </div>
        </details>
      </section>
    </div>
  )
}
