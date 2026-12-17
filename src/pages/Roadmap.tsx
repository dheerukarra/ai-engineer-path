import { Banner } from '@astryxdesign/core/Banner';
import { Heading } from '@astryxdesign/core/Heading';
import { Link } from '@astryxdesign/core/Link';
import { Markdown } from '@astryxdesign/core/Markdown';
import { Table } from '@astryxdesign/core/Table';
import { Text } from '@astryxdesign/core/Text';
import { VStack } from '@astryxdesign/core/VStack';
import { rhythm, stages, type Stage } from '../lib/progress';

const STATUS_TEXT: Record<Stage['status'], string> = {
  built: 'Ready',
  next: 'Next to build',
  later: 'Planned',
};

type StageRow = Stage & Record<string, unknown>;

export default function Roadmap() {
  const rows = stages as StageRow[];
  return (
    <VStack gap={6}>
      <VStack gap={2}>
        <Heading level={1}>Roadmap to May</Heading>
        <Text color="secondary">
          Stages 1 and 2 are ready. Later stages are added one at a time, so each one is tested before you reach it.
        </Text>
      </VStack>

      <Table
        data={rows}
        idKey="id"
        textOverflow="wrap"
        verticalAlign="top"
        columns={[
          {
            key: 'title',
            header: 'Stage',
            renderCell: (s) => (
              <VStack gap={1}>
                <Text weight="semibold">{s.title}</Text>
                <Text type="supporting" color="secondary">
                  {s.summary}
                </Text>
              </VStack>
            ),
          },
          { key: 'dates', header: 'Dates' },
          {
            key: 'status',
            header: 'Status',
            renderCell: (s) => <Text color={s.status === 'built' ? 'accent' : 'secondary'}>{STATUS_TEXT[s.status]}</Text>,
          },
          { key: 'outcome', header: 'You finish with' },
        ]}
      />

      <VStack gap={2}>
        <Heading level={2}>Weekly rhythm</Heading>
        <Markdown density="compact" contentWidth={780}>
          {rhythm.map((r) => `- ${r}`).join('\n')}
        </Markdown>
      </VStack>

      <Banner
        status="info"
        title="What the plan cannot promise"
        description="A job offer depends on the market, your interviews and your work authorization. The plan raises your odds by giving you three finished projects, a testing and evaluation specialty, and a daily application habit."
        collapsible={false}
        endContent={<Link href="#/jobs">Job search plan</Link>}
      />
    </VStack>
  );
}
