const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const sequelize = require('./lib/sequelize');
const swaggerUi = require('swagger-ui-express');
const YAML = require('yamljs');

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const swaggerDoc = YAML.load(__dirname + '/docs/swagger.yaml');
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDoc));

// Routes
app.use('/api/v1/auth', require('./routes/auth'));
app.use('/api/v1/tasks', require('./routes/tasks'));
app.use('/api/v1/tokens', require('./routes/tokens'));

// Error handler
app.use(require('./middleware/errorHandler'));



sequelize.authenticate()
  .then(() => {
    console.log('MySQL connected');
    return sequelize.sync();
  })
  .then(() => console.log('Sequelize models synced'))
  .catch(err => console.error('MySQL/Sequelize error', err));

// Connect Redis if configured
const { connect: connectRedis } = require('./lib/redisClient');
connectRedis().then(()=>console.log('Redis connected')).catch(()=>{});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
