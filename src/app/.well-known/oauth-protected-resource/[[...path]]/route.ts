import config from '@payload-config'
import { oauthProtectedResourceHandler } from '@payloadcms/plugin-mcp'

/** `claude mcp login` looks for the sign-in details at the site root and fails without this. */
export const GET = oauthProtectedResourceHandler({ config })
