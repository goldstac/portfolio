import { GitHubCalendar } from "@/components/ui/github-map";
import { githubContributions } from "@/lib/github-contributions";

export default function ActivityCalendar() {
  return <GitHubCalendar data={githubContributions} minWeeks={53} showCounts={false} />;
}
