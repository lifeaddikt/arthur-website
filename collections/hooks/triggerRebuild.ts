import type {
  CollectionAfterChangeHook,
  CollectionAfterDeleteHook,
} from 'payload'

// Le front est un site Astro statique : sans rebuild, une photo publiée ici
// n'apparaît jamais en ligne. On déclenche donc un Deploy Hook Vercel à chaque
// modification de contenu.
const HOOK_URL = process.env.VERCEL_DEPLOY_HOOK_URL

// On attend délibérément la réponse : sur Vercel la lambda est gelée dès que la
// réponse HTTP part, donc un fetch lancé sans await ne quitte jamais la machine.
// Ça coûte ~200 ms sur le Save d'Arthur, et ça évite les rebuilds fantômes.
const requestRebuild = async (reason: string) => {
  // Non configuré (dev local, preview) : on ne déclenche rien.
  if (!HOOK_URL) {
    console.log(`[rebuild] ${reason} → ignoré (VERCEL_DEPLOY_HOOK_URL absent)`)
    return
  }

  try {
    const res = await fetch(HOOK_URL, { method: 'POST' })
    if (res.ok) {
      console.log(`[rebuild] ${reason} → build déclenché`)
    } else {
      console.error(`[rebuild] ${reason} → HTTP ${res.status}`)
    }
  } catch (err) {
    // Un rebuild raté ne doit jamais faire échouer l'enregistrement d'Arthur.
    console.error(`[rebuild] ${reason} → injoignable`, err)
  }
}

export const rebuildAfterChange: CollectionAfterChangeHook = async ({
  collection,
}) => {
  await requestRebuild(`afterChange:${collection.slug}`)
}

export const rebuildAfterDelete: CollectionAfterDeleteHook = async ({
  collection,
}) => {
  await requestRebuild(`afterDelete:${collection.slug}`)
}
