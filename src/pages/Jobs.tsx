import { useState } from 'react';
import { Banner } from '@astryxdesign/core/Banner';
import { Button } from '@astryxdesign/core/Button';
import { Heading } from '@astryxdesign/core/Heading';
import { HStack } from '@astryxdesign/core/HStack';
import { Icon } from '@astryxdesign/core/Icon';
import { IconButton } from '@astryxdesign/core/IconButton';
import { Link } from '@astryxdesign/core/Link';
import { Selector } from '@astryxdesign/core/Selector';
import { Table } from '@astryxdesign/core/Table';
import { Text } from '@astryxdesign/core/Text';
import { TextInput } from '@astryxdesign/core/TextInput';
import { VStack } from '@astryxdesign/core/VStack';
import { jobTrack, removeJob, upsertJob, useProgress, type JobApp } from '../lib/progress';

const STATUSES = ['Wishlist', 'Applied', 'Screen', 'Interview', 'Offer', 'Rejected'];

const today = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

export default function Jobs() {
  const progress = useProgress();
  const [company, setCompany] = useState('');
  const [role, setRole] = useState('');
  const [status, setStatus] = useState('Applied');

  const jobs = Object.values(progress.jobs)
    .filter((j) => !j.deleted)
    .sort((a, b) => b.date.localeCompare(a.date) || b.t - a.t);

  function add() {
    if (!company.trim()) return;
    upsertJob({ id: crypto.randomUUID(), company: company.trim(), role: role.trim(), status, date: today() });
    setCompany('');
    setRole('');
  }

  return (
    <VStack gap={6}>
      <VStack gap={2}>
        <Heading level={1}>Job search</Heading>
        <Text color="secondary">Start applying on Jan 4. Keep this page open next to your job boards.</Text>
      </VStack>

      <Banner status="warning" title="Not legal advice" description={jobTrack.note} collapsible={false} />

      <VStack gap={3}>
        <Heading level={2}>Application tracker</Heading>
        <HStack gap={3} vAlign="end">
          <TextInput label="Company" value={company} onChange={setCompany} onEnter={add} />
          <TextInput label="Role" value={role} onChange={setRole} onEnter={add} />
          <Selector label="Status" options={STATUSES} value={status} onChange={(v) => v && setStatus(v)} />
          <Button label="Add" variant="primary" isDisabled={!company.trim()} onClick={add} />
        </HStack>
        <Table
          data={jobs as (JobApp & Record<string, unknown>)[]}
          idKey="id"
          density="compact"
          emptyState={<Text color="secondary">No applications yet. Add your first one above.</Text>}
          columns={[
            { key: 'company', header: 'Company' },
            { key: 'role', header: 'Role' },
            {
              key: 'status',
              header: 'Status',
              renderCell: (j) => (
                <Selector
                  label={`Status for ${j.company}`}
                  isLabelHidden
                  variant="ghost"
                  size="sm"
                  options={STATUSES}
                  value={j.status}
                  onChange={(v) => v && upsertJob({ id: j.id, company: j.company, role: j.role, date: j.date, status: v })}
                />
              ),
            },
            { key: 'date', header: 'Date' },
            {
              key: 'id',
              header: '',
              renderCell: (j) => (
                <IconButton
                  label={`Remove ${j.company}`}
                  tooltip="Remove"
                  variant="ghost"
                  size="sm"
                  icon={<Icon icon="close" />}
                  onClick={() => removeJob(j.id)}
                />
              ),
            },
          ]}
        />
      </VStack>

      {jobTrack.sections.map((section) => (
        <VStack key={section.title} gap={2}>
          <Heading level={2}>{section.title}</Heading>
          {section.body.map((line, i) => (
            <Text key={i}>{line}</Text>
          ))}
          {section.links.length ? (
            <VStack gap={1}>
              {section.links.map((l) => (
                <Link key={l.href} href={l.href} isExternalLink>
                  {l.label}
                </Link>
              ))}
            </VStack>
          ) : null}
        </VStack>
      ))}
    </VStack>
  );
}
