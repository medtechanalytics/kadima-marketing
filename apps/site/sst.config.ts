import type { SSTConfig } from 'sst'
import { NextjsSite } from 'sst/constructs'
import { aws_certificatemanager as acm } from 'aws-cdk-lib'
import { RetentionDays } from 'aws-cdk-lib/aws-logs'
import {
  optionalEnv,
  resolveSiteDomainConfig,
} from '../../deploy/site-domain'

export default {
  config(_input) {
    return {
      name: 'kadima-marketing',
      region: 'us-east-1',
    }
  },
  stacks(app) {
    app.stack(function MarketingSite({ stack }) {
      const domainConfig = resolveSiteDomainConfig({
        appStage: process.env.APP_STAGE ?? app.stage,
        subdomain: 'www',
        rootDomain: process.env.ROOT_DOMAIN ?? 'kadimabot.com',
      })

      const wildcardCertificate = new acm.Certificate(stack, 'WildcardCertificate', {
        domainName: domainConfig.wildcardDomain,
        validation: acm.CertificateValidation.fromDns(),
      })

      const environment: Record<string, string> = {
        NODE_ENV: 'production',
        NEXT_PUBLIC_APP_STAGE: domainConfig.appStage,
      }

      const onboardingEmail = optionalEnv('ONBOARDING_EMAIL')
      if (onboardingEmail) {
        environment.ONBOARDING_EMAIL = onboardingEmail
      }

      const site = new NextjsSite(stack, 'site', {
        path: '.',
        customDomain: {
          isExternalDomain: true,
          domainName: domainConfig.siteDomain,
          cdk: {
            certificate: wildcardCertificate,
          },
        },
        runtime: 'nodejs20.x',
        timeout: '25 seconds',
        memorySize: '1024 MB',
        cdk: {
          server: {
            logRetention: RetentionDays.ONE_MONTH,
          },
        },
        environment,
      })

      stack.addOutputs({
        SiteDomain: domainConfig.siteDomain,
        WildcardCertificateDomain: domainConfig.wildcardDomain,
        WildcardCertificateArn: wildcardCertificate.certificateArn,
        Route53RecordType: 'CNAME',
        Route53RecordName: domainConfig.siteDomain,
        Route53RecordValue:
          site.cdk?.distribution.distributionDomainName ?? 'distribution-not-available',
      })
    })
  },
} satisfies SSTConfig
