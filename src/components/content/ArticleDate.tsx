import type { ContentEntry } from "@/types/content";

export default function ArticleDate({ entry, compact }: { entry: ContentEntry; compact?: boolean }) {
  const { language, timelineMonth, monthPart, publishedAt, researchPeriod } = entry;
  const es = language === "es";
  const date = timelineMonth ?? publishedAt;
  if (!date && !researchPeriod) return null;

  const prefixes = es
    ? { early: "Principios de ", mid: "Mediados de ", late: "Finales de " }
    : { early: "Early ", mid: "Mid-", late: "Late " };

  return (
    <>
      {researchPeriod && (
        <span className="normal-case tracking-normal text-sm">
          {es ? "Investigación" : "Research"}: {researchPeriod}
        </span>
      )}
      {date && (
        <time dateTime={date}>
          {timelineMonth && monthPart && prefixes[monthPart]}
          {new Date(date).toLocaleDateString(language, {
            year: "numeric",
            month: compact ? "short" : "long",
            day: timelineMonth ? undefined : "numeric",
            timeZone: "UTC",
          })}
        </time>
      )}
      <span className="h-1 w-1 rounded-full bg-border" />
    </>
  );
}
