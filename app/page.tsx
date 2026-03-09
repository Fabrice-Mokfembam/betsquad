import { GreetingSection } from "@/components/dashboard/GreetingSection";
import { LiveNowSection } from "@/components/dashboard/LiveNowSection";
import { TopPerformersCard } from "@/components/dashboard/TopPerformersCard";
import { UpcomingChallengesCard } from "@/components/dashboard/UpcomingChallengesCard";
import { HowItWorks } from "@/components/dashboard/HowItWorks";
import { CreateEntryBar } from "@/components/dashboard/CreateEntryBar";
import {
  mockMatches,
  mockTopPerformers,
  mockUpcomingChallenge,
} from "@/lib/data";

export default function DashboardPage() {
  return (
    <div className="px-6 py-8 lg:px-20 max-w-7xl mx-auto w-full">
      <GreetingSection />
      <LiveNowSection matches={mockMatches} />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <TopPerformersCard players={mockTopPerformers} />
        <UpcomingChallengesCard challenge={mockUpcomingChallenge} />
      </div>
      <div className="mt-12 pb-32">
        <HowItWorks />
      </div>
      <CreateEntryBar />
    </div>
  );
}
