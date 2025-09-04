const ENSMapping = require('../models/ensMapping');

const registerENS = (req, res) => {
  const { ens_name, eth_address } = req.body;

  // Check if ENS name already exists
  ENSMapping.findByENSName(ens_name, (err, results) => {
    if (res.headersSent) return; // Prevent double response
    if (err) {
      console.log(err)
      return res.status(500).json({ error: 'Database error' });
    }

    if (results.length > 0) {
      return res.status(409).json({ error: 'ENS name already registered' });
    }

    // Check if address already exists
    ENSMapping.findByEthAddress(eth_address, (err, addressResults) => {
      if (res.headersSent) return; // Prevent double response
      if (err) {
         console.log(err)
        return res.status(500).json({ error: 'Database error' });
      }

      if (addressResults.length > 0) {
        return res.status(409).json({ error: 'Ethereum address already registered' });
      }

      // Create new mapping
      ENSMapping.create(ens_name, eth_address, (err, results) => {
        if (res.headersSent) return; // Prevent double response
        if (err) {
          return res.status(500).json({ error: 'Failed to register ENS mapping' });
        }

        res.status(201).json({
          message: 'ENS mapping registered successfully',
          data: { ens_name, eth_address }
        });
      });
    });
  });
};

const getAddressByENS = (req, res) => {
  const { ensName } = req.params;

  ENSMapping.findByENSName(ensName, (err, results) => {
    if (res.headersSent) return; // Prevent double response
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }

    if (!results || results.length === 0) {
      return res.status(404).json({ error: 'ENS name not found' });
    }

    res.json({
      ens_name: results[0].ens_name,
      eth_address: results[0].eth_address
    });
  });
};

const getENSByAddress = (req, res) => {
  const { address } = req.params;

  ENSMapping.findByEthAddress(address, (err, results) => {
    if (res.headersSent) return; // Prevent double response
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }

    if (results.length === 0) {
      return res.status(404).json({ error: 'Ethereum address not found' });
    }

    res.json({
      ens_name: results[0].ens_name,
      eth_address: results[0].eth_address
    });
  });
};

const getAllMappings = (req, res) => {
  ENSMapping.findAll((err, results) => {
    if (res.headersSent) return; // Prevent double response
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }

    res.json({
      count: results.length,
      mappings: results
    });
  });
};

module.exports = {
  registerENS,
  getAddressByENS,
  getENSByAddress,
  getAllMappings
};