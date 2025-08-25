"use client" 

import SubscriptionCard  from "../components/subscription"
import ProgramFormPopover  from "../components/create-program"

import { DataTable } from "./bounty-programs/data-table";
import { columns } from "./bounty-programs/columns"
import { data } from "./bounty-programs/data";
import { AssetRow } from "./add-bouty-programs/columns";
import { useState } from "react";


export default function Home() {
  const [rows, setRows] = useState<AssetRow[]>([])
  
  const handleAddRows = (newRows: AssetRow[]) => {
    setRows((prev) => [
      ...prev,
      ...newRows.filter(nr => !prev.some(r => r.assetId === nr.assetId)),
    ])
  }
  
  
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
    <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start w-3/4">
      <div className="w-full">
        <SubscriptionCard onAddRows={handleAddRows} />
      </div>
      <div className="w-full">
        <DataTable columns={columns} data={rows} />
      </div>
    </main>
  </div>
  
  );
}
