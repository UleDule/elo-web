import { InviteMessage } from '@/app/invite/InviteMessage'

export default function NotFound() {
  return (
    <InviteMessage
      title="Invalid invitation"
      body="This link may have expired or is incorrect. Ask the scoreboard owner for a new invite link."
    />
  )
}
