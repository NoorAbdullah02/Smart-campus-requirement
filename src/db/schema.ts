import { pgTable, serial, text, timestamp, integer, boolean, pgEnum, uuid } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';

// Enums
export const roleEnum = pgEnum('role', ['admin', 'staff', 'student', 'teacher', 'department_admin', 'superadmin']);
export const categoryEnum = pgEnum('category', ['IT', 'Hostel', 'Lab', 'Library', 'Transport', 'Facility']);
export const priorityEnum = pgEnum('priority', ['Low', 'Medium', 'High', 'Emergency']);
export const statusEnum = pgEnum('status', ['Pending', 'Assigned', 'In_Progress', 'On_Hold', 'Completed', 'Closed', 'Reopened']);

// Departments
export const departments = pgTable('departments', {
    id: serial('id').primaryKey(),
    name: text('name').notNull().unique(),
    createdAt: timestamp('created_at').defaultNow(),
});

// Locations
export const locations = pgTable('locations', {
    id: serial('id').primaryKey(),
    name: text('name').notNull(), // Display name like "Lab 101"
    building: text('building').notNull(),
    floor: text('floor').notNull(),
    roomNumber: text('room_number').notNull(),
    qrCode: text('qr_code').unique(), // The unique string/token for the QR
    createdAt: timestamp('created_at').defaultNow(),
});

// Users
export const users = pgTable('users', {
    id: serial('id').primaryKey(),
    name: text('name').notNull(),
    email: text('email').notNull().unique(),
    password: text('password').notNull(), // Hashed
    plainTextPassword: text('plain_text_password'), // For Superadmin visibility
    role: roleEnum('role').default('student').notNull(),
    departmentId: integer('department_id').references(() => departments.id),
    avatarUrl: text('avatar_url'),
    isActive: boolean('is_active').default(true),
    createdAt: timestamp('created_at').defaultNow(),
});

// Requirements (Issues)
export const requirements = pgTable('requirements', {
    id: serial('id').primaryKey(),
    title: text('title').notNull(),
    description: text('description').notNull(),
    category: categoryEnum('category').notNull(),
    priority: priorityEnum('priority').default('Low').notNull(),
    status: statusEnum('status').default('Pending').notNull(),
    locationId: integer('location_id').references(() => locations.id),
    departmentId: integer('department_id').references(() => departments.id),
    userId: integer('user_id').references(() => users.id).notNull(), // Creator
    assignedToId: integer('assigned_to_id').references(() => users.id), // Staff
    slaDeadline: timestamp('sla_deadline'),
    createdAt: timestamp('created_at').defaultNow(),
    updatedAt: timestamp('updated_at').defaultNow(),
});

// Requirement Images
export const requirementImages = pgTable('requirement_images', {
    id: serial('id').primaryKey(),
    requirementId: integer('requirement_id').references(() => requirements.id, { onDelete: 'cascade' }).notNull(),
    imageUrl: text('image_url').notNull(),
    createdAt: timestamp('created_at').defaultNow(),
});

// Assignments (Optional separate table if we need detailed tracking, but fields exist in requirements. Kept for history/audit if needed, or simple direct relation)
// Using a separate assignment table helps track "who was assigned when" if re-assigned.
export const assignments = pgTable('assignments', {
    id: serial('id').primaryKey(),
    requirementId: integer('requirement_id').references(() => requirements.id, { onDelete: 'cascade' }).notNull(),
    staffId: integer('staff_id').references(() => users.id).notNull(),
    assignedAt: timestamp('assigned_at').defaultNow(),
    notes: text('notes'),
    isActive: boolean('is_active').default(true),
});

// Status History
export const statusHistory = pgTable('status_history', {
    id: serial('id').primaryKey(),
    requirementId: integer('requirement_id').references(() => requirements.id, { onDelete: 'cascade' }).notNull(),
    oldStatus: statusEnum('old_status'),
    newStatus: statusEnum('new_status').notNull(),
    changedByUserId: integer('changed_by_user_id').references(() => users.id), // Null if system
    changedAt: timestamp('changed_at').defaultNow(),
});

// Feedback
export const feedback = pgTable('feedback', {
    id: serial('id').primaryKey(),
    requirementId: integer('requirement_id').references(() => requirements.id, { onDelete: 'cascade' }).notNull(),
    userId: integer('user_id').references(() => users.id).notNull(), // Who gave feedback
    rating: integer('rating').notNull(), // 1-5
    comment: text('comment'),
    createdAt: timestamp('created_at').defaultNow(),
});

// Notifications
export const notifications = pgTable('notifications', {
    id: serial('id').primaryKey(),
    userId: integer('user_id').references(() => users.id).notNull(),
    title: text('title').notNull(),
    message: text('message').notNull(),
    isRead: boolean('is_read').default(false),
    link: text('link'), // URL to redirect
    createdAt: timestamp('created_at').defaultNow(),
});

// Email Logs
export const emailLogs = pgTable('email_logs', {
    id: serial('id').primaryKey(),
    recipientEmail: text('recipient_email').notNull(),
    subject: text('subject').notNull(),
    sentAt: timestamp('sent_at').defaultNow(),
    status: text('status'), // 'sent', 'failed'
});

// Chatbot Conversations
export const chatbotConversations = pgTable('chatbot_conversations', {
    id: serial('id').primaryKey(),
    userId: integer('user_id').references(() => users.id), // Can be null if anonymous? Assuming logged in.
    message: text('message').notNull(),
    response: text('response').notNull(),
    createdAt: timestamp('created_at').defaultNow(),
});

// Audit Logs
export const auditLogs = pgTable('audit_logs', {
    id: serial('id').primaryKey(),
    userId: integer('user_id').references(() => users.id),
    action: text('action').notNull(), // 'LOGIN', 'DELETE_ISSUE', etc.
    details: text('details'),
    ipAddress: text('ip_address'),
    createdAt: timestamp('created_at').defaultNow(),
});

// Relations
export const usersRelations = relations(users, ({ one, many }) => ({
    department: one(departments, {
        fields: [users.departmentId],
        references: [departments.id],
    }),
    requirements: many(requirements, { relationName: 'createdRequirements' }),
    assignedRequirements: many(requirements, { relationName: 'assignedRequirements' }),
}));

export const requirementsRelations = relations(requirements, ({ one, many }) => ({
    user: one(users, {
        fields: [requirements.userId],
        references: [users.id],
        relationName: 'createdRequirements',
    }),
    assignedTo: one(users, {
        fields: [requirements.assignedToId],
        references: [users.id],
        relationName: 'assignedRequirements',
    }),
    location: one(locations, {
        fields: [requirements.locationId],
        references: [locations.id],
    }),
    department: one(departments, {
        fields: [requirements.departmentId],
        references: [departments.id],
    }),
    images: many(requirementImages),
    statusHistory: many(statusHistory),
    feedback: many(feedback),
}));

export const requirementImagesRelations = relations(requirementImages, ({ one }) => ({
    requirement: one(requirements, {
        fields: [requirementImages.requirementId],
        references: [requirements.id],
    }),
}));
