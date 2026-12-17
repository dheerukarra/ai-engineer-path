import { Banner } from '@astryxdesign/core/Banner';
import { Button } from '@astryxdesign/core/Button';
import { Heading } from '@astryxdesign/core/Heading';
import { HStack } from '@astryxdesign/core/HStack';
import { ProgressBar } from '@astryxdesign/core/ProgressBar';
import { Section } from '@astryxdesign/core/Section';
import { Table } from '@astryxdesign/core/Table';
import { Text } from '@astryxdesign/core/Text';
import { VStack } from '@astryxdesign/core/VStack';
import { useCloud } from '../lib/cloud';
import { dayProgress, days, isDayDone, milestones, overallProgress, streak, useProgress } from '../lib/progress';
import { go } from '../lib/router';

type MilestoneRow = { when: string; what: string };

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <VStack gap={0.5}>
      <Text type="supporting" color="secondary">
        {label}
      </Text>
      <Text type="display-3">{value}</Text>
    </VStack>
  );
}

export default function Home() {
  const progress = useProgress();
  const cloud = useCloud();
  const next = days.find((d) => !isDayDone(d, progress));
  const doneCount = days.filter((d) => isDayDone(d, progress)).length;
  const rows: MilestoneRow[] = milestones;

  return (
    <VStack gap={6}>
      <VStack gap={2}>
        <Heading level={1}>AI engineer by May</Heading>
        <Text color="secondary">
          Daily lessons, quizzes and coding practice, built for a QA automation engineer moving into AI.
        </Text>
      </VStack>

      <iframe
        title="Five steps climbing toward a flag. Move the pointer over a step."
        src={`${import.meta.env.BASE_URL}figure-climb.html`}
        loading="lazy"
        width="100%"
        height={520}
        frameBorder={0}
      />

      {cloud.status === 'unconfigured' || cloud.status === 'signed-out' ? (
        <Banner
          status="info"
          title={cloud.status === 'unconfigured' ? 'Cloud save is not connected yet' : 'Sign in to save across devices'}
          description="Your progress is saved in this browser for now."
          endContent={<Button label="Open account" size="sm" onClick={() => go('account')} />}
          collapsible={false}
        />
      ) : null}

      <Section variant="muted" padding={5}>
        <VStack gap={4}>
          <VStack gap={1}>
            <Text type="supporting" color="secondary">
              {next ? 'Up next' : 'Stages 1 and 2 complete'}
            </Text>
            <Heading level={2}>{next ? `Day ${next.n}: ${next.title}` : 'Python refresher done'}</Heading>
            <Text>
              {next
                ? next.goal
                : 'Finish the mini project, then continue to the LLM stage. The next stage is added next.'}
            </Text>
          </VStack>
          {next ? (
            <ProgressBar label="Progress on this day" value={Math.round(dayProgress(next, progress) * 100)} hasValueLabel />
          ) : null}
          <HStack gap={2}>
            <Button
              label={next ? 'Open today’s plan' : 'See the roadmap'}
              variant="primary"
              onClick={() => go(next ? `day/${next.id}` : 'roadmap')}
            />
          </HStack>
        </VStack>
      </Section>

      <HStack gap={8}>
        <Stat label="Progress so far" value={`${Math.round(overallProgress(progress) * 100)}%`} />
        <Stat label="Days complete" value={`${doneCount} of ${days.length}`} />
        <Stat label="Day streak" value={String(streak(progress))} />
      </HStack>

      <VStack gap={2}>
        <Heading level={2}>Milestones</Heading>
        <Table
          data={rows}
          idKey="when"
          columns={[
            { key: 'when', header: 'When' },
            { key: 'what', header: 'Goal' },
          ]}
        />
      </VStack>

      <Text type="supporting" color="secondary">
        No plan can promise a job. This one gives you the skills, three projects you can show, and a weekly application
        routine.
      </Text>
    </VStack>
  );
}
