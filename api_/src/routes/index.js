const express = require('express');
const auth = require('../middleware/auth');

const router = express.Router();

router.use('/auth', require('./authRoutes')); // pública

router.use(auth); // tudo abaixo exige token (REQUIRE_AUTH=false desliga)
router.use('/users', require('./usersRoutes'));
router.use('/companies', require('./companiesRoutes'));
router.use('/spaces', require('./spacesRoutes'));
router.use('/availability', require('./spaceAvailabilityRoutes'));
router.use('/bookings', require('./bookingsRoutes'));

module.exports = router;
