import { Blessing } from '@/components/Blessing';
import { Closing } from '@/components/Closing';
import { Countdown } from '@/components/Countdown';
import { EventFlow } from '@/components/EventFlow';
import { Footer } from '@/components/Footer';
import { Invitation } from '@/components/Invitation';
import { InvitationShell } from '@/components/InvitationShell';
import { Venue } from '@/components/Venue';

export default function Home() {
  return (
    <>
      <InvitationShell>
        <Countdown />
        <Invitation />
        <Venue />
        <EventFlow />
        <Blessing />
        <Closing />
      </InvitationShell>
      <Footer />
    </>
  );
}
