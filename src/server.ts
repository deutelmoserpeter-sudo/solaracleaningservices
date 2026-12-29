import { createStartHandler, defaultStreamHandler } from '@tanstack/react-start/server'

const handleRequest = createStartHandler(defaultStreamHandler)

// The router normalizes trailing slashes with a temporary 307. Search engines need a
// permanent signal to merge the two URLs, so page requests are redirected here first.
export default {
  async fetch(...args: Parameters<typeof handleRequest>) {
    const [request] = args
    const url = new URL(request.url)
    const isPageRequest = request.method === 'GET' || request.method === 'HEAD'

    if (isPageRequest && url.pathname.length > 1 && url.pathname.endsWith('/')) {
      // Collapsing leading slashes keeps "//host/" from becoming an off-site redirect.
      const pathname = `/${url.pathname.replace(/^[/\\]+|\/+$/g, '')}`
      return new Response(null, { status: 301, headers: { Location: pathname + url.search } })
    }

    return handleRequest(...args)
  },
}
