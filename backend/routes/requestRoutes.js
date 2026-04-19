const express = require('express');
const { createRequest, getRequests, getRequestById, updateRequest } = require('../controllers/requestController');
const { protect } = require('../middleware/authMiddleware');
const router = express.Router();

router.route('/').get(getRequests).post(protect, createRequest);
router.route('/:id').get(getRequestById).put(protect, updateRequest);

module.exports = router;
