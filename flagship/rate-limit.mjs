import {createHmac} from 'node:crypto'

// Local preview instances sharing a database must also share their address key.
export function localRateLimit(db) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS meeting_rate_key (id INTEGER PRIMARY KEY, salt BLOB NOT NULL);
    INSERT INTO meeting_rate_key VALUES (1, randomblob(32)) ON CONFLICT(id) DO NOTHING;
    CREATE TABLE IF NOT EXISTS meeting_rate_limits (
      client_id TEXT PRIMARY KEY, attempts INTEGER NOT NULL, expires_at INTEGER NOT NULL
    );
    CREATE INDEX IF NOT EXISTS meeting_rate_expiry ON meeting_rate_limits(expires_at);
  `)
  const {salt}=db.prepare('SELECT salt FROM meeting_rate_key WHERE id=1').get()
  const prune=db.prepare('DELETE FROM meeting_rate_limits WHERE expires_at<=?')
  const find=db.prepare('SELECT attempts, expires_at FROM meeting_rate_limits WHERE client_id=?')
  const size=db.prepare('SELECT count(*) AS n FROM meeting_rate_limits')
  const oldest=db.prepare('SELECT min(expires_at) AS expiry FROM meeting_rate_limits')
  const record=db.prepare(`INSERT INTO meeting_rate_limits (client_id,attempts,expires_at)
    VALUES (?,1,?) ON CONFLICT(client_id) DO UPDATE SET attempts=attempts+1`)

  return (address,time)=>{
    const id=createHmac('sha256',salt).update(address).digest('hex')
    // Serialize the capacity check and increment across SQLite connections.
    db.exec('BEGIN IMMEDIATE')
    try {
      prune.run(time)
      const slot=find.get(id)
      let retryAt
      if (slot?.attempts>=10) retryAt=slot.expires_at
      else if (!slot && size.get().n>=4096) retryAt=oldest.get().expiry
      else record.run(id,time+60000)
      db.exec('COMMIT')
      return retryAt===undefined ? 0 : Math.ceil((retryAt-time)/1000)
    } catch (error) {
      db.exec('ROLLBACK')
      throw error
    }
  }
}
