const db = require('../config/database');

class ENSMapping {
  static create(ensName, ethAddress, callback) {
    const query = 'INSERT INTO ens_mappings (ens_name, eth_address) VALUES (?, ?)';
    db.execute(query, [ensName, ethAddress])
      .then(([results]) => {
        callback(null, results);
      })
      .catch((err) => {
        callback(err, null);
      });
  }

  static findByENSName(ensName, callback) {
    const query = 'SELECT * FROM ens_mappings WHERE ens_name = ?';
    db.execute(query, [ensName])
      .then(([results]) => {
        callback(null, results);
      })
      .catch((err) => {
        callback(err, null);
      });
  }

  static findByEthAddress(ethAddress, callback) {
    const query = 'SELECT * FROM ens_mappings WHERE eth_address = ?';
    db.execute(query, [ethAddress])
      .then(([results]) => {
        callback(null, results);
      })
      .catch((err) => {
        callback(err, null);
      });
  }

  static findAll(callback) {
    const query = 'SELECT * FROM ens_mappings';
    db.execute(query)
      .then(([results]) => {
        callback(null, results);
      })
      .catch((err) => {
        callback(err, null);
      });
  }

  static update(ensName, ethAddress, callback) {
    const query = 'UPDATE ens_mappings SET eth_address = ? WHERE ens_name = ?';
    db.execute(query, [ethAddress, ensName])
      .then(([results]) => {
        callback(null, results);
      })
      .catch((err) => {
        callback(err, null);
      });
  }

  static delete(ensName, callback) {
    const query = 'DELETE FROM ens_mappings WHERE ens_name = ?';
    db.execute(query, [ensName])
      .then(([results]) => {
        callback(null, results);
      })
      .catch((err) => {
        callback(err, null);
      });
  }
}

module.exports = ENSMapping;