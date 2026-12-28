import {
  ContactChannels,
  type ContactChannelItem,
} from "@/components/ui/contact-channels";

export function ContactPanel({ channels }: { channels: ContactChannelItem[] }) {
  return (
    <div className="border border-border/70">
      <div className="border-b border-border/70 px-3 py-2.5">
        <span className="mono-label">Direct lines</span>
      </div>
      <div className="p-4 sm:p-5">
        <ContactChannels items={channels} columns={2} />
      </div>
    </div>
  );
}
