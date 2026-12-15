CREATE TABLE IF NOT EXISTS users(
 id INT PRIMARY KEY, name VARCHAR(90), email VARCHAR(190) UNIQUE NOT NULL,
 password CHAR(128) NOT NULL, role ENUM('student','teacher','admin') NOT NULL
) ENGINE=InnoDB;
CREATE TABLE IF NOT EXISTS sessions(
 token CHAR(64) PRIMARY KEY, userId INT NOT NULL, expires DATETIME NOT NULL,
 FOREIGN KEY(userId) REFERENCES users(id)
) ENGINE=InnoDB;
CREATE TABLE IF NOT EXISTS classes(
 id INT PRIMARY KEY, subject VARCHAR(120), section VARCHAR(50), semester VARCHAR(20),
 teacher INT NOT NULL, closed BOOLEAN DEFAULT FALSE, FOREIGN KEY(teacher) REFERENCES users(id)
) ENGINE=InnoDB;
CREATE TABLE IF NOT EXISTS members(
 classId INT, student INT, PRIMARY KEY(classId,student),
 FOREIGN KEY(classId) REFERENCES classes(id), FOREIGN KEY(student) REFERENCES users(id)
) ENGINE=InnoDB;
CREATE TABLE IF NOT EXISTS requests(
 id INT AUTO_INCREMENT PRIMARY KEY,classId INT NOT NULL,student INT NOT NULL,
 status ENUM('Pendente','Aprovado','Recusado') DEFAULT 'Pendente',
 reviewer INT, decided DATETIME(3), pending INT GENERATED ALWAYS AS (IF(status='Pendente',student,NULL)),
 UNIQUE(classId,pending), FOREIGN KEY(classId) REFERENCES classes(id),
 FOREIGN KEY(student) REFERENCES users(id), FOREIGN KEY(reviewer) REFERENCES users(id)
) ENGINE=InnoDB;
CREATE TABLE IF NOT EXISTS materials(
 id INT AUTO_INCREMENT PRIMARY KEY,classId INT NOT NULL,title VARCHAR(150),filename VARCHAR(150), storageKey CHAR(36) UNIQUE,
 FOREIGN KEY(classId) REFERENCES classes(id)
) ENGINE=InnoDB;
CREATE TABLE IF NOT EXISTS activities(
 id INT AUTO_INCREMENT PRIMARY KEY,classId INT NOT NULL,title VARCHAR(150),details TEXT,
 deadline DATETIME(3) NOT NULL,cancelled BOOLEAN DEFAULT FALSE,original INT UNIQUE,
 FOREIGN KEY(classId) REFERENCES classes(id), FOREIGN KEY(original) REFERENCES activities(id)
) ENGINE=InnoDB;
CREATE TABLE IF NOT EXISTS submissions(
 id INT AUTO_INCREMENT PRIMARY KEY,activity INT NOT NULL, student INT NOT NULL,valid CHAR(36),
 UNIQUE(activity,student), FOREIGN KEY(activity) REFERENCES activities(id), FOREIGN KEY(student) REFERENCES users(id)
) ENGINE=InnoDB;
CREATE TABLE IF NOT EXISTS versions(
 storageKey CHAR(36) PRIMARY KEY, submission INT NOT NULL, filename VARCHAR(150), received DATETIME(3) NOT NULL,
 requestId CHAR(36) NOT NULL,digest CHAR(64), UNIQUE(submission,requestId), UNIQUE(submission,storageKey),
 FOREIGN KEY(submission) REFERENCES submissions(id)
) ENGINE=InnoDB;
CREATE TABLE IF NOT EXISTS teams(
 classId INT, team VARCHAR(50), userId INT, PRIMARY KEY(classId,team,userId),
 FOREIGN KEY(classId) REFERENCES classes(id), FOREIGN KEY(userId) REFERENCES users(id)
) ENGINE=InnoDB;
CREATE TABLE IF NOT EXISTS messages(
 id INT AUTO_INCREMENT PRIMARY KEY,activity INT NOT NULL,team VARCHAR(50),author INT NOT NULL,
 body TEXT, sent DATETIME(3), FOREIGN KEY(activity) REFERENCES activities(id), FOREIGN KEY(author) REFERENCES users(id)
) ENGINE=InnoDB;
CREATE TABLE IF NOT EXISTS notices(
 id INT AUTO_INCREMENT PRIMARY KEY,classId INT NOT NULL,body TEXT,created DATETIME(3),
 FOREIGN KEY(classId) REFERENCES classes(id)
) ENGINE=InnoDB;
