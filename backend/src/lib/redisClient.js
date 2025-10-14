let redis;
try { redis = require('redis'); } catch (e) { redis = null; }

const url = process.env.REDIS_URL || 'redis://127.0.0.1:6379';

// In-memory fallback store
const fallback = new Map();
let client = {
	isOpen: false,
	async get(key){ return fallback.get(key) ?? null; },
	async set(key, value, opts){ fallback.set(key, value); if (opts && opts.EX) { /* no-op TTL in fallback */ } return 'OK'; },
	async del(key){ return fallback.delete(key); }
};

async function connect(){
	if (!redis) {
		console.warn('redis package not available, using in-memory fallback');
		return;
	}

	try {
		const real = redis.createClient({ url });
		real.on('error', (err) => console.error('Redis error', err));
		await real.connect();
		client = real;
		client.isOpen = true;
		console.log('Connected to Redis at', url);
	} catch (err) {
		console.warn('Could not connect to Redis, using in-memory fallback:', err.message);
	}
}

module.exports = { client, connect };
