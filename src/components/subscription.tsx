"use client"

import React, { FC } from "react";
import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import ProgramFormDialog from "./create-program";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { AssetRow } from "@/app/add-bouty-programs/columns";

interface SubscriptionCardProps {
  onAddRows: (row: AssetRow[]) => void
}

const SubscriptionCard: FC<SubscriptionCardProps> = ({ onAddRows }) => {
  const [isPopoverOpen, setPopoverOpen] = useState(false);
  return (
    <Card className="
    items-start
    text-card-foreground
    border
    bg-white
    p-6
    rounded-lg
    shadow-md
    w-4/4
    mx-auto
    flex
    flex-col
    sm:flex-row
    items-start
    justify-between
    gap-6
  ">

      <div className="flex items-center space-x-4">
        <div className="bg-green-100 text-green-600 rounded-full p-3">
          <span className="text-xl font-bold">$</span>
        </div>
        <div>
          <p className="text-gray-700 font-medium">Subscription 01</p>
          <p className="text-gray-400 text-sm">Ends Aug 23, 2023</p>
        </div>
      </div>


  <div className="flex flex-col sm:flex-row sm:space-x-8 text-center sm:text-left">
    <div className="sm:pl-0">
      <p className="text-gray-400 text-sm">Available</p>
      <p className="text-green-600 font-semibold">8,000 SAR</p>
    </div>
    <div className="sm:pl-4 sm:border-l sm:border-gray-300">
      <p className="text-gray-400 text-sm">Consumed</p>
      <p className="text-gray-700 font-semibold">400 SAR</p>
    </div>
    <div className="sm:pl-4 sm:border-l sm:border-gray-300">
      <p className="text-gray-400 text-sm">Total Balance</p>
      <p className="text-gray-700 font-semibold">1,200 SAR</p>
    </div>
  </div>

  <ProgramFormDialog onSubmit={onAddRows} />
    </Card>
  );
};

export default SubscriptionCard;
