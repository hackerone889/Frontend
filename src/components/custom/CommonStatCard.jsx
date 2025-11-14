// CommonStatCard.jsx
import React from "react";
import { Card, CardHeader, CardDescription, CardTitle, CardAction, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function CommonStatCard({
  title,
  value,
  trendDirection, 
  trendValue,
  footerMain,
  footerSub,
  IconTrendingUp,
  IconTrendingDown,
}) {
  // only show trend if direction is provided
  const showTrend = trendDirection && trendValue;

  const isUp = trendDirection === "up";
  const TrendIcon = isUp ? IconTrendingUp : IconTrendingDown;
  const colorClass = isUp ? "text-green-500" : "text-red-500";

  return (
    <Card className="@container/card">
      <CardHeader>
        <CardDescription>{title}</CardDescription>

        <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
          {value}
        </CardTitle>

        {showTrend && (
          <CardAction>
            <Badge variant="outline" className={colorClass}>
              <TrendIcon />
              {trendValue}
            </Badge>
          </CardAction>
        )}
      </CardHeader>

      <CardFooter className="flex-col items-start gap-1.5 text-sm">
        {footerMain && (
          <div className="line-clamp-1 flex gap-2 font-medium">
            {footerMain}
            {showTrend && <TrendIcon className="size-4" />}
          </div>
        )}
        {footerSub && <div className="text-muted-foreground">{footerSub}</div>}
      </CardFooter>
    </Card>
  );
}
