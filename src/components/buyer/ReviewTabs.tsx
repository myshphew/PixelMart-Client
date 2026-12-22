"use client";

import { Tabs } from "@heroui/react";
import { MyReviews } from "./MyReviews";
import { ReviewsToWrite } from "./ReviewsToWrite";

export function ReviewTabs() {
  return (
    <Tabs defaultSelectedKey="to-review">
      <Tabs.ListContainer className="max-w-sm">
        <Tabs.List aria-label="Reviews">
          <Tabs.Tab id="to-review">
            To review
            <Tabs.Indicator />
          </Tabs.Tab>
          <Tabs.Tab id="mine">
            My reviews
            <Tabs.Indicator />
          </Tabs.Tab>
        </Tabs.List>
      </Tabs.ListContainer>
      <Tabs.Panel id="to-review" className="px-0 pt-6">
        <ReviewsToWrite />
      </Tabs.Panel>
      <Tabs.Panel id="mine" className="px-0 pt-6">
        <MyReviews />
      </Tabs.Panel>
    </Tabs>
  );
}
