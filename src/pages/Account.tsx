import { useEffect, useState } from 'react';
import { Banner } from '@astryxdesign/core/Banner';
import { Button } from '@astryxdesign/core/Button';
import { Heading } from '@astryxdesign/core/Heading';
import { HStack } from '@astryxdesign/core/HStack';
import { Link } from '@astryxdesign/core/Link';
import { Text } from '@astryxdesign/core/Text';
import { TextArea } from '@astryxdesign/core/TextArea';
import { VStack } from '@astryxdesign/core/VStack';
import { signIn, signOutUser, useCloud } from '../lib/cloud';
import { exportText, importText, useProgress } from '../lib/progress';

export default function Account() {
  const cloud = useCloud();
  const progress = useProgress();
  const [backupUrl, setBackupUrl] = useState('');
  const [pasted, setPasted] = useState('');
  const [importNote, setImportNote] = useState<{ ok: boolean; text: string } | null>(null);

  useEffect(() => {
    const url = URL.createObjectURL(new Blob([exportText()], { type: 'application/json' }));
    setBackupUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [progress]);

  function doImport() {
    try {
      importText(pasted);
      setImportNote({ ok: true, text: 'Backup imported and merged with your current progress.' });
      setPasted('');
    } catch (e) {
      setImportNote({ ok: false, text: e instanceof Error ? e.message : 'Could not read that backup.' });
    }
  }

  return (
    <VStack gap={6}>
      <VStack gap={2}>
        <Heading level={1}>Account and backup</Heading>
        <Text color="secondary">Your progress and your typed code are saved in this browser. Cloud save adds sync between devices.</Text>
      </VStack>

      <VStack gap={3}>
        <Heading level={2}>Cloud save</Heading>
        {cloud.status === 'unconfigured' ? (
          <Banner
            status="info"
            title="Not connected yet"
            description="Open SETUP.md in the project and follow step 2. It takes about 5 minutes, needs no credit card, and ends with you pasting four values into src/firebaseConfig.ts."
            collapsible={false}
          />
        ) : null}
        {cloud.status === 'loading' ? <Text color="secondary">Starting cloud save…</Text> : null}
        {cloud.status === 'signed-out' ? (
          <HStack gap={3}>
            <Button label="Sign in with Google" variant="primary" onClick={() => void signIn()} />
            <Text color="secondary">Your progress will upload and stay in sync.</Text>
          </HStack>
        ) : null}
        {cloud.status === 'syncing' || cloud.status === 'synced' ? (
          <HStack gap={3}>
            <Text>
              {cloud.status === 'synced' ? 'Saved to the cloud' : 'Saving to the cloud'} as <b>{cloud.email}</b>
            </Text>
            <Button label="Sign out" variant="ghost" onClick={() => void signOutUser()} />
          </HStack>
        ) : null}
        {cloud.status === 'error' ? (
          <Banner status="error" title="Cloud save has a problem" description={cloud.message} collapsible={false} />
        ) : null}
      </VStack>

      <VStack gap={3}>
        <Heading level={2}>Backup file</Heading>
        <Text>Download a copy now and then. You can import it on another computer.</Text>
        <HStack gap={4}>
          {backupUrl ? (
            <Link href={backupUrl} download="ai-course-progress.json">
              Download backup
            </Link>
          ) : null}
        </HStack>
        <TextArea
          label="Import a backup"
          description="Open the downloaded file, copy everything, and paste it here."
          value={pasted}
          rows={5}
          hasSpellCheck={false}
          onChange={setPasted}
        />
        <HStack gap={3}>
          <Button label="Import backup" isDisabled={!pasted.trim()} onClick={doImport} />
        </HStack>
        {importNote ? (
          <Banner
            status={importNote.ok ? 'success' : 'error'}
            title={importNote.ok ? 'Imported' : 'Could not import'}
            description={importNote.text}
            collapsible={false}
          />
        ) : null}
      </VStack>
    </VStack>
  );
}
