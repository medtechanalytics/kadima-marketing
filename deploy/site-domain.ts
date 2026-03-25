export interface SiteDomainConfig {
  appStage: string
  rootDomain: string
  stageDomain: string
  wildcardDomain: string
  siteDomain: string
}

const isProductionStage = (stage: string): boolean =>
  stage === 'production' || stage === 'prod'

const normalizeLabel = (value: string, name: string): string => {
  const normalized = value.trim().toLowerCase()

  if (!normalized) {
    throw new Error(`Missing required value for ${name}.`)
  }

  return normalized
}

export const requireEnv = (name: string): string => {
  const value = process.env[name]
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`)
  }

  return value
}

export const optionalEnv = (name: string): string | undefined => {
  const value = process.env[name]
  if (!value) {
    return undefined
  }

  const trimmed = value.trim()
  return trimmed.length > 0 ? trimmed : undefined
}

export const resolveSiteDomainConfig = ({
  appStage,
  subdomain,
  rootDomain = 'kadimabot.com',
}: {
  appStage: string
  subdomain: string
  rootDomain?: string
}): SiteDomainConfig => {
  const normalizedStage = normalizeLabel(appStage, 'appStage')
  const normalizedSubdomain = normalizeLabel(subdomain, 'subdomain')
  const normalizedRootDomain = normalizeLabel(rootDomain, 'rootDomain')
  const stageDomain = isProductionStage(normalizedStage)
    ? normalizedRootDomain
    : `${normalizedStage}.${normalizedRootDomain}`

  return {
    appStage: normalizedStage,
    rootDomain: normalizedRootDomain,
    stageDomain,
    wildcardDomain: `*.${stageDomain}`,
    siteDomain: `${normalizedSubdomain}.${stageDomain}`,
  }
}
