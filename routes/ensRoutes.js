const express = require('express');
const router = express.Router();
const {
  registerENS,
  getAddressByENS,
  getENSByAddress,
  getAllMappings
} = require('../controllers/ensController');
const { validateRegister } = require('../middleware/validation');

// Register ENS mapping
router.post('/register', validateRegister, registerENS);

// Get address by ENS name
router.get('/ens/:ensName', getAddressByENS);

// Get ENS name by address
router.get('/address/:address', getENSByAddress);

// Get all mappings
router.get('/mappings', getAllMappings);

module.exports = router;