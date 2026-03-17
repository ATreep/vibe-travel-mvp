const path = require('path');
const sqlite3 = require('sqlite3').verbose();

describe('Models', () => {
  let testDb;
  const testDbPath = path.join(__dirname, '../../test.db');

  beforeAll((done) => {
    testDb = new sqlite3.Database(testDbPath, done);
  });

  afterAll((done) => {
    testDb.close(() => {
      const fs = require('fs');
      if (fs.existsSync(testDbPath)) {
        fs.unlinkSync(testDbPath);
      }
      done();
    });
  });

  test('should connect to database', (done) => {
    testDb.all('SELECT 1 as test', (err, rows) => {
      expect(err).toBeNull();
      expect(rows).toHaveLength(1);
      expect(rows[0].test).toBe(1);
      done();
    });
  });
});
