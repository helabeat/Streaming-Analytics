describe('Database configuration security', () => {

  test('fails fast if DB credentials are missing', () => {
    delete process.env.DB_HOST;
    delete process.env.DB_USER;
    delete process.env.DB_PASSWORD;
    delete process.env.DB_NAME;

    expect(() => {
      require('../db'); // or app bootstrap file
    }).toThrow(/Missing required env var/);
  });

});