# Tech Titans - Required API Endpoints for Frontend

The simplified redesign now selects **Vapi** for voice orchestration. See [the Vapi integration plan](VAPI_INTEGRATION.md) and [the project flowchart](project-flowchart.html) for the current first-version scope. The endpoint inventory below describes the earlier, larger product; it is not the first-version implementation checklist.

This document outlines all the API endpoints that the frontend application will need based on the current database schema and dashboard features.

## Status Legend
- ✅ **Implemented** - Endpoint exists and is ready to use
- 🚧 **In Progress** - Currently being developed
- ❌ **Not Implemented** - Needs to be created

---

## 1. Authentication & Authorization

### User Authentication
- ✅ `POST /api/register` - Register a new user account
- ✅ `POST /api/login` - Login with email/password
- ❌ `POST /api/logout` - Logout current user
- ❌ `POST /api/forgot-password` - Request password reset
- ❌ `POST /api/reset-password` - Reset password with token
- ❌ `GET /api/auth/session` - Get current user session
- ✅ `GET /auth/callback` - OAuth callback handler (Google, etc.)

---

## 2. User Profile Management

### Profile Operations
- ❌ `GET /api/profile` - Get current user's profile
- ❌ `PUT /api/profile` - Update current user's profile
- ❌ `PATCH /api/profile/avatar` - Upload/update avatar
- ❌ `GET /api/profile/organization` - Get user's organization details

---

## 3. Organization Management

### Organization CRUD
- ❌ `GET /api/organizations` - Get user's organizations
- ❌ `GET /api/organizations/:id` - Get specific organization
- ❌ `PUT /api/organizations/:id` - Update organization details
- ❌ `DELETE /api/organizations/:id` - Delete organization

### Organization Settings
- ❌ `GET /api/organizations/:id/settings` - Get organization settings
- ❌ `PUT /api/organizations/:id/settings` - Update organization settings
- ❌ `PATCH /api/organizations/:id/timezone` - Update timezone
- ❌ `PATCH /api/organizations/:id/plan` - Update plan tier

---

## 4. Team Management

### Team Members
- ❌ `GET /api/team` - List all team members
- ❌ `POST /api/team/invite` - Invite new team member
- ❌ `GET /api/team/:userId` - Get specific team member
- ❌ `PUT /api/team/:userId` - Update team member role
- ❌ `DELETE /api/team/:userId` - Remove team member
- ❌ `POST /api/team/:userId/resend-invite` - Resend invitation

---

## 5. AI Receptionist Management

### Receptionist CRUD
- ❌ `GET /api/receptionists` - List all AI receptionists
- ❌ `POST /api/receptionists` - Create new AI receptionist
- ❌ `GET /api/receptionists/:id` - Get specific receptionist
- ❌ `PUT /api/receptionists/:id` - Update receptionist configuration
- ❌ `DELETE /api/receptionists/:id` - Delete receptionist
- ❌ `PATCH /api/receptionists/:id/activate` - Activate/deactivate receptionist

### Receptionist Configuration
- ❌ `PUT /api/receptionists/:id/voice` - Update voice settings
- ❌ `PUT /api/receptionists/:id/greeting` - Update greeting message
- ❌ `PUT /api/receptionists/:id/prompt` - Update system prompt
- ❌ `GET /api/receptionists/:id/test` - Test receptionist configuration

---

## 6. Phone Numbers & SIP Management

### Phone Number Operations
- ❌ `GET /api/phone-numbers` - List all phone numbers
- ❌ `POST /api/phone-numbers` - Add new phone number
- ❌ `GET /api/phone-numbers/:id` - Get specific phone number
- ❌ `PUT /api/phone-numbers/:id` - Update phone number
- ❌ `DELETE /api/phone-numbers/:id` - Remove phone number
- ❌ `POST /api/phone-numbers/:id/assign` - Assign to receptionist

### SIP Configuration
- ❌ `GET /api/phone-numbers/:id/sip-config` - Get SIP configuration
- ❌ `PUT /api/phone-numbers/:id/sip-config` - Update SIP settings

---

## 7. Call Logs & Analytics

### Call Log Operations
- ❌ `GET /api/calls` - List call logs (with pagination & filters)
- ❌ `GET /api/calls/:id` - Get specific call details
- ❌ `GET /api/calls/:id/transcript` - Get call transcript
- ❌ `GET /api/calls/:id/recording` - Get call recording URL
- ❌ `DELETE /api/calls/:id` - Delete call log

### Call Analytics
- ❌ `GET /api/analytics/calls` - Get call analytics summary
- ❌ `GET /api/analytics/calls/stats` - Get call statistics
- ❌ `GET /api/analytics/calls/trends` - Get call trends over time
- ❌ `GET /api/analytics/sentiment` - Get sentiment analysis data
- ❌ `GET /api/analytics/intents` - Get call intent breakdown

---

## 8. Reservations & Bookings

### Reservation CRUD
- ❌ `GET /api/reservations` - List all reservations
- ❌ `POST /api/reservations` - Create new reservation
- ❌ `GET /api/reservations/:id` - Get specific reservation
- ❌ `PUT /api/reservations/:id` - Update reservation
- ❌ `DELETE /api/reservations/:id` - Cancel reservation
- ❌ `PATCH /api/reservations/:id/status` - Update reservation status

### Reservation Operations
- ❌ `POST /api/reservations/:id/check-in` - Check-in guest
- ❌ `POST /api/reservations/:id/check-out` - Check-out guest
- ❌ `GET /api/reservations/upcoming` - Get upcoming reservations
- ❌ `GET /api/reservations/calendar` - Get reservation calendar view

---

## 9. Knowledge Base Management

### Knowledge Base CRUD
- ❌ `GET /api/knowledge` - List all knowledge base articles
- ❌ `POST /api/knowledge` - Create new article
- ❌ `GET /api/knowledge/:id` - Get specific article
- ❌ `PUT /api/knowledge/:id` - Update article
- ❌ `DELETE /api/knowledge/:id` - Delete article
- ❌ `PATCH /api/knowledge/:id/publish` - Publish/unpublish article

### Knowledge Base Operations
- ❌ `GET /api/knowledge/categories` - Get all categories
- ❌ `GET /api/knowledge/search` - Search knowledge base
- ❌ `POST /api/knowledge/bulk-import` - Bulk import articles

---

## 10. Customer/Guest Management

### Customer CRUD
- ❌ `GET /api/customers` - List all customers
- ❌ `POST /api/customers` - Create new customer
- ❌ `GET /api/customers/:id` - Get specific customer
- ❌ `PUT /api/customers/:id` - Update customer
- ❌ `DELETE /api/customers/:id` - Delete customer

### Customer Operations
- ❌ `GET /api/customers/:id/history` - Get customer history
- ❌ `GET /api/customers/:id/reservations` - Get customer reservations
- ❌ `PATCH /api/customers/:id/vip-tier` - Update VIP tier
- ❌ `GET /api/customers/search` - Search customers

---

## 11. Escalations Management

### Escalation Operations
- ❌ `GET /api/escalations` - List all escalations
- ❌ `POST /api/escalations` - Create escalation
- ❌ `GET /api/escalations/:id` - Get specific escalation
- ❌ `PUT /api/escalations/:id` - Update escalation
- ❌ `PATCH /api/escalations/:id/status` - Update escalation status
- ❌ `PATCH /api/escalations/:id/resolve` - Resolve escalation

---

## 12. Billing & Payments

### Billing Operations
- ❌ `GET /api/billing` - Get billing summary
- ❌ `GET /api/billing/invoices` - List all invoices
- ❌ `GET /api/billing/invoices/:id` - Get specific invoice
- ❌ `POST /api/billing/payment-method` - Add payment method
- ❌ `GET /api/billing/usage` - Get usage statistics
- ❌ `GET /api/billing/subscription` - Get subscription details

### Payment Processing
- ❌ `POST /api/payments/process` - Process payment
- ❌ `POST /api/payments/refund` - Process refund
- ❌ `GET /api/payments/history` - Get payment history

---

## 13. Integrations Management

### Integration Operations
- ❌ `GET /api/integrations` - List all integrations
- ❌ `GET /api/integrations/:type` - Get specific integration
- ❌ `POST /api/integrations/:type/connect` - Connect integration
- ❌ `DELETE /api/integrations/:type/disconnect` - Disconnect integration
- ❌ `POST /api/integrations/:type/sync` - Trigger sync
- ❌ `GET /api/integrations/:type/status` - Get sync status

### PMS Integrations
- ❌ `GET /api/integrations/pms` - Get PMS integration details
- ❌ `POST /api/integrations/pms/test-connection` - Test PMS connection
- ❌ `GET /api/integrations/pms/sync-logs` - Get sync logs

---

## 14. Audit Logs & System Monitoring

### Audit Operations
- ❌ `GET /api/audit-logs` - List audit logs (with filters)
- ❌ `GET /api/audit-logs/:id` - Get specific audit log
- ❌ `GET /api/audit-logs/user/:userId` - Get user-specific logs
- ❌ `GET /api/audit-logs/export` - Export audit logs

### System Status
- ❌ `GET /api/system/status` - Get system status
- ❌ `GET /api/system/health` - Health check endpoint
- ❌ `GET /api/system/metrics` - Get system metrics

---

## 15. AI Tools & Permissions

### Tool Management
- ❌ `GET /api/tools` - List all available tools
- ❌ `GET /api/tools/:id` - Get specific tool details
- ❌ `GET /api/tools/:id/permissions` - Get tool permissions
- ❌ `PUT /api/tools/:id/permissions` - Update tool permissions
- ❌ `POST /api/tools/:id/execute` - Execute AI tool

---

## 16. Live Call Management

### Live Call Operations
- ❌ `GET /api/calls/live` - Get active calls
- ❌ `GET /api/calls/live/:id` - Get live call details
- ❌ `POST /api/calls/live/:id/transfer` - Transfer active call
- ❌ `POST /api/calls/live/:id/end` - End active call
- ❌ `GET /api/calls/live/queue` - Get call queue status

---

## 17. Notifications

### Notification Operations
- ❌ `GET /api/notifications` - List user notifications
- ❌ `GET /api/notifications/unread-count` - Get unread count
- ❌ `PATCH /api/notifications/:id/read` - Mark as read
- ❌ `PATCH /api/notifications/mark-all-read` - Mark all as read
- ❌ `DELETE /api/notifications/:id` - Delete notification

---

## 18. Messaging & Communication

### Messaging Operations
- ❌ `GET /api/messages` - List messages
- ❌ `POST /api/messages` - Send message
- ❌ `GET /api/messages/:id` - Get specific message
- ❌ `GET /api/messages/threads` - Get message threads
- ❌ `POST /api/messages/:id/reply` - Reply to message

---

## 19. Business Hours & Availability

### Business Hours Management
- ❌ `GET /api/business-hours` - Get business hours
- ❌ `PUT /api/business-hours` - Update business hours
- ❌ `GET /api/business-hours/holidays` - Get holiday schedule
- ❌ `POST /api/business-hours/holidays` - Add holiday
- ❌ `DELETE /api/business-hours/holidays/:id` - Remove holiday

---

## 20. Dashboard & Reporting

### Dashboard Data
- ❌ `GET /api/dashboard/overview` - Get dashboard overview
- ❌ `GET /api/dashboard/recent-activity` - Get recent activity
- ❌ `GET /api/dashboard/quick-stats` - Get quick statistics

### Reports
- ❌ `GET /api/reports/calls` - Generate call report
- ❌ `GET /api/reports/revenue` - Generate revenue report
- ❌ `GET /api/reports/performance` - Generate performance report
- ❌ `POST /api/reports/custom` - Generate custom report
- ❌ `GET /api/reports/:id/download` - Download report

---

## Implementation Priority

### Phase 1: Core Authentication & User Management (Week 1-2)
1. Authentication endpoints (login, logout, session)
2. Profile management
3. Organization basic operations

### Phase 2: Core Business Features (Week 3-4)
1. AI Receptionist management
2. Phone numbers management
3. Call logs (read operations)
4. Dashboard overview endpoints

### Phase 3: Advanced Features (Week 5-6)
1. Reservations management
2. Customer management
3. Knowledge base
4. Analytics endpoints

### Phase 4: Extended Features (Week 7-8)
1. Billing & payments
2. Integrations
3. Live call management
4. Audit logs

### Phase 5: Additional Features (Week 9-10)
1. Notifications
2. Messaging
3. Business hours
4. Reports & exports

---

## API Standards & Best Practices

### Request/Response Format
- All requests should use JSON format
- All responses should include proper HTTP status codes
- Use consistent error response format:
  ```json
  {
    "error": "Error message here",
    "code": "ERROR_CODE",
    "details": {}
  }
  ```

### Authentication
- Use HTTP-only cookies for session management
- Include CSRF protection
- Implement rate limiting on all endpoints

### Pagination
- Use query parameters: `?page=1&limit=20`
- Response format:
  ```json
  {
    "data": [],
    "pagination": {
      "page": 1,
      "limit": 20,
      "total": 100,
      "totalPages": 5
    }
  }
  ```

### Filtering & Sorting
- Use query parameters: `?filter[status]=active&sort=-created_at`
- Support multiple filters
- Support multiple sort fields

---

## Notes

- All endpoints should be protected by authentication (except login, register, forgot-password)
- All endpoints should enforce organization-level data isolation using RLS
- All endpoints should validate input data
- All endpoints should handle errors gracefully
- All endpoints should log important actions for audit trails

---

**Last Updated:** {current_date}
**Version:** 1.0
**Maintained By:** Tech Titans Development Team
