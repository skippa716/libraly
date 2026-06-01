DROP DATABASE IF EXISTS librarydb;
CREATE DATABASE librarydb;
USE librarydb;

CREATE TABLE IF NOT EXISTS users (
  UserId INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(255) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL
);

CREATE TABLE IF NOT EXISTS books (
  bookid INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  author VARCHAR(255) NOT NULL,
  publisher VARCHAR(255) NOT NULL,
  category VARCHAR(255) NOT NULL,
  quantity INT NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS members (
  memberid INT AUTO_INCREMENT PRIMARY KEY,
  firstname VARCHAR(255) NOT NULL,
  lastname VARCHAR(255) NOT NULL,
  contactnumber VARCHAR(50) NOT NULL,
  email VARCHAR(255) NOT NULL,
  membershipdate DATE NOT NULL
);

CREATE TABLE IF NOT EXISTS borrowing (
  borrowingid INT AUTO_INCREMENT PRIMARY KEY,
  memberid INT NOT NULL,
  bookid INT NOT NULL,
  borrowdate DATE NOT NULL,
  duedate DATE NOT NULL,
  status ENUM('returned','not returned') NOT NULL DEFAULT 'not returned',
  FOREIGN KEY (memberid) REFERENCES members(memberid) ON DELETE CASCADE,
  FOREIGN KEY (bookid) REFERENCES books(bookid) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS `returning` (
  returningid INT AUTO_INCREMENT PRIMARY KEY,
  borrowingid INT NOT NULL UNIQUE,
  returndate DATE NOT NULL,
  fine DECIMAL(10,2) NOT NULL DEFAULT 0,
  FOREIGN KEY (borrowingid) REFERENCES borrowing(borrowingid) ON DELETE CASCADE
);
