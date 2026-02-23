const request = require('supertest');
const app = require('../index'); // your Express app
const mysql = require('mysql');

jest.mock('mysql');

test('POST /analytics handles database errors safely', async () => {
  const mockQuery = jest.fn((sql, params, cb) => cb(new Error('DB Failure')));
  
  mysql.createConnection.mockReturnValue({
    connect: jest.fn(),
    query: mockQuery
  });

  const res = await request(app)
    .post('/analytics')
    .send({ user_id: 1, song_id: 1, session_id: 123 });

  expect(res.statusCode).toBe(500);
  expect(res.body.message).toBeDefined();
});
