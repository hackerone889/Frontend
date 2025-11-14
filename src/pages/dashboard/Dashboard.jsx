import {
  IconTrendingDown,
  IconTrendingUp,
  IconArrowNarrowRightDashed,
} from "@tabler/icons-react";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useState } from "react";
import { Progress } from "@/components/ui/progress";
import {
  CalendarClock,
  Eye,
  MessageSquareWarning,
  TriangleAlert,
} from "lucide-react";
import CommonStatCard from "@/components/custom/CommonStatCard";

export default function Dashboard() {
  const [progress, setProgress] = useState(13);
  const cards = [
    {
      title: "Total Companies",
      value: "2",
      trendDirection: "up",
      trendValue: "+12.5%",
      footerMain: "Trending up this month",
      footerSub: "Visitors for the last 6 months",
    },
    {
      title: "Total Researches",
      value: "4",
      trendDirection: "down",
      trendValue: "-20%",
      footerMain: "Down 20% this period",
      footerSub: "Acquisition needs attention",
    },
    {
      title: "Total Reports",
      value: "0",
      trendDirection: "up",
      trendValue: "+12.5%",
      footerMain: "Strong user retention",
      footerSub: "Engagement exceed targets",
    },
    {
      title: "Total Bounties Paid",
      value: "$0k",
      trendDirection: "up",
      trendValue: "+4.5%",
      footerMain: "Steady performance increase",
      footerSub: "Meets growth projections",
    },
    {
      title: "Active Programs",
      value: "1",
      // trendDirection: "up",
      trendValue: "+4.5%",
      footerMain: "Steady performance increase",
      footerSub: "Meets growth projections",
    },
  ];
  return (
    <div>
      <div className="flex flex-1 flex-col">
        <div className="@container/main flex flex-1 flex-col gap-2">
          <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
            <div className="*:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card dark:*:data-[slot=card]:bg-card grid grid-cols-1 gap-4 px-4 *:data-[slot=card]:bg-gradient-to-t *:data-[slot=card]:shadow-xs lg:px-6 @xl/main:grid-cols-2 @5xl/main:grid-cols-5">
              {cards.map((card, index) => (
                <CommonStatCard
                  key={index}
                  {...card}
                  IconTrendingUp={IconTrendingUp}
                  IconTrendingDown={IconTrendingDown}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="px-4 lg:px-6 ">
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl font-semibold tabular-nums">
              Quick Actions
            </CardTitle>
          </CardHeader>
          <CardFooter className="flex flex-wrap gap-2">
            <Badge variant="outline" className="p-2">
              <TriangleAlert />
              View Flagged Reports
            </Badge>
            <Badge variant="outline" className="p-2">
              <CalendarClock />
              Trial Expiring Companies
            </Badge>
            <Badge variant="outline" className="p-2">
              <Eye />
              Most Viewed Programs
            </Badge>
            <Badge variant="outline" className="p-2">
              <MessageSquareWarning />
              View Open Tickets
            </Badge>
          </CardFooter>
        </Card>
      </div>
      <div className="px-4 lg:px-6 py-4 md:py-6 w-full flex flex-wrap gap-4">
        <div className="flex-1 min-w-[280px]">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl font-semibold tabular-nums">
                Activity Feed
              </CardTitle>
              <CardDescription>
                A live feed of important platform events.
              </CardDescription>
              <CardAction>
                <Badge variant="outline">
                  View All
                  <IconArrowNarrowRightDashed />
                </Badge>
              </CardAction>
            </CardHeader>
            <CardContent>
              <div className="flex justify-center text-gray-500 text-sm">
                <p>No Recent Activity</p>
              </div>
            </CardContent>
          </Card>
        </div>
        <div className="flex-1 min-w-[280px]">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl font-semibold tabular-nums">
                Platform Health
              </CardTitle>
              <CardDescription className="text-sm">
                Real time status of critical services.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col gap-2">
                <CardDescription>API Service</CardDescription>
                <div className="flex items-center gap-2">
                  <Progress value={progress} className="flex-1" />
                  <span className="text-sm font-medium tabular-nums">
                    {progress}%
                  </span>
                </div>
                <CardDescription>Payout Queue</CardDescription>
                <div className="flex items-center gap-2">
                  <Progress value={progress} className="flex-1" />
                  <span className="text-sm font-medium tabular-nums">
                    {progress}%
                  </span>
                </div>
                <CardDescription>Background Jobs</CardDescription>
                <div className="flex items-center gap-2">
                  <Progress value={progress} className="flex-1" />
                  <span className="text-sm font-medium tabular-nums">
                    {progress}%
                  </span>
                </div>
                <CardDescription>Database connectivity</CardDescription>
                <div className="flex items-center gap-2">
                  <Progress value={progress} className="flex-1" />
                  <span className="text-sm font-medium tabular-nums">
                    {progress}%
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
