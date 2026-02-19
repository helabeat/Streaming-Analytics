test('Concurrent requests should not interfere with each other', async () => {
  const payload_1 = { user_id: 1, song_id: 1, session_id: 100 };
  const payload_2 = { user_id: 2, song_id: 2, session_id: 200 };

  const [res_1, res2_] = await Promise.all([
    request(app).post('/analytics').send(payload_1),
    request(app).post('/analytics').send(payload_2)
  ]);

  expect(res_1.statusCode).not.toBe(500);
  expect(res2_.statusCode).not.toBe(500);
});