import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { appName, discordInvite, gitConfig } from './shared';

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: (
        <>
          <span className="font-bold tracking-tight">{appName}</span>
          <span className="text-fd-muted-foreground text-sm font-normal max-sm:hidden">
            Discord presence API
          </span>
        </>
      ),
    },
    links: [
      {
        text: 'Documentation',
        url: '/docs',
        active: 'nested-url',
      },
      {
        text: 'Changelog',
        url: '/docs/changelog',
      },
      {
        text: 'Discord',
        url: discordInvite,
        external: true,
      },
    ],
    githubUrl: `https://github.com/${gitConfig.user}/${gitConfig.repo}`,
  };
}
