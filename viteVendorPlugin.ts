import { resolve } from 'node:path'
import type { Plugin } from 'vite'

export function createVendorAliasPlugin(options: {
  boarduiDir: string
  beautifulUiDir: string
  appSrcDir: string
  shimsDir: string
}): Plugin {
  const { boarduiDir, beautifulUiDir, appSrcDir, shimsDir } = options

  return {
    name: 'frontwork-vendor-alias',
    enforce: 'pre',
    async resolveId(id, importer) {
      if (id === 'next/link') {
        return resolve(shimsDir, 'next-link.tsx')
      }
      if (id === 'next/image') {
        return resolve(shimsDir, 'next-image.tsx')
      }
      if (id === 'next/navigation') {
        return resolve(shimsDir, 'next-navigation.ts')
      }
      if (id.startsWith('@boardui/')) {
        const target = resolve(boarduiDir, id.slice('@boardui/'.length))
        return (await this.resolve(target, importer, { skipSelf: true })) ?? target
      }
      if (id.startsWith('@beautiful-ui/')) {
        const target = resolve(beautifulUiDir, id.slice('@beautiful-ui/'.length))
        return (await this.resolve(target, importer, { skipSelf: true })) ?? target
      }
      if (id.startsWith('@/')) {
        const normImporter = (importer ?? '').replace(/\\/g, '/')
        const subPath = id.slice(2)
        let baseDir = appSrcDir
        if (normImporter.includes('/vendor/boardui/')) {
          baseDir = boarduiDir
        } else if (normImporter.includes('/vendor/beautiful-ui/')) {
          baseDir = beautifulUiDir
        }
        const target = resolve(baseDir, subPath)
        return (await this.resolve(target, importer, { skipSelf: true })) ?? target
      }
      return null
    },
    transform(code, id) {
      const normId = id.replace(/\\/g, '/')
      if (!normId.includes('/vendor/boardui/')) return null
      if (!/\/(carousel|avatars|brand|ai-chat)\//.test(code)) return null

      let transformed = code
        // Rewrite JSX attributes like src="/brand/..."
        .replace(
          /\bsrc=(["'])(\/(?:carousel|avatars|brand|ai-chat)\/[^"']+)\1/g,
          'src={__resolveBoardUiAsset($1$2$1)}'
        )
        // Rewrite JSX template-literal src attributes like src={`/carousel/${name}.webp`}
        .replace(
          /\bsrc=\{(`\/(?:carousel|avatars|brand|ai-chat)\/[^`]+`)\}/g,
          'src={__resolveBoardUiAsset($1)}'
        )
        // Rewrite object property string literals like avatar: "/avatars/..." or light: "/ai-chat/..."
        .replace(
          /(\b(?:src|avatar|light|dark)\s*:\s*)(["'])(\/(?:carousel|avatars|brand|ai-chat)\/[^"']+)\2/g,
          '$1__resolveBoardUiAsset($2$3$2)'
        )

      if (transformed === code) return null

      const shimImport = `import { resolveBoardUiAsset as __resolveBoardUiAsset } from 'next/image';\n`
      // Insert after any leading 'use client' / 'use server' directive
      const directiveMatch = transformed.match(/^(['"]use (?:client|server)['"];?\s*\n)/)
      if (directiveMatch) {
        transformed = directiveMatch[1] + shimImport + transformed.slice(directiveMatch[0].length)
      } else {
        transformed = shimImport + transformed
      }
      return { code: transformed, map: null }
    }
  }
}
