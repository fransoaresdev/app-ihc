ALTER TABLE messages ADD parent INT NULL, ADD FOREIGN KEY(parent) REFERENCES messages(id);
ALTER TABLE notices ADD activity INT NULL, ADD material INT NULL,
 ADD FOREIGN KEY(activity) REFERENCES activities(id), ADD FOREIGN KEY(material) REFERENCES materials(id);
ALTER TABLE submissions ADD CONSTRAINT valid_version FOREIGN KEY(id,valid) REFERENCES versions(submission,storageKey);
