import prisma from '@/lib/db';
import ConfigForm from './ConfigForm';

export default async function AdminConfigPage() {
  const configs = await prisma.systemConfig.findMany();
  const configMap = Object.fromEntries(configs.map(c => [c.key, c.value]));

  return (
    <div className="admin-page">
      <header className="admin-header"><div><span className="admin-eyebrow">Systeem</span><h1>Configuratie</h1><p>Platformbrede quota- en pilotinstellingen.</p></div></header>
      <ConfigForm initialConfig={configMap} />
    </div>
  );
}
