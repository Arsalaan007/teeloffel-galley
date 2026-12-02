import { site } from "@/lib/content";

/** Opening hours that only ever break between the days and the times — "12pm – 9pm" stays on one line. */
export default function Hours() {
  const [days, times] = site.hours.split(", ");
  return (
    <>
      <span className="nw">{days},</span> <span className="nw">{times}</span>
    </>
  );
}
