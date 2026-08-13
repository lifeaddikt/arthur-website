import type {
  CollectionAfterChangeHook,
  CollectionAfterDeleteHook,
} from 'payload'

// Le front est un site Astro statique : sans rebuild, une photo publiée ici
// n'apparaît jamais en ligne. On déclenche donc un Deploy Hook Vercel à chaque
// modification de contenu.
const HOOK_URL = process.env.VERCEL_DEPLOY_HOOK_URL

const requestRebuild = async (reason: string) => {
  // Non configuré (dev local, preview) : on ne déclenche rien.
  if (!HOOK_URL) return

  try {
    const res = await fetch(HOOK_URL, { method: 'POST' })
    if (!res.ok) {
      console.error(`[rebuild] ${reason} → HTTP ${res.status}`)
    }
  } catch (err) {
    // Un rebuild raté ne doit jamais faire échouer l'enregistrement d'Arthur.
    console.error(`[rebuild] ${reason} → injoignable`, err)
  }
}

export const rebuildAfterChange: CollectionAfterChangeHook = ({
  collection,
}) => {
  void requestRebuild(`afterChange:${collection.slug}`)
}

export const rebuildAfterDelete: CollectionAfterDeleteHook = ({
  collection,
}) => {
  void requestRebuild(`afterDelete:${collection.slug}`)
}
