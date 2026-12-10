import { Brand } from './InviteShell'

/**
 * En kort beskjed på invitasjonssidenes scene, for lenker som ikke virker lenger.
 * Teksten er på engelsk: siden vet ikke hvilket språk lenken ble delt på.
 */
export function InviteMessage({ title, body }: { title: string; body: string }) {
  return (
    <div className="invite min-h-screen flex flex-col">
      <header className="w-full px-4 sm:px-6">
        <div className="max-w-5xl mx-auto flex items-center h-16 md:h-[4.5rem]">
          <Brand />
        </div>
      </header>
      <main className="flex-1 flex flex-col items-center justify-center px-4 pb-28 text-center">
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">{title}</h1>
        <p className="inv-meta mt-3 max-w-sm">{body}</p>
      </main>
    </div>
  )
}
