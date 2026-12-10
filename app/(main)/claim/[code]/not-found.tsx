import { InviteMessage } from '@/app/invite/InviteMessage'

export default function NotFound() {
  return (
    <InviteMessage
      title="Invitation not available"
      body="This invitation may have expired, been revoked, or already been used. Ask the scoreboard owner for a new invite link."
    />
  )
}
