const express = require('express');
const { URL } = require('url');
const AbortController = global.AbortController || require('abort-controller');


const app = express();
const PORT = process.env.PORT || 8080;

function isValidHttpUrl(input) {
    try {
        const u = new URL(input);
        return u.protocol === 'http:' || u.protocol === 'https:';
    } catch (e) {
        return false;
    }
}

app.get('/', async (req, res) => {
    const target = req.query.url;
    if (!target) return res.status(400).send('Missing `url` query parameter.');
    if (!isValidHttpUrl(target)) return res.status(400).send('Invalid URL: only http(s) allowed.');


    const timeoutMs = 10000; // 10s
    const timeout = setTimeout(() => controller.abort(), timeoutMs);
    const controller = new AbortController();
    

    try {
        const response = await fetch(target, { signal: controller.signal });
        clearTimeout(timeout);


        // forward content-type if present
        const contentType = response.headers.get('content-type') || 'text/plain; charset=utf-8';
        res.setHeader('content-type', contentType);
        

        // we will read as text and send. For binary or very large responses you'd
        // want to stream or handle differently.
        const text = await response.text();
        

        // optional safety: truncate very large responses
        const MAX_CHARS = 250000; // ~250KB
        if (text.length > MAX_CHARS) {
            // put a warning header and truncate
            res.setHeader('x-fetch-truncated', 'true');
            return res.status(200).send(text.slice(0, MAX_CHARS) + '\n\n<!-- response truncated -->');
        }


return res.status(response.status).send(text);
} catch (err) {
clearTimeout(timeout);
if (err.name === 'AbortError') {
return res.status(504).send('Upstream request timed out.');
}
console.error('fetch error', err);
return res.status(500).send('Error fetching target URL: ' + String(err));
}
});


app.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}`);
});