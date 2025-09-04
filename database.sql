CREATE DATABASE IF NOT EXISTS ens_db;
USE ens_db;

CREATE TABLE IF NOT EXISTS ens_mappings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    ens_name VARCHAR(255) NOT NULL UNIQUE,
    eth_address VARCHAR(42) NOT NULL UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Create indexes for faster lookups
CREATE INDEX idx_ens_name ON ens_mappings(ens_name);
CREATE INDEX idx_eth_address ON ens_mappings(eth_address);