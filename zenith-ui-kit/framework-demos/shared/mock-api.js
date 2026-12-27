// In-browser mock REST API shared by every framework demo.
//
// The single implementation lives next to the original Web Components demo so
// all demos exercise exactly the same endpoints, seed data and workflow rules:
//   - an "in_progress" ticket must have an assignee
//   - closed tickets are read-only (no status/priority/assignee change, no reply)
//   - only closed tickets may be deleted
//   - an agent reply on an "open" or "resolved" ticket moves it to
//     "in_progress" and assigns that agent
export * from '../../angular/demos/tickets-desk/src/mock-api.js';
