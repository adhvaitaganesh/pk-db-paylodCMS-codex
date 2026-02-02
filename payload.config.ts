import path from 'path';
import { buildConfig } from 'payload';
import { mongooseAdapter } from '@payloadcms/db-mongodb';
import { fileURLToPath } from 'url';
import StatusBadgeLegend from './src/admin/components/StatusBadgeLegend';
import { AccessRequests } from './src/collections/AccessRequests';
import { Datasets } from './src/collections/Datasets';
import { Drugs } from './src/collections/Drugs';
import { Studies } from './src/collections/Studies';
import { Users } from './src/collections/Users';

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

export default buildConfig({
  admin: {
    user: Users.slug,
    components: {
      beforeListTable: [StatusBadgeLegend],
    },
  },
  db: mongooseAdapter({
    url: process.env.DATABASE_URL || '',
  }),
  collections: [Users, Drugs, Studies, Datasets, AccessRequests],
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
});
