import { useEffect } from 'react';
import { AppShell } from '@astryxdesign/core/AppShell';
import { SideNav, SideNavHeading, SideNavItem, SideNavSection } from '@astryxdesign/core/SideNav';
import { MobileNav } from '@astryxdesign/core/MobileNav';
import { Layout, LayoutContent } from '@astryxdesign/core/Layout';
import { Icon } from '@astryxdesign/core/Icon';
import { Text } from '@astryxdesign/core/Text';
import { days, isDayDone, useProgress } from './lib/progress';
import { initCloud, useCloud } from './lib/cloud';
import { useRoute } from './lib/router';
import Home from './pages/Home';
import DayPage from './pages/Day';
import Roadmap from './pages/Roadmap';
import Jobs from './pages/Jobs';
import Account from './pages/Account';

const CLOUD_LABEL: Record<string, string> = {
  unconfigured: 'Cloud save is off',
  loading: 'Cloud save starting',
  'signed-out': 'Cloud save: signed out',
  syncing: 'Cloud save: syncing',
  synced: 'Cloud save: up to date',
  error: 'Cloud save: problem',
};

export default function App() {
  const [area, id] = useRoute();
  const progress = useProgress();
  const cloud = useCloud();

  useEffect(() => {
    void initCloud();
  }, []);

  const day = area === 'day' ? days.find((d) => d.id === id) : undefined;
  useEffect(() => {
    const names: Record<string, string> = { roadmap: 'Roadmap', jobs: 'Job search', account: 'Account and backup' };
    const page = day ? `Day ${day.n}: ${day.title}` : names[area ?? ''] ?? 'Home';
    document.title = `${page} | AI Engineer Path`;
  }, [area, day]);

  const navItems = (
    <>
      <SideNavSection title="Course">
        <SideNavItem label="Home" href="#/" isSelected={!area} />
        <SideNavItem label="Roadmap to May" href="#/roadmap" isSelected={area === 'roadmap'} />
        <SideNavItem label="Job search" href="#/jobs" isSelected={area === 'jobs'} />
        <SideNavItem label="Account and backup" href="#/account" isSelected={area === 'account'} />
      </SideNavSection>
      <SideNavSection title="Stage 1: Python refresher">
        {days.map((d) => (
          <SideNavItem
            key={d.id}
            label={`Day ${d.n}: ${d.title}`}
            href={`#/day/${d.id}`}
            isSelected={area === 'day' && id === d.id}
            endContent={isDayDone(d, progress) ? <Icon icon="check" color="success" size="sm" label="Done" /> : undefined}
          />
        ))}
      </SideNavSection>
    </>
  );

  let page = <Home />;
  if (area === 'day' && id) page = <DayPage key={id} dayId={id} />;
  else if (area === 'roadmap') page = <Roadmap />;
  else if (area === 'jobs') page = <Jobs />;
  else if (area === 'account') page = <Account />;

  return (
    <AppShell
      sideNav={
        <SideNav
          header={<SideNavHeading heading="AI Engineer Path" subheading="Dec 2026 to May 2027" headingHref="#/" />}
          footer={<Text type="supporting">{CLOUD_LABEL[cloud.status]}</Text>}
        >
          {navItems}
        </SideNav>
      }
      mobileNav={<MobileNav header="AI Engineer Path">{navItems}</MobileNav>}
    >
      <Layout contentWidth={960} content={<LayoutContent padding={6}>{page}</LayoutContent>} />
    </AppShell>
  );
}
