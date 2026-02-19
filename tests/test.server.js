const request = require('supertest');
const app = require('../server');

describe('POST /analytics - Input Validation', () => {

  test('Should reject missing parameters', async () => {
    const res = await request(app)
      .post('/analytics')
      .send({ user_id: 1 });

    expect(res.statusCode).toBe(400);
    expect(res.body.error).toBe(true);
  });

  test('Should reject invalid data types', async () => {
    const res = await request(app)
      .post('/analytics')
      .send({
        user_id: {},
        song_id: [],
        session_id: "abc"
      });

    expect(res.statusCode).toBe(400);
  });

  test('Should reject malicious payloads', async () => {
    const res = await request(app)
      .post('/analytics')
      .send({
        user_id: "<script>alert(1)</script>",
        song_id: "1 OR 1=1",
        session_id: "DROP TABLE"
      });

    expect(res.statusCode).toBe(400);
  });

  test('Should reject extremely long inputs', async () => {
    const res = await request(app)
      .post('/analytics')
      .send({
        user_id: 1,
        song_id: 1,
        session_id: "A".repeat(5000)
      });

    expect(res.statusCode).toBe(400);
  });

  test('Should accept valid input', async () => {
    const res = await request(app)
      .post('/analytics')
      .send({
        user_id: 1,
        song_id: 10,
        session_id: 123
      });

    // Adjust expected status depending on your implementation
    expect(res.statusCode).not.toBe(400);
  });

});
