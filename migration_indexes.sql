-- Performance Database Indexes
-- Adds secondary indexes for high-traffic and relational queries

CREATE INDEX idx_services_category ON Services(category);
CREATE INDEX idx_messages_users ON Messages(sender_id, receiver_id);
CREATE INDEX idx_freelancer_rating ON Freelancer_profiles(rating);
CREATE INDEX idx_projects_client ON Projects(client_id);
