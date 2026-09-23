import fs from 'fs';
import path from 'path';
import pg from 'pg';

// Fallback environment variable loading if run standalone without --env-file
if (!process.env.DATABASE_URL) {
  const envFiles = ['.env.local', '.env'];
  for (const envFile of envFiles) {
    const envPath = path.join(process.cwd(), envFile);
    if (fs.existsSync(envPath)) {
      const envContent = fs.readFileSync(envPath, 'utf8');
      for (const line of envContent.split('\n')) {
        const trimmed = line.trim();
        if (trimmed && !trimmed.startsWith('#') && trimmed.includes('=')) {
          const [key, ...values] = trimmed.split('=');
          if (key && values.length > 0 && !process.env[key.trim()]) {
            process.env[key.trim()] = values.join('=').trim().replace(/^["']|["']$/g, '');
          }
        }
      }
      break;
    }
  }
}

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  console.error('❌ Error: DATABASE_URL environment variable is not defined.');
  console.error('Please specify DATABASE_URL in your .env.local file or environment variables.');
  process.exit(1);
}

const isRemote =
  connectionString.includes('supabase') ||
  connectionString.includes('aws') ||
  connectionString.includes('neon') ||
  connectionString.includes('sslmode=require');

const client = new pg.Client({
  connectionString,
  ssl: isRemote ? { rejectUnauthorized: false } : false,
});

async function applySchema(): Promise<void> {
  const startTime = Date.now();
  console.log('🚀 Connecting to PostgreSQL database...');

  try {
    await client.connect();
    console.log('✅ Connected successfully!');

    const schemaPath = path.join(process.cwd(), 'database', 'schema.sql');
    if (!fs.existsSync(schemaPath)) {
      throw new Error(`Schema file not found at ${schemaPath}`);
    }

    const sql = fs.readFileSync(schemaPath, 'utf8');
    console.log('📄 Executing database/schema.sql...');

    await client.query(sql);

    const duration = Date.now() - startTime;
    console.log(`🎉 Database schema applied successfully in ${duration}ms!`);
  } catch (err) {
    console.error('❌ Failed to apply database schema:', err instanceof Error ? err.message : err);
    process.exit(1);
  } finally {
    await client.end();
  }
}

applySchema();

