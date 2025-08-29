CREATE DATABASE medical_db;

USE medical_db;

CREATE TABLE drugs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    patientCode VARCHAR(20) NOT NULL,
    drugName VARCHAR(100) NOT NULL,
    usage VARCHAR(255) NOT NULL,
    doctor VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
