const request = require('supertest');
const { app, server } = require('../server'); // Import the app
const fs = require('fs');
const path = require('path');

// After all tests are finished, close the server
afterAll((done) => {
    if (server) server.close(done);
    else done();
});

describe('POST /api/upload', () => {

    it('should return 400 if no file is uploaded', async () => {
        const response = await request(app).post('/api/upload');
        expect(response.status).toBe(400);
        expect(response.body.message).toBe('No file uploaded.');
    });

    it('should return a client error for unsupported file types (e.g., image)', async () => {
        const response = await request(app)
            .post('/api/upload')
            .attach('file', Buffer.from('fake-image-data'), 'test.jpg');

        expect(response.status).toBe(400);
        expect(response.body.message).toContain('Only .txt files are allowed!');
    });

    it('should process a valid text file and return stats with a 200 status', async () => {
        const textContent = 'Hello world! Hello again.';
        const filePath = path.join(__dirname, 'test.txt');
        fs.writeFileSync(filePath, textContent);

        const response = await request(app)
            .post('/api/upload')
            .attach('file', filePath);

        expect(response.status).toBe(200);
        expect(response.body.status).toBe('success');
        expect(response.body.data.wordCount).toBe(4);
        expect(response.body.data.letterCount).toBe(20);
        expect(response.body.data.topWords[0].item).toBe('hello');

        // Clean up the created test file
        fs.unlinkSync(filePath);
    });
});