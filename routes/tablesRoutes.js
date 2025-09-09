const express = require('express');
const router = express.Router();
const tablesController = require('../controllers/tablesController');

router.get('/', tablesController.getTables);
router.get('/available', tablesController.getAvailableTables);
router.post('/reservations', tablesController.reserveTable);
router.put('/:id/status', tablesController.updateTableStatus);

module.exports = router;