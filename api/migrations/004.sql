CREATE TABLE IF NOT EXISTS notice_reads (
 noticeId INT NOT NULL,
 userId INT NOT NULL,
 PRIMARY KEY(noticeId,userId),
 FOREIGN KEY(noticeId) REFERENCES notices(id),
 FOREIGN KEY(userId) REFERENCES users(id)
) ENGINE=InnoDB;
