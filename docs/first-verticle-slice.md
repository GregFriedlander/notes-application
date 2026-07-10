# First Vertical Slice: Session Note

## User story

As a coach, I can document a session for a fictional client so that I have a reliable record of the session.

## Workflow

1. User signs in.
2. User sees a list of fictional clients.
3. User selects a client.
4. User creates a new session.
5. User completes a structured session note.
6. Changes are automatically saved as a draft.
7. User finalizes the note.
8. The finalized note becomes read-only.

## Session note fields

- Session date
- Session duration
- Client-reported progress
- Current concerns
- Strengths identified
- Barriers identified
- Goals discussed
- Action steps
- Next-session focus

## Draft rules

- Drafts can be edited.
- Saving displays one of these states:
  - Unsaved changes
  - Saving
  - Saved
  - Save failed
- Autosave occurs after the user stops editing.
- Leaving and returning restores the draft.

## Finalization rules

- The user must confirm finalization.
- Required fields must be completed.
- A finalized note cannot be directly edited.
- The finalized date and user are recorded.
- Finalizing creates an audit event.

## Not included yet

- Real patient data
- Attachments
- PDF export
- Note amendments
- Multiple organizations
- Administrator screens
- Email notifications
- Scheduling
- Billing
